'use strict';
// Los modelos que leen las proyecciones: los del catalogo en memoria del proceso (ADR-3; hasta el
// 2026-11-11, SQLite). `usarModelos()` los cambia por otros, como hacen las pruebas con un catalogo
// propio. Las consultas no cambiaron al dejar SQLite. Cada proyeccion exportada espera a que el
// catalogo del proceso este sembrado (`listo()`, ver el final del archivo).
const catalogoDelProceso = require('./catalogoEnMemoria');
let {
  Vendor, Product, OpticCategory, Optic, Part,
  SupportTier, LicenseBundle, RoleRecommendation,
} = catalogoDelProceso.catalogo;
const cacheRespuestas = require('./cacheRespuestas');
function usarModelos(modelos) {
  ({ Vendor, Product, OpticCategory, Optic, Part, SupportTier, LicenseBundle, RoleRecommendation } = modelos);
  // Otros modelos son otro catálogo: las respuestas guardadas del anterior ya no valen.
  cacheRespuestas.invalidar();
}
const cotizadorCatalog = require('../seed/legacyData/cotizadorCatalog');

// Orden explicito y estable de los productos: antes lo decidia el indice unico de SQLite
// (vendorId, model) y los motores desempataban por casualidad segun ese orden.
const ORDEN_PRODUCTO = [['vendorId', 'ASC'], ['model', 'ASC']];
// Lo mismo para las tablas de un fabricante (piezas, opticas, soporte, licencias): el orden que daba
// su indice unico (vendorId, code), y el de lo incluido por `id` (2026-11-10, ADR-3: medido contra
// SQLite, que ya los devolvia asi; escrito para que no dependa del plan de consulta).
const ORDEN_CODIGO = [['code', 'ASC']];
const mikrotikData = require('../seed/legacyData/mikrotik');
const arubaData = require('../seed/legacyData/aruba');
const nokiaData = require('../seed/legacyData/nokia');
const fortinetData = require('../seed/legacyData/fortinet');
const ciscoData = require('../seed/legacyData/cisco');
// El motor del dimensionador FortiGate se usa aqui solo por su SHA-256 canonico: la version
// del catalogo tiene que calcularse con la MISMA funcion que la huella del escenario.
const MOTOR_FORTINET = require('../../public/js/fortinet-motor.js');
const { fuentesDe } = require('../seed/legacyData/fuentes');
const fuentesSubidas = require('../fuentesSubidas');
const cifras = require('./cifrasCotizador');
const fs = require('fs');
const pathMod = require('path');

// Datasheets descargados con `npm run datasheets`. Se lee el directorio una vez por
// peticion (una syscall) en vez de un existsSync por documento, y la ausencia de la
// carpeta no es un error: la aplicacion funciona igual enlazando las URLs de HPE.
const DIR_DATASHEETS = pathMod.join(__dirname, '..', '..', 'public', 'datasheets');
function datasheetsLocales() {
  try {
    // .csv se suma junto a .pdf para las fuentes que este catálogo elaboró (no son un PDF
    // oficial de HPE que descargar): ver DATASHEETS.priceList en aruba.js.
    return new Set(fs.readdirSync(DIR_DATASHEETS).filter((f) => /\.(pdf|csv)$/i.test(f)));
  } catch {
    return new Set();
  }
}

const NAME_PREFIXES = ['NetEngine ', 'Nokia ', 'Juniper ', 'Catalyst ', 'FortiGate ', 'Aruba '];

function normalizeName(model) {
  let s = model.trim();
  for (const p of NAME_PREFIXES) {
    if (s.startsWith(p)) { s = s.slice(p.length); break; }
  }
  return s.toLowerCase();
}

// Fuera de venta: la MISMA regla que `FICHA.rango()` aplica en los dimensionadores — `eol`, o
// un `eolAnnounced` cuya fecha de ultimo pedido ya paso. Hasta el 2026-10-01 el portal y el
// cotizador solo miraban `eol`, asi que un fin de venta anunciado se quedaba ofrecido para
// siempre una vez vencido: medido ese dia, el portal listaba como vigentes ocho equipos cuyo
// ultimo pedido ya habia pasado (tres ASR 1000 de Cisco, el EC-XL y cuatro controladoras AOS 8
// de Aruba) y el cotizador ofrecia el ASR 1006-X, cuyo segmento decia literalmente «hasta EoS
// Jul-2026». El dimensionador los degradaba solo; las otras dos pantallas no. Una prueba exige
// que esta funcion y la de `ficha.js` digan lo mismo de cada modelo del catalogo.
// Desde el 2026-12-15 el último día de pedido vence al terminar ese día en Bogotá (UTC-5, sin
// horario de verano), como `pedidoVencido` de ficha.js; antes vencía a las 00:00 UTC, las 19:00
// del día anterior en Bogotá.
const DESFASE_BOGOTA_MS = 5 * 3600 * 1000;
function diaBogota(ahora = Date.now()) {
  return new Date(ahora - DESFASE_BOGOTA_MS).toISOString().slice(0, 10);
}
function fueraDeVenta(eol, specs, ahora = Date.now()) {
  if (eol) return true;
  const f = specs && specs.eolAnnounced && specs.eolAnnounced.lastOrder;
  return typeof f === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(f) && f < diaBogota(ahora);
}

