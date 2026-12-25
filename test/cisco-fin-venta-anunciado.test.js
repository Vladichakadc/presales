'use strict';
// CISCO NO RECOMIENDA UN FIN DE VENTA ANUNCIADO MIENTRAS UN VIGENTE SIN ANUNCIO CUMPLE (motor 1.1.0,
// 2026-12-15). Medido sobre los escenarios del contrato: 14 de los 60 con recomendado proponían un
// Catalyst 8200/8300/8500 con boletín de fin de venta, con un Secure Router G2 sin anuncio que
// también cumplía. Es la regla de Fortinet 7.5.0 (FIN_VENTA_ANUNCIADO). Las fechas de último pedido
// se fijan relativas a hoy para que la prueba no caduque cuando pase la del boletín real.
const test = require('node:test');
const assert = require('node:assert');
const M = require('../public/js/cisco-motor.js');
const { cargar } = require('./ayuda/navegador');
const { MODELS } = require('../server/seed/legacyData/cisco.js');

const { FICHA } = cargar('public/js/ficha.js');
const DIA = 24 * 3600 * 1000;
// El día de BOGOTÁ, como la regla: `lastOrder` vence al terminar ese día allí (PR #222). Con el día UTC, estas
// pruebas fallaban de 00:00 a 05:00 UTC y ponían CI en rojo sin que nada estuviera mal (2026-12-25).
const fecha = (dias) => new Date(Date.now() - 5 * 3600 * 1000 + dias * DIA).toISOString().slice(0, 10);
const opciones = { rango: FICHA.rango, recomendar: FICHA.recomendar };
const base = { modo: 'link', bwMbps: 500, dirMult: 2, headPct: 30, perfil: 'sdwan', plataforma: 'xe', seguridad: 'ninguna' };
const ANUNCIADO = 'Catalyst 8300-1N1S-6T';

// El catálogo con el fin de venta del Catalyst a 120 días: anunciado y todavía pedible.
const conAnuncio = (dias) => MODELS.map((m) => (m.eolAnnounced
  ? { ...m, eolAnnounced: { ...m.eolAnnounced, lastOrder: fecha(dias) } } : m));

test('el más ajustado tiene fin de venta anunciado: se propone el vigente sin anuncio que cumple', () => {
  const ev = M.evaluar(conAnuncio(120), base, opciones);
  assert.strictEqual(ev.orden[0].id, ANUNCIADO, 'el orden por capacidad no cambia: el Catalyst sigue siendo el más ajustado');
  assert.ok(ev.recomendado, 'hay recomendado');
  assert.ok(!ev.recomendado.eolAnnounced, `se recomienda uno sin anuncio, no ${ev.recomendado.id}`);
  assert.strictEqual(ev.finVentaEvitado.m.id, ANUNCIADO);
  assert.strictEqual(ev.finVentaEvitado.lastOrder, fecha(120));
  assert.ok(ev.finVentaEvitado.sucesor, 'el boletín nombra sucesor y se devuelve');
});

test('el anunciado sigue en la lista y lleva su aviso con la fecha y el sucesor', () => {
  const ev = M.evaluar(conAnuncio(120), base, opciones);
  const f = ev.candidatos.find((x) => x.m.id === ANUNCIADO);
  assert.ok(f, 'sigue entre los candidatos: se puede elegir a mano para ampliar un parque');
  const aviso = f.avisos.find((a) => /^Fin de venta anunciado/.test(a));
  assert.ok(aviso && aviso.includes(fecha(120)) && aviso.includes('sucesor'), aviso);
});

test('si solo cumple un anunciado, se recomienda: hasta su último pedido se puede comprar', () => {
  const soloAnunciados = conAnuncio(120).filter((m) => m.eolAnnounced || !/^Cisco Secure Router/.test(m.id));
  const ev = M.evaluar(soloAnunciados, base, opciones);
  assert.ok(ev.recomendado && ev.recomendado.eolAnnounced, 'sin vigente sin anuncio, el anunciado sigue siendo la respuesta');
  assert.strictEqual(ev.finVentaEvitado, null);
});

test('con la fecha de último pedido vencida no hay aviso de anuncio: FICHA lo trata como fuera de venta', () => {
  const ev = M.evaluar(conAnuncio(-1), base, opciones);
  assert.ok(ev.recomendado && !ev.recomendado.eolAnnounced);
  const f = ev.filas.find((x) => x.m.id === ANUNCIADO);
  assert.ok(!f.avisos.some((a) => /^Fin de venta anunciado/.test(a)));
  assert.strictEqual(ev.finVentaEvitado, null, 'no se "evitó" nada: ya no era recomendable');
});

test('sin opciones de FICHA también se prefiere el vigente sin anuncio', () => {
  const ev = M.evaluar(conAnuncio(120), base);
  assert.ok(ev.recomendado && !ev.recomendado.eolAnnounced);
});

test('la versión del motor sube con la regla', () => {
  assert.strictEqual(M.VERSION_MOTOR, '1.1.0');
});
