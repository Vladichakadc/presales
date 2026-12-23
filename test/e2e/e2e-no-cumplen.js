'use strict';
/* Los equipos que no cumplen se pueden abrir en los siete dimensionadores (2026-12-23, mejora
   propuesta al cerrar el PR #231). Recorre TODOS los del grupo «No cumplen este escenario» de cada
   página: la ficha dice qué les falta, ninguna cifra sale rota (se abren fichas que antes no se
   abrían nunca) y el BOM del equipo corto lleva el aviso. En Aruba, cuyo selector propio ya lista el
   catálogo entero, lo mismo desde ese selector. */
const { cargarPlaywright, BASE, abrirSesion, asentar, trasNavegar, contador } = require('./ayuda');

const wan = encodeURIComponent(JSON.stringify([{ tipo: 'inet', medio: 'RJ45', down: 200, up: 200, rol: 'activo' }]));
// `bom: false`: en Fortinet la lista de materiales sigue con el validado y la cotización se bloquea.
const PAGINAS = [
  ['Huawei', 'dimensionador-huawei-netengine.html?bw=300'],
  ['Cisco', 'dimensionador-cisco-catalyst8k.html?bw=2000'],
  ['Cisco Meraki', 'dimensionador-cisco-catalyst8k.html?bw=1000&plataforma=meraki'],
  ['Cisco con PQC', 'dimensionador-cisco-catalyst8k.html?bw=500&reqPqc=mlkem'],
  ['MikroTik', 'dimensionador-mikrotik-routeros.html?bw=2000'],
  ['Juniper SRX', 'dimensionador-juniper-srx.html?bw=1000'],
  ['Juniper SRX con Threat Prevention, túnel y sesiones', 'dimensionador-juniper-srx.html?bw=1000&capaSeg=atp&chkVpn=1&users=6000&sesUser=60'],
  ['Juniper SSR', 'dimensionador-juniper-srx.html?bw=1000&platSeg=ssr'],
  ['Nokia 7750', 'dimensionador-nokia-7750sr.html?bw=4&unit=1000&portQty=12&portVel=100'],
  ['Fortinet', 'dimensionador-fortinet-fortigate.html?bw=2000', { bom: false }],
  ['Fortinet con SSL y HA', 'dimensionador-fortinet-fortigate.html?bw=2000&chkSsl=1&users=3000', { bom: false }],
  ['Aruba', `dimensionador-aruba-edgeconnect.html?users=120&perUser=2&wanLinksData=${wan}`, { selector: '#pickModel' }],
];
const ROTO = /\bNaN\b|\bInfinity\b|\bundefined\b|\[object |\bnull\b|holgura -/;

(async () => {
  const { chromium } = cargarPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const errores = [];
  page.on('pageerror', (e) => errores.push(e.message));
  const t = contador();
  await abrirSesion(page);
  for (const [n, ruta, o = {}] of PAGINAS) {
    errores.length = 0;
    await trasNavegar(page, () => page.goto(`${BASE}/${ruta}`, { waitUntil: 'domcontentloaded' }), { selector: o.selector || '#verdict-sel' });
    await asentar(page);
    const sel = o.selector || '#verdict-sel';
    const inicial = await page.evaluate(() => globalThis.FICHA.elegido('verdict'));
    const ids = await page.evaluate((s) => (s === '#verdict-sel'
      ? [...globalThis.document.querySelectorAll('.optg-nocumple option')].map((x) => x.value)
      : [...globalThis.document.querySelectorAll(`${s} option`)].map((x) => x.value).filter((id) => globalThis.FICHA.noCumple('verdict', id))), sel);
    t.ok(ids.length > 0 && !ids.includes(inicial), `${n}: ${ids.length} que no cumplen, y el recomendado (${inicial}) no es uno de ellos`);
    const mal = [];
    for (const id of ids) {
      await page.selectOption(sel, id);
      await asentar(page);
      const r = await page.evaluate(() => {
        const d = globalThis.document;
        const bom = d.querySelector('#bomBody') || d.querySelector('#bomTabla') || d.querySelector('#pane-bom');
        const x = (s) => (d.querySelector(s) || {}).textContent || '';
        return { elegido: globalThis.FICHA.elegido('verdict'), aviso: x('.ficha-nocumple'), corto: x('.bom-nocumple'),
          texto: [x('#verdict'), x('#sizingBox'), bom ? bom.textContent : ''].join('\n') };
      });
      const roto = r.texto.match(ROTO);
      if (o.bom === false && !/la cotización queda bloqueada/.test(r.texto)) mal.push(`${id}: no dice que la cotización queda bloqueada`);
      if (r.elegido !== id) mal.push(`${id}: la ficha quedó en ${r.elegido}`);
      else if (!/No cumple este escenario: .{8,}/.test(r.aviso)) mal.push(`${id}: sin motivo («${r.aviso}»)`);
      else if (o.bom !== false && !r.corto.includes(id)) mal.push(`${id}: el BOM no avisa («${r.corto}»)`);
      else if (roto) mal.push(`${id}: cifra rota «${r.texto.slice(Math.max(0, roto.index - 50), roto.index + 30).replace(/\s+/g, ' ')}»`);
    }
    t.ok(!mal.length, `${n}: cada uno abre su ficha con su motivo y el BOM lo avisa${mal.length ? ` — ${mal.slice(0, 5).join(' | ')}` : ''}`);
    t.ok(!errores.length, `${n}: sin errores de JavaScript${errores.length ? ` — ${errores[0]}` : ''}`);
    if (await page.locator('#verdict-volver').first().isVisible()) await page.click('#verdict-volver');
    await asentar(page);
    const fin = await page.evaluate(() => [globalThis.FICHA.elegido('verdict'), !!globalThis.document.querySelector('.ficha-nocumple, .bom-nocumple')]);
    t.ok(fin[0] === inicial && !fin[1], `${n}: «Volver al recomendado» deja ${inicial} sin avisos (${fin.join(', ')})`);
  }
  await browser.close();
  process.exit(t.resumen('e2e-no-cumplen'));
})().catch((e) => { console.error('ERROR E2E:', e.message); process.exit(2); });