// El mismo equipo puede vivir en dos filas: la del portal («SRX 1500», con espacio) y la del
// dimensionador («SRX1500»), que es la que trae el boletin de fin de venta. Medido el
// 2026-10-01: el SRX1500 y el SRX4100 tenian el ultimo pedido vencido desde el 15-abr-2026 y
// seguian en el portal y en el cotizador, porque la fila con el aviso no era la que se pintaba.
// Se casan con la normalizacion del traspaso dimensionador -> cotizador (sin separadores ni
// prefijo de fabricante), siempre dentro del mismo fabricante.
function clavesFueraDeVenta(products) {
  const out = new Set();
  for (const p of products) {
    if (fueraDeVenta(p.eol, p.specs)) out.add(`${p.vendorId}::${cifras.normalizarModelo(p.model)}`);
  }
  return out;
}

// UNIDADES REMANUFACTURADAS (decision del dueno, opcion B, 2026-10-06). La regla de fuera de
// venta casa por modelo, asi que retirar la unidad nueva ocultaba tambien la fila del cotizador
// que cotiza la Reman de HPE, otro SKU que la lista del distribuidor si vende: pasaba con la
// linea AOS 8 de Aruba. La excepcion no la decide un texto: la fila tiene que citar un SKU
// acabado en «AR» que esa lista (la version extraida en public/datasheets/) traiga con List
// Price y sin PLC «ES» (fin de venta). Si la proxima lista no los trae, la fila vuelve a caer
// sola. El portal y la guia no la usan: alli se ve el equipo, no una referencia de pedido.
let skusListaAruba = null;
function skusVendiblesAruba() {
  if (skusListaAruba) return skusListaAruba;
  skusListaAruba = new Set();
  try {
    const csv = fs.readFileSync(pathMod.join(__dirname, '..', '..', 'public', 'datasheets', 'aruba-lista-precios-hpe.csv'), 'utf8');
    for (const linea of csv.split(/\r?\n/).slice(1)) {
      const c = linea.split(',');
      if (c.length >= 6 && c[0] && Number(c[3]) > 0 && c[c.length - 1].trim() !== 'ES') skusListaAruba.add(c[0].trim());
    }
  } catch { /* sin lista, ninguna Reman se salva: falla cerrado */ }
  return skusListaAruba;
}
function remanVendible(vendorCode, spec) {
  if (vendorCode !== 'aruba') return null;
  const m = /SKU ([A-Z0-9]+AR) \(Reman\)/.exec(String(spec || ''));
  return m && skusVendiblesAruba().has(m[1]) ? m[1] : null;
}

// Etiquetas legibles para categorias de opticas — estaticas, iguales en todos los
// vendors que las usan (huawei/cisco), por eso viven aqui y no en la DB.
const OPTIC_LABEL = {
  ge: 'GE — SFP / eSFP',
  sfp10: '10GE — SFP+',
  sfp25: '25GE — SFP28',
  qsfp100: '100GE — QSFP28',
  qsfpdd400: '400GE — QSFP-DD',
  sfp1g: '1GE — SFP / GLC',
  sfp10g: '10GE — SFP+',
  qsfp40g: '40GE — QSFP+',
  qsfp100g: '100GE — QSFP28',
  // Meraki (cisco.js): sus MA-SFP, por familia.
  mxsfp1g: '1GE — SFP Meraki',
  mxg2sfp1g: '1GE — SFP Meraki (G2-MX)',
  mxsfp10g: '10GE — SFP+ Meraki',
  mxg2sfp10g: '10GE — SFP+ Meraki (G2-MX)',
  mxdac10g: '10GE — twinax Meraki',
  mxsfp25g: '25GE — SFP28 (C8455-G2-MX)',
  mxdac25g: '25GE — cable (C8455-G2-MX)',
};

async function vendorIdMap() {
  const vendors = await Vendor.findAll();
  const map = {};
  for (const v of vendors) map[v.code] = v.id;
  return map;
}

function specWithoutGroup(specs) {
  const { prGroup, ...rest } = specs || {};
  return rest;
}

async function getVendorsList() {
  const vendors = await Vendor.findAll({ order: [['name', 'ASC']] });
  return vendors.map((v) => ({
    code: v.code,
    name: v.name,
    colorHex: v.colorHex,
    lastSyncedAt: v.lastSyncedAt,
    lastSyncStatus: v.lastSyncStatus,
  }));
}

