'use strict';
// LOS PUERTOS DE CADA FORTIGATE, CONTRA LA «ORDERING INFORMATION» DE SU FICHA (2026-12-25). Sin red ni PDF:
// las líneas son las literales de las fichas por serie; lo que se prueba es el lector, que fallaría
// callando si diera por leído lo que no entiende.
const test = require('node:test');
const assert = require('node:assert');
const P = require('../scripts/puertos-fortinet.js');
const { MODELS } = require('../server/seed/legacyData/fortinet');
const LOCK = require('../scripts/figuras-fortinet.lock.json');

const L = {
  '1000F': '2x 100GE QSFP28 slots , 8x 25GE SFP28 slots, 16x 10GE SFP+ slots, 8x 10GE BASE-T RJ45 ports, 1x 1GE MGMT port, 1x 2.5GE HA port, SPU NP7 and CP9 hardware accelerated, dual AC power supplies.',
  '1800F': '4x 100GE/40GE QSFP28 slots, 12x 25GE SFP28 /10GE SFP+ slots, 2x 10GE SFP+ HA slots, 8x GE SFP slots, 18x GE RJ45 ports, 2x 960GB on board SSD storage. SPU NP7 and CP9 accelerated, dual AC power supplies.',
  '3000G': '6x 100GE QSFP28 slots, 16x 10GE SFP+/25GE SFP28 slots (including 14x ports, 2x HA ports), 18x 10G Base-T (including 2x MGMT ports), SPU NP7 and CP10 hardware accelerated, and 2 AC power supplies.',
  '3200F': '4x 400 GE QSFP-DD slots, 4x ULL SFP28 ports, and 12x 50 GE SFP56 slots (including 10x ports, 2x HA ports), 2x 10GE RJ45 Management Ports, SPU NP7 and CP9 hardware accelerated, and 2 AC power supplies.',
  '4800F': '8x 400GE/200GE QSFP-DD slots, 12x 200GE/100GE/40GE QSFP56/28 slots and 12x 50GE/25GE/10GE SFP56/28 slots, 2 x 10GE RJ45 Management Ports, SPU NP7 and CP9 hardware accelerated, and 4 AC power supplies.',
  '700G': '4 x 25G SFP28 slots, 4 x 10GE SFP+ slots, 16 X 1G SFP slots, 8 x 5G BASE-T RJ45 ports, 2 x RJ45 ports (Incl. HA 2.5G and MGMT 1G), SPU NP7 and CP10 hardware accelerated, dual AC power supplies.',
  '80F': '8 x GE RJ45 ports, 2 x RJ45/SFP shared media WAN ports.',
  '90G': '8x GE RJ45 ports, 2x 10GE RJ45/SFP+ shared media WAN ports with 120GB SSD.',
  'SFP': '5x GE RJ45 ports (including 4x Internal Ports, 1x WAN Ports), 1x SFP, Wireless (802.11a/b/g/n/ac/ax).',
};

test('lee las líneas literales de las fichas, sin los puertos de gestión y HA que ellas mismas nombran', () => {
  const lee = (k) => P.leerLinea(L[k]);
  assert.deepStrictEqual(lee('1000F'), { '100|QSFP28': 2, '25|SFP28': 8, '10|SFP+': 16, '10|RJ45': 8 });
  assert.deepStrictEqual(lee('3000G'), { '100|QSFP28': 6, '25|SFP28': 14, '10|RJ45': 16 });
  assert.deepStrictEqual(lee('3200F'), { '400|QSFP-DD': 4, '25|SFP28': 4, '50|SFP56': 10 });
  assert.deepStrictEqual(lee('4800F'), { '400|QSFP-DD': 8, '200|QSFP56': 12, '50|SFP56': 12 });
  assert.deepStrictEqual(lee('700G'), { '25|SFP28': 4, '10|SFP+': 4, '1|SFP': 16, '5|RJ45': 8 });
  assert.deepStrictEqual(lee('80F'), { '1|RJ45': 8, '1|RJ45/SFP': 2 });
  assert.deepStrictEqual(lee('90G'), { '1|RJ45': 8, '10|RJ45/SFP': 2 });
  assert.deepStrictEqual(lee('SFP'), { '1|RJ45': 5, '1|SFP': 1 });
});

test('lo que no entiende lanza: nunca da por leído un puerto sin velocidad o sin medio', () => {
  assert.throws(() => P.leerLinea('3x RJ45 ports, 1x SFP port.'), /no dice su velocidad/);
  assert.throws(() => P.leerLinea('4x 800GE OSFP112 slots.'), /no dice su medio/);
  assert.throws(() => P.leerLinea('2x 960GB SSD storage, dual AC power supplies.'), /no da ningún puerto/);
  assert.throws(() => P.leerLinea('1x GE RJ45 ports (including 1x MGMT port, 1x HA port).'), /más puertos dedicados/);
});

