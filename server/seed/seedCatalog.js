// Los modelos con los que se siembra: los del catalogo en memoria del proceso
// (`services/catalogoEnMemoria.js`, ADR-3) si no se pasan otros, como hacen las pruebas con uno
// propio. `seedCatalog(modelos)` los fija al empezar cada siembra.
let Vendor; let Product; let OpticCategory; let Optic; let Part;
let ProductOptic; let ProductPart; let SupportTier; let LicenseBundle; let RoleRecommendation;

const vendorsData = require('./legacyData/vendors');
const indexPR = require('./legacyData/indexPR');
const cotizadorCatalog = require('./legacyData/cotizadorCatalog');
const huaweiData = require('./legacyData/huawei');
const ciscoData = require('./legacyData/cisco');
const fortinetData = require('./legacyData/fortinet');
const juniperData = require('./legacyData/juniper');
const mikrotikData = require('./legacyData/mikrotik');
const arubaData = require('./legacyData/aruba');
const nokiaData = require('./legacyData/nokia');
const guiaRoles = require('./legacyData/guiaRoles');
const cifras = require('../services/cifrasCotizador');

// eolModels: modelos que el catalogo lista pero que ya no se venden. Marca `eol` sobre el
// Product y ahi acaba: cotizador.html e index.html los ocultan, el dimensionador los sigue
// mostrando como referencia (ampliar un parque instalado es justo cuando hace falta
// consultarlos) y FICHA.rango() impide proponerlos. La regla vive en public/js/ficha.js.
//
// El conjunto de Cisco vivio aqui hasta agosto de 2026 con la serie ISR 4000, que la Fase 2
// habia retirado del catalogo: llevaba meses sin coincidir con ningun modelo y nadie se
// entero, porque un conjunto que no marca nada se comporta igual que uno que funciona. Se
// borro, y para que no vuelva a pasar en silencio seedDimensionadorModels avisa cuando una
// entrada no casa con nada. La justificacion que lo mantenia vivo ("volveria a aplicar si
// reaparecieran por cotizadorCatalog") ademas era falsa: esa ruta crea sus filas en
// backfillPricesFromCotizador, que no consulta estos conjuntos.
// Confirmado contra "2026Q3 Main Price list_AMER_FINAL_EFF 080326.xlsx": FortiGate 200F tiene "End of Order Announcement"
// explícito (será removido del pricelist 2026 Q3); 100F/600F ya no aparecen en la lista de precios vigente (EOL en un trimestre anterior).
// FortiGate 70F: sin SKU de hardware nuevo en el price list (solo renovación de servicios UTP/ATP a 1 año) — reemplazado
// por FortiGate 71F (mismo NP7/SoC + 128GB SSD onboard), que sí tiene SKU de hardware y bundles completos vigentes.
// FortiGate 1000F/1001F (2026-12-14): sin SKU de hardware en "2026Q4 Mid Price list_AMER_FINAL_EFF 120726.xlsx";
// su ultimo pedido fue el 13-oct-2026 (EOL_ANNOUNCED de fortinet.js). Quedan como parque instalado.
const FORTINET_EOL_MODELS = new Set(['FortiGate 100F', 'FortiGate 200F', 'FortiGate 600F', 'FortiGate 70F', 'FortiGate 1000F', 'FortiGate 1001F']);

// PR group -> {vendorCode, category}. hw_ar/hw_wan both belong to vendor 'huawei'.
const PR_GROUPS = {
  hw_ar: { vendorCode: 'huawei', category: 'router_branch' },
  hw_wan: { vendorCode: 'huawei', category: 'router_wan' },
  cisco: { vendorCode: 'cisco', category: 'router' },
  nokia: { vendorCode: 'nokia', category: 'router' },
  fortinet: { vendorCode: 'fortinet', category: 'firewall' },
  juniper: { vendorCode: 'juniper', category: 'router' },
  mikrotik: { vendorCode: 'mikrotik', category: 'router' },
  aruba: { vendorCode: 'aruba', category: 'sdwan' },
};