// Procedencia por fabricante, para que el portal pueda decir de que documento y de que fecha
// salen las cifras que alguien esta a punto de citar en una propuesta. Sale de
// legacyData/fuentes.js, que transcribe lo que ya estaba en las cabeceras de cada catalogo.
// ESTADO DE VIGILANCIA DE CADA FUENTE. `fuentes.js` dice de que documento y de que fecha
// salieron las cifras; el lock del vigia sabe ademas si ese documento SIGUE siendo el mismo.
// Hasta el 2026-09-14 ese segundo dato no llegaba a ninguna pantalla: el Product Matrix de
// Fortinet se republico y la pestana de procedencia seguia mostrando un "2026-07" tranquilo a
// quien estaba a punto de citar una cifra delante de un cliente.
//
// TRES ESTADOS Y NINGUNO DEDUCIDO, la regla de `redund` y del comparador:
//   verificada     el documento de hoy es el mismo contra el que se contrasto el catalogo
//   cambió         se republico y todavia no lo ha contrastado nadie (con desde cuando)
//   no comprobada  no hay medicion: sin URL publica que vigilar, o nunca se pudo leer
// "No comprobada" NUNCA es verde. No saber no es estar bien, igual que una fuente sin fecha no
// cuenta como reciente.
//
// El lock se lee una vez y se cachea: vive en git y la base es efimera, asi que solo cambia
// con un despliegue. Que falte no es un error -- el repositorio funciona igual sin vigia.
const RUTA_LOCK = pathMod.join(__dirname, '..', 'seed', 'legacyData', 'fuentes.lock.json');
let lockCache;
let revisadoCache;
function leerLock() {
  if (lockCache === undefined) {
    try {
      const lock = JSON.parse(fs.readFileSync(RUTA_LOCK, 'utf8'));
      lockCache = lock.documentos || {};
      revisadoCache = typeof lock.revisado === 'string' ? lock.revisado : null;
    } catch {
      lockCache = {};
      revisadoCache = null;
    }
  }
}
function lockVigia() {
  leerLock();
  return lockCache;
}
// LA ÚLTIMA CORRIDA DEL VIGÍA QUE LLEGÓ A MAIN (2026-11-02, la mejora propuesta al cerrar el PR #122).
// El vigía deja su lock en la rama `vigia/fuentes` y una persona lo fusiona: `revisado` es la hora de
// la última corrida FUSIONADA, no de la última que corrió. La pantalla lo dice así; sin lock, null.
function vigiaRevisado() {
  leerLock();
  return revisadoCache;
}

function vigilanciaDe(vendorCode, f) {
  // Retirada por el fabricante manda sobre el lock: este conserva la ultima lectura buena, y pintarla
  // «Sin cambios» diria que un documento que ya no existe sigue igual.
  if (f.retirada) return { estado: 'retirada', desde: f.retirada.fecha, motivo: f.retirada.motivo };
  if (!f.url) return { estado: 'no comprobada', motivo: 'no hay URL pública que vigilar' };
  // Una pagina marcada `estable: false` cambia de hash en cada peticion por marcas de tiempo y
  // banners rotatorios, asi que el vigia la mide pero su resultado NO dice nada del dato. Que
  // coincida no es "sin cambios": es que hoy tuvo suerte. Pintarla verde seria el mismo verde
  // deducido que el "IPS: no aplica" del Catalyst 8300 -- y se detecto pintando la pantalla,
  // no razonando sobre ella.
  if (f.estable === false) {
    return { estado: 'no comprobada', motivo: 'página dinámica: su hash cambia en cada petición y no dice nada del dato' };
  }
  const e = lockVigia()[`${vendorCode}::${f.url}`];
  if (!e) return { estado: 'no comprobada', motivo: 'el vigía todavía no ha podido leerla' };
  if (e.visto) {
    return {
      estado: 'cambió',
      desde: e.pendienteDesde || e.visto.medido,
      motivo: 'el documento oficial se republicó y aún no se ha contrastado con el catálogo',
    };
  }
  return { estado: 'verificada', desde: e.medido };
}

// PENDIENTE 34 — QUE HACE FALTA PARA QUE UN MODELO PUEDA SALIR EN VERDE.
//
// El semaforo de ciclo de vida vivia solo en la pagina de Aruba y su rama por defecto era
// VERDE: todo lo que no estuviera marcado `eol` o `legacy` salia como «Generacion actual».
// Portarlo tal cual a los siete habria afirmado «se puede pedir» sobre 131 modelos que nadie
// ha comprobado — el mismo error que el «IPS: no aplica» del Catalyst 8300, y mas caro,
// porque lo que se afirma es que un equipo esta a la venta.
//
// LA AUSENCIA DE UN BOLETIN NO ES PRUEBA DE VIGENCIA. Solo lo es si alguien mira los
// boletines de ese fabricante. Y eso ya esta declarado en el repositorio: una fuente de
// `legacyData/fuentes.js` con `campos` que incluya `eolAnnounced` es exactamente «hay un
// documento de fin de venta contrastado, de esta fecha». Se reutiliza esa declaracion en vez
// de escribir una segunda lista de fabricantes, que es como se desincronizan dos sitios con
// el mismo dato.
//
// Hoy la cumplen Cisco y Juniper. Los otros cinco reciben `respaldado: false` y su ficha
// declara «el catalogo no trae el ciclo de vida» — el tercer estado que ya protege `redund`.
function respaldoCicloVida(vendorCode) {
  const f = fuentesDe(vendorCode).find((x) => Array.isArray(x.campos) && x.campos.includes('eolAnnounced'));
  if (!f) {
    return {
      respaldado: false,
      motivo: 'ninguna fuente declarada respalda el campo eolAnnounced de este fabricante',
    };
  }
  return { respaldado: true, fuente: f.documento || null, fecha: f.fecha || null, url: f.url || null };
}

