'use strict';
/* Cada modelo que un motor aparta lleva su motivo (2026-12-23). Juniper, Nokia y Aruba solo contaban
   los descartes, así que la ficha no podía decir por qué uno no llega. Nadie se pierde: en cada
   escenario, los candidatos más los apartados son el catálogo de la plataforma, sin repetir. */
const test = require('node:test');
const assert = require('node:assert');
const J = require('../public/js/juniper-motor.js');
const N = require('../public/js/nokia-sr-motor.js');
const P = require('../server/services/catalogProjection');
const E = require('../scripts/equivalencia');
const casoAruba = require('../scripts/equivalencias/aruba-orden');
const C = require('../server/services/contratoMotores');

const completo = (ev, catalogo, donde) => {
  const ids = [...ev.candidatos.map((m) => m.id), ...ev.noCumplen.map((x) => x.m.id)].sort();
  assert.deepStrictEqual(ids, catalogo.map((m) => m.id).sort(), donde);
  for (const x of ev.noCumplen) {
    assert.ok(typeof x.motivo === 'string' && x.motivo.length > 8, `${donde}: ${x.m.id} sin motivo`);
    assert.doesNotMatch(x.motivo, /undefined|NaN|null/, `${donde}: ${x.m.id}: ${x.motivo}`);
  }
};

test('Juniper: SRX y SSR, todos repartidos y con motivo', async () => {
  const d = await P.toDimensionadorJuniper();
  for (const bwMbps of [50, 1000, 8000, 60000]) {
    for (const k of ['fwImix', 'vpnImix', 'ips', 'atp']) {
      for (const pqc of ['', 'clave', 'mlkem']) {
        for (const users of [0, 40000]) {
          const e = { plat: 'srx', bwMbps, head: 0.3, k, pqc, users, sesUser: 60, ipsec: true };
          completo(J.evaluar(e, { srx: d.models, ssr: d.sdwan }), d.models, JSON.stringify(e));
        }
      }
    }
    for (const cifrado of Object.keys(J.CIFRADOS)) {
      const e = { plat: 'ssr', rol: 'sucursal', bwMbps, cifrado, headroomPct: 30, pqc: '' };
      completo(J.evaluar(e, { srx: d.models, ssr: d.sdwan }), d.sdwan, JSON.stringify(e));
    }
  }
});

test('Nokia 7750 / 7250: por caudal, por puertos y por PQC', async () => {
  const d = await P.toDimensionadorNokiaRouter();
  for (const need of [0, 100, 4800, 300000]) {
    for (const [portQty, portVel] of [[0, 100], [12, 100], [36, 400]]) {
      for (const pqc of ['', 'clave', 'mlkem']) {
        const e = { need, portQty, portVel, familia: 'all', pqc };
        completo(N.evaluar(e, d), d.models, JSON.stringify(e));
      }
    }
  }
});

test('Aruba: cada modelo es candidato o tiene su motivo, nunca las dos cosas', () => {
  casoAruba.cargar({ desdeRef: E.desdeRef('HEAD'), actual: E.actual });
  const casos = casoAruba.casos().filter((_, i) => i % 23 === 0);
  assert.ok(casos.length >= 20);
  for (const [MODELS, c] of casos) {
    const [esc, cat, op] = casoAruba.argumentos(MODELS, c);
    const ev = C.MOTORES.aruba.motor.evaluar(esc, cat, op);
    const cand = new Set(ev.candidatos.map((m) => m.id));
    for (const m of cat.models) {
      const mot = ev.motivos[m.id];
      assert.strictEqual(!!mot, !cand.has(m.id), `${m.id}: ${mot}`);
      if (mot) assert.doesNotMatch(mot, /undefined|NaN|null/, `${m.id}: ${mot}`);
    }
  }
});