const NAME_PREFIXES = ['NetEngine ', 'Nokia ', 'Juniper ', 'Catalyst ', 'FortiGate ', 'MikroTik ', 'Aruba '];

function normalizeName(model) {
  let s = model.trim();
  for (const p of NAME_PREFIXES) {
    if (s.startsWith(p)) { s = s.slice(p.length); break; }
  }
  return s.toLowerCase();
}

function vendorCodeFromDisplayName(name) {
  return name.toLowerCase();
}

async function seedVendors() {
  const map = {};
  for (const v of vendorsData) {
    const [row] = await Vendor.findOrCreate({ where: { code: v.code }, defaults: v });
    map[v.code] = row.id;
  }
  return map;
}

// Base source of truth for index.html + cotizador.html: index.html's PR object has
// granular per-vendor numeric fields (fwd/ipsec/sdwan/cap/mpps/...) that cotizador's
// flat CATALOG doesn't carry, so PR seeds the Product rows and cotizador contributes
// pricing (elp/elpN) via best-effort name matching below.
async function seedIndexPR(vendorIds) {
  const created = [];
  for (const [group, items] of Object.entries(indexPR)) {
    const { vendorCode, category } = PR_GROUPS[group];
    const vendorId = vendorIds[vendorCode];
    for (const item of items) {
      const { model, elp, ...specs } = item;
      specs.prGroup = group;
      const [product] = await Product.findOrCreate({
        where: { vendorId, model },
        defaults: {
          vendorId, model, category, specs,
          specSummary: null,
          priceDisplay: elp || null,
        },
      });
      created.push(product);
    }
  }
  return created;
}

// Best-effort price backfill: match cotizador CATALOG rows against seeded Products
// by normalized name (strips vendor-name prefixes). Unmatched rows keep null pricing
// — a disclosed Phase 1 gap; Phase 2's real research replaces all pricing anyway.
async function backfillPricesFromCotizador(vendorIds) {
  const byVendorNormName = {};
  const allProducts = await Product.findAll();
  for (const p of allProducts) {
    const key = `${p.vendorId}::${normalizeName(p.model)}`;
    byVendorNormName[key] = p;
  }

  // El texto del cotizador no copia las cifras del dimensionador: deja un hueco por cifra
  // («{fwd} FWD») y aqui se rellena con la de su pareja, una sola vez, para que todas las
  // pantallas que leen `specSummary` reciban el texto ya escrito (ver `cifras.rellenarSpec`).
  const indice = cifras.indiceDimensionador();
  for (const row of cotizadorCatalog) {
    const code = vendorCodeFromDisplayName(row.vendor);
    const vendorId = vendorIds[code];
    if (!vendorId) continue;
    const pareja = indice[code] ? indice[code].get(cifras.normalizarModelo(row.model)) || null : null;
    const relleno = cifras.rellenarSpec(row.spec, pareja, code);
    for (const h of relleno.huecos.filter((x) => x.estado !== 'catalogo')) {
      console.warn(`[seed] cotizador: «${row.model}» deja el hueco {${h.campo}} sin cifra (${h.estado}); la linea dice «sin dato».`);
    }
    const spec = relleno.spec;
    const key = `${vendorId}::${normalizeName(row.model)}`;
    const product = byVendorNormName[key];
    if (product) {
      await product.update({
        priceDisplay: row.elp,
        priceNumeric: row.elpN,
        specSummary: spec,
      });
    } else {
      // No matching Product from PR — insert the cotizador-only row so cotizador.html
      // still has full parity even where PR didn't already list this device.
      //
      // OJO (encontrado el 2026-09-10, ver EC-10104/106/108/150 en aruba.js): esto guarda
      // `row.model` TAL CUAL, con el prefijo de fabricante que trae cotizadorCatalog.js
      // ("Aruba EC-10104") — a proposito, porque no todos los legacyData usan un `id` sin
      // prefijo (Fortinet SI lleva "FortiGate " en su propio id, Cisco SI lleva "Catalyst "
      // en la familia 8000; solo Aruba/Huawei/MikroTik/Nokia/Juniper lo omiten). Pelarlo aqui
      // de forma generica romperia a esos dos: creaba una fila fantasma con nombre distinto al
      // que el legacyData del vendor usa. La solucion correcta para un modelo nuevo que solo
      // vive en cotizadorCatalog.js sin fila de PR (como paso con estos 4) es sumarlo a
      // indexPR.js con el `id` bare que el vendor realmente usa, no tocar esta rama generica.
      await Product.findOrCreate({
        where: { vendorId, model: row.model },
        defaults: {
          vendorId, model: row.model, category: 'router',
          specs: {}, specSummary: spec,
          priceDisplay: row.elp, priceNumeric: row.elpN,
        },
      });
    }
  }
}

