'use strict';
// EL ÚLTIMO DÍA DE PEDIDO SE CUENTA EN BOGOTÁ (2026-12-15, encargo del dueño: «Arregla también la fecha»).
// Un `lastOrder` es el último día en que el equipo se pide. Antes se comparaba `Date.parse(lastOrder) <
// Date.now()`, y `Date.parse('2027-01-31')` es las 00:00 UTC, las 19:00 del 30 de enero en Bogotá: el
// equipo caía como vencido cinco horas antes de su último día y ese día entero. Ahora vence cuando el
// día de Bogotá (UTC-5, sin horario de verano) ya es posterior. Se fija:
//   a. ficha.js: la víspera a las 19:30, el último día entero y su último minuto aún se piden; vence a las
//      00:00 de Bogotá del día siguiente;
//   b. el portal (catalogProjection.fueraDeVenta) y el Excel (bom.cicloDelEquipo) dicen lo mismo;
//   c. ningún archivo vuelve a comparar un `lastOrder` con la hora UTC.
const fs = require('fs');
const path = require('path');
const test = require('node:test');
const assert = require('node:assert');
const { cargar } = require('./ayuda/navegador');

const { FICHA } = cargar('public/js/ficha.js');
const { BOM } = cargar('public/js/pqc.js', 'public/js/bom.js');
const { fueraDeVenta } = require('../server/services/catalogProjection');

const ULTIMO = '2027-01-31';
const MOMENTOS = [
  // [hora UTC, hora en Bogotá, ¿vencido?]
  ['2027-01-31T00:30:00Z', '30 ene 19:30', false], // antes vencía aquí
  ['2027-01-31T15:00:00Z', '31 ene 10:00', false], // y aquí: el último día entero
  ['2027-02-01T04:59:00Z', '31 ene 23:59', false],
  ['2027-02-01T05:00:00Z', '1 feb 00:00', true],
  ['2027-03-01T12:00:00Z', '1 mar 07:00', true],
];

test('a. ficha.js: el último día de pedido aún se pide en Bogotá; vence a las 00:00 del día siguiente', () => {
  const m = { id: 'X', eolAnnounced: { pid: 'X', lastOrder: ULTIMO } };
  for (const [utc, bogota, vencido] of MOMENTOS) {
    const t = Date.parse(utc);
    assert.strictEqual(FICHA.eosVencido(m, t), vencido, `${bogota} en Bogotá`);
    assert.strictEqual(FICHA.pedidoVencido(ULTIMO, t), vencido, `${bogota} en Bogotá`);
  }
  assert.strictEqual(FICHA.diaBogota(Date.parse('2027-02-01T04:59:00Z')), '2027-01-31');
  assert.strictEqual(FICHA.pedidoVencido('declarado', Date.parse('2030-01-01')), false, 'sin fecha no vence');
  assert.strictEqual(FICHA.eosVencido({ id: 'X' }), false);
});

test('b. el portal y el Excel dicen lo mismo que ficha.js', () => {
  const specs = { eolAnnounced: { pid: 'X', lastOrder: ULTIMO } };
  const anunciado = BOM.cicloDe({ id: 'X', eolAnnounced: specs.eolAnnounced });
  for (const [utc, bogota, vencido] of MOMENTOS) {
    const t = Date.parse(utc);
    assert.strictEqual(fueraDeVenta(false, specs, t), vencido, `portal, ${bogota} en Bogotá`);
    const c = BOM.cicloDelEquipo(anunciado, t);
    assert.match(c.linea, vencido ? /está fuera de venta/ : /fin de venta anunciado/, `Excel, ${bogota} en Bogotá`);
  }
  assert.strictEqual(fueraDeVenta(true, {}, Date.parse('2020-01-01')), true, 'eol: true sigue fuera de venta');
});

test('c. ningún archivo compara un lastOrder con la hora UTC', () => {
  const archivos = ['public/js/ficha.js', 'public/js/cisco-motor.js', 'public/js/bom.js', 'public/js/comparador.js',
    'server/services/catalogProjection.js', 'server/services/cacheRespuestas.js', 'scripts/catalogo-check.js'];
  for (const a of archivos) {
    const js = fs.readFileSync(path.join(__dirname, '..', a), 'utf8');
    assert.doesNotMatch(js, /Date\.parse\([^)]*(lastOrder|\bf\b)\)/, `${a}: Date.parse de una fecha de último pedido es las 00:00 UTC`);
    // El día UTC en una línea que decide si un último pedido venció (el nombre del Excel o la fecha de un
    // perfil guardado no deciden nada y se quedan como están).
    for (const linea of js.split('\n').filter((l) => /lastOrder|vencid/.test(l))) {
      assert.doesNotMatch(linea, /new Date\(\)\.toISOString\(\)/, `${a}: el día UTC no es el día de Bogotá: ${linea.trim()}`);
    }
  }
});
