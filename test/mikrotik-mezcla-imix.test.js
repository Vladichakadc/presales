'use strict';
// El dimensionador MikroTik mide tambien una mezcla IMIX (2026-12-15, encargo del dueño: «Puedes
// medir diferentes paquetes y MIX»). MikroTik no publica IMIX: la mezcla se ESTIMA con las tres
// columnas de la ficha (7 × 64 B, 4 × 512 B y 1 × 1518 B, o 1400 B en IPsec, cada paquete con el
// tiempo de su columna) y se rotula como supuesto. Las columnas publicadas no cambian.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const M = require('../public/js/mikrotik-motor.js');
const D = require('../server/seed/legacyData/mikrotik');

const rango = (m) => (m.eol ? 2 : m.legacy ? 1 : 0);
const OPC = { licencias: D.LICENSE_LEVELS, bgpRam: D.BGP_RAM, rango };
const evaluar = (esc) => M.evaluar({ head: 0, ...esc }, D.MODELS, OPC);
const fila = (ev, id) => ev.rows.find((r) => r.m.id === id);
const RB5009 = D.MODELS.find((m) => m.id === 'RB5009UG+S+IN');

// La cuenta a mano, independiente del motor: paquetes por segundo de la mezcla por el tamaño medio.
function aMano(t, grande) {
  const mezcla = [[64, 7], [512, 4], [grande, 1]];
  const tiempo = mezcla.reduce((a, [b, n]) => a + (n / 12) / t[b][0], 0);
  const bytes = mezcla.reduce((a, [b, n]) => a + (n / 12) * b, 0);
  return Math.round(bytes * 8 / tiempo / 1000 * 10) / 10;
}

test('(a) la mezcla sale de las tres columnas publicadas y queda entre la de 64 B y la de 512 B', () => {
  const t = RB5009.pruebas.ruteo.fastpath;
  const v = M.celdaMezcla(t);
  assert.strictEqual(v, aMano(t, 1518));
  assert.strictEqual(v, 7370.8, 'RB5009, fast path: 7 × 64 B, 4 × 512 B y 1 × 1518 B');
  assert.ok(v > M.celda(t, 64) && v < M.celda(t, 512));
  // Sin una de las tres celdas no hay mezcla: nunca se completa con otra columna.
  assert.strictEqual(M.celdaMezcla({ 64: t[64], 1518: t[1518] }), null);
  assert.strictEqual(M.celdaMezcla(null), null);
});

test('(b) el perfil «Mezcla IMIX» dimensiona con la mezcla y lo dice como supuesto', () => {
  const ev = evaluar({ bw: 500, firewall: 'completo', trama: 'imix' });
  assert.strictEqual(ev.trama, 'imix');
  const r = fila(ev, 'RB5009UG+S+IN');
  assert.strictEqual(r.cap, M.celdaMezcla(RB5009.pruebas.ruteo.filtro));
  assert.match(r.fila, /25 reglas de filtro \(firewall sin FastTrack\) · IMIX estimado$/);
  assert.ok(ev.avisos.some((a) => /MikroTik no la publica\. Es una ESTIMACIÓN/.test(a)));
});

test('(c) en IPsec la mezcla usa la columna grande de 1400 B', () => {
  const ev = evaluar({ bw: 100, perfil: 'ipsec', trama: 'imix' });
  const r = fila(ev, 'RB5009UG+S+IN');
  const t = RB5009.pruebas.ipsec.uno['aes128-sha1'];
  assert.strictEqual(r.cap, aMano(t, 1400));
  assert.match(r.fila, /1 túnel · AES-128-CBC \+ SHA1 · IMIX estimado/);
});

test('(d) las columnas publicadas siguen igual: sin trama, 512 B, y una trama desconocida tambien', () => {
  assert.strictEqual(evaluar({ bw: 500 }).trama, 512);
  assert.strictEqual(evaluar({ bw: 500, trama: 'otra' }).trama, 512);
  assert.strictEqual(fila(evaluar({ bw: 500, firewall: 'completo', trama: 512 }), 'RB5009UG+S+IN').cap, 3096.2);
  assert.strictEqual(fila(evaluar({ bw: 500, firewall: 'completo', trama: '1518' }), 'RB5009UG+S+IN').cap, 9365.6);
});

test('(e) la memoria tecnica rotula la mezcla como supuesto de la pagina', () => {
  const md = M.memoria(evaluar({ bw: 500, trama: 'imix' }), { fecha: '2026-12-15', filas: [], bgpRam: D.BGP_RAM });
  assert.match(md, /Mezcla IMIX estimada \(64\/512\/1518 B, 7:4:1\) \(supuesto de esta página, no cifra de MikroTik\)/);
  const mdIp = M.memoria(evaluar({ bw: 100, perfil: 'ipsec', trama: 'imix' }), { fecha: '2026-12-15', filas: [], bgpRam: D.BGP_RAM });
  assert.match(mdIp, /IMIX estimado \(supuesto: 7 × 64 B, 4 × 512 B y 1 × 1400 B\)/);
});

test('(f) la pagina ofrece la mezcla y lee las celdas con el motor', () => {
  const html = fs.readFileSync(path.join(__dirname, '../public/dimensionador-mikrotik-routeros.html'), 'utf8');
  assert.match(html, /<button type="button" data-v="imix"[^>]*>Mezcla<br>IMIX est\.<\/button>/);
  const js = fs.readFileSync(path.join(__dirname, '../public/js/dimensionador-mikrotik-routeros.js'), 'utf8');
  assert.match(js, /const celda=M\.celda;/);
  assert.match(js, /trama=v==='imix'\?'imix'/);
});
