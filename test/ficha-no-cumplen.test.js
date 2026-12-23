'use strict';
/* Los equipos que no cumplen el escenario se pueden abrir desde la ficha (Huawei, 2026-12-22). El dueño
   buscó el AR611W y «no está en el dimensionador»: con 20 Mbps dejaba de cumplir y desaparecía del
   desplegable sin decir por qué. Van en su grupo, con el motivo a la vista, y nunca se recomiendan. */
const test = require('node:test');
const assert = require('node:assert');
const { cargar } = require('./ayuda/navegador');

function montar() {
  const g = cargar('public/js/ficha.js');
  const nodo = () => ({ innerHTML: '', value: '', style: {}, dataset: {}, oyentes: {}, classList: { add() {}, remove() {}, toggle() {} },
    addEventListener(t, f) { this.oyentes[t] = f; }, querySelector: () => null, querySelectorAll: () => [], setAttribute() {}, removeAttribute() {} });
  const cont = nodo(); const sel = nodo();
  g.document.getElementById = (id) => ({ v: cont, 'v-sel': sel }[id] || null);
  return { cont, render: (c) => g.FICHA.render({ contenedor: 'v', recomendado: 'A', ...c }),
    elegir(id) { sel.value = id; sel.oyentes.change(); }, noCumple: (id) => g.FICHA.noCumple('v', id) };
}
const A = { id: 'A' }; const B = { id: 'B' };
const X = { id: 'X', __noCumple: 'faltan 2 Mbps <en SD-WAN>' };

test('van al final, en su grupo, y no cuentan como equipos que cumplen', () => {
  const p = montar();
  assert.strictEqual(p.render({ candidatos: [A, B], noCumplen: [X] }), 'A');
  assert.match(p.cont.innerHTML, /<optgroup class="optg-nocumple" label="No cumplen este escenario \(1\) · solo consulta"><option value="X"/);
  assert.match(p.cont.innerHTML, /<span class="ficha-cuenta"> · 2</);
  assert.doesNotMatch(p.cont.innerHTML, /ficha-nocumple"/, 'el recomendado no lleva el aviso');
});

test('elegido uno, la ficha dice por qué no cumple y se conserva al recalcular', () => {
  const p = montar();
  p.render({ candidatos: [A, B], noCumplen: [X] });
  p.elegir('X');
  assert.match(p.cont.innerHTML, /No cumple este escenario:<\/b> faltan 2 Mbps &lt;en SD-WAN&gt;/);
  assert.strictEqual(p.render({ candidatos: [A, B], noCumplen: [X] }), 'X');
  assert.strictEqual(p.render({ candidatos: [A, B, { id: 'X' }], noCumplen: [] }), 'X', 'si pasa a cumplir, sigue elegido');
});

test('el que cumplía y deja de cumplir vuelve al recomendado, como siempre', () => {
  const p = montar();
  p.render({ candidatos: [A, B], noCumplen: [] });
  p.elegir('B');
  assert.strictEqual(p.render({ candidatos: [A], noCumplen: [{ id: 'B', __noCumple: 'falta caudal' }] }), 'A');
});

test('sin el opt-in no cambia nada', () => {
  const p = montar();
  p.render({ candidatos: [A, B] });
  assert.doesNotMatch(p.cont.innerHTML, /optgroup|nocumple/);
});

test('la lista clicable de candidatos no los mezcla con los que cumplen (Juniper)', () => {
  const p = montar();
  p.render({ candidatos: [A, B], noCumplen: [X], listaCandidatos: true, panelFijo: true });
  assert.strictEqual((p.cont.innerHTML.match(/class="ficha-cand( on)?"/g) || []).length, 2);
  assert.doesNotMatch(p.cont.innerHTML, /data-id="X"/);
});

test('FICHA.noCumple da el motivo del grupo o el de `motivosNoCumple`, y null si cumple', () => {
  const p = montar();
  p.render({ candidatos: [A, B], noCumplen: [X], motivosNoCumple: { Y: 'sin puertos' } });
  assert.strictEqual(p.noCumple('X'), 'faltan 2 Mbps <en SD-WAN>');
  assert.strictEqual(p.noCumple('Y'), 'sin puertos');
  assert.strictEqual(p.noCumple('A'), null);
});
