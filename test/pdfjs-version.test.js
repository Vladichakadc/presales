'use strict';
// pdfjs-dist va fijado a la versión exacta que trae pdf-parse 2 (2026-12-14).
//
// POR QUÉ. `scripts/contrastar-matrix.js` pide a pdf.js los trozos con su posición, y lo hace con
// el MISMO pdf.js que pdf-parse usa para el texto: los umbrales de NOTA_MAX y TITULO_MIN se
// midieron con esa versión. El 2026-12-14 Dependabot subió pdfjs-dist sola a 5.7.284 en el grupo
// de desarrollo (#213): quedaron dos pdf.js distintos en el lock, y esa versión cae en el rango de
// GHSA-hq66-cqwq-w95j (>=5.6.83 <6.2.108), así que `npm run auditar` frenó y main quedó en rojo,
// sin despliegue. Dependabot ya no la toca (`.github/dependabot.yml`); esta prueba frena que vuelva
// a separarse de pdf-parse por cualquier otro camino. Se mueven juntas: al subir pdf-parse, se pone
// en package.json la versión de pdfjs-dist que declara la nueva.
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');

const RAIZ = path.join(__dirname, '..');
const leer = (ruta) => JSON.parse(fs.readFileSync(path.join(RAIZ, ruta), 'utf8'));

test('pdfjs-dist, a la versión exacta que trae pdf-parse', () => {
  const pkg = leer('package.json');
  const lock = leer('package-lock.json');
  const pdfParse = lock.packages['node_modules/pdf-parse'];
  assert.ok(pdfParse, 'pdf-parse no está en el lock');
  const deParse = pdfParse.dependencies && pdfParse.dependencies['pdfjs-dist'];
  assert.match(deParse || '', /^\d+\.\d+\.\d+$/, `pdf-parse ya no fija pdfjs-dist a una versión exacta (${deParse}): revisar esta prueba`);
  assert.strictEqual(pkg.devDependencies['pdfjs-dist'], deParse,
    `package.json pide pdfjs-dist ${pkg.devDependencies['pdfjs-dist']} y pdf-parse trae ${deParse}: van juntas`);
});

test('una sola copia de pdfjs-dist en el lock', () => {
  const lock = leer('package-lock.json');
  const copias = Object.keys(lock.packages).filter((k) => /(^|\/)node_modules\/pdfjs-dist$/.test(k));
  assert.deepStrictEqual(copias, ['node_modules/pdfjs-dist'],
    `hay más de un pdf.js en el lock: ${copias.join(', ')}`);
});
