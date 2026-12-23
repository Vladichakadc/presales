'use strict';
/* El AR611W se encuentra aunque no cumpla (2026-12-22, pedido del dueño: «no está en el dimensionador»).
   Con 50 Mbps no llega: tiene que estar en el desplegable, en su grupo, abrir su ficha con el motivo y
   llevar el BOM consigo, también al recargar el enlace y al cambiar el caudal. */
const { cargarPlaywright, BASE, abrirSesion, asentar, trasNavegar, contador } = require('./ayuda');

(async () => {
  const { chromium } = cargarPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage();
  const t = contador();
  const estado = () => page.evaluate(() => {
    const d = globalThis.document;
    return { sel: d.querySelector('#verdict-sel').value, bom: d.querySelector('#pickModel').value,
      aviso: (d.querySelector('.ficha-nocumple') || {}).textContent || '', ficha: d.querySelector('#verdict').textContent };
  });
  await abrirSesion(page);
  await trasNavegar(page, () => page.goto(`${BASE}/dimensionador-huawei-netengine.html?bw=50`, { waitUntil: 'domcontentloaded' }), { selector: '#verdict-sel' });
  await asentar(page);
  const r0 = await estado();
  t.ok(r0.sel !== 'AR611W' && !r0.aviso, 'recién abierta, el recomendado es otro y no lleva aviso');
  await page.selectOption('#verdict-sel', 'AR611W');
  await asentar(page);
  const r1 = await estado();
  t.ok(r1.sel === 'AR611W' && r1.bom === 'AR611W', 'elegido, la ficha y el BOM son del AR611W');
  t.ok(/No cumple este escenario: techo de 50 Mbps/.test(r1.aviso) && /866 Mbps/.test(r1.ficha), 'dice qué le falta y trae su ficha técnica');
  await trasNavegar(page, () => page.reload({ waitUntil: 'domcontentloaded' }), { selector: '#verdict-sel' });
  await asentar(page);
  const r2 = await estado();
  t.ok(r2.sel === 'AR611W' && r2.bom === 'AR611W', 'el enlace lo conserva');
  await page.fill('#bw', '10');
  await asentar(page);
  const r3 = await estado();
  t.ok(r3.sel === 'AR611W' && r3.bom === 'AR611W' && !r3.aviso, 'con 10 Mbps cumple: sigue elegido, sin aviso, y el BOM con él');
  await page.click('#verdict-volver');
  await asentar(page);
  const r4 = await estado();
  t.ok(r4.sel === r4.bom && r4.sel !== 'AR611W', '«Volver al recomendado» devuelve la ficha y el BOM');
  await browser.close();
  process.exit(t.resumen('e2e-huawei-no-cumplen'));
})().catch((e) => { console.error(e); process.exit(1); });
