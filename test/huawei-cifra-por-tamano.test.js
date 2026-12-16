'use strict';
// La cifra de la ficha al tamaño del perfil (2026-12-16, mejora aprobada al cerrar el PR #227).
// Con un perfil de paquetes más grandes que el IMIX, cada AR se compara con la cifra que su ficha
// publica a 512 o 1.400 (1.420) bytes, leída de la ficha transcrita y anclada a la cifra IMIX.
const test = require('node:test');
const assert = require('node:assert');
const M = require('../public/js/huawei-motor.js');
const H = require('../server/seed/legacyData/huawei.js');

const { MODELS } = H;
const porId = (id) => MODELS.find((m) => m.id === id);
const BASE = { bw: 300, unit: 1, mode: 'link', head: 30, dirMult: 2, profile: 'typ', svc: { sdwan: true } };
const ev = (o) => M.evaluar({ ...BASE, ...o }, MODELS, { rango: () => 0 });

test('las cifras por tamaño salen de la ficha y solo con la columna IMIX anclada al catálogo', () => {
  assert.deepStrictEqual(H.DESANCLADOS_TAMANO, [], 'toda capa con tamaños casa su IMIX con el catálogo');
  // Ficha AR5710-H R26C00: SD-WAN típico 900 Mbps / 1,2 / 3 Gbps; IPsec 1,6 Gbps, 2 Gbps a 512 B, 5 Gbps a 1.420 B.
  assert.deepStrictEqual(porId('AR5710-H8T2TS1').porTamano, { ipsec: [[512, 2000], [1420, 5000]], typ: [[512, 1200], [1400, 3000]] });
  // AR5710-S R25C10: solo publica 512 B.
  assert.deepStrictEqual(porId('AR5710-S8T2X').porTamano, { ipsec: [[512, 1000]], typ: [[512, 700]] });
  const con = MODELS.filter((m) => m.porTamano);
  assert.ok(con.length >= 50, `${con.length} modelos con cifras por tamaño`);
  for (const m of con) {
    assert.ok(m.cls === 'AR' && !m.virtual, m.id);
    for (const [capa, lista] of Object.entries(m.porTamano)) {
      assert.ok(['ipsec', 'typ'].includes(capa), `${m.id}: ${capa}`);
      for (const [b, v] of lista) {
        assert.ok(b > M.IMIX_BYTES, `${m.id}: ${b} B`);
        assert.ok(v >= m[capa], `${m.id} · ${capa} a ${b} B (${v}) no baja de la IMIX (${m[capa]})`);
      }
    }
  }
  // El vCPE y el industrial sin cifras no traen nada.
  assert.strictEqual(porId('AR631I-LTE4EA').porTamano, undefined);
});

test('cifraCapa: el mayor tamaño publicado que no pasa del perfil, nunca interpolado', () => {
  const h = porId('AR5710-H8T2TS1');
  assert.deepStrictEqual(M.cifraCapa(h, 'typ', 340), { cap: 900, base: 'IMIX' });
  assert.deepStrictEqual(M.cifraCapa(h, 'typ', 250), { cap: 900, base: 'IMIX' });
  assert.deepStrictEqual(M.cifraCapa(h, 'typ', 570), { cap: 1200, base: 512 });
  assert.deepStrictEqual(M.cifraCapa(h, 'typ', 1400), { cap: 3000, base: 1400 });
  // IPsec se publica a 1.420 B: un perfil de 1.400 B se queda en la de 512 B.
  assert.deepStrictEqual(M.cifraCapa(h, 'ipsec', 1400), { cap: 2000, base: 512 });
  assert.deepStrictEqual(M.cifraCapa(h, 'ipsec', 1500), { cap: 5000, base: 1420 });
  // Sin cifra por tamaño en esa capa (reenvío), la IMIX.
  assert.deepStrictEqual(M.cifraCapa(h, 'fwd', 1500), { cap: h.fwd, base: 'IMIX' });
});

test('con IMIX o paquetes cortos nada cambia; con paquetes grandes se compara a su tamaño', () => {
  const imix = ev({});
  assert.ok(imix.rows.every((r) => r.capBase === 'IMIX'));
  assert.ok(ev({ trafico: 'voip' }).rows.every((r) => r.capBase === 'IMIX'));
  const dci = ev({ trafico: 'dci' });
  assert.strictEqual(dci.need, imix.need, 'la necesidad no cambia');
  const fila = dci.rows.find((r) => r.m.id === 'AR5710-H8T2TS1');
  assert.strictEqual(fila.cap, 3000);
  assert.strictEqual(fila.capBase, 1400);
  assert.ok(dci.avisos.some((a) => /Perfil de paquetes de 1400 bytes/.test(a) && /Nunca se interpola/.test(a)));
  // Una cifra más alta deja pasar a un equipo menor, nunca pide uno mayor.
  assert.ok(dci.fit.length >= imix.fit.length);
});

test('el motivo de un apartado dice a qué tamaño es la cifra', () => {
  const r = ev({ bw: 5000, trafico: 'dci' });
  const fila = r.rows.find((x) => x.m.id === 'AR5710-S8T2X');
  assert.ok(fila.motivos.some((x) => /a 512 bytes/.test(x.texto)), JSON.stringify(fila.motivos));
});

test('en transporte y en la línea base legada se queda la capacidad publicada', () => {
  const ne = ev({ plataforma: 'ne8000', trafico: 'dci' });
  assert.ok(ne.rows.every((r) => r.capBase === 'IMIX' && r.cap === r.m.cap));
  const leg = M.evaluar({ ...BASE, trafico: 'dci' }, MODELS, { rango: () => 0, legado: true });
  assert.ok(leg.rows.every((r) => r.capBase === 'IMIX'));
});

test('el orden sigue al tamaño del equipo (IMIX): no gana un modelo solo por no publicar cifras por tamaño', () => {
  // Con la cifra a 512 B como clave de orden, el AR502H (gateway industrial, sin cifras por tamaño)
  // pasaba delante del AR5710-S8T2S de oficina con el mismo IPsec IMIX.
  const r = ev({ bw: 100, profile: 'ipsec', svc: { sdwan: false }, trafico: 'ent' });
  assert.ok(r.pick && !r.pick.m.industrial, r.pick && r.pick.m.id);
  for (let i = 1; i < r.fit.length; i += 1) {
    if (r.fit[i].capImix < r.fit[i - 1].capImix) assert.fail(`orden roto en ${r.fit[i].m.id}`);
  }
});
