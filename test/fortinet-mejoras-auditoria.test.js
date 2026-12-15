'use strict';
// Las mejoras de la auditoria del dimensionador de Fortinet (2026-12-14, motor 7.5.0), hechas prueba:
//   1 · precio: no se recomienda un modelo si otro vigente cumple con la misma holgura o mas y
//       cuesta menos de lista. Se barre por segmentos, capas y caudales, no se mira un caso.
//   2 · renovacion: la serie instalada decide el modelo del BOM; un texto que no se reconoce bloquea.
//   4 · fin de venta anunciado: avisa y baja de prioridad; y el segmento dice cuando cambio la eleccion.
//   6 · sesiones por usuario: con usuarios se piden; TP con SSL profundo avisa que Fortinet no lo mide.
//   5 · (2026-12-15, motor 7.6.0) 1200G y 1201G con las cifras objetivo de su folleto: sin SSL, y
//       toda cotizacion con ellos sale con el aviso `cifras-objetivo`.
const test = require('node:test');
const assert = require('node:assert');

const M = require('../public/js/fortinet-motor.js');
const fortinet = require('../server/seed/legacyData/fortinet.js');
const SKUS = require('../server/seed/legacyData/fortinetSkus.js');

const CAT = {
  models: fortinet.MODELS.map((m) => ({ ...m, eol: !m.hwSku,
    elpN: ((SKUS[m.id] || []).find((x) => x.sku === m.hwSku) || {}).p ?? null })),
  bundles: fortinet.BUNDLES, care: fortinet.CARE, funciones: fortinet.FUNCIONES,
  serviciosSdwan: fortinet.SERVICIOS_SDWAN, terminos: fortinet.TERMINOS, fortios: fortinet.FORTIOS,
  ems: fortinet.EMS_LICENCIAS, sase: fortinet.SASE_USUARIOS,
  datasetVersion: 'fortinet@prueba',
};
const evaluar = (esc) => M.evaluar(esc, CAT, { hoy: '2026-12-14T00:00:00Z' });
const sitio = (mbps, capa, seg, extra = {}) => ({
  sitio: { segmento: seg },
  topologia: { rol: 'none', enlaces: [{ id: 1, tipo: 'DIA', down: mbps, overlay: false }] },
  trafico: { interVlanMbps: 0 },
  seguridad: { capa, funciones: [] },
  escala: { usuarios: 50, sesionesPorUsuario: 50, vidaSesionS: 30 },
  politica: { crecimientoPct: 0, techoPct: 100 },
  ...extra,
});
const rango = (c) => (c.eol ? 2 : c.modelo.eolAnnounced ? 1 : 0);
const BARRIDO = [];
for (const seg of ['branch', 'campus', 'dc']) {
  for (const capa of ['fw', 'ngfw', 'tp']) {
    for (let mb = 50; mb <= 200000; mb = Math.round(mb * 1.3)) BARRIDO.push([seg, capa, mb]);
  }
}

test('mejora 1 · ninguna recomendacion tiene otro modelo vigente mas barato con la misma holgura o mas', () => {
  let vistos = 0;
  for (const [seg, capa, mb] of BARRIDO) {
    const r = evaluar(sitio(mb, capa, seg));
    if (!r.recomendacion) continue;
    vistos += 1;
    const rec = r.recomendacion;
    if (rec.modelo.elpN == null) continue;
    const mejor = r.elegibles.filter((c) => c !== rec && rango(c) <= rango(rec) && c.modelo.elpN != null
      && !c.modelo.variante && !c.modelo.modular && c.soporta >= rec.soporta && c.modelo.elpN < rec.modelo.elpN);
    assert.deepStrictEqual(mejor.map((c) => c.id), [], `${seg} ${capa} ${mb} Mbps: ${rec.id}`);
  }
  assert.ok(vistos > 100, `el barrido recorre de verdad (${vistos})`);
});

test('mejora 1 · cuando el precio cambia la eleccion, el informe dice cual se descarto y cuanto ahorra', () => {
  const r = evaluar(sitio(1000, 'fw', 'campus'));
  assert.ok(r.porPrecio, 'campus a 1 Gbps en firewall: hay uno mas barato que el de segmento');
  assert.strictEqual(r.recomendacion.id, r.porPrecio.elegido);
  assert.ok(r.porPrecio.ahorro > 0);
  assert.strictEqual(r.porPrecio.ahorro, r.porPrecio.precioDescartado - r.porPrecio.precioElegido);
  assert.ok(r.supuestos.some((x) => x.includes(`Se recomienda ${r.porPrecio.elegido}`) && x.includes(r.porPrecio.descartado)));
});

