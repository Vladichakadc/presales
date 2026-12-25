'use strict';
/* LOS PRECIOS DE EQUIPO QUE SE SIRVEN SON LOS DE LA LISTA VIGENTE (2026-12-24, validación pedida por el
   dueño). El FortiGate 1000F salió de la lista de diciembre y del cotizador, pero `indexPR.js` conservaba
   su precio de agosto y la siembra se lo ponía al dimensionador. Las demás pruebas miran los archivos
   por separado; esta mira lo que sale del servidor, en las tres pantallas. */
const test = require('node:test');
const assert = require('node:assert');
const P = require('../server/services/catalogProjection');
const { MODELS } = require('../server/seed/legacyData/fortinet');
const skus = require('../server/seed/legacyData/fortinetSkus');

const porSku = new Map(Object.values(skus.SKUS_POR_MODELO || skus).flat().map((r) => [r.sku, r.p]));
const cifra = (txt) => { const m = /\$\s*([\d,]+(?:\.\d+)?)/.exec(txt || ''); return m ? Number(m[1].replace(/,/g, '')) : null; };

test('cada precio de equipo Fortinet del dimensionador, el portal y el cotizador está en la lista vigente', async () => {
  const skuDe = new Map(MODELS.map((m) => [m.id, m.hwSku]));
  const dim = await P.toDimensionadorFortinet();
  const portal = await P.toIndexPR();
  const cot = [];
  (function buscar(v) {
    if (Array.isArray(v)) v.forEach(buscar);
    else if (v && typeof v === 'object') { if (/^Forti/.test(v.model || '')) cot.push(v); else Object.values(v).forEach(buscar); }
  }(await P.toCotizadorCatalog()));
  const filas = [
    ...dim.models.map((m) => ['dimensionador', m.id, m.elp, m.elpN]),
    ...portal.fortinet.map((m) => ['portal', m.model, m.elp, null]),
    ...cot.map((m) => ['cotizador', m.model, m.elp, m.elpN]),
  ];
  let con = 0;
  for (const [donde, id, elp, elpN] of filas) {
    const p = elpN != null ? elpN : cifra(elp);
    if (p == null) continue;
    con += 1;
    const sku = skuDe.get(id);
    assert.ok(sku, `${donde}: ${id} sirve ${p} y no tiene SKU de hardware en la lista`);
    assert.ok(porSku.has(sku), `${donde}: ${id} (${sku}) sirve ${p} y su SKU no está en la lista`);
    assert.ok(Math.abs(porSku.get(sku) - p) <= 1, `${donde}: ${id} sirve ${p} y la lista dice ${porSku.get(sku)}`);
  }
  assert.ok(con > 120, `solo ${con} precios comprobados`);
});
