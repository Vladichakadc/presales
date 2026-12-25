#!/usr/bin/env node
'use strict';
// LAS PRUEBAS QUE TOCAN FECHAS, CON EL RELOJ DE NOCHE (2026-12-25, mejora propuesta al cerrar el PR #236).
//
// El último día de pedido vence al terminar ese día en Bogotá (PR #222). De 00:00 a 05:00 UTC, el día de Bogotá
// y el UTC son distintos, y dos pruebas que calculaban «ayer» en UTC ponían CI en rojo solo a esas horas: quien
// miraba por la mañana no veía nada. Aquí se vuelven a correr a las 00:30 UTC sea la hora que sea.
//
// Solo entran las pruebas que tocan fechas (TOCA_FECHAS). El reloj lo pone `faketime` (paquete de Ubuntu) y no
// un Date sustituido: los módulos de public/js/ se cargan en otro contexto, con su propio Date.
//
//   npm run pruebas-de-noche                 a las 00:30 UTC de hoy
//   npm run pruebas-de-noche -- --hora=04:30
//
// Sale 0 si pasan, 1 si alguna falla y 2 si no se pudo comprobar (sin faketime, o sin que mueva el reloj).
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');

const RAIZ = path.join(__dirname, '..');
const TOCA_FECHAS = /Date\.now\(\)|new Date\(\)|lastOrder/;
const HORA = '00:30';

function pruebasDeFechas(dir = path.join(RAIZ, 'test')) {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.test.js'))
    .filter((f) => TOCA_FECHAS.test(fs.readFileSync(path.join(dir, f), 'utf8'))).sort()
    .map((f) => path.join(dir, f));
}

function correr({ hora = HORA, pruebas = pruebasDeFechas(), ejecutar = spawnSync, hoy = new Date(), log = console.log } = {}) {
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(hora)) { log(`--hora=${hora}: se espera HH:MM, en UTC`); return 2; }
  if (!pruebas.length) { log('Ninguna prueba toca fechas: el filtro dejó de encontrarlas'); return 2; }
  const cuando = `${hoy.toISOString().slice(0, 10)} ${hora}:00`;
  const env = { ...process.env, TZ: 'UTC' };
  const con = (args, extra) => ejecutar('faketime', [cuando, process.execPath, ...args], { env, cwd: RAIZ, ...extra });

  // El control: si faketime no mueve el reloj de Node, todo pasaría sin haber probado nada.
  const c = con(['-p', 'new Date().toISOString().slice(0, 16)'], { encoding: 'utf8' });
  if (c.error) { log(`No se pudo lanzar faketime (${c.error.code}): sudo apt-get install faketime`); return 2; }
  const visto = String(c.stdout || '').trim();
  if (visto !== cuando.slice(0, 16).replace(' ', 'T')) { log(`faketime no mueve el reloj: se pidió ${cuando} y Node ve ${visto || 'nada'}`); return 2; }

  log(`${pruebas.length} archivos de prueba que tocan fechas, a las ${cuando} UTC`);
  const r = con(['--test', ...pruebas], { stdio: 'inherit' });
  if (r.status === 0) return 0;
  log(`::error title=pruebas-de-noche::Alguna prueba falla a las ${hora} UTC. Si calcula «hoy» o «ayer» para un lastOrder, tiene que usar el día de Bogotá.`);
  return 1;
}

module.exports = { pruebasDeFechas, correr, HORA };

if (require.main === module) {
  const arg = process.argv.slice(2).find((a) => a.startsWith('--hora='));
  process.exitCode = correr(arg ? { hora: arg.slice(7) } : {});
}