async function seedOpticsAndParts(vendorId, OPTICS, PARTS, partsAreDescOnly) {
  const opticCategoryIds = {};
  for (const [code, list] of Object.entries(OPTICS || {})) {
    const [cat] = await OpticCategory.findOrCreate({
      where: { vendorId, code },
      defaults: { vendorId, code, label: code },
    });
    opticCategoryIds[code] = cat.id;
    for (const o of list) {
      await Optic.create({
        opticCategoryId: cat.id,
        sku: o.sku,
        bomCodes: Array.isArray(o.bom) ? o.bom : (o.bom ? [o.bom] : []),
        description: o.d,
        priceNumeric: o.price != null ? o.price : null,
        reach: Array.isArray(o.alcance) ? o.alcance : null,
      });
    }
  }

  const partIds = {};
  if (PARTS) {
    for (const [code, val] of Object.entries(PARTS)) {
      const sku = partsAreDescOnly ? null : val.sku;
      const description = partsAreDescOnly ? val : val.d;
      const [part] = await Part.findOrCreate({
        where: { vendorId, code },
        defaults: { vendorId, code, sku, description },
      });
      partIds[code] = part.id;
    }
  }

  return { opticCategoryIds, partIds };
}

// Huawei/Cisco/Fortinet dimensionador data carries the richest per-model specs
// (fwd/ipsec/mpps/optics/parts/...). Merges into an existing PR-seeded Product row
// when the model string matches exactly (works for most Cisco/Fortinet and many
// Huawei AR-series models), or creates a new row when it doesn't — a real naming
// drift between the two legacy files (e.g. Huawei WAN-series id sets differ),
// disclosed and left for Phase 2's research pass to fully reconcile.
//
// LA GEMELA DEL PORTAL (2026-10-02). Cuando el nombre exacto no casa, la fila del portal que es
// el mismo equipo con otra grafia («SRX 345» frente a «SRX345») se quedaba sin las cifras del
// dimensionador: el portal no tenia su IPsec ni su IPS, y la calculadora lo apartaba diciendo
// que el catalogo no publica esas capas. Ahora recibe las mismas cifras que recibe una fila que
// casa exacta, pero conserva su nombre y su categoria: el dimensionador sigue leyendo su propia
// fila, y la del portal no aparece en el (filtra por categoria). Se casa con la normalizacion
// del cotizador y del fin de venta, y solo si hay UNA gemela: dos serian una ambiguedad, y se
// dice en el arranque en vez de elegir una.
async function seedDimensionadorModels(vendorId, models, { opticCategoryIds = {}, partIds = {}, eolModels = new Set(), etiqueta = 'sin etiqueta', categoryFn }) {
  const casados = new Set();
  const delPortal = (await Product.findAll({ where: { vendorId } }))
    .filter((p) => p.specs && p.specs.prGroup);
  for (const item of models) {
    const { id: model, optics, parts, ...specs } = item;
    if (eolModels.has(model)) casados.add(model);
    const [product, created] = await Product.findOrCreate({
      where: { vendorId, model },
      defaults: {
        vendorId,
        model,
        category: categoryFn(item),
        specs,
        specSummary: null,
        eol: eolModels.has(model),
      },
    });
    if (created) {
      const clave = cifras.normalizarModelo(model);
      const gemelas = delPortal.filter((p) => p.model !== model && cifras.normalizarModelo(p.model) === clave);
      if (gemelas.length === 1) {
        await gemelas[0].update({ specs: { ...(gemelas[0].specs || {}), ...specs } });
      } else if (gemelas.length > 1) {
        console.warn(`[seed] ${model}: ${gemelas.length} filas del portal casan por nombre `
          + `(${gemelas.map((g) => g.model).join(', ')}); ninguna recibe sus cifras.`);
      }
    }
    if (!created) {
      const mergedSpecs = { ...(product.specs || {}), ...specs };
      // La categoria tambien se corrige: backfillPricesFromCotizador crea las filas que solo
      // existen en cotizadorCatalog con category 'router' fijo, y corre antes que esto. Sin
      // este update, 33 FortiGate quedaban como 'router' y el dimensionador —que filtra por
      // category 'firewall'— los descartaba en silencio.
      await product.update({
        specs: mergedSpecs,
        category: categoryFn(item),
        eol: product.eol || eolModels.has(model),
      });
    }

    for (const code of optics || []) {
      const opticCategoryId = opticCategoryIds[code];
      if (!opticCategoryId) continue;
      await ProductOptic.findOrCreate({ where: { productId: product.id, opticCategoryId } });
    }
    for (const code of parts || []) {
      const partId = partIds[code];
      if (!partId) continue;
      await ProductPart.findOrCreate({ where: { productId: product.id, partId } });
    }
  }

  // Una entrada de eolModels que no casa con ningun modelo no marca nada, y calladamente
  // parece que si. Asi es como el conjunto de Cisco sobrevivio inerte a la Fase 2. Ahora se
  // dice en el arranque, que es donde alguien lo va a leer.
  const huerfanos = [...eolModels].filter((m) => !casados.has(m));
  if (huerfanos.length) {
    console.warn(`[seed] ${etiqueta}: ${huerfanos.length} modelo(s) marcados como fuera de venta `
      + `no existen en el catalogo y no marcan nada: ${huerfanos.join(', ')}. `
      + 'Quitalos del conjunto o comprueba el nombre.');
  }
}

