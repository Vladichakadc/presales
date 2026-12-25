'use strict';
/* CASO: el dimensionador Huawei pasa a un motor unico sin mover lo que no debe moverse
 * (revision de arquitectura del 2026-09-29, etapa H1 de `docs/revision-huawei-2026-09-29.md`).
 *
 * LINEA BASE: seis escenarios que NINGUNA de las correcciones H-01..H-06 toca a proposito —
 * sin funcion activa que fije un piso de capa, sin slicing ni nodo de nucleo, sin LAN minimos.
 * Reproducen render() de f2a939d con `HuaweiMotor.evaluar(..., {legado:true})`. Lo que la
 * revision SI cambia (SD-WAN con perfil `fwd`, hubs con `lan: null`) se prueba en
 * `test/huawei-motor.test.js`, donde el cambio es la afirmacion; aqui lo que se afirma es que
 * el resto sigue igual, y de paso es el primer caso que CONDUCE esta pantalla, que figuraba
 * «sin conducir» en la cobertura del contraste.
 *
 * ETAPA H3 (2026-09-30): dos escenarios de la linea base original —2 y 6 Gbps de reenvio sin
 * SD-WAN— salieron de ella A PROPOSITO. Medidos en f2a939d daban 21 y 17 candidatos porque la
 * serie AR y la de transporte competian en la misma lista; con la plataforma elegida antes que
 * el caudal eso es justo lo que ya no pasa. Se conservan como afirmaciones del cambio en
 * `extra()`: mismo recomendado en la plataforma AR, y la respuesta de NE8000 y A800 E aparte.
 */
const BASE_LINEA = [
  { n: '500 Mbps SD-WAN típico', bw: 500, perfil: 'typ', sdwan: true, poe: false, wifi: false, wan: false,
    recomendado: 'AR6710-L14T2X4', need: '1.3 Gbps', nCandidatos: 5 },
  { n: '450 Mbps con PoE y Wi-Fi', bw: 450, perfil: 'fwd', sdwan: false, poe: true, wifi: true, wan: false,
    recomendado: 'AR651W-8P', need: '1.2 Gbps', nCandidatos: 1 },
  { n: '300 Mbps IPsec sin SD-WAN', bw: 300, perfil: 'ipsec', sdwan: false, poe: false, wifi: false, wan: false,
    recomendado: 'AR5710-S8T2S', need: '780 Mbps', nCandidatos: 42 },  // 21 hasta el 2026-10-12: +9 AR5710-H, +AR5710I-RU, +2 AR6000; 33 hasta el 2026-10-14: +3 AR502H-V2; 36 hasta el 2026-12-15: +AR651W, AR651EW, AR657W y +3 AR5710-SE del portafolio Claro
  { n: '300 Mbps con 4G/5G integrado', bw: 300, perfil: 'fwd', sdwan: false, poe: false, wifi: false, wan: true,
    recomendado: 'AR5710-S8T2X-LTE4EA', need: '780 Mbps', nCandidatos: 14 },  // 12 hasta el 2026-12-15: +AR5710-S8TWDSE-LTE4EA y +AR5710-S8P1XDSE-2LTE4EA del portafolio Claro; 4 hasta el 2026-10-12: +4 AR5710-H con celular y +AR5710I-RU; 9 hasta el 2026-10-14: +3 AR502H-V2 (empatan en reenvío y van detrás por ser industriales)
];