// `vendor` (opcional) limita la respuesta a un fabricante con la MISMA forma, `{ <code>: {...} }`:
// la pestaña de fuentes y la hoja «Supuestos» pintan uno solo y no tienen por qué bajar los siete.
async function toFuentes(vendor) {
  const vendors = await Vendor.findAll({ order: [['name', 'ASC']], ...(vendor ? { where: { code: vendor } } : {}) });
  const out = {};
  for (const v of vendors) {
    // Las subidas a mano van PRIMERO (son lo más reciente que alguien aportó) y antes que la
    // procedencia transcrita del catálogo. Con el manifiesto vacío esto no añade nada, así que
    // el comportamiento por defecto no cambia.
    const cargadas = fuentesSubidas.comoProcedencia(v.code);
    // Las cargadas a mano no las vigila nadie: viven en el volumen, no en la otra punta de
    // una URL oficial. Se marcan como tales en vez de heredar un estado que nadie midio.
    const propias = fuentesDe(v.code).map((f) => ({ ...f, vigilancia: vigilanciaDe(v.code, f) }));
    const subidas = cargadas.map((f) => ({
      ...f,
      vigilancia: { estado: 'no comprobada', motivo: 'documento cargado a mano, no se vigila' },
    }));
    // `vigiaRevisado` es el mismo en todos: va dentro de cada fabricante porque el primer nivel de la
    // respuesta son solo los fabricantes (test/fuentes-por-fabricante.test.js).
    out[v.code] = { nombre: v.name, colorHex: v.colorHex, vigiaRevisado: vigiaRevisado(), fuentes: [...subidas, ...propias] };
  }
  return out;
}

// index.html PR shape: {hw_ar:[...], hw_wan:[...], cisco:[...], nokia:[...], fortinet:[...], juniper:[...], mikrotik:[...], aruba:[...]}
// Los grupos del portal se llaman como su fabricante salvo los dos de Huawei.
const VENDOR_DE_GRUPO = { hw_ar: 'huawei', hw_wan: 'huawei' };

async function toIndexPR() {
  const products = await Product.findAll({ order: ORDEN_PRODUCTO });
  const result = { hw_ar: [], hw_wan: [], cisco: [], nokia: [], fortinet: [], juniper: [], mikrotik: [], aruba: [] };
  const fuera = clavesFueraDeVenta(products);
  for (const p of products) {
    if (fuera.has(`${p.vendorId}::${cifras.normalizarModelo(p.model)}`)) continue;
    const group = p.specs && p.specs.prGroup;
    if (!group || !(group in result)) continue;
    const entry = { model: p.model, ...specWithoutGroup(p.specs) };
    // El portal lee un numero como Mbps, y la siembra le funde las cifras del dimensionador en
    // la unidad de cada uno: la capacidad de Nokia llegaba en Gbps y la calculadora trataba un
    // 7250 IXR-e de 300 Gbps como uno de 300 Mbps (medido el 2026-10-02). La unidad la declara
    // `cifrasCotizador`, que es tambien lo que la compara.
    const vendor = VENDOR_DE_GRUPO[group] || group;
    for (const [campo, v] of Object.entries(entry)) {
      if (typeof v === 'number') entry[campo] = cifras.aMbps(vendor, campo, v);
    }
    if (p.priceDisplay) entry.elp = p.priceDisplay;
    result[group].push(entry);
  }
  return result;
}

// cotizador.html CATALOG shape: flat array {vendor, color, model, seg, spec, elp, elpN}.
// Driven by the legacy cotizadorCatalog list (the authoritative "what's quotable" set)
// rather than every Product row — the Product table also holds dimensionador-only and
// guia-only entries that were never part of the cotizador catalog. Each row is matched
// to its live Product (by normalized name) so price/spec stay current after a sync.
async function toCotizadorCatalog() {
  const vendors = await Vendor.findAll();
  const vendorByCode = {};
  for (const v of vendors) vendorByCode[v.code] = v;

  const products = await Product.findAll({ order: ORDEN_PRODUCTO });
  const byKey = {};
  for (const p of products) byKey[`${p.vendorId}::${normalizeName(p.model)}`] = p;
  const fuera = clavesFueraDeVenta(products);
  const indice = cifras.indiceDimensionador();

  const out = [];
  for (const row of cotizadorCatalog) {
    const vendor = vendorByCode[row.vendor.toLowerCase()];
    if (!vendor) continue;
    const product = byKey[`${vendor.id}::${normalizeName(row.model)}`];
    const clave = cifras.normalizarModelo(row.model);
    const reman = fuera.has(`${vendor.id}::${clave}`) ? remanVendible(vendor.code, row.spec) : null;
    if (fuera.has(`${vendor.id}::${clave}`) && !reman) continue;
    // Las cifras de rendimiento se contrastan con las del dimensionador en cada peticion:
    // una que no coincide no se cita (ver `cifrasCotizador.proyectarFila`).
    const pareja = indice[vendor.code] ? indice[vendor.code].get(clave) : null;
    // La siembra ya relleno los huecos del texto; sin producto, se rellenan aqui con la misma
    // regla, para que un hueco nunca llegue a la pantalla.
    const texto = (product && product.specSummary) || cifras.rellenarSpec(row.spec, pareja || null, vendor.code).spec;
    const { spec, enRevision } = cifras.proyectarFila(texto, pareja, cifras.CONTRASTE_COTIZADOR[vendor.code]);
    const item = {
      vendor: vendor.name,
      color: vendor.colorHex,
      model: row.model,
      seg: row.seg,
      spec,
      elp: (product && product.priceDisplay) || row.elp,
      elpN: (product && product.priceNumeric != null) ? product.priceNumeric : row.elpN,
    };
    if (enRevision.length) item.enRevision = enRevision;
    if (reman) item.reman = reman;
    out.push(item);
  }
  return out;
}

