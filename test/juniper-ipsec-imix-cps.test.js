'use strict';
// JUNIPER SRX, MOTOR 1.1.0 (2026-12-15). Tres correcciones de arquitecto, con las cifras de las
// fichas que ya trae el catálogo:
//   1. El túnel IPsec se dimensiona con `vpnImix` (IMIX), no con `vpn` (paquetes grandes): en el
//      SRX340 son 239 Mbps frente a 733. Con IPS o Threat Prevention, el tráfico cifrado tiene que
//      caber también en la cifra IPsec IMIX.
//   2. Conexiones nuevas por segundo: sesiones entre su vida media (30 s por defecto, como Fortinet)
//      contra `cps` de la ficha. Antes solo se enseñaba.
//   3. Un eje pedido sin dato ya no pasa en silencio: el modelo se aparta y se cuenta.
const test = require('node:test');
const assert = require('node:assert');
const JM = require('../public/js/juniper-motor.js');
const { MODELS } = require('../server/seed/legacyData/juniper.js');
const { cargar } = require('./ayuda/navegador');

const { FICHA } = cargar('public/js/ficha.js');
const opciones = { rango: FICHA.rango, recomendar: FICHA.recomendar };
const srx = (e) => JM.evaluar({ plat: 'srx', head: 0.3, pqc: '', ...e }, { srx: MODELS }, opciones);
const id = (x) => MODELS.find((m) => m.id === x);

test('la versión del motor sube con la regla', () => {
  assert.strictEqual(JM.VERSION_MOTOR, '1.1.0');
  assert.strictEqual(JM.CAPA_IPSEC, 'vpnImix');
});

test('IPsec de 300 Mbps: con la cifra IMIX el SRX340 no llega; con la de paquetes grandes parecía que sí', () => {
  const grande = srx({ bwMbps: 300, k: 'vpn' });
  const imix = srx({ bwMbps: 300, k: 'vpnImix' });
  assert.strictEqual(imix.need, 390);
  assert.ok(id('SRX340').vpn >= 390 && id('SRX340').vpnImix < 390, 'el caso que la regla corrige');
  assert.ok(grande.candidatos.some((m) => m.id === 'SRX340'));
  assert.ok(!imix.candidatos.some((m) => m.id === 'SRX340'));
  assert.ok(imix.recomendado.vpnImix >= imix.need);
});

test('IPS con túnel IPsec: el caudal tiene que caber también en la cifra IPsec IMIX', () => {
  const sin = srx({ bwMbps: 1000, k: 'ips' });
  const con = srx({ bwMbps: 1000, k: 'ips', ipsec: true });
  assert.deepStrictEqual(con.tambien, ['vpnImix']);
  for (const m of con.candidatos) assert.ok(m.vpnImix >= con.need, `${m.id} cabe en IPsec IMIX`);
  assert.ok(con.candidatos.length < sin.candidatos.length, 'algún modelo llega a IPS pero no al túnel');
  assert.ok(con.apartados.outByTambien > 0);
  // Con la capa IPsec como capa efectiva no se pide dos veces.
  assert.deepStrictEqual(srx({ bwMbps: 1000, k: 'vpnImix', ipsec: true }).tambien, []);
});

test('conexiones por segundo: sesiones entre la vida media, 30 s por defecto, y la medida manda', () => {
  const r = srx({ bwMbps: 100, k: 'fwImix', users: 2000, sesUser: 30 });
  assert.strictEqual(r.sessNeed, 78000);
  assert.strictEqual(r.cpsNeed, 2600);
  assert.strictEqual(r.vidaSesionS, 30);
  assert.strictEqual(srx({ bwMbps: 100, k: 'fwImix', users: 2000, sesUser: 30, vidaSesionS: 10 }).cpsNeed, 7800);
  assert.strictEqual(srx({ bwMbps: 100, k: 'fwImix', users: 2000, sesUser: 30, cpsMedido: 1000 }).cpsNeed, 1300);
  assert.strictEqual(srx({ bwMbps: 100, k: 'fwImix' }).cpsNeed, 0, 'sin usuarios no se pide nada');
});

test('el eje de conexiones por segundo aparta a quien no llega', () => {
  // 9.000 sesiones en 1 s de vida: 11.700 conexiones/s con el margen; el SRX300/320 publican 5.000.
  const r = srx({ bwMbps: 50, k: 'fwImix', users: 300, sesUser: 30, vidaSesionS: 1 });
  assert.strictEqual(r.cpsNeed, 11700);
  for (const m of r.candidatos) assert.ok(m.cps >= r.cpsNeed, m.id);
  assert.ok(!r.candidatos.some((m) => m.id === 'SRX300'));
  assert.ok(r.apartados.outByCps > 0);
});

test('un modelo sin cifra de sesiones o de conexiones no pasa en silencio', () => {
  const sinDato = [{ id: 'X1', fwImix: 10000, sess: null, cps: 1000 }, { id: 'X2', fwImix: 10000, sess: 100000, cps: null },
    { id: 'X3', fwImix: 10000, sess: 100000, cps: 100000 }];
  const r = JM.evaluar({ plat: 'srx', bwMbps: 100, head: 0, users: 100, sesUser: 10, k: 'fwImix' }, { srx: sinDato }, opciones);
  assert.deepStrictEqual(r.candidatos.map((m) => m.id), ['X3']);
  assert.strictEqual(r.apartados.sinDatoEje, 2);
  // Sin sesiones pedidas, la falta de dato no aparta a nadie.
  const libre = JM.evaluar({ plat: 'srx', bwMbps: 100, head: 0, k: 'fwImix' }, { srx: sinDato }, opciones);
  assert.strictEqual(libre.candidatos.length, 3);
});

test('todos los SRX del catálogo traen IPsec IMIX, sesiones y conexiones por segundo', () => {
  for (const m of MODELS) {
    assert.ok(typeof m.vpnImix === 'number', `${m.id} sin vpnImix`);
    assert.ok(typeof m.sess === 'number', `${m.id} sin sess`);
    assert.ok(typeof m.cps === 'number', `${m.id} sin cps`);
  }
});