module.exports = {
  medidoEn: { commit: 'f2a939d', fecha: '2026-09-29' },
  nombre: 'Huawei — el motor unico no mueve lo que las correcciones no tocan',
  pagina: 'dimensionador-huawei-netengine.html',
  claves: ['recomendado', 'need', 'nCandidatos'],
  baseLinea: BASE_LINEA,

  async preparar(p, e, { pausa }) {
    await p.click('#platSeg button[data-v="ar"]');
    await p.fill('#bw', String(e.bw));
    await p.selectOption('#profile', e.perfil);
    for (const [id, on] of [['#sSdwan', e.sdwan], ['#rPoe', e.poe], ['#rWifi', e.wifi], ['#rWan', e.wan]]) {
      if (on) await p.check(id); else await p.uncheck(id);
    }
    await p.dispatchEvent('#bw', 'input');
    await pausa(p, 500);
  },

  async leer(p) {
    const sel = await p.$('#verdict-sel');
    return {
      recomendado: sel ? await sel.evaluate((e) => e.value) : '(sin candidato)',
      nCandidatos: sel ? await sel.evaluate((e) => [...e.options].filter((o) => !o.closest('.optg-nocumple')).length) : 0,
      need: await p.$eval('#needLbl', (e) => e.textContent.replace(/^Requiere\s*/, '')),
    };
  },

  // Lo que la revision SI corrige, conducido en pantalla (H-01 y H-08). Aqui el cambio ES la
  // afirmacion; el resto del caso prueba que nada mas se movio.
  async extra(p, { base, pausa }) {
    const out = [];
    // H3: la plataforma se elige antes que el caudal. 2 Gbps de reenvio sin SD-WAN: en la linea
    // base (f2a939d) salia AR6710-H4T4X2Y7 entre 21 candidatos que mezclaban AR y NetEngine.
    const plat = async (v, bw) => {
      await p.goto(`${base}/dimensionador-huawei-netengine.html?bw=${bw}&profile=fwd&sSdwan=0&platSeg=${v}`, { waitUntil: 'domcontentloaded' });
      await pausa(p, 1600);
      return {
        rec: await p.$eval('#verdict-sel', (e) => e.value).catch(() => null),
        opciones: await p.$eval('#verdict-sel', (e) => [...e.options].filter((o) => !o.closest('.optg-nocumple')).map((o) => o.value)).catch(() => []),
      };
    };
    const ar2 = await plat('ar', 2000);
    out.push({ n: 'H3 · 2 Gbps de reenvío en plataforma AR: mismo recomendado que la línea base, y solo compiten AR',
      ok: ar2.rec === 'AR6710-H4T4X2Y7' && ar2.opciones.length > 0 && ar2.opciones.every((v) => /^AR/.test(v)),
      detalle: `${ar2.rec}; ${ar2.opciones.length} candidatos, ${ar2.opciones.filter((v) => !/^AR/.test(v)).length} de otra familia` });
    const ar6 = await plat('ar', 6000);
    out.push({ n: 'H3 · 6 Gbps de reenvío en plataforma AR: mismo recomendado que la línea base',
      ok: ar6.rec === 'AR8140-12G10XG' && ar6.opciones.every((v) => /^AR/.test(v)), detalle: `${ar6.rec}; ${ar6.opciones.length} candidatos` });
    const ne2 = await plat('ne8000', 2000);
    out.push({ n: 'H3 · la misma demanda en NE8000 se responde con un NE8000, no con un AR',
      ok: !!ne2.rec && /^NE8000/.test(ne2.rec) && ne2.opciones.every((v) => /^NE8000/.test(v)), detalle: `${ne2.rec}; ${ne2.opciones.length} candidatos` });
    // Un enlace viejo con modeSeg=core aterriza en NE8000, no en la serie AR.
    await p.goto(`${base}/dimensionador-huawei-netengine.html?bw=5000&modeSeg=core`, { waitUntil: 'domcontentloaded' });
    await pausa(p, 1600);
    const platCore = await p.$eval('#platSeg [aria-pressed="true"]', (e) => e.dataset.v).catch(() => null);
    const recCore = await p.$eval('#verdict-sel', (e) => e.value).catch(() => null);
    out.push({ n: 'H3 · un enlace viejo con «nodo de núcleo» se traduce a la plataforma NE8000',
      ok: platCore === 'ne8000' && /^NE8000/.test(recCore || ''), detalle: `plataforma ${platCore}; ${recCore}` });

    await p.goto(`${base}/dimensionador-huawei-netengine.html`, { waitUntil: 'domcontentloaded' });
    await pausa(p, 1400);
    await p.fill('#bw', '500');
    await p.selectOption('#profile', 'fwd');
    await p.check('#sSdwan');
    await p.dispatchEvent('#bw', 'input');
    await pausa(p, 600);
    const rec = await p.$eval('#verdict-sel', (e) => e.value).catch(() => null);
    const aviso = await p.$eval('#avisosMotor', (e) => e.textContent).catch(() => '');
    out.push({ n: 'H-01 · SD-WAN marcado con perfil de reenvío ya no dimensiona contra el reenvío',
      ok: rec && rec !== 'AR5710-S8T2S' && /sube de/.test(aviso),
      detalle: `recomendado ${rec}; aviso: ${aviso ? 'presente' : 'ausente'}` });

    await p.fill('#bw', '450');
    await p.uncheck('#sSdwan');
    await p.check('#rPoe'); await p.check('#rWifi');
    await p.dispatchEvent('#bw', 'input');
    await pausa(p, 600);
    await p.click('.tabs button[data-tab="bom"]');
    await pausa(p, 400);
    const bom = await p.$eval('#bomTabla', (e) => e.textContent).catch(() => '');
    const pick = await p.$eval('#pickModel', (e) => e.value).catch(() => null);
    out.push({ n: 'H-08 · la licencia de rendimiento que exige el cálculo llega al BOM',
      ok: pick === 'AR651W-8P' && /rendimiento/i.test(bom),
      detalle: `equipo ${pick}; línea de rendimiento ${/rendimiento/i.test(bom) ? 'presente' : 'AUSENTE'}` });

    await p.goto(`${base}/dimensionador-huawei-netengine.html`, { waitUntil: 'domcontentloaded' });
    await pausa(p, 1400);
    await p.click('#modeSeg button[data-v="agg"]');
    await p.fill('#bw', '50');
    await p.fill('#sites', '100');
    await p.dispatchEvent('#sites', 'input');
    await pausa(p, 600);
    const hub = await p.$eval('#avisosMotor', (e) => e.textContent).catch(() => '');
    const recHub = await p.$eval('#verdict-sel', (e) => e.value).catch(() => null);
    out.push({ n: 'H-11 · un hub de 100 sedes declara los 100 túneles y que falta el tope, sin apartar a nadie',
      ok: /100 túneles IPsec/.test(hub) && /no publica el tope de túneles/.test(hub) && /Info-Finder/.test(hub) && /pide el tope a Huawei/.test(hub) && recHub === 'AR6710-H4T4X2Y7',
      detalle: `recomendado ${recHub}; aviso ${/100 túneles/.test(hub) ? 'presente' : 'AUSENTE'}` });

    await p.goto(`${base}/dimensionador-huawei-netengine.html`, { waitUntil: 'domcontentloaded' });
    await pausa(p, 1400);
    await p.fill('#bw', '500');
    await p.dispatchEvent('#bw', 'input');
    await pausa(p, 500);
    await p.click('.tabs button[data-tab="bom"]');
    await pausa(p, 300);
    const sinHa = await p.$eval('#bomOut', (e) => e.value);
    await p.click('.tabs button[data-tab="calc"]');
    await p.check('#chkHa');
    await pausa(p, 600);
    await p.click('.tabs button[data-tab="bom"]');
    await pausa(p, 300);
    const conHa = await p.$eval('#bomOut', (e) => e.value);
    const cant = (t) => (t.match(/^\s+(\d+) x\s+AR\S+/m) || [])[1];
    const sns = (t) => (t.match(/^\s+\d+ x\s+SnS/gm) || []).length;
    out.push({ n: 'H-12 · la alta disponibilidad 1+1 cotiza dos equipos por sitio, al mismo modelo',
      ok: cant(sinHa) === '1' && cant(conHa) === '2',
      detalle: `sin HA x${cant(sinHa)}, con HA x${cant(conHa)}` });
    out.push({ n: 'BOM · SnS se cotiza una sola vez (antes salía como licencia y como soporte)',
      ok: sns(conHa) === 1, detalle: `${sns(conHa)} línea(s) de SnS` });

    // El enlace compartido repone la HA, y al enviar al cotizador viajan los dos equipos.
    await p.goto(`${base}/dimensionador-huawei-netengine.html?bw=450&profile=fwd&sSdwan=0&rPoe=1&rWifi=1&chkHa=1`, { waitUntil: 'domcontentloaded' });
    await pausa(p, 1800);
    const haRestaurada = await p.$eval('#chkHa', (e) => e.checked).catch(() => false);
    const equipoUrl = await p.$eval('#verdict-sel', (e) => e.value).catch(() => null);
    out.push({ n: 'H-12 · un enlace compartido repone la alta disponibilidad',
      ok: haRestaurada && equipoUrl === 'AR651W-8P', detalle: `chkHa ${haRestaurada}; equipo ${equipoUrl}` });
    await p.click('.tabs button[data-tab="bom"]');
    await pausa(p, 400);
    await Promise.all([
      p.waitForURL((u) => /cotizador/.test(u.pathname), { timeout: 10000 }).catch(() => {}),
      p.click('.btn-cotizador'),
    ]);
    await pausa(p, 1500);
    const fila = await p.$$eval('tr', (trs) => trs.filter((t) => /AR651W-8P/.test(t.textContent)).map((t) => t.innerText.replace(/\s+/g, ' ')));
    out.push({ n: 'H-12 · al enviar al cotizador con HA viajan dos equipos',
      ok: fila.length > 0 && /−\s*2\s*\+/.test(fila[0]), detalle: fila.length ? fila[0].slice(0, 110) : 'la fila del equipo no llegó al cotizador' });

    // H-13: capa comercial de bom.js. El plazo cambia el texto de las suscripciones y el perfil
    // multi-sede multiplica por sedes. Desde el 2026-10-20 (decisión del dueño: los «~ $» sin
    // documento pasan a «Consultar») ningún Huawei trae precio de referencia, así que el TCO
    // dice que no puede calcularse en vez de dar una cifra, y el consolidado multiplica la
    // cantidad y deja el precio «consultar». Hasta entonces el caso medía el TCO parcial con el
    // «~ $1,200» del AR651W-8P.
    await p.goto(`${base}/dimensionador-huawei-netengine.html?bw=450&profile=fwd&sSdwan=0&rPoe=1&rWifi=1&anios=3`, { waitUntil: 'domcontentloaded' });
    await pausa(p, 1800);
    await p.click('.tabs button[data-tab="bom"]');
    await pausa(p, 400);
    const tco = await p.$eval('#tcoFin', (e) => e.innerText.replace(/\s+/g, ' ')).catch(() => '');
    const bomTxt = await p.$eval('#bomOut', (e) => e.value);
    out.push({ n: 'H-13 · sin precio de referencia el TCO no se calcula: lo dice, no lo inventa',
      ok: /Sin precios suficientes para calcular el TCO/.test(tco) && !/\$\s?\d/.test(tco), detalle: tco.slice(0, 120) });
    out.push({ n: 'H-13 · un plazo de 3 años se ve como 36 meses en las suscripciones y el soporte',
      ok: /36 meses/.test(bomTxt) && !/12 meses/.test(bomTxt), detalle: /36 meses/.test(bomTxt) ? '36 meses presente' : 'sigue en 12 meses' });
    await p.fill('#nombrePerfil', 'Sucursal');
    await p.fill('#perfilSedes', '5');
    await p.click('#btnGuardarPerfil');
    await pausa(p, 300);
    await p.click('#btnConsolidar');
    await pausa(p, 400);
    const cons = await p.$eval('#consolidadoTabla', (e) => e.innerText.replace(/\s+/g, ' ')).catch(() => '');
    // Sin cifras del catalogo: el equipo sale 5 veces (una por sede) y sin precio inventado.
    const mc = cons.match(/AR651W-8P[^—$]*— 5 consultar/);
    out.push({ n: 'H-13 · el perfil multi-sede multiplica el equipo por sus sedes en el consolidado',
      ok: !!mc && !/AR651W-8P[^—]*— 5 \$/.test(cons), detalle: mc ? '5 x consultar' : cons.slice(0, 140) });

    // H-07: las opticas se declaran por enlace; el BOM ya no inventa una por familia.
    await p.goto(`${base}/dimensionador-huawei-netengine.html?bw=450&profile=fwd&sSdwan=0&rPoe=1&rWifi=1`, { waitUntil: 'domcontentloaded' });
    await pausa(p, 1800);
    await p.click('.tabs button[data-tab="bom"]');
    await pausa(p, 300);
    const sinOpt = await p.$eval('#bomOut', (e) => e.value);
    await p.click('#btnAddOptica');
    await pausa(p, 300);
    const skuElegido = await p.$eval('#opticasFilas [data-campo=sku]', (e) => e.value);
    await p.fill('#opticasFilas [data-campo=qty]', '3');
    await p.dispatchEvent('#opticasFilas [data-campo=qty]', 'change');
    await pausa(p, 300);
    const conOpt = await p.$eval('#bomOut', (e) => e.value);
    const linea = (t) => (t.match(/^\s+(\d+) x\s+\S.*?(?=\s{2,})/gm) || []).find((l) => l.includes(skuElegido));
    out.push({ n: 'H-07 · sin ópticas declaradas el BOM no pide ninguna',
      ok: !/Módulos ópticos|ÓPTICAS/i.test(sinOpt), detalle: /ÓPTICAS/i.test(sinOpt) ? 'aparece una sección de ópticas' : 'sin sección de ópticas' });
    out.push({ n: 'H-07 · una óptica declarada entra al BOM con su modelo y su cantidad por equipo',
      ok: !!skuElegido && /ÓPTICAS/i.test(conOpt) && /^\s+3 x\s/m.test(conOpt.split(/ÓPTICAS/i)[1] || '') && !!linea(conOpt),
      detalle: `${skuElegido}: ${linea(conOpt) || 'línea no encontrada'}` });
    // SUPUESTOS DE DISEÑO (2026-10-12). Se afirman las CIFRAS DE LA FORMULA, que no dependen del
    // catalogo: un cambio de la formula (o de un porcentaje por defecto) salta aqui y hay que
    // actualizarlo A PROPOSITO, con su motivo.
    const sup = async (query) => {
      await p.goto(`${base}/dimensionador-huawei-netengine.html?${query}`, { waitUntil: 'domcontentloaded' });
      await pausa(p, 1800);
      return {
        need: await p.$eval('#needLbl', (e) => e.textContent.replace(/^Requiere\s*/, '')).catch(() => null),
        avisos: await p.$eval('#avisosMotor', (e) => e.textContent).catch(() => ''),
        dist: await p.$eval('#distrib', (e) => (e.hidden ? '' : e.textContent.replace(/\s+/g, ' '))).catch(() => ''),
      };
    };
    const voip = await sup('bw=200&trafico=voip');
    out.push({ n: 'Supuestos · perfil VoIP: 200 Mbps × 2 × 1,3 ÷ (250/340) = 707 Mbps', ok: voip.need === '707 Mbps' && /supuesto de diseño/.test(voip.avisos), detalle: `necesidad ${voip.need}` });
    // UN SOLO TAMAÑO DE PAQUETE (2026-12-16): un enlace viejo con trama de 64 B y perfil IMIX llega
    // como perfil «64 bytes» y divide la necesidad como cualquier perfil corto.
    const trama = await sup('bw=200&frame=64');
    const traficoMigrado = await p.$eval('#trafico', (e) => e.value).catch(() => null);
    out.push({ n: 'Supuestos · enlace con trama de 64 B: perfil «64 bytes», 520 Mbps ÷ (64/340) = 2.8 Gbps',
      ok: traficoMigrado === 'p64' && trama.need === '2.8 Gbps' && !(await p.$('#frame')), detalle: `perfil ${traficoMigrado}, necesidad ${trama.need}` });
    // CIFRA AL TAMAÑO DEL PERFIL (2026-12-16, motor 1.3.0): la necesidad no cambia y el aviso dice con qué se compara.
    const dciTam = await sup('bw=300&trafico=dci');
    out.push({ n: 'Supuestos · perfil DCI: 780 Mbps sin factor, comparado con la cifra de la ficha a 1.400 o 512 bytes',
      ok: dciTam.need === '780 Mbps' && /Perfil de paquetes de 1400 bytes/.test(dciTam.avisos) && /Nunca se interpola/.test(dciTam.avisos), detalle: `necesidad ${dciTam.need}` });
    const fec = await sup('bw=300&fec=1');
    out.push({ n: 'Supuestos · A-FEC: 300 Mbps × 2 × 1,3 × 1,2 = 936 Mbps', ok: fec.need === '936 Mbps' && /A-FEC activo: \+20 %/.test(fec.avisos), detalle: `necesidad ${fec.need}` });
    const utm = await sup('bw=300&sUtm=1');
    out.push({ n: 'Supuestos · UTM: 780 Mbps × 1,45 = 1,1 Gbps, rotulado como supuesto y no como cifra de Huawei',
      ok: utm.need === '1.1 Gbps' && /\+45 %/.test(utm.avisos) && /no una cifra de Huawei/.test(utm.avisos), detalle: `necesidad ${utm.need}` });
    const dia = await sup('bw=200&sDia=1');
    out.push({ n: 'Supuestos · breakout 70/30: 400 Mbps físicos, 280 Mbps a Internet en claro',
      ok: /Internet en claro \(DIA\): 280 Mbps/.test(dia.dist) && /Local Internet Breakout/.test(dia.avisos), detalle: dia.dist.slice(0, 110) });
    const ngfw = await sup('bw=800&sUtm=1');
    out.push({ n: 'Supuestos · inspección por encima de 1 Gbps: recomienda un firewall HiSecEngine USG dedicado',
      ok: /HiSecEngine USG6000E\/USG6000F/.test(ngfw.avisos), detalle: /USG/.test(ngfw.avisos) ? 'recomendación presente' : 'AUSENTE' });
    return out;
  },
};