// bomAsString: Cisco's OPTICS.bom is a bare string (esc(o.bom) in the page's markup);
// Huawei's is always an array, even when empty (bomTag(arr) calls arr.map on it).
async function dimensionadorOptics(vendorId, { bomAsString = false } = {}) {
  const categories = await OpticCategory.findAll({
    where: { vendorId }, include: [{ model: Optic }], order: [...ORDEN_CODIGO, [Optic, 'id', 'ASC']],
  });
  const optics = {};
  const opticLabel = {};
  for (const cat of categories) {
    optics[cat.code] = cat.Optics.map((o) => ({
      sku: o.sku,
      bom: bomAsString ? (o.bomCodes && o.bomCodes[0]) || '' : (o.bomCodes || []),
      d: o.description,
      price: o.priceNumeric, // null en Huawei/Cisco; sus paginas no lo leen
      ...(Array.isArray(o.reach) ? { alcance: o.reach } : {}),
    }));
    opticLabel[cat.code] = OPTIC_LABEL[cat.code] || cat.label;
  }
  return { optics, opticLabel };
}

async function toDimensionadorHuawei() {
  const vendorIds = await vendorIdMap();
  const vendorId = vendorIds.huawei;
  const { optics, opticLabel } = await dimensionadorOptics(vendorId);

  const parts = await Part.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const partsOut = {};
  for (const part of parts) partsOut[part.code] = { sku: part.sku, bom: null, d: part.description };

  const tiers = await SupportTier.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const hicare = {};
  for (const t of tiers) hicare[t.code] = { n: t.name, sla: t.sla, d: t.description };

  const products = await Product.findAll({
    order: [...ORDEN_PRODUCTO, [OpticCategory, 'id', 'ASC'], [Part, 'id', 'ASC']],
    where: { vendorId },
    include: [{ model: OpticCategory }, { model: Part }],
  });
  const models = products
    .filter((p) => p.specs && p.specs.cls)
    .map((p) => ({
      id: p.model,
      ...p.specs,
      optics: p.OpticCategories.map((c) => c.code),
      parts: p.Parts.map((pt) => pt.code),
    }));

  return { optics, opticLabel, parts: partsOut, models, hicare };
}

async function toDimensionadorCisco() {
  const vendorIds = await vendorIdMap();
  const vendorId = vendorIds.cisco;
  const { optics, opticLabel } = await dimensionadorOptics(vendorId, { bomAsString: true });

  const parts = await Part.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const partsDesc = {};
  for (const part of parts) partsDesc[part.code] = part.description;

  const tiers = await SupportTier.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const smartnet = {};
  for (const t of tiers) smartnet[t.code] = { n: t.name, sla: t.sla, d: t.description };

  const bundles = await LicenseBundle.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const dnaDesc = {};
  for (const b of bundles) dnaDesc[b.code] = b.description;

  const products = await Product.findAll({
    order: [...ORDEN_PRODUCTO, [OpticCategory, 'id', 'ASC'], [Part, 'id', 'ASC']],
    where: { vendorId },
    include: [{ model: OpticCategory }, { model: Part }],
  });
  const models = products
    .filter((p) => p.specs && p.specs.ser && p.specs.fam)
    .map((p) => ({
      id: p.model,
      ...p.specs,
      optics: p.OpticCategories.map((c) => c.code),
      parts: p.Parts.map((pt) => pt.code),
    }));

  // Licencias y módulos de la G2, módulos de los Catalyst 8300/8200 y Cisco Secure Access: datos
  // planos de sus guías de pedido, que no viven en tablas (la referencia de cada licencia G2 sale de la clase del equipo,
  // `clase` en sus specs).
  return { optics, opticLabel, partsDesc, smartnet, dnaDesc, models,
    licenciasG2: ciscoData.LICENCIAS_G2, licenciasDna: ciscoData.LICENCIAS_DNA, modulosG2: ciscoData.MODULOS_G2, modulosC8k: ciscoData.MODULOS_C8K,
    secureAccess: ciscoData.SECURE_ACCESS, secureFirewall: ciscoData.SECURE_FIREWALL, celular: ciscoData.CELULAR,
    controladoresSdwan: ciscoData.CONTROLADORES_SDWAN };
}

