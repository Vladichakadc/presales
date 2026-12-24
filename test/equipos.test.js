'use strict';
/* BUSCAR UN EQUIPO POR SU NOMBRE (2026-12-23, mejora propuesta al cerrar el PR #232). Lo que se ve lo
   conduce `test/e2e/e2e-buscador-equipos.js`; aquí se fija lo que no puede desincronizarse: que la lista
   traiga TODOS los equipos (el fallo de origen fue «no está» de uno que sí estaba), que el enlace deje
   pulsada la plataforma donde el motor pone a ese equipo y que las cifras lleguen en Mbps. */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { cargar } = require('./ayuda/navegador');
const E = require('../server/services/equipos');
const P = require('../server/services/catalogProjection');
const cifras = require('../server/services/cifrasCotizador');

const RAIZ = path.join(__dirname, '..');
const leer = (p) => fs.readFileSync(path.join(RAIZ, p), 'utf8');
const n = (a) => JSON.parse(JSON.stringify(a));

test('están todos los equipos de los ocho dimensionadores y del portal, una vez cada uno', async () => {
  const lista = await E.indice();
  const claves = lista.map((e) => `${e.v}::${cifras.normalizarModelo(e.id)}`);
  assert.equal(new Set(claves).size, claves.length, 'un equipo sale dos veces');
  const hay = new Set(claves);
  const dims = { huawei: ['toDimensionadorHuawei'], cisco: ['toDimensionadorCisco'], fortinet: ['toDimensionadorFortinet'],
    juniper: ['toDimensionadorJuniper'], mikrotik: ['toDimensionadorMikrotik'], aruba: ['toDimensionadorAruba'],
    nokia: ['toDimensionadorNokiaRouter', 'toDimensionadorNokia'] };
  for (const [v, fns] of Object.entries(dims)) {
    for (const fn of fns) {
      const d = await P[fn]();
      for (const m of [...d.models, ...(d.sdwan || [])]) assert.ok(hay.has(`${v}::${cifras.normalizarModelo(m.id)}`), `falta ${v} ${m.id}`);
    }
  }
  for (const [g, filas] of Object.entries(await P.toIndexPR())) {
    const v = g.startsWith('hw_') ? 'huawei' : g;
    for (const m of filas) assert.ok(hay.has(`${v}::${cifras.normalizarModelo(m.model)}`), `falta ${v} ${m.model}`);
  }
});

test('el enlace deja pulsada la plataforma del motor, y sus parámetros existen en la página', async () => {
  const H = require('../public/js/huawei-motor.js');
  const C = require('../public/js/cisco-motor.js');
  for (const e of await E.equipos()) {
    if (e.pagina) assert.ok(fs.existsSync(path.join(RAIZ, 'public', e.pagina)), `${e.id}: ${e.pagina} no existe`);
    if (!e.abre) { assert.deepEqual(e.enlace, {}, `${e.id}: no se elige de una lista`); continue; }
    assert.equal(e.enlace.consulta, e.id);
    if (e.vendor === 'huawei') assert.ok(H.PLATAFORMAS[e.enlace.platSeg].de(e.m), `${e.id}: ${e.enlace.platSeg}`);
    if (e.vendor === 'cisco') assert.ok(C.PLATAFORMAS[e.enlace.plataforma].es(e.m), `${e.id}: ${e.enlace.plataforma}`);
    const html = leer(`public/${e.pagina}`);
    for (const k of Object.keys(e.enlace).filter((x) => x !== 'consulta')) assert.ok(html.includes(`id="${k}"`), `${e.pagina} no tiene #${k}`);
  }
});

test('la página de cada fabricante es la de la barra de navegación', () => {
  const g = cargar('public/js/equipos.js');
  g.location.pathname = '/';
  vm.runInContext(leer('public/js/navegacion.js'), g, { filename: 'navegacion.js' });
  assert.deepEqual(n(E.PAGINAS), Object.fromEntries(n(g.NAVFAB.FABRICANTES).map((f) => [f.id, f.dim])));
});

test('la capacidad de Nokia llega en Mbps, y lo que no existe es null', async () => {
  assert.equal((await E.detalle('nokia', '7250 IXR-e')).m.cap, 300000);
  assert.equal(await E.detalle('huawei', 'NOEXISTE'), null);
  assert.equal(await E.detalle('constructor', 'AR611W'), null);
});

test('un SSR, un firewall y lo que solo está en el portal no heredan el ciclo de vida respaldado', async () => {
  for (const e of await E.equipos()) {
    if (e.familia === 'ssr' || e.familia === 'firewall' || e.soloPortal) assert.equal(e.cicloVida.respaldado, false, e.id);
  }
});

test('el orden: exacto, empieza así, lo lleva dentro, fabricante o serie; y no depende del catálogo', async () => {
  const g = cargar('public/js/equipos.js');
  g.location.pathname = '/';
  vm.runInContext(leer('public/js/navegacion.js'), g, { filename: 'navegacion.js' });
  const lista = await E.indice();
  const ids = (q, l) => n(g.EQUIPOS.buscar(l || lista, q, (e) => !!e.eol)).map((e) => e.id);
  assert.equal(ids('ar 611 w')[0], 'AR611W');
  assert.equal(ids('Huawei AR611W')[0], 'AR611W');
  assert.equal(ids('SRX 345')[0], 'SRX345');
  assert.deepEqual(ids('x'), [], 'con un carácter no se busca');
  assert.ok(ids('huawei').length > 50);
  assert.deepEqual(ids('ar6', [...lista].reverse()), ids('ar6'));
  const aruba = g.EQUIPOS.buscar(lista, 'aruba', (e) => !!e.eol);
  const primeroFuera = aruba.findIndex((e) => e.eol);
  assert.ok(primeroFuera > 0 && aruba.slice(primeroFuera).every((e) => e.eol), 'los fuera de venta, detrás');
});
