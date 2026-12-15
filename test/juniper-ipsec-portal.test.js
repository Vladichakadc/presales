'use strict';
// EL IPSEC DE UN SRX ES EL MISMO EN TODAS LAS PANTALLAS (2026-12-15, encargo del dueño: «Sí, también
// IPsec»). Desde el motor Juniper 1.1.0 (PR #221) el dimensionador comprueba el túnel IPsec con la cifra
// IMIX de la ficha (`vpnImix`); la de paquetes grandes (`vpn`) es portada. El portal, la calculadora,
// el comparador y el cotizador seguían citando `vpn`: en un SRX380, 4,4 Gbps donde el dimensionador
// dice 1,4. Se fija que los cinco leen la misma cifra:
//   a. la calculadora aparta o acepta un SRX por `vpnImix`;
//   b. el comparador cita `vpnImix` en la fila «IPsec VPN» de un SRX, y `vpn`/`ipsec` en el resto;
//   c. el cotizador rellena «IPsec» con `vpnImix` y su contraste lo compara contra esa cifra;
//   d. la portada del portal enseña el IPsec IMIX de un SRX (antes, «—»);
//   e. el campo es la constante del motor (`JuniperMotor.CAPA_IPSEC`).
const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert');
const { cargar } = require('./ayuda/navegador');

const { CALC } = cargar('public/js/calculadora.js');
const { COMPARADOR } = cargar('public/js/comparador.js');
const cifras = require('../server/services/cifrasCotizador');
const JuniperMotor = require('../public/js/juniper-motor.js');
const { MODELS } = require('../server/seed/legacyData/juniper');
const cotizadorCatalog = require('../server/seed/legacyData/cotizadorCatalog');

const SRX380 = MODELS.find((m) => m.id === 'SRX380');

test('a. la calculadora lee el IPsec IMIX de un SRX', () => {
  assert.ok(SRX380.vpnImix < SRX380.vpn, 'el SRX380 trae las dos cifras y la IMIX es la menor');
  const c = CALC.capaDe({ grupo: 'juniper', raw: SRX380 }, 'ipsec');
  assert.strictEqual(c.mbps, SRX380.vpnImix);
  const sinImix = CALC.capaDe({ grupo: 'juniper', raw: { ...SRX380, vpnImix: undefined } }, 'ipsec');
  assert.strictEqual(sinImix.mbps, null, 'sin cifra IMIX no se dimensiona con la de paquetes grandes');
});

test('b. el comparador cita la misma cifra que el dimensionador de cada fabricante', () => {
  const fila = COMPARADOR.SECCIONES.flatMap((s) => s.filas).find((f) => f.k === 'ipsec');
  assert.strictEqual(COMPARADOR.crudo(fila, { grupo: 'juniper', raw: SRX380 }), SRX380.vpnImix);
  assert.strictEqual(COMPARADOR.crudo(fila, { grupo: 'fortinet', raw: { vpn: 9000 } }), 9000);
  assert.strictEqual(COMPARADOR.crudo(fila, { grupo: 'cisco', raw: { ipsec: 1500 } }), 1500);
});

test('c. el cotizador rellena y contrasta el IPsec de un SRX con su cifra IMIX', () => {
  const filas = cotizadorCatalog.filter((r) => r.vendor === 'Juniper' && /IPsec \{/.test(r.spec));
  assert.ok(filas.length >= 3, 'el cotizador ya no cita el IPsec de ningún SRX: la prueba no mide nada');
  for (const r of filas) assert.match(r.spec, /IPsec \{vpnImix\}/, `${r.model} cita otra cifra IPsec`);
  const { spec } = cifras.rellenarSpec('FW {fw} · IPsec {vpnImix}', SRX380, 'juniper');
  assert.strictEqual(spec, `FW ${cifras.mbpsLegible(SRX380.fw)} · IPsec ${cifras.mbpsLegible(SRX380.vpnImix)}`);
  const contraste = cifras.contrastarFila(spec, SRX380, cifras.CONTRASTE_COTIZADOR.juniper);
  assert.deepStrictEqual(contraste.map((c) => [c.campo, c.estado]), [['fw', 'coincide'], ['vpnImix', 'coincide']]);
});

test('d. la portada del portal enseña el IPsec IMIX de un SRX', () => {
  const js = fs.readFileSync(path.join(__dirname, '..', 'public', 'js', 'index.js'), 'utf8');
  const juniper = js.split('\n').filter((l) => /PR\.juniper\.forEach/.test(l) || /ipsec:p\.vpnImix/.test(l));
  assert.ok(juniper.some((l) => /ipsec:p\.vpnImix\|\|0,ipsecL:p\.vpnImix\?fmtMbps\(p\.vpnImix\)/.test(l)),
    'la portada del portal no lee el IPsec IMIX de los SRX');
});

test('e. el campo es el del motor Juniper', () => {
  assert.strictEqual(JuniperMotor.CAPA_IPSEC, 'vpnImix');
  assert.strictEqual(cifras.CONTRASTE_COTIZADOR.juniper.campos.IPsec, JuniperMotor.CAPA_IPSEC);
});