async function toDimensionadorFortinet() {
  const vendorIds = await vendorIdMap();
  const vendorId = vendorIds.fortinet;

  // El nombre y la descripcion salen de la base (se siembran ahi); el CONTENIDO ESTRUCTURADO
  // del bundle sale de legacyData, con el precedente de `toFuentes` y `referencias.js`.
  // Meterlo en la base obligaria a una columna nueva y a una migracion para un dato que no
  // se consulta ni se filtra: solo lo leen las reglas comerciales, y ahi tiene que llegar
  // COMO ESTA ESCRITO, porque de `incluye` cuelgan el bundle minimo (AT-03), el soporte que
  // no se duplica (AT-04) y el FortiConverter que no se cotiza dos veces (AT-05).
  const bundles = await LicenseBundle.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const bundlesOut = {};
  for (const b of bundles) {
    const extra = fortinetData.BUNDLES[b.code] || {};
    bundlesOut[b.code] = { n: b.name, svcs: b.description,
      incluye: extra.incluye || [], nivel: extra.nivel || 0 };
  }

  const tiers = await SupportTier.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const care = {};
  for (const t of tiers) care[t.code] = { n: t.name, sla: t.sla };

  const products = await Product.findAll({ order: ORDEN_PRODUCTO, where: { vendorId } });
  const models = products
    .filter((p) => p.specs && p.specs.seg && p.category === 'firewall')
    // elpN habilita el total del BOM: sin el precio numerico la pagina solo puede
    // mostrar la cadena "~ $4,792" y no sumar hardware + licencias + soporte.
    // `eol` con la regla comun (2026-10-29): un `eolAnnounced` con el ultimo pedido vencido es
    // fuera de venta para el motor y la pagina, que solo leen `eol`/`hwSku`. Sin esto el 1000F
    // (ultimo pedido 13-oct-2026, con SKU en la lista firmada) seguiria recomendandose en compra
    // nueva, y el 60F lo haria despues del 13-ene-2027.
    .map((p) => ({
      id: p.model, ...p.specs, eol: fueraDeVenta(p.eol, p.specs),
      elp: p.priceDisplay, elpN: p.priceNumeric,
    }));

  const datos = {
    models, bundles: bundlesOut, care,
    // Reglas comerciales y de formulario como DATOS, no como listas repetidas en la pagina:
    // el catalogo de funciones de seguridad con su servicio FortiGuard y su piso de capa,
    // los servicios avanzados de SD-WAN (que existen porque la funcion base NO se licencia)
    // y la equivalencia termino -> sufijo real de SKU, que es lo que convierte un `-DD` de
    // patron en una linea pedible.
    funciones: fortinetData.FUNCIONES,
    serviciosSdwan: fortinetData.SERVICIOS_SDWAN,
    // Tablas de SKU de FortiClient EMS (packs) y FortiSASE (bandas de usuarios), de sus
    // Ordering Guides: las lee la regla comercial para emitir el SKU exacto.
    ems: fortinetData.EMS_LICENCIAS,
    sase: fortinetData.SASE_USUARIOS,
    terminos: fortinetData.TERMINOS,
    // Compatibilidad FortiOS x funcion x modelo (hallazgo P0 F02 del 23-sep), con la fuente
    // de cada regla. La lee el mismo motor en la pagina y en /api/v1/fortinet/evaluations.
    fortios: fortinetData.FORTIOS,
    // FortiExtender (2026-11-04): el enlace 4G/5G fuera del FortiGate, de su ficha. No son
    // filas de Product: no se dimensionan como firewall, solo los elige el motor.
    extenders: fortinetData.FORTIEXTENDER,
  };
  /* VERSION DEL CATALOGO, derivada del CONTENIDO y no de una fecha escrita a mano. Es lo que
     el navegador envia al pedir una salida comercial: si el servidor tiene otro catalogo
     -otro despliegue, una propuesta aplicada en local- lo dice en vez de confirmar un
     resultado calculado sobre cifras que ya no son las vigentes. Una fecha escrita a mano se
     olvida de cambiar; un hash del contenido no puede. */
  datos.datasetVersion = `fortinet@${MOTOR_FORTINET.sha256(MOTOR_FORTINET.canon(datos)).slice(0, 16)}`;
  return datos;
}

// MikroTik: ademas de modelos/opticas/soporte devuelve las constantes de dimensionamiento
// (RAM por feed BGP, topes de licencia) para que la pagina no las duplique — mikrotik.js es
// la unica fuente de verdad de la politica de sizing. Desde el 2026-10-13 cada modelo trae su
// matriz oficial de pruebas (`pruebas`) y el motor elige la celda; ya no hay factor FastTrack.
async function toDimensionadorMikrotik() {
  const vendorIds = await vendorIdMap();
  const vendorId = vendorIds.mikrotik;
  const { optics, opticLabel } = await dimensionadorOptics(vendorId);

  const tiers = await SupportTier.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const support = {};
  for (const t of tiers) support[t.code] = { n: t.name, sla: t.sla, d: t.description };

  const products = await Product.findAll({
    order: [...ORDEN_PRODUCTO, [OpticCategory, 'id', 'ASC']],
    where: { vendorId },
    include: [{ model: OpticCategory }],
  });
  const models = products
    .filter((p) => p.category === 'router' && p.specs && p.specs.ram !== undefined)
    .map((p) => ({
      id: p.model,
      ...specWithoutGroup(p.specs),
      optics: p.OpticCategories.map((c) => c.code),
      eol: p.eol,
      elp: p.priceDisplay,
      elpN: p.priceNumeric,
    }));

  const accessPoints = products
    .filter((p) => p.category === 'ap')
    .map((p) => ({
      sku: p.model,
      hwModel: p.specs && p.specs.hwModel,
      poeDraw: p.specs && p.specs.poeDraw,
      poeIn: p.specs && p.specs.poeIn,
      poeV: p.specs && p.specs.poeV,
      d: p.specSummary,
      price: p.priceNumeric,
    }));

  return {
    models,
    optics,
    opticLabel,
    accessPoints,
    support,
    sizing: {
      licenseLevels: mikrotikData.LICENSE_LEVELS,
      bgpRam: mikrotikData.BGP_RAM,
      // Matriz oficial de modulos: con ella el motor elige el modulo de cada enlace WAN.
      compatibilidad: mikrotikData.COMPATIBILIDAD,
      notasCompat: mikrotikData.NOTAS_COMPAT,
    },
  };
}