test('mejora 4 · un fin de venta anunciado avisa, y no se recomienda mientras haya uno vigente que cumpla', () => {
  const anunciados = CAT.models.filter((m) => m.hwSku && m.eolAnnounced).map((m) => m.id);
  assert.ok(anunciados.includes('FortiGate 60F'), 'el 60F tiene fin de venta anunciado');
  for (const [seg, capa, mb] of BARRIDO) {
    const r = evaluar(sitio(mb, capa, seg));
    if (!r.recomendacion || !anunciados.includes(r.recomendacion.id)) continue;
    assert.ok(!r.elegibles.some((c) => rango(c) === 0), `${seg} ${capa} ${mb}: ${r.recomendacion.id} con un vigente elegible`);
  }
  const r = evaluar(sitio(100, 'ngfw', 'branch', { seleccion: { manual: 'FortiGate 60F' } }));
  const c60 = r.candidatos.find((c) => c.id === 'FortiGate 60F');
  assert.ok(c60.avisos.some((a) => a.codigo === 'FIN_VENTA_ANUNCIADO'));
  assert.ok(c60.elegible, 'sigue siendo elegible hasta su ultimo pedido');
});

test('mejora 4 · cuando el segmento sube la eleccion por encima de uno menor, lo dice', () => {
  const r = evaluar(sitio(1000, 'ngfw', 'campus'));
  assert.ok(r.porSegmento, 'campus a 1 Gbps en NGFW');
  assert.strictEqual(r.porSegmento.elegido, r.recomendacion.id);
  assert.notStrictEqual(r.porSegmento.menor, r.recomendacion.id);
  assert.ok(r.elegibles.some((c) => c.id === r.porSegmento.menor), 'el menor tambien cumplia');
  const sin = evaluar(sitio(1000, 'ngfw', 'branch'));
  assert.strictEqual(sin.porSegmento, null, 'en sucursal no hay nada que explicar');
});

const RENOV = (serie, extra = {}) => sitio(100, 'ngfw', 'branch', {
  comercial: { motivo: 'renovacion', serieInstalada: serie,
    justificacionEol: 'Renovacion de servicios de un equipo instalado hasta su reemplazo en 2027', ...extra },
});

test('mejora 2 · la renovacion se arma con el modelo instalado, no con el recomendado', () => {
  const r = evaluar(RENOV('FG-60F FGT60FTK00000000'));
  assert.strictEqual(r.instalado.id, 'FortiGate 60F');
  assert.strictEqual(r.seleccion.id, 'FortiGate 60F');
  assert.notStrictEqual(r.recomendacion.id, 'FortiGate 60F', 'la recomendacion para compra nueva sigue siendo otra');
  assert.ok(r.bom.filas.length > 0 && r.bom.filas.every((f) => /-0060F-/.test(f.sku)), 'solo servicios del 60F');
  assert.ok(!r.bom.filas.some((f) => f.cat === 'Equipo'), 'en renovacion no se cotiza la caja');
});

test('mejora 2 · un 200F instalado renueva con el precio de la lista Q4, sin quedar en consultar', () => {
  const r = evaluar(RENOV('FortiGate 200F', { bundle: 'ent', anios: 1 }));
  assert.strictEqual(r.seleccion.id, 'FortiGate 200F');
  const linea = r.bom.filas.find((f) => f.sku === 'FC-10-F200F-809-02-12');
  assert.ok(linea, 'la renovacion Enterprise a 12 meses del 200F');
  const lista = SKUS['FortiGate 200F'].find((x) => x.sku === 'FC-10-F200F-809-02-12');
  assert.strictEqual(linea.unit, lista.p, 'al centimo de la lista');
  assert.ok(!r.bloqueos.some((b) => b.codigo === 'precio-fuera-de-lista'));
});

test('mejora 2 · una serie instalada que no nombra un modelo del catalogo bloquea y lo dice', () => {
  const r = evaluar(RENOV('una caja cualquiera'));
  assert.strictEqual(r.instalado.id, null);
  assert.strictEqual(r.quoteGate, 'BLOCKED');
  const b = r.bloqueos.find((x) => x.codigo === 'serie-instalada-sin-modelo');
  assert.ok(b && b.campo === 'comercial.serieInstalada');
});

test('mejora 2 · el modelo se lee de un nombre, un codigo o un prefijo de numero de serie', () => {
  const ids = CAT.models;
  const de = (t) => (M.modeloInstalado(t, ids) || {}).id || null;
  assert.strictEqual(de('FortiGate 60F'), 'FortiGate 60F');
  assert.strictEqual(de('FG-200F · FG200FT0000000'), 'FortiGate 200F');
  assert.strictEqual(de('FGT60FTK00000000'), 'FortiGate 60F');
  assert.strictEqual(de('fg-1000f'), 'FortiGate 1000F');
  assert.strictEqual(de('FG-1001F'), 'FortiGate 1001F', 'el 1001F no se confunde con el 1000F');
  assert.strictEqual(de('FG 90G'), 'FortiGate 90G');
  assert.strictEqual(de('FG9HG0000000000'), null, 'un prefijo que no se conoce no se adivina');
  assert.strictEqual(de(''), null);
});

