'use strict';
/* FUENTES RETIRADAS EN LA PESTAÑA Y EN EL PORTAL (2026-12-27). `fuentes.js` ya declaraba `retirada` y el
   vigía ya la contaba aparte, pero la pestaña de fuentes seguía enlazando al 404 y, como el lock conserva
   la última lectura buena, la daba por «Sin cambios». */
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { cargar } = require('./ayuda/navegador');
const { FUENTES } = require('../server/seed/legacyData/fuentes');
const { listo } = require('../server/services/catalogoEnMemoria');
const { toFuentes } = require('../server/services/catalogProjection');

const retiradas = Object.entries(FUENTES).flatMap(([v, l]) => l.filter((f) => f.retirada).map((f) => ({ v, f })));

// procedencia.js pide la cuenta al cargarse, y el cargador común no trae `fetch`.
function procedencia() {
  const g = { console, setTimeout, fetch: () => Promise.resolve({ ok: false }) };
  g.window = g;
  g.document = { readyState: 'complete', addEventListener() {}, getElementById: () => null, querySelector: () => null, querySelectorAll: () => [] };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'public/js/procedencia.js'), 'utf8'), g);
  return g.PROCEDENCIA;
}

test('cada retirada declarada dice cuándo y por qué', () => {
  assert.ok(retiradas.length >= 6, `solo ${retiradas.length} retiradas`);
  for (const { f } of retiradas) {
    assert.match(f.retirada.fecha, /^\d{4}-\d{2}-\d{2}$/, f.documento);
    assert.ok(f.retirada.motivo, f.documento);
    assert.ok(f.url, `${f.documento}: sin URL no hay nada retirado`);
  }
});

test('/api/fuentes la da como retirada aunque el lock guarde una lectura buena', async () => {
  await listo();
  const datos = await toFuentes();
  for (const { v, f } of retiradas) {
    const s = datos[v].fuentes.find((x) => x.url === f.url);
    assert.deepStrictEqual(s.vigilancia, { estado: 'retirada', desde: f.retirada.fecha, motivo: f.retirada.motivo }, f.documento);
  }
});

test('la pestaña la nombra sin enlazarla y el portal la cuenta aparte', () => {
  const P = procedencia();
  const base = { documento: 'Ficha vieja', url: 'https://acme.example/vieja.pdf', fecha: '2026-01-01', estado: 'vigente', meses: 1 };
  const viva = P.filaProcedencia(base, 'huawei');
  assert.match(viva, /href="https:\/\/acme\.example\/vieja\.pdf"/);
  const ida = P.filaProcedencia({ ...base, retirada: { fecha: '2026-12-07', motivo: '404' }, vigilancia: { estado: 'retirada', desde: '2026-12-07', motivo: '404' } }, 'huawei');
  assert.doesNotMatch(ida, /href=/);
  assert.match(ida, /Ficha vieja/);
  assert.match(ida, /Retirada por el fabricante.*desde 2026-12-07/s);

  const p = cargar('public/js/fuentes-portal.js');
  const r = p.FUENTES_PORTAL.resumenVigilancia({ fuentes: [{ vigilancia: { estado: 'retirada', desde: '2026-12-07' } }] });
  assert.strictEqual(r.retiradas, 1);
  assert.strictEqual(r.noComprobadas, 0);
  assert.match(p.FUENTES_PORTAL.celdaVigia({ estado: 'ok', resumen: r }), /1 retirada por el fabricante/);
});