// Juniper: modelos SRX (firewall, por capa de inspeccion) y SSR (SD-WAN, una sola cifra)
// separados a proposito. Mezclarlos en una lista invitaria a comparar por Mbps dos productos
// que resuelven cosas distintas — el mismo error que se corrigio en el dimensionador de
// Cisco con el selector de plataforma.
async function toDimensionadorJuniper() {
  const vendorIds = await vendorIdMap();
  const vendorId = vendorIds.juniper;

  const bundles = await LicenseBundle.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const bundlesOut = {};
  for (const b of bundles) bundlesOut[b.code] = { n: b.name, svcs: b.description };

  const tiers = await SupportTier.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const care = {};
  for (const t of tiers) care[t.code] = { n: t.name, sla: t.sla };

  const products = await Product.findAll({ order: ORDEN_PRODUCTO, where: { vendorId } });
  const deSpecs = (p) => ({
    id: p.model, ...p.specs, eol: p.eol, elp: p.priceDisplay, elpN: p.priceNumeric,
  });
  // `fwImix` distingue una fila del catalogo del dimensionador de una fila que solo viene
  // del listado del portal: sin ese campo el modelo no se puede dimensionar.
  const models = products
    .filter((p) => p.category === 'firewall' && p.specs && p.specs.fw != null)
    .map(deSpecs);
  const sdwan = products
    .filter((p) => p.category === 'sdwan' && p.specs && p.specs.cap != null)
    .map(deSpecs);

  return { models, sdwan, bundles: bundlesOut, care };
}

// Aruba: misma forma que Fortinet (modelos + bundles + soporte) mas lo que en EdgeConnect
// no depende del modelo sino del sitio — los tiers de ancho de banda de la suscripcion, el
// pool de Boost y el overhead de Path Conditioning. Van en `sizing` para que aruba.js siga
// siendo la unica fuente de la politica de dimensionamiento, igual que en MikroTik.
async function toDimensionadorAruba() {
  const vendorIds = await vendorIdMap();
  const vendorId = vendorIds.aruba;
  const { optics, opticLabel } = await dimensionadorOptics(vendorId);

  const bundles = await LicenseBundle.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const bundlesOut = {};
  for (const b of bundles) bundlesOut[b.code] = { n: b.name, svcs: b.description };

  const tiers = await SupportTier.findAll({ where: { vendorId }, order: ORDEN_CODIGO });
  const care = {};
  for (const t of tiers) care[t.code] = { n: t.name, sla: t.sla, d: t.description };

  const locales = datasheetsLocales();
  const rutaLocal = (file) => (file && locales.has(file) ? `/datasheets/${file}` : null);

  const products = await Product.findAll({
    order: [...ORDEN_PRODUCTO, [OpticCategory, 'id', 'ASC']], where: { vendorId }, include: [{ model: OpticCategory }],
  });
  const models = products
    .filter((p) => p.specs && p.specs.fam && ['sdwan', 'gateway'].includes(p.category))
    .map((p) => ({
      id: p.model, ...specWithoutGroup(p.specs), eol: p.eol,
      elp: p.priceDisplay, elpN: p.priceNumeric,
      dsLocal: rutaLocal(p.specs && p.specs.dsFile),
      optics: p.OpticCategories.map((c) => c.code),
    }));

  // Cada documento lleva su copia local cuando esta descargada; la pagina prefiere esa y
  // cae a la URL oficial si falta.
  const datasheets = {};
  for (const [clave, d] of Object.entries(arubaData.DATASHEETS)) {
    datasheets[clave] = { ...d, local: rutaLocal(d.file) };
  }

  return {
    models,
    optics,
    opticLabel,
    bundles: bundlesOut,
    care,
    careSkus: arubaData.CARE_SKU,
    licenses: arubaData.LICENSES,
    licensesHa: arubaData.LICENSES_HA,
    software: arubaData.SOFTWARE,
    centralTiers: arubaData.CENTRAL_TIERS,
    // SKU de Central por serie de gateway (A3, 2026-09-24): sin precio, el precio lo pone la
    // lista cargada cuando lo trae.
    centralPorSerie: arubaData.CENTRAL_POR_SERIE || {},
    datasheets,
    sizing: {
      bwTiers: arubaData.BW_TIERS,
      boost: arubaData.BOOST,
      fec: arubaData.FEC_OVERHEAD,
    },
    osMatrix: arubaData.OS_MATRIX || null,
    accessories: arubaData.ARUBA_ACCESSORY_CATALOG || {},
    accessoryCompat: arubaData.ACCESSORY_COMPAT || {},
    // SSE va siempre en «consultar» (precio null: la lista vigente no lo trae) y
    // microbranch son los umbrales del aviso de sede pequeña (2026-09-13).
    sse: arubaData.ARUBA_SSE,
    microbranch: arubaData.MICROBRANCH_UMBRALES,
    // DTD sí está en la lista vigente (2026-09-14, pendiente #31): escalera plana por
    // appliance, modalidad × término — ver DTD_LICENSES en aruba.js.
    dtd: arubaData.DTD_LICENSES,
  };
}

// Nokia: fabric de datacenter (7220 IXR). Distinto de los otros seis — no hay un solo
// "modelo elegido", el dimensionador arma un diseño con un LEAF y un SPINE y sus cantidades,
// así que aquí solo se entrega el catálogo de modelos con sus puertos estructurados; el
// motor de sizing (leafsNecesarios/spineNecesario) vive en public/js/dimensionador-nokia-7220ixr.js,
// igual que las otras páginas calculan del lado del cliente sobre el catálogo servido.
async function toDimensionadorNokia() {
  const vendorIds = await vendorIdMap();
  const vendorId = vendorIds.nokia;

  const products = await Product.findAll({ order: ORDEN_PRODUCTO, where: { vendorId, category: 'switch_fabric' } });
  const models = products
    .filter((p) => p.specs && Array.isArray(p.specs.puertos))
    .map((p) => ({
      id: p.model, ...p.specs, eol: p.eol, elp: p.priceDisplay, elpN: p.priceNumeric,
    }));

  return { models };
}