// Una ficha como la extrae `pdftotext -raw`: accesorios que nombran el SKU, saltos y la variante -DC.
const ficha = (linea) => `Data Sheet\nFortiGate 1000F Series\nPower for FG-1000F and FG-1001F\nOrdering Information\nFortiGate 1000F FG-1000F ${linea.replace(/, /g, ',\n')}\n`
  + `FortiGate 1001F FG-1001F ${linea}\nFortiGate 1000F-DC FG-1000F-DC 9x 10GE SFP+ slots.\nTransceivers 1 GE SFP Transceiver Module`;
const DOC = 'fortigate-1000f-series.pdf';

test('casa con el catálogo de hoy, y una ficha con otra cuenta sale DISTINTO con las dos', () => {
  assert.deepStrictEqual(P.comparar(DOC, ficha(L['1000F']), MODELS).map((r) => r.resultado), ['igual', 'igual']);
  const r = P.comparar(DOC, ficha(L['1000F'].replace('2x 100GE', '4x 100GE')), MODELS)[0];
  assert.strictEqual(r.resultado, 'distinto');
  assert.match(r.ficha, /^4x 100GE QSFP28/);
  assert.match(r.catalogo, /^2x 100GE QSFP28/);
  // Y al revés: el catálogo con el error que tuvo el 1000F hasta el PR #235.
  const malo = MODELS.map((m) => (m.id === 'FortiGate 1000F' ? { ...m, puertos: m.puertos.map((p) => (p.vel === 100 ? { ...p, n: 4 } : p)) } : m));
  assert.deepStrictEqual(P.comparar(DOC, ficha(L['1000F']), malo).map((x) => x.resultado), ['distinto', 'igual']);
});

test('falla cerrado: sin su línea, con dos líneas distintas, sin texto o sin pdftotext es ERROR', () => {
  const una = (t) => P.comparar(DOC, t, MODELS);
  assert.ok(una('').every((r) => r.resultado === 'error' && /no sale en la «Ordering Information»/.test(r.error)));
  assert.ok(una('Power supply for FG-1000F and FG-1001F').every((r) => r.resultado === 'error'), 'una mención no es su línea');
  const dos = una(`${ficha(L['1000F'])} FortiGate 1000F FG-1000F ${L['1800F']}`);
  assert.match(dos[0].error, /dos líneas distintas/);
  const sin = P.compararPdf(DOC, 'x.pdf', MODELS, () => { throw Object.assign(new Error('x'), { code: 'ENOENT' }); });
  assert.deepStrictEqual(sin.map((r) => [r.resultado, r.error]), Array(2).fill(['error', 'falta pdftotext (Poppler)']));
});

test('los dedicados que la línea no desglosa se restan solo en su serie; la errata, solo en su SKU', () => {
  const r = P.comparar('fortigate-1800f-series.pdf', `FortiGate 1800F FG-1800F ${L['1800F']} FortiGate 1801F FG-1801F ${L['1800F']}`, MODELS);
  assert.deepStrictEqual(r.map((x) => x.resultado), ['igual', 'igual']);
  assert.match(r[0].ficha, /16x 1GE RJ45/, '18 menos los 2 de gestión');
  const doble = '5x GE RJ45 ports (including 4x Internal Ports, 1x WAN Ports), 5x GE RJ45 ports (including 4x Internal Ports, 1x WAN Ports), with Embedded 5G wireless wan module.';
  const g = P.comparar('fortigate-fortiwifi-50g-series.pdf', `FortiGate 51G-5G FG-51G-5G ${doble} FortiGate 50G-5G FG-50G-5G ${doble}`, MODELS);
  const de = (id) => g.find((x) => x.modelo === id).resultado;
  assert.strictEqual(de('FortiGate 51G-5G'), 'igual');
  assert.strictEqual(de('FortiGate 50G-5G'), 'distinto', 'una repetición sin declarar la mira una persona');
});

test('ningún modelo con puertos se queda fuera: está en su ficha o en SIN_FICHA con su motivo', () => {
  const enFicha = Object.values(P.MODELOS_DE).flat();
  assert.strictEqual(new Set(enFicha).size, enFicha.length, 'un modelo en dos fichas');
  const conPuertos = MODELS.filter((m) => m.puertos).map((m) => m.id);
  assert.deepStrictEqual([...enFicha, ...Object.keys(P.SIN_FICHA)].sort(), [...conPuertos].sort());
  for (const [m, motivo] of Object.entries({ ...P.SIN_FICHA, ...P.REPETIDAS })) assert.ok(motivo.length > 20, m);
  for (const [s, d] of Object.entries(P.DEDICADOS)) assert.ok(d.n > 0 && d.motivo, s);
  for (const d of Object.keys(P.MODELOS_DE)) assert.ok(LOCK.documentos[d], `${d} no está en el lock de figuras: el vigía no la bajaría`);
});