async function seedSupportTiers(vendorId, tiers) {
  for (const [code, t] of Object.entries(tiers)) {
    await SupportTier.findOrCreate({
      where: { vendorId, code },
      defaults: { vendorId, code, name: t.n, sla: t.sla, description: t.d || null },
    });
  }
}

async function seedLicenseBundles(vendorId, bundles, descOnly) {
  for (const [code, b] of Object.entries(bundles)) {
    const name = descOnly ? code.toUpperCase() : b.n;
    const description = descOnly ? b : (b.svcs || b.d || null);
    await LicenseBundle.findOrCreate({
      where: { vendorId, code },
      defaults: { vendorId, code, name, description },
    });
  }
}

// UNA FILA POR EQUIPO (2026-10-02). La guia nombra con el prefijo comercial («NetEngine NE8000
// M8») lo que el catalogo ya guarda sin el («NE8000 M8»). Buscarlo por nombre exacto creaba un
// SEGUNDO producto con el texto de la guia, y como el cotizador casa por nombre normalizado, el
// duplicado ganaba: seis lineas de Huawei salian con el texto de la guia, y la del M8 citaba
// «1086 Mpps» sin documento que lo respaldara. Ahora se casa como casa el cotizador, y solo se
// crea el producto que de verdad no existe (los que solo viven en la guia: controladores SD-WAN,
// MX, QFX, CloudEngine...).
async function seedRoleRecommendations(vendorIds) {
  const porClave = new Map();
  for (const p of await Product.findAll()) porClave.set(`${p.vendorId}::${normalizeName(p.model)}`, p);
  for (const [role, entries] of Object.entries(guiaRoles)) {
    for (const entry of entries) {
      const code = vendorCodeFromDisplayName(entry.v);
      const vendorId = vendorIds[code];
      if (!vendorId) continue;
      const clave = `${vendorId}::${normalizeName(entry.model)}`;
      let product = porClave.get(clave);
      if (!product) {
        product = await Product.create({
          vendorId,
          model: entry.model,
          category: 'other',
          specs: {},
          specSummary: entry.spec,
          priceDisplay: entry.elp,
        });
        porClave.set(clave, product);
      }
      await RoleRecommendation.findOrCreate({
        where: { role, productId: product.id },
        defaults: { role, productId: product.id, altText: entry.alt, note: null },
      });
    }
  }
}