// Nokia fase 2: los 14 que NO son fabric. Aqui si hay "un modelo elegido", asi que la pagina
// usa `js/ficha.js` como los otros cinco dimensionadores. Se entregan tambien las familias,
// porque la plataforma se acota antes que el caudal (misma regla que Cisco).
async function toDimensionadorNokiaRouter() {
  const vendorIds = await vendorIdMap();
  const products = await Product.findAll({
    order: ORDEN_PRODUCTO,
    where: { vendorId: vendorIds.nokia, category: 'router_core' },
  });
  const models = products
    .filter((p) => p.specs && typeof p.specs.cap === 'number')
    .map((p) => ({
      id: p.model, ...p.specs, eol: p.eol, elp: p.priceDisplay, elpN: p.priceNumeric,
    }))
    .sort((a, b) => a.cap - b.cap);

  return { models, plataformas: nokiaData.PLATAFORMAS };
}

// guia-diseno-interactiva.html EQ shape: {role: [{v,color,model,spec,alt,elp}, ...]}
// La guia RECOMIENDA, asi que aplica la misma regla de fin de venta que el portal y el cotizador
// (2026-10-02): hasta ese dia recomendaba el SRX 1500 y el SRX 4100 (ultimo pedido el
// 2026-04-15) y el EC-XL. El aviso vive en la fila del dimensionador («SRX1500») y la guia
// apunta a la del portal («SRX 1500»), asi que se casan con la misma normalizacion.
async function toGuiaRoles() {
  const recs = await RoleRecommendation.findAll({
    include: [{ model: Product, include: [{ model: Vendor }] }],
    order: [['id', 'ASC']],
  });
  const fuera = clavesFueraDeVenta(await Product.findAll({ order: ORDEN_PRODUCTO }));
  const indice = cifras.indiceDimensionador();
  const result = {};
  for (const r of recs) {
    if (fuera.has(`${r.Product.vendorId}::${cifras.normalizarModelo(r.Product.model)}`)) continue;
    if (!result[r.role]) result[r.role] = [];
    // La misma regla que el cotizador, en la ficha y en la alternativa: una cifra que el
    // dimensionador contradice no se cita, y una alternativa fuera de venta no se recomienda.
    // La alternativa que nombra un equipo del dimensionador no trae su cifra escrita: la pone
    // el dimensionador en su hueco (ver `cifrasCotizador.proyectarGuia`).
    const vendor = r.Product.Vendor.code;
    const porNombre = indice[vendor] || null;
    const g = cifras.proyectarGuia(
      { spec: r.Product.specSummary || '', alt: r.altText || '' },
      {
        vendor,
        porNombre,
        pareja: porNombre ? porNombre.get(cifras.normalizarModelo(r.Product.model)) : null,
        fuera: (m) => fuera.has(`${r.Product.vendorId}::${cifras.normalizarModelo(m.id)}`),
      },
    );
    const item = {
      v: r.Product.Vendor.name,
      color: r.Product.Vendor.colorHex,
      model: r.Product.model,
      spec: g.spec,
      alt: g.alt,
      elp: r.Product.priceDisplay || 'Consultar',
    };
    if (g.enRevision.length) item.enRevision = g.enRevision;
    if (g.altRetirada) item.altRetirada = g.altRetirada;
    // La cifra de la alternativa la puso el dimensionador: dice de que equipo y de que campo.
    if (g.altCifra) item.altCifra = g.altCifra;
    // Un equipo que solo vive en la guia (la siembra lo crea con categoria 'other') trae cifras
    // que ninguna pantalla puede contrastar, y la guia lo dice junto a ellas.
    if (r.Product.category === 'other') item.soloGuia = true;
    result[r.role].push(item);
  }
  return result;
}

/* VERSION DEL CATALOGO de cualquier dimensionador (auditoria 2026-11-09, fase 1): un hash del
   CONTENIDO que sirve la ruta, con la misma forma que el de Fortinet (`<fabricante>@<16 hex>`).
   Sin ella, dos propuestas calculadas con catalogos distintos eran indistinguibles en el BOM.
   Usa el mismo canon y el mismo SHA-256 que el motor de Fortinet, que no dependen del orden de
   las claves. Si la proyeccion ya trae su version (Fortinet), se respeta. */
function versionDeCatalogo(vendor, datos) {
  if (datos && datos.datasetVersion) return datos.datasetVersion;
  return `${vendor}@${MOTOR_FORTINET.sha256(MOTOR_FORTINET.canon(datos)).slice(0, 16)}`;
}

const PROYECCIONES = {
  usarModelos,
  versionDeCatalogo,
  toDimensionadorNokiaRouter,
  getVendorsList,
  toIndexPR,
  toFuentes,
  respaldoCicloVida,
  toCotizadorCatalog,
  fueraDeVenta,
  toDimensionadorHuawei,
  toDimensionadorCisco,
  toDimensionadorFortinet,
  toDimensionadorJuniper,
  toDimensionadorMikrotik,
  toDimensionadorAruba,
  toDimensionadorNokia,
  toGuiaRoles,
};

// Las asincronas esperan al catalogo del proceso; las puras (versionDeCatalogo, fueraDeVenta…) no.
module.exports = Object.fromEntries(Object.entries(PROYECCIONES).map(([nombre, fn]) => [nombre,
  fn.constructor.name === 'AsyncFunction' ? async (...args) => { await catalogoDelProceso.listo(); return fn(...args); } : fn]));
