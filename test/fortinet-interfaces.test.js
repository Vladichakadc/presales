'use strict';
// EL TEXTO «INTERFACES» DE CADA FORTIGATE SALE DE SUS PUERTOS (2026-12-24). Se escribia a mano y no casaba
// con la ficha en quince series (el 1000F decia 4x100GE y tiene 2); el motor contaba los puertos buenos y la
// pantalla enseñaba otros. Las cuentas de abajo son las de la «Ordering Information» de cada ficha por serie,
// sin los puertos dedicados a gestion y HA.
const test = require('node:test');
const assert = require('node:assert');
const { MODELS } = require('../server/seed/legacyData/fortinet');
const CATALOG = require('../server/seed/legacyData/cotizadorCatalog');
const filas = Array.isArray(CATALOG) ? CATALOG : CATALOG.CATALOG || CATALOG.cotizadorCatalog;
const de = (id) => MODELS.find((m) => m.id === `FortiGate ${id}`);

test('el texto dice los mismos puertos que cuenta el motor, uno a uno', () => {
  const conPuertos = MODELS.filter((m) => m.puertos && !m.variante);
  assert.ok(conPuertos.length > 50, `solo ${conPuertos.length} modelos con puertos: la prueba no mira nada`);
  for (const m of conPuertos) {
    const trozos = m.ifaces.split(' + ').filter((t) => !/SSD onboard/.test(t));
    assert.strictEqual(trozos.length, m.puertos.length, `${m.id}: «${m.ifaces}»`);
    for (const p of m.puertos) {
      const pre = p.vel === 1 ? `${p.n} GE ${p.medios[0]}` : `${p.n}x${p.vel}GE ${p.medios[0]}`;
      assert.ok(trozos.some((t) => t.startsWith(pre)), `${m.id}: falta «${pre}» en «${m.ifaces}»`);
    }
  }
});

test('las cuentas que estaban mal, contra su «Ordering Information»', () => {
  const n = (id, vel, medio) => de(id).puertos.filter((p) => p.vel === vel && p.medios[0] === medio).reduce((a, p) => a + p.n, 0);
  assert.strictEqual(n('1000F', 100, 'QSFP28'), 2);
  assert.strictEqual(n('1800F', 100, 'QSFP28'), 4);
  assert.strictEqual(n('2600F', 10, 'RJ45'), 16);
  assert.strictEqual(n('700G', 5, 'RJ45'), 8, '«8 x 5G BASE-T RJ45 ports»');
  assert.strictEqual(n('3000G', 25, 'SFP28'), 14, '16 menos 2 de HA');
  assert.strictEqual(n('3500G', 25, 'SFP28'), 28, '30 menos 2 de HA');
  assert.strictEqual(n('3800G', 50, 'SFP56'), 18);
  assert.strictEqual(n('100F', 1, 'RJ45'), 19, '2 WAN, 1 DMZ y 16 de switch, 4 compartidos con SFP');
  assert.strictEqual(n('200F', 1, 'SFP'), 8);
});

test('ninguna fila de FortiGate del cotizador vuelve a escribir los puertos a mano', () => {
  const fg = filas.filter((f) => f.vendor === 'Fortinet' && (de(f.model.replace('FortiGate ', '')) || {}).puertos
    && !de(f.model.replace('FortiGate ', '')).variante);
  assert.ok(fg.length > 40);
  for (const f of fg) assert.match(f.spec, /\{ifaces\}/, f.model);
});

test('control: un texto con otra cuenta no pasaria', () => {
  assert.ok(!de('1000F').ifaces.includes('4x100GE'));
});