test('mejora 6 · con usuarios hay que dar sesiones por usuario o las medidas; el diseno sigue, la cotizacion no', () => {
  const sin = evaluar(sitio(100, 'ngfw', 'branch', { escala: { usuarios: 3000 } }));
  assert.ok(sin.faltan.includes('escala.sesionesPorUsuario'));
  assert.strictEqual(sin.quoteGate, 'BLOCKED');
  assert.ok(sin.recomendacion, 'el diseno se sigue evaluando');
  assert.strictEqual(evaluar(sitio(100, 'ngfw', 'branch', { escala: { usuarios: 0 } })).faltan.includes('escala.sesionesPorUsuario'), false);
  const medidas = evaluar(sitio(100, 'ngfw', 'branch', { escala: { usuarios: 3000, sesionesMedidas: 200000 } }));
  assert.strictEqual(medidas.faltan.includes('escala.sesionesPorUsuario'), false, 'las sesiones medidas bastan');
});

test('mejora 6 · TP con inspeccion SSL profunda avisa; sin SSL no', () => {
  const con = (capa, funciones) => evaluar(sitio(1000, capa, 'branch', { seguridad: { capa, funciones } }));
  const avisa = (r) => r.avisos.some((a) => a.codigo === 'tp-con-ssl-sin-cifra');
  const tpSsl = con('tp', ['chkSsl']);
  assert.ok(avisa(tpSsl));
  assert.notStrictEqual(tpSsl.quoteGate, 'READY');
  assert.ok(!avisa(con('tp', [])), 'TP sin descifrar es la cifra que Fortinet publica');
  assert.ok(!avisa(con('ngfw', [])));
  // La inspeccion profunda eleva un NGFW a Threat Protection, asi que tambien es TP con SSL.
  const ng = con('ngfw', ['chkSsl']);
  assert.strictEqual(ng.detalle.capa.k, 'tp');
  assert.ok(avisa(ng));
});

test('mejora 5 · 1200G y 1201G entran con las cifras objetivo del folleto, sin SSL y con los SKU de la lista Q4', () => {
  const por = (id) => fortinet.MODELS.find((m) => m.id === `FortiGate ${id}`);
  for (const [id, cod, hw, ent] of [['1200G', 'G1K2G', 85000, 72250], ['1201G', 'G12G1', 100000, 85000]]) {
    const m = por(id);
    assert.ok(m, `${id} en el catalogo`);
    assert.match(m.cifrasObjetivo.documento, /FG-1200G-PB-20260813/, `${id}: la fuente es el folleto`);
    assert.match(m.cifrasObjetivo.nota, /Target performance, subject to final values/);
    // Las siete cifras que el folleto publica; ninguna otra se inventa.
    assert.deepStrictEqual([m.fw, m.vpn, m.ips, m.ngfw, m.tp, m.sess, m.cps], [397000, 102000, 54000, 45000, 40000, 40000000, 1000000]);
    assert.strictEqual(m.ssl, null, `${id}: el folleto no publica SSL Inspection`);
    assert.strictEqual(m.policies, null);
    assert.strictEqual(m.psu.watts, undefined, `${id}: sin consumo publicado`);
    assert.strictEqual(m.hwSku, `FG-${id}`);
    assert.strictEqual(SKUS[m.id].find((x) => x.sku === m.hwSku).p, hw, `${id}: precio de lista del hardware`);
    assert.strictEqual(m.lic.ent.sku, `FC-10-${cod}-809-02-DD`);
    assert.strictEqual(m.lic.ent.y1, ent);
    assert.strictEqual(m.lic.sdwanSvc.addon.sku, `FC-10-${cod}-1389-02-DD`);
    assert.deepStrictEqual(m.puertos.map((p) => `${p.n}x${p.vel}`), ['8x10', '12x10', '4x25', '4x100']);
  }
});

test('mejora 5 · una cotizacion con el 1200G nunca sale lista para enviar: lleva el aviso cifras-objetivo', () => {
  const r = evaluar(sitio(35000, 'tp', 'dc'));
  assert.strictEqual(r.recomendacion.id, 'FortiGate 1200G', 'centro de datos con TP a 35 Gbps');
  const a = r.avisos.find((x) => x.codigo === 'cifras-objetivo');
  assert.ok(a, 'avisa que son cifras objetivo');
  assert.strictEqual(a.nivel, 'warning');
  assert.match(a.fuente, /FG-1200G-PB-20260813/);
  assert.notStrictEqual(r.quoteGate, 'READY');
  // Un modelo con ficha publicada no lleva el aviso.
  const otro = evaluar(sitio(20000, 'tp', 'dc'));
  assert.ok(otro.recomendacion && !otro.recomendacion.modelo.cifrasObjetivo);
  assert.ok(!otro.avisos.some((x) => x.codigo === 'cifras-objetivo'));
});
