'use strict';
// El paso que corre de noche las pruebas de fechas (scripts/pruebas-de-noche.js) no puede dar «todo pasa» sin
// haber movido el reloj ni haber encontrado las pruebas. Sin faketime: el proceso se simula.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { pruebasDeFechas, correr } = require('../scripts/pruebas-de-noche.js');

const hoy = new Date('2026-12-25T15:00:00Z');
const simular = (reloj, status) => {
  const llamadas = [];
  const ejecutar = (cmd, args) => { llamadas.push([cmd, ...args]); return llamadas.length === 1 ? reloj : { status }; };
  return { llamadas, r: correr({ hoy, pruebas: ['a.test.js'], ejecutar, log: () => {} }) };
};
const BIEN = { stdout: '2026-12-25T00:30\n' };

test('corre las pruebas a las 00:30 UTC y su fallo pone el paso en rojo', () => {
  const { llamadas, r } = simular(BIEN, 0);
  assert.strictEqual(r, 0);
  assert.deepStrictEqual(llamadas[1], ['faketime', '2026-12-25 00:30:00', process.execPath, '--test', 'a.test.js']);
  assert.strictEqual(simular(BIEN, 1).r, 1);
  assert.strictEqual(simular(BIEN, null).r, 1, 'cortado por una señal no es «pasa»');
});

test('sin faketime, con el reloj sin mover, sin pruebas o con una hora mala es «no se pudo comprobar»', () => {
  for (const reloj of [{ error: { code: 'ENOENT' } }, { stdout: '2026-12-25T15:00\n' }, { stdout: '' }]) {
    const { llamadas, r } = simular(reloj, 0);
    assert.strictEqual(r, 2);
    assert.strictEqual(llamadas.length, 1, 'no llega a correr las pruebas');
  }
  assert.strictEqual(correr({ pruebas: [], log: () => {} }), 2);
  assert.strictEqual(correr({ hora: '24:00', log: () => {} }), 2);
});

test('el filtro encuentra las dos pruebas que fallaban de noche, y CI lo corre', () => {
  const nombres = pruebasDeFechas().map((f) => path.basename(f));
  for (const n of ['ficha-fin-de-venta.test.js', 'cisco-fin-venta-anunciado.test.js']) assert.ok(nombres.includes(n), n);
  const yml = fs.readFileSync(path.join(__dirname, '..', '.github', 'workflows', 'verificar.yml'), 'utf8');
  assert.match(yml, /^\s+npm run pruebas-de-noche$/m);
});