// Devuelve si sembró: `false` es que la base ya traía catálogo y no se tocó (ver `start()` en
// server.js, que lo dice en el arranque).
async function seedCatalog(modelos = require('../services/catalogoEnMemoria').catalogo) {
  ({
    Vendor, Product, OpticCategory, Optic, Part,
    ProductOptic, ProductPart, SupportTier, LicenseBundle, RoleRecommendation,
  } = modelos);
  const existingVendors = await Vendor.count();
  if (existingVendors > 0) return false;

  const vendorIds = await seedVendors();

  await seedIndexPR(vendorIds);
  await backfillPricesFromCotizador(vendorIds);

  const hw = await seedOpticsAndParts(vendorIds.huawei, huaweiData.OPTICS, huaweiData.PARTS, false);
  await seedDimensionadorModels(vendorIds.huawei, huaweiData.MODELS, {
    opticCategoryIds: hw.opticCategoryIds,
    partIds: hw.partIds,
    categoryFn: (item) => (item.cls === 'AR' ? 'router_branch' : 'router_wan'),
  });
  await seedSupportTiers(vendorIds.huawei, huaweiData.HICARE);

  const cs = await seedOpticsAndParts(vendorIds.cisco, ciscoData.OPTICS, ciscoData.PARTS_DESC, true);
  await seedDimensionadorModels(vendorIds.cisco, ciscoData.MODELS, {
    opticCategoryIds: cs.opticCategoryIds,
    partIds: cs.partIds,
    categoryFn: (item) => (item.ser === 'ASR 1000' ? 'router_wan' : 'router_branch'),
  });
  await seedSupportTiers(vendorIds.cisco, ciscoData.SMARTNET);
  await seedLicenseBundles(vendorIds.cisco, ciscoData.DNA_DESC, true);

  await seedDimensionadorModels(vendorIds.fortinet, fortinetData.MODELS, {
    eolModels: FORTINET_EOL_MODELS,
    etiqueta: 'Fortinet',
    categoryFn: () => 'firewall',
  });
  await seedSupportTiers(vendorIds.fortinet, fortinetData.CARE);
  await seedLicenseBundles(vendorIds.fortinet, fortinetData.BUNDLES, false);

  // ── Juniper ───────────────────────────────────────────────────────────────
  // juniper.js manda sobre indexPR.juniper: aporta las cifras POR BASE DE MEDICION
  // (paquetes grandes, IMIX, IPS, ATP), que es lo unico con lo que se puede dimensionar de
  // verdad. Los SSR van con categoria propia porque no son firewalls y no se comparan con
  // los SRX en la misma lista.
  await seedDimensionadorModels(vendorIds.juniper, juniperData.MODELS, {
    categoryFn: () => 'firewall',
  });
  await seedDimensionadorModels(vendorIds.juniper, juniperData.SDWAN, {
    categoryFn: () => 'sdwan',
  });
  await seedSupportTiers(vendorIds.juniper, juniperData.CARE);
  await seedLicenseBundles(vendorIds.juniper, juniperData.BUNDLES, false);

  // ── MikroTik ──────────────────────────────────────────────────────────────
  // mikrotik.js manda sobre indexPR.mikrotik: aporta RAM, núcleos, nivel de licencia y
  // PoE, que es lo que realmente dimensiona en RouterOS. seedDimensionadorModels fusiona
  // por nombre exacto de modelo sobre las filas que ya creó seedIndexPR.
  // El anclaje vivo de la matriz de pruebas (ver mikrotik.js): un modelo cuya ficha transcrita
  // ya no casa con sus nucleos/RAM/nivel, o que no tiene ficha, se dice al arrancar.
  for (const d of mikrotikData.DESANCLADOS) console.warn(`[seed] MikroTik desanclado de su ficha: ${d}`);
  if (mikrotikData.SIN_FICHA.length) console.warn(`[seed] MikroTik sin ficha leida (cifras en null): ${mikrotikData.SIN_FICHA.join(', ')}`);
  const mt = await seedOpticsAndParts(vendorIds.mikrotik, mikrotikData.OPTICS, null, false);
  await seedDimensionadorModels(
    vendorIds.mikrotik,
    // elp/elpN van a las columnas de precio del Product, no al blob specs.
    mikrotikData.MODELS.map(({ elp, elpN, ...m }) => m),
    { opticCategoryIds: mt.opticCategoryIds, categoryFn: () => 'router' },
  );
  for (const m of mikrotikData.MODELS) {
    const product = await Product.findOne({ where: { vendorId: vendorIds.mikrotik, model: m.id } });
    if (product) await product.update({ priceDisplay: m.elp, priceNumeric: m.elpN });
  }

  // APs gestionables por CAPsMAN — Products de categoria 'ap' para que el dimensionador
  // pueda cotizarlos sin confundirlos con los routers que sí se dimensionan por throughput.
  for (const ap of mikrotikData.ACCESS_POINTS) {
    await Product.findOrCreate({
      where: { vendorId: vendorIds.mikrotik, model: ap.sku },
      defaults: {
        vendorId: vendorIds.mikrotik, model: ap.sku, category: 'ap',
        specs: { hwModel: ap.model, poeDraw: ap.poeDraw, poeIn: ap.poeIn, poeV: ap.poeV },
        specSummary: ap.d, priceDisplay: '~ $' + ap.price, priceNumeric: ap.price,
      },
    });
  }

  await seedSupportTiers(vendorIds.mikrotik, mikrotikData.SUPPORT);

  // ── HPE Aruba Networking ──────────────────────────────────────────────────
  // aruba.js manda sobre indexPR.aruba: aporta las capas de throughput (ipsec/fw/boost),
  // los flujos y —lo que de verdad decide un hub— el número de túneles del fabric.
  // La categoría separa las familias porque no se dimensionan igual: 'sdwan' son los
  // EdgeConnect (se dimensionan por caudal WAN y admiten Boost) y 'gateway' los 9000 de
  // sucursal y el 9240 de campus (se dimensionan por throughput de firewall y clientes).
  // Transceivers y DAC para las jaulas SFP/SFP+/SFP28 de EdgeConnect y de los gateways
  // 9100/9200 (2026-09-11) — mismo patron que MikroTik: sin `parts`, solo `OPTICS` por
  // categoria fisica. Ver la cabecera de OPTICS en aruba.js para la fuente y el alcance de
  // la compatibilidad confirmada.
  const arOpt = await seedOpticsAndParts(vendorIds.aruba, arubaData.OPTICS, null, false);
  await seedDimensionadorModels(vendorIds.aruba, arubaData.MODELS, {
    // Retirados por HPE sin fecha de ultimo pedido (2026-10-06): ver aruba.js.
    eolModels: new Set(Object.keys(arubaData.RETIRADOS_SIN_FECHA)),
    etiqueta: 'Aruba',
    categoryFn: (item) => (item.fam === 'ec' ? 'sdwan' : 'gateway'),
    opticCategoryIds: arOpt.opticCategoryIds,
  });
  await seedSupportTiers(vendorIds.aruba, arubaData.CARE);
  await seedLicenseBundles(vendorIds.aruba, arubaData.BUNDLES, false);

  // Limpieza de una vez (2026-09-10): estos 4 modelos se agregaron a aruba.js en la sesion
  // anterior SIN sumarlos tambien a indexPR.js — a diferencia de los otros 11 modelos Aruba,
  // no tenian fila de PR previa que backfillPricesFromCotizador pudiera igualar por nombre, asi
  // que su rama de "sin match" (ver el comentario ahi arriba) les creo una fila fantasma con el
  // nombre completo de cotizadorCatalog.js ("Aruba EC-10104"), coexistiendo con la fila real que
  // crea seedDimensionadorModels ("EC-10104"). Corregido sumando los 4 a indexPR.js (mismo `id`
  // bare que ya usan en aruba.js), asi backfill encuentra la fila real directamente y no cae en
  // esa rama. `findOrCreate` nunca iba a limpiar la fantasma sola: se borra explicitamente aqui.
  await Product.destroy({
    where: {
      vendorId: vendorIds.aruba,
      model: ['Aruba EC-10104', 'Aruba EC-10106', 'Aruba EC-10108', 'Aruba EC-10150'],
    },
  });

  // Sin price list verificado no hay precio para la mayoria de Aruba: se fuerza priceNumeric a
  // null (no el 0 que dejó backfillPricesFromCotizador) para que el BOM declare esas líneas
  // "sin cotizar" en vez de sumar un 0 como si fuera un precio real. Filtrado a priceNumeric:0
  // para no pisar los 15 modelos con List Price real desde el 2026-09-10 (ver la cabecera de
  // DATASHEETS.priceList en server/seed/legacyData/aruba.js).
  await Product.update(
    { priceDisplay: 'Consultar', priceNumeric: null },
    { where: { vendorId: vendorIds.aruba, priceNumeric: 0 } },
  );

  // ── Nokia (fabric de datacenter, 7220 IXR) ─────────────────────────────────
  // nokia.js manda sobre indexPR.nokia: aporta los puertos estructurados (cantidad, velocidad,
  // uso en el fabric) que un motor de sizing leaf-spine necesita, y que indexPR/cotizadorCatalog
  // solo tenían como texto libre. Categoría propia ('switch_fabric') porque no se dimensiona
  // igual que un firewall o un router de borde: el dimensionador elige un LEAF y un SPINE con
  // sus cantidades, no un único equipo. Los otros 14 (7250 IXR, 7750 SR) van justo debajo, en
  // su propia categoría — ver la cabecera de legacyData/nokia.js.
  await seedDimensionadorModels(vendorIds.nokia, nokiaData.MODELS, {
    categoryFn: () => 'switch_fabric',
  });

  // Fase 2: los otros 14 (7250 IXR, 7250 IXR-X, 7250 IXR-R, 7750 SR/SR-s/SR-1x). Categoria
  // distinta ('router_core') porque se dimensionan por capacidad de UN equipo, no como fabric,
  // y cada proyeccion filtra por la suya — asi las dos paginas Nokia no se pisan.
  await seedDimensionadorModels(vendorIds.nokia, nokiaData.MODELS_ROUTER, {
    categoryFn: () => 'router_core',
  });

  await seedRoleRecommendations(vendorIds);

  console.log('[seed] Catalogo inicial poblado desde datos legacy.');
  return true;
}

module.exports = seedCatalog;
