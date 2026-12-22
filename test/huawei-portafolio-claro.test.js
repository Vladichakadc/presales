'use strict';
// Portafolio Claro (2026-12-15): el usuario compartió la diapositiva «NetEngine AR Major Product
// Portfolio» y pidió validar qué equipos faltaban en el dimensionador, darlos de alta y marcar
// los que llevan el logo de Claro. Estas pruebas fijan ese resultado.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const { MODELS } = require('../server/seed/legacyData/huawei.js');

const RAIZ = path.join(__dirname, '..');
const porId = (id) => MODELS.find((m) => m.id === id);

const CLARO = [
  'AR8140-12G10XG', 'AR8140-T-12G10XG', 'AR6710-H4T4X2Y7', 'AR6710-L14T2X4',
  'AR6700V-L (2 vCPU)', 'AR6700V-L (4 vCPU)', 'AR6700V-L (8 vCPU)', 'AR6700V-L (16 vCPU)',
  'AR5710-H8T2TS1', 'AR5710-H8T2TS1-T', 'AR5710-H4T4N2X', 'AR5710-H4T4N2X-LTE4EA', 'AR5710-H2T4N2X-NRGL',
  'AR5710-H2T4PN2X-NRGL', 'AR5710-H2T4N2XW', 'AR5710-H2T4N2XW-NRGL', 'AR5710-H2T4N2XW-Q',
  'AR5710-S8T2X', 'AR5710-S8T2XE',
  'AR611', 'AR611W', 'AR611-LTE4EA', 'AR611W-LTE6EA', 'AR611E', 'AR611E-LTE4EA', 'AR611EW',
  'AR617', 'AR617-LTE4EA', 'AR617VW', 'AR617VW-LTE4', 'AR617VW-LTE4EA', 'AR617E-LTE4EA', 'AR617EVW', 'AR617EVW-LTE4EA',
];

const NUEVOS_610 = ['AR611W', 'AR611-LTE4EA', 'AR611W-LTE6EA', 'AR611E', 'AR611E-LTE4EA', 'AR611EW',
  'AR617', 'AR617-LTE4EA', 'AR617VW', 'AR617VW-LTE4EA', 'AR617E-LTE4EA', 'AR617EVW', 'AR617EVW-LTE4EA'];
const NUEVOS_650 = ['AR651W', 'AR651EW', 'AR657W'];
const NUEVOS_SE = ['AR5710-S8T1XWE', 'AR5710-S8TWDSE-LTE4EA', 'AR5710-S8P1XDSE-2LTE4EA'];

test('los equipos con el logo de Claro, y solo ellos, llevan la marca', () => {
  const marcados = MODELS.filter((m) => m.claro).map((m) => m.id).sort();
  assert.deepStrictEqual(marcados, [...CLARO].sort());
  for (const m of MODELS) if (!m.claro) assert.strictEqual(m.claro, undefined, `${m.id}: la marca es true o no está`);
  // Las variantes LTE y 5G del AR5710-S8T2X(E) no llevan el logo en la diapositiva.
  for (const id of ['AR5710-S8T2X-LTE4EA', 'AR5710-S8T2XE-NRGL']) assert.ok(!porId(id).claro, id);
});

test('los AR610 nuevos copian las cifras de la ficha R26C00 de la serie', () => {
  for (const id of NUEVOS_610) {
    const m = porId(id);
    assert.ok(m, `${id} no está en el catálogo`);
    assert.deepStrictEqual([m.ser, m.fwd, m.ipsec, m.typ, m.lan], ['AR610', 300, 200, 50, 4], id);
    assert.ok(porId(id).ficha && /AR610 Series/.test(porId(id).ficha.doc), `${id} sin ficha ampliada`);
    assert.deepStrictEqual(m.capSdwan && [m.capSdwan.ipsecSdwan, m.capSdwan.qos], [200, 80], id);
  }
});

test('los AR650 y AR5710-SE nuevos copian las cifras de su serie', () => {
  for (const id of NUEVOS_650) {
    const m = porId(id);
    assert.deepStrictEqual([m.ser, m.fwd, m.boost, m.ipsec, m.typ, m.lan], ['AR650', 2000, 1000, 2000, 600, 8], id);
    assert.ok(porId(id).ficha && /AR650 Series/.test(porId(id).ficha.doc), `${id} sin ficha ampliada`);
  }
  for (const id of NUEVOS_SE) {
    const m = porId(id);
    assert.deepStrictEqual([m.ser, m.fwd, m.ipsec, m.typ], ['AR5710-SE', 1500, 800, 720], id);
    assert.ok(porId(id).ficha && /AR5710-S Series/.test(porId(id).ficha.doc), `${id} sin ficha ampliada`);
  }
  assert.strictEqual(porId('AR5710-S8P1XDSE-2LTE4EA').poe, 1);
  assert.strictEqual(porId('AR5710-S8TWDSE-LTE4EA').lan, 6);
});

test('el AR631I-LTE4EA entra sin cifras, porque su ficha no las publica', () => {
  const m = porId('AR631I-LTE4EA');
  assert.ok(m && m.industrial && m.redund);
  assert.deepStrictEqual([m.fwd, m.ipsec, m.typ], [null, null, null], 'null, nunca una cifra inventada');
  assert.strictEqual(m.capSdwan, undefined);
  // Ni el LTE4CN de la diapositiva ni la unidad 5G RU-201 (accesorio, no router) se dan de alta.
  assert.ok(!MODELS.some((x) => /AR631I-LTE4CN|RU-201/.test(x.id)));
});

test('la página muestra la marca como etiqueta y como característica', () => {
  const pag = fs.readFileSync(path.join(RAIZ, 'public/js/dimensionador-huawei-netengine.js'), 'utf8');
  assert.match(pag, /m\.claro \? ' <span class="pillc"[^>]*>Portafolio Claro<\/span>'/);
  assert.match(pag, /\['Portafolio Claro', m\.claro \? 'Sí' : 'No'\]/);
});

test('el AR611W está también en el portal y en el cotizador (2026-12-22, pedido del dueño)', () => {
  const portal = require('../server/seed/legacyData/indexPR.js').hw_ar;
  const cotizador = require('../server/seed/legacyData/cotizadorCatalog.js');
  assert.ok(portal.some((m) => m.model === 'AR611W'), 'portal');
  const linea = cotizador.find((m) => m.model === 'NetEngine AR611W');
  assert.ok(linea, 'cotizador');
  assert.strictEqual(linea.elpN, null, 'Huawei no publica lista: sin precio, nunca estimado');
});
