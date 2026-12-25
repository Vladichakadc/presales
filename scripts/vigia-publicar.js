'use strict';
/* LO QUE HACE EL JOB QUE PUBLICA LA VIGIA (2026-10-02).

   `vigia-fuentes.yml` corre en dos jobs. `medir` pide los documentos a los fabricantes y no
   tiene permiso de escritura; `publicar` si lo tiene (empujar la rama del lock y escribir el
   issue) y no ejecuta nada que venga de fuera. Este archivo es todo lo que `publicar` ejecuta
   del repositorio, y solo usa modulos de Node y datos del propio repositorio: el job no
   instala dependencias, asi que un `require` de un paquete aqui lo dejaria en rojo (lo vigila
   `test/vigia-publicar.test.js`).

   EL RESULTADO DE `medir` SE TRATA COMO DATO, NO COMO ALGO DE FIAR. Antes de copiar el lock
   al repositorio se comprueba contra el de `main` que la corrida solo hizo lo que la vigia
   puede hacer sola, que es justo el tercer estado del lock:
     - el lock solo crece: ninguna entrada desaparece, y no aparece ninguna de una fuente que
       `FUENTES` no declare;
     - en una fuente estable, `hashVerificado` no se mueve: lo mueve una persona con
       `npm run vigia -- --revisado`, nunca la corrida semanal. Sin esta regla, una corrida
       manipulada podria dar por verificado un documento que cambio y apagar la alarma, que es
       el defecto mas caro que este repositorio ha tenido;
     - `pendienteDesde` no se reinicia mientras siga pendiente;
     - una fuente que ya no esta en `FUENTES` no se toca.
   Las dos excepciones son las que `aplicarAlLock` ya tiene: una pagina dinamica
   (`estable: false`) avanza su hash, y un cambio de clase (bytes a texto) abre una linea base
   nueva. Lo que no pasa estas reglas deja el job en rojo y no escribe nada.

   Del informe (`vigia.json`) solo se usa lo que se puede comprobar: cada fuente que cita tiene
   que estar en `FUENTES`, y el fabricante, el documento y la URL se toman de `FUENTES`, no del
   informe. El detalle de un error de red va en codigo en linea y recortado. */
const fs = require('fs');
const path = require('path');
const { FUENTES } = require('../server/seed/legacyData/fuentes');
const { normalizarEntrada, claveDe, LOCK } = require('./vigia-fuentes');

const HEX64 = /^[0-9a-f]{64}$/;
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,6})?Z$/;
const CAMPOS_ENTRADA = new Set(['documento', 'hashVerificado', 'hash', 'clase', 'bytes', 'medido', 'visto', 'pendienteDesde']);
const RAMA = 'vigia/fuentes';

// Las fuentes vigilables, por la misma clave que usa el lock.
function fuentesPorClave(fuentes = FUENTES) {
  const m = new Map();
  for (const [vendor, lista] of Object.entries(fuentes)) {
    for (const f of lista) {
      if (f.url) m.set(claveDe(vendor, f), { vendor, documento: f.documento, url: f.url, estable: f.estable !== false, retirada: !!f.retirada });
    }
  }
  return m;
}

const esEntero = (x) => Number.isInteger(x) && x >= 0;
const esObjeto = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const igual = (a, b) => JSON.stringify(a) === JSON.stringify(b);

function entradaMal(e) {
  if (!esObjeto(e)) return 'no es un objeto';
  for (const k of Object.keys(e)) if (!CAMPOS_ENTRADA.has(k)) return `campo desconocido «${k}»`;
  if (typeof e.documento !== 'string' || e.documento.length > 300) return 'documento';
  const n = normalizarEntrada(e);
  if (!HEX64.test(n.hashVerificado || '')) return 'hashVerificado';
  if (e.clase != null && !['bytes', 'texto', 'datos'].includes(e.clase)) return 'clase';
  if (e.bytes != null && !esEntero(e.bytes)) return 'bytes';
  if (e.medido != null && !ISO.test(e.medido)) return 'medido';
  if (e.visto != null) {
    if (!esObjeto(e.visto) || Object.keys(e.visto).some((k) => !['hash', 'bytes', 'medido'].includes(k))
      || !HEX64.test(e.visto.hash || '') || !esEntero(e.visto.bytes) || !ISO.test(e.visto.medido || '')) return 'visto';
  }
  if (e.pendienteDesde != null && !ISO.test(e.pendienteDesde)) return 'pendienteDesde';
  return null;
}

// null si el lock nuevo es algo que la corrida semanal pudo producir a partir del viejo, o qué
// lo impide.
function validarLock(viejo, nuevo, fuentes = fuentesPorClave()) {
  if (!esObjeto(nuevo) || !esObjeto(nuevo.documentos)) return 'el lock nuevo no tiene `documentos`';
  if (nuevo.revisado != null && !ISO.test(nuevo.revisado)) return 'revisado';
  const antes = (viejo && viejo.documentos) || {};
  for (const clave of Object.keys(antes)) {
    if (!(clave in nuevo.documentos)) return `desapareció la entrada «${clave}»`;
  }
  for (const [clave, e] of Object.entries(nuevo.documentos)) {
    const mal = entradaMal(e);
    if (mal) return `«${clave}»: ${mal}`;
    const f = fuentes.get(clave);
    if (!(clave in antes)) {
      if (!f) return `entrada nueva de una fuente que FUENTES no declara: «${clave}»`;
      if (e.documento !== f.documento) return `«${clave}»: el documento no es el que declara FUENTES`;
      if (e.visto || e.pendienteDesde) return `«${clave}»: una primera medición no puede quedar pendiente`;
      continue;
    }
    if (!f) {
      if (!igual(e, antes[clave])) return `«${clave}» ya no está en FUENTES y la corrida la cambió`;
      continue;
    }
    const v = normalizarEntrada(antes[clave]);
    // La corrida escribe el nombre que hay hoy en FUENTES, o deja el que ya había.
    if (e.documento !== f.documento && e.documento !== v.documento) return `«${clave}»: el documento no es el que declara FUENTES`;
    // EL UNICO CAMBIO DE CLASE QUE LA CORRIDA HACE SOLA es la migracion de las entradas de antes
    // del 2026-09-14, que no llevan `clase` y se leian en bytes, a vigilar el texto. Cualquier
    // otro abriria una linea base nueva con un hash cualquiera, y por ahi una corrida
    // manipulada podria apagar una alarma pendiente: se rechaza y lo mira una persona.
    const claseAntes = antes[clave].clase;
    const claseAhora = e.clase || 'bytes';
    if (claseAntes != null && claseAntes !== claseAhora) return `«${clave}»: cambio de clase ${claseAntes} → ${claseAhora}; eso lo decide una persona`;
    if (claseAntes == null && claseAhora !== 'bytes' && claseAhora !== 'texto') return `«${clave}»: clase`;
    const mismaClase = (claseAntes || 'bytes') === claseAhora;
    if (f.estable && mismaClase) {
      if (normalizarEntrada(e).hashVerificado !== v.hashVerificado) {
        return `«${clave}»: la corrida movió hashVerificado de una fuente estable; eso solo lo hace una persona con --revisado`;
      }
      if (v.pendienteDesde && e.visto && e.pendienteDesde !== v.pendienteDesde) {
        return `«${clave}»: la corrida reinició pendienteDesde`;
      }
    }
  }
  return null;
}

// El informe para el issue, reconstruido con lo que se puede comprobar. Devuelve
// {error} o {informe}.
function informeDe(d, fuentes = fuentesPorClave()) {
  if (!esObjeto(d)) return { error: 'vigia.json no es un objeto' };
  for (const k of ['cambiados', 'inalcanzables']) {
    if (!Array.isArray(d[k])) return { error: `vigia.json sin la lista ${k}` };
  }
  const fuente = (r) => (esObjeto(r) && typeof r.vendor === 'string' && typeof r.url === 'string'
    ? fuentes.get(`${r.vendor}::${r.url}`) : null);
  const cambiados = [];
  for (const r of d.cambiados) {
    const f = fuente(r);
    if (!f) return { error: 'un cambio cita una fuente que FUENTES no declara' };
    const ahora = r.hashVigilado || r.hash;
    if (!HEX64.test(ahora || '') || (r.hashPrevio != null && !HEX64.test(r.hashPrevio)) || !esEntero(r.bytes)) {
      return { error: `el cambio de «${f.documento}» no trae hashes o bytes válidos` };
    }
    if (r.medidoAntes != null && !ISO.test(r.medidoAntes)) return { error: `medidoAntes de «${f.documento}»` };
    cambiados.push({ ...f, antes: (r.hashPrevio || '').slice(0, 16), medidoAntes: r.medidoAntes || null, ahora: ahora.slice(0, 16), bytes: r.bytes });
  }
  const inalcanzables = [];
  for (const r of d.inalcanzables) {
    const f = fuente(r);
    if (!f) return { error: 'una fuente inalcanzable no está en FUENTES' };
    const detalle = String(r.detalle == null ? '' : r.detalle).replace(/\s+/g, ' ').replace(/`/g, "'").trim().slice(0, 200) || 'sin detalle';
    inalcanzables.push({ ...f, detalle });
  }
  // Una fuente declarada retirada que vuelve a leerse: el fabricante la republico. Es opcional
  // (las corridas anteriores no la traen) y solo se acepta si FUENTES la declara retirada.
  const reaparecidas = [];
  for (const r of Array.isArray(d.reaparecidas) ? d.reaparecidas : []) {
    const f = fuente(r);
    if (!f || !f.retirada) return { error: 'una fuente reaparecida no está declarada retirada en FUENTES' };
    reaparecidas.push(f);
  }
  return { informe: { cambiados, inalcanzables, reaparecidas } };
}

function tituloIssue(inf, matrix, cisco, figuras) {
  if (inf.cambiados.length) return `Fuentes del catálogo: ${inf.cambiados.length} cambiaron`;
  if (matrix && !matrix.error && !matrix.limpio) return `Product Matrix de Fortinet: ${matrix.nDifieren} cifra(s) distintas del catálogo`;
  if (matrix && matrix.error) return 'Product Matrix de Fortinet: el contraste no se pudo usar';
  if (cisco && !cisco.error && cisco.nDifieren) return `Fichas de Cisco y Meraki: ${cisco.nDifieren} cifra(s) distintas del catálogo`;
  if (cisco && !cisco.limpio) return 'Fichas de Cisco y Meraki: el contraste no se pudo completar';
  if (cisco && !cisco.error && cisco.nFuera) return `Fichas de Cisco y Meraki: ${cisco.nFuera} modelo(s) que el catálogo no trae`;
  if (figuras && !figuras.error && figuras.nPuertos) return `Puertos de Fortinet: ${figuras.nPuertos} modelo(s) no casan con su ficha`;
  if (figuras && !figuras.error && figuras.nDistintas) return `Figuras de Fortinet: ${figuras.nDistintas} distinta(s) de la ficha publicada`;
  if (figuras && !figuras.error && figuras.nOtra) return `Figuras de Fortinet: ${figuras.nOtra} ficha(s) con otra edición`;
  if (figuras && !figuras.limpio) return 'Figuras de Fortinet: el contraste no se pudo completar';
  if (inf.inalcanzables.length) return `Fuentes del catálogo: ${inf.inalcanzables.length} no se pudieron leer`;
  return 'Vigía de fuentes: no se pudo guardar lo medido';
}

// Si hay que escribir en el issue. Además de un cambio o una fuente sin leer, un push que falló:
// una corrida en rojo que no deja rastro donde se mira es como la vigía pasó tres semanas sin
// avisar (2026-09-21 y 2026-09-28).
const hayQueAvisar = (inf, lock, matrix, cisco, figuras) => inf.cambiados.length > 0 || inf.inalcanzables.length > 0 || (lock && lock.estado === 'fallida')
  || (inf.reaparecidas || []).length > 0
  || !!(matrix && (matrix.error || !matrix.limpio))
  || !!(cisco && (!cisco.limpio || cisco.nFuera))
  || !!(figuras && !figuras.limpio);

// EL CONTRASTE DEL PRODUCT MATRIX (2026-10-14). Lo deja el job `contrastar`, que corrio
// `npm run matrix` sobre un PDF de fortinet.com: es contenido de fuera y se valida aqui campo a
// campo antes de escribirlo en el issue, igual que vigia.json. Este archivo corre en un job sin
// `npm ci`, asi que la validacion es propia y no carga scripts/contrastar-matrix.js.
const ID_FG = /^\d{2,4}[A-Z]$/;
const CAMPO = /^[a-zA-Z]{2,12}$/;
const corto = (x) => String(x == null ? '—' : typeof x === 'object' ? JSON.stringify(x) : x)
  .replace(/\s+/g, ' ').replace(/[`<>]/g, "'").trim().slice(0, 80);
const MAX_FILAS = 40;
function resumenMatrix(d, { aDemanda = false } = {}) {
  if (!esObjeto(d)) return { error: 'matrix.json no es un objeto' };
  const enteros = ['coinciden'];
  for (const k of enteros) if (!esEntero(d[k])) return { error: `matrix.json sin ${k}` };
  for (const k of ['difieren', 'sinLeer', 'nuevos', 'faltan']) if (!Array.isArray(d[k])) return { error: `matrix.json sin la lista ${k}` };
  if (d.edicion != null && !/^PROMTX-\d{4}-R\d{1,4}-[A-Z]{3}$/.test(d.edicion)) return { error: 'edicion con forma desconocida' };
  if (d.hash != null && !HEX64.test(d.hash)) return { error: 'hash del PDF con forma desconocida' };
  if (d.mismoDocumento != null && typeof d.mismoDocumento !== 'boolean') return { error: 'mismoDocumento no es booleano' };
  const filas = (lista, campos) => {
    const out = [];
    for (const x of lista.slice(0, MAX_FILAS)) {
      if (!esObjeto(x) || !ID_FG.test(x.id || '') || !CAMPO.test(x.campo || '')) return null;
      out.push(Object.fromEntries([['id', x.id], ['campo', x.campo], ...campos.map((c) => [c, corto(x[c])])]));
    }
    return out;
  };
  const difieren = filas(d.difieren, ['catalogo', 'documento']);
  const sinLeer = filas(d.sinLeer, ['texto']);
  if (!difieren || !sinLeer) return { error: 'una fila del contraste no tiene modelo o campo válidos' };
  if (![...d.nuevos, ...d.faltan].every((x) => ID_FG.test(x))) return { error: 'un modelo nuevo o que falta no tiene forma de FortiGate' };
  const limpio = !d.difieren.length && !d.sinLeer.length && !d.nuevos.length && !d.faltan.length;
  // La URL sale de fuentes.js, no del artefacto.
  const fuente = (FUENTES.fortinet || []).find((f) => /Product Matrix/i.test(f.documento) && f.url);
  return { matrix: {
    url: fuente ? fuente.url : null, aDemanda: aDemanda === true, edicion: d.edicion || null, hash: d.hash || null, mismoDocumento: d.mismoDocumento ?? null, coinciden: d.coinciden,
    nDifieren: d.difieren.length, nSinLeer: d.sinLeer.length, difieren, sinLeer, nuevos: d.nuevos, faltan: d.faltan, limpio,
  } };
}

function seccionMatrix(m, url) {
  const l = ['## Contraste del Product Matrix (`npm run matrix`)', ''];
  if (m.error) {
    l.push(`El contraste no se pudo usar: \`${corto(m.error)}\`. Hay que correrlo a mano: \`npm run matrix -- <pdf>\`.`, '');
    return l;
  }
  l.push(`Edición ${m.edicion ? `\`${m.edicion}\`` : 'sin código en el pie'} · coinciden ${m.coinciden} · difieren ${m.nDifieren} · sin leer ${m.nSinLeer}`);
  if (m.mismoDocumento === false) l.push('', '**Aviso**: el PDF contrastado no es el que midió el vigía (Fortinet lo cambió entre las dos descargas).');
  if (m.nuevos.length) l.push('', `Modelos que la edición añade: ${m.nuevos.join(', ')}`);
  if (m.faltan.length) l.push('', `Modelos que la edición ya no lista: ${m.faltan.join(', ')}`);
  if (m.difieren.length) {
    l.push('', '| Modelo | Campo | Catálogo | Documento |', '|---|---|---|---|');
    for (const d of m.difieren) l.push(`| ${d.id} | ${d.campo} | ${d.catalogo} | ${d.documento} |`);
    if (m.nDifieren > m.difieren.length) l.push(`| … | | | ${m.nDifieren - m.difieren.length} más en el artefacto |`);
  }
  if (m.sinLeer.length) {
    l.push('', 'Celdas que no se pudieron leer (mirarlas a mano):');
    for (const s of m.sinLeer) l.push(`- ${s.id} ${s.campo}: «${s.texto}»`);
  }
  l.push('', m.limpio && m.aDemanda
    ? 'Contraste pedido a mano sobre la edición ya verificada: sigue casando con el catálogo. No hay nada que marcar.'
    : m.limpio
    ? `Todo casa: la edición no cambia ninguna cifra del catálogo. Se puede marcar revisada con \`npm run vigia -- --revisado fortinet ${url}\` y citar la edición en \`fuentes.js\`.`
    : 'Nada se ha escrito en el catálogo: cada diferencia se corrige a mano en `legacyData/fortinet.js` citando la edición, y después se marca revisada con `npm run vigia -- --revisado`.', '');
  return l;
}

// EL CONTRASTE DE LAS FICHAS DE CISCO Y MERAKI (2026-10-21). Lo deja el job `contrastar_cisco`,
// que trajo de cisco.com y documentation.meraki.com las fichas que cita el catálogo y corrió
// `npm run cisco -- --traer`. Contenido de fuera: se valida aquí antes de escribirlo, y la URL
// tiene que ser una que fuentes.js declare para Cisco, no la que diga el artefacto.
const MODELO_CISCO = /^[A-Za-z0-9][A-Za-z0-9 .()\/-]{2,59}$/;
// Una referencia de pedido que la ficha nombra y el catálogo no trae (2026-10-27): un aviso.
const REFERENCIA_CISCO = /^[A-Za-z0-9][A-Za-z0-9()-]{2,39}$/;
function resumenCisco(d, fuentes = FUENTES) {
  if (!esObjeto(d) || !Array.isArray(d.fichas)) return { error: 'cisco.json no trae la lista de fichas' };
  if (!d.fichas.length || d.fichas.length > MAX_FILAS) return { error: 'cisco.json con un número de fichas imposible' };
  const declaradas = new Set((fuentes.cisco || []).map((f) => f.url).filter(Boolean));
  const fichas = [];
  for (const f of d.fichas) {
    if (!esObjeto(f) || !declaradas.has(f.url)) return { error: 'una ficha del contraste no es una fuente declarada de Cisco' };
    if (!esEntero(f.casan)) return { error: 'una ficha sin el recuento de celdas que casan' };
    for (const k of ['difieren', 'sinLeer', 'sinColumna']) if (!Array.isArray(f[k])) return { error: `una ficha sin la lista ${k}` };
    if (f.error != null && typeof f.error !== 'string') return { error: 'el error de una ficha no es texto' };
    const filas = (lista, campos) => {
      const out = [];
      for (const x of lista.slice(0, MAX_FILAS)) {
        if (!esObjeto(x) || !MODELO_CISCO.test(x.modelo || '') || !CAMPO.test(x.campo || '')) return null;
        out.push(Object.fromEntries([['modelo', x.modelo], ['campo', x.campo], ...campos.map((c) => [c, corto(x[c])])]));
      }
      return out;
    };
    const difieren = filas(f.difieren, ['catalogo', 'ficha', 'etiqueta']);
    const sinLeer = filas(f.sinLeer, ['texto']);
    if (!difieren || !sinLeer) return { error: 'una fila del contraste no tiene modelo o campo válidos' };
    if (!f.sinColumna.every((x) => MODELO_CISCO.test(x))) return { error: 'un modelo sin columna con forma desconocida' };
    const fuera = f.fueraDeCatalogo == null ? [] : f.fueraDeCatalogo;
    if (!Array.isArray(fuera) || !fuera.every((x) => REFERENCIA_CISCO.test(x))) return { error: 'una referencia fuera del catálogo con forma desconocida' };
    const fuente = fuentes.cisco.find((x) => x.url === f.url);
    fichas.push({ url: f.url, documento: fuente.documento, error: f.error ? corto(f.error) : null, casan: f.casan,
      ninguna: !f.error && f.casan === 0 && !f.difieren.length && !f.sinLeer.length,
      nDifieren: f.difieren.length, difieren, sinLeer, sinColumna: f.sinColumna.slice(0, MAX_FILAS),
      fueraDeCatalogo: fuera.slice(0, MAX_FILAS) });
  }
  const suma = (k) => fichas.reduce((a, f) => a + (Array.isArray(f[k]) ? f[k].length : f[k] || 0), 0);
  const nErrores = fichas.filter((f) => f.error || f.ninguna).length;
  // `limpio` es el contraste de cifras; lo que el catálogo no trae avisa aparte (`nFuera`).
  return { cisco: { fichas, nFichas: fichas.length, casan: suma('casan'), nDifieren: suma('nDifieren'), nSinLeer: suma('sinLeer'),
    nSinColumna: suma('sinColumna'), nErrores, nFuera: suma('fueraDeCatalogo'),
    limpio: !suma('nDifieren') && !suma('sinLeer') && !suma('sinColumna') && !nErrores } };
}

function seccionCisco(c) {
  const l = ['## Contraste de las fichas de Cisco y Meraki (`npm run cisco`)', ''];
  if (c.error) {
    l.push(`El contraste no se pudo usar: \`${corto(c.error)}\`. Hay que traer las fichas y correrlo a mano: \`npm run cisco -- <carpeta>\`.`, '');
    return l;
  }
  l.push(`${c.nFichas} fichas · casan ${c.casan} · difieren ${c.nDifieren} · sin leer ${c.nSinLeer} · modelos sin columna ${c.nSinColumna} · fichas que no se pudieron usar ${c.nErrores}`);
  const dif = c.fichas.flatMap((f) => f.difieren.map((d) => ({ ...d, documento: f.documento })));
  if (dif.length) {
    l.push('', '| Modelo | Campo | Catálogo | Ficha | Fila |', '|---|---|---|---|---|');
    for (const d of dif.slice(0, MAX_FILAS)) l.push(`| ${d.modelo} | ${d.campo} | ${d.catalogo} | ${d.ficha} | ${d.etiqueta} |`);
  }
  const sin = c.fichas.flatMap((f) => f.sinLeer.map((d) => `- ${d.modelo} ${d.campo}: «${d.texto}»`));
  if (sin.length) l.push('', 'Celdas que no se pudieron leer (mirarlas a mano):', ...sin.slice(0, MAX_FILAS));
  const col = c.fichas.flatMap((f) => f.sinColumna.map((m) => `- ${m}: su ficha (${f.documento}) ya no lo nombra en ninguna cabecera`));
  if (col.length) l.push('', ...col.slice(0, MAX_FILAS));
  const fuera = c.fichas.filter((f) => (f.fueraDeCatalogo || []).length).map((f) => `- ${f.documento}: ${f.fueraDeCatalogo.join(', ')}`);
  if (fuera.length) {
    l.push('', 'Modelos que la ficha nombra y el catálogo no trae (aviso: decidir si entran, o declararlos en `REVISADAS` de `scripts/contrastar-cisco.js` con su motivo):', ...fuera.slice(0, MAX_FILAS));
  }
  const mal = c.fichas.filter((f) => f.error || f.ninguna);
  if (mal.length) {
    l.push('', 'Fichas que no se pudieron usar (esto **no** es «sin cambios»):');
    for (const f of mal) l.push(`- ${f.documento}: ${f.error ? `\`${f.error}\`` : 'no dio ninguna celda (la maquetación o las etiquetas cambiaron)'}`, `  - ${f.url}`);
  }
  l.push('', 'Nada se ha escrito en el catálogo: cada diferencia se corrige a mano en `legacyData/cisco.js` citando la ficha, y la entrada de `fuentes.js` dice de qué fecha es.', '');
  return l;
}

// LAS FIGURAS DE FORTINET (2026-11-09, mejora propuesta al cerrar el PR #149). Lo deja el job
// `contrastar_figuras`, que bajó de fortinet.com las fichas del lock de figuras y rehízo las de las
// que cambiaron. Contenido de fuera: el documento, su URL y cada figura tienen que ser los del lock
// del repositorio, no lo que diga el artefacto; las cifras, números finitos.
const { MODELOS_DE } = require('./puertos-fortinet.js');
const LOCK_FIGURAS = path.join(__dirname, 'figuras-fortinet.lock.json');
const ESTADOS_DOC = new Set(['igual', 'otraEdicion', 'error']);
const RESULTADOS_PUERTOS = new Set(['igual', 'distinto', 'error']);
const RESULTADOS_FIG = new Set(['igual', 'distinta', 'error']);
const esCifra = (x) => typeof x === 'number' && Number.isFinite(x) && x >= 0;
function resumenFiguras(d, lock = JSON.parse(fs.readFileSync(LOCK_FIGURAS, 'utf8')), modelosDe = MODELOS_DE) {
  if (!esObjeto(d) || !Array.isArray(d.documentos)) return { error: 'figuras.json no trae la lista de documentos' };
  const declarados = lock.documentos || {};
  if (!d.documentos.length || d.documentos.length > Object.keys(declarados).length) return { error: 'figuras.json con un número de documentos imposible' };
  const vistos = new Set();
  const documentos = [];
  for (const x of d.documentos) {
    if (!esObjeto(x) || !Object.prototype.hasOwnProperty.call(declarados, x.documento) || vistos.has(x.documento)) {
      return { error: 'un documento del contraste no está en el lock de figuras, o está repetido' };
    }
    vistos.add(x.documento);
    const dec = declarados[x.documento];
    if (x.url !== dec.url) return { error: `la URL de ${x.documento} no es la del lock de figuras` };
    if (!ESTADOS_DOC.has(x.estado)) return { error: `estado desconocido en ${x.documento}` };
    if (x.estado === 'error' && typeof x.error !== 'string') return { error: `${x.documento} falló sin decir por qué` };
    if (!Array.isArray(x.figuras) || x.figuras.length > MAX_FILAS) return { error: `${x.documento} sin una lista de figuras válida` };
    const figuras = [];
    for (const f of x.figuras) {
      const enLock = esObjeto(f) && lock.figuras[f.ruta];
      if (!enLock || enLock.documento !== x.documento) return { error: `una figura de ${x.documento} no es suya en el lock` };
      if (!RESULTADOS_FIG.has(f.resultado)) return { error: `resultado desconocido en ${f.ruta}` };
      if (f.resultado !== 'error' && !(esCifra(f.diferencia) && esCifra(f.tope))) return { error: `${f.ruta} sin diferencia o tope numéricos` };
      figuras.push({ ruta: f.ruta, resultado: f.resultado, diferencia: f.diferencia, tope: f.tope,
        error: f.resultado === 'error' ? corto(f.error) : null });
    }
    // Los puertos (2026-12-25): los modelos tienen que ser EXACTAMENTE los que esa ficha trae; uno de menos
    // sería un modelo sin comprobar que nadie echaría en falta.
    const esperados = x.estado === 'error' ? [] : (modelosDe[x.documento] || []);
    if (!Array.isArray(x.puertos) || x.puertos.length !== esperados.length
      || x.puertos.some((p, i) => !esObjeto(p) || p.modelo !== esperados[i])) return { error: `${x.documento} sin los puertos de sus modelos` };
    const puertos = [];
    for (const p of x.puertos) {
      if (!RESULTADOS_PUERTOS.has(p.resultado)) return { error: `resultado desconocido en los puertos de ${p.modelo}` };
      if (p.resultado === 'error' ? typeof p.error !== 'string' : !(typeof p.ficha === 'string' && typeof p.catalogo === 'string')) {
        return { error: `los puertos de ${p.modelo} no dicen qué se leyó` };
      }
      puertos.push({ modelo: p.modelo, resultado: p.resultado, ficha: corto(p.ficha), catalogo: corto(p.catalogo),
        error: p.resultado === 'error' ? corto(p.error) : null });
    }
    documentos.push({ documento: x.documento, url: dec.url, estado: x.estado, error: x.estado === 'error' ? corto(x.error) : null, figuras, puertos });
  }
  const figs = documentos.flatMap((x) => x.figuras);
  const nOtra = documentos.filter((x) => x.estado === 'otraEdicion').length;
  const nErrores = documentos.filter((x) => x.estado === 'error').length + figs.filter((f) => f.resultado === 'error').length;
  const nDistintas = figs.filter((f) => f.resultado === 'distinta').length;
  const pu = documentos.flatMap((x) => x.puertos);
  const nPuertos = pu.filter((p) => p.resultado === 'distinto').length;
  const nPuertosError = pu.filter((p) => p.resultado === 'error').length;
  return { figuras: { documentos, nDocumentos: documentos.length, nOtra, nErrores, nDistintas, nModelos: pu.length, nPuertos, nPuertosError,
    todas: d.todas === true, limpio: !nOtra && !nErrores && !nDistintas && !nPuertos && !nPuertosError } };
}

function seccionFiguras(g) {
  const l = ['## Figuras de Fortinet (`npm run figuras-fortinet -- --traer`)', ''];
  if (g.error) {
    l.push(`El contraste no se pudo usar: \`${corto(g.error)}\`. Se corre a mano con \`npm run figuras-fortinet -- --rehacer <carpeta>\` sobre las fichas traídas.`, '');
    return l;
  }
  l.push(`${g.nDocumentos} fichas · otra edición ${g.nOtra} · figuras distintas ${g.nDistintas} · sin comprobar ${g.nErrores}`);
  for (const x of g.documentos.filter((y) => y.estado === 'otraEdicion' || y.figuras.some((f) => f.resultado !== 'igual'))) {
    l.push('', x.estado === 'otraEdicion' ? `**${x.documento}**: Fortinet publica otra edición (${x.url})` : `**${x.documento}** (misma edición)`);
    for (const f of x.figuras) {
      l.push(f.resultado === 'error' ? `- ${f.ruta}: no se pudo rehacer, \`${f.error}\``
        : `- ${f.ruta}: ${f.resultado === 'igual' ? 'IGUAL' : '**DISTINTA**'} (diferencia ${f.diferencia}, tope ${f.tope})`);
    }
  }
  const mal = g.documentos.filter((x) => x.estado === 'error');
  if (mal.length) {
    l.push('', 'Fichas que no se pudieron bajar (esto **no** es «sin cambios»):');
    for (const x of mal) l.push(`- ${x.documento}: \`${x.error}\``, `  - ${x.url}`);
  }
  const malos = g.documentos.flatMap((x) => x.puertos.filter((p) => p.resultado !== 'igual').map((p) => ({ ...p, url: x.url })));
  l.push('', `Puertos contra la «Ordering Information»: ${g.nModelos} modelos · distintos ${g.nPuertos} · sin comprobar ${g.nPuertosError}`);
  for (const p of malos) {
    l.push(p.resultado === 'error' ? `- ${p.modelo}: no se pudo comprobar, \`${p.error}\`` : `- ${p.modelo}: **DISTINTO**, la ficha da \`${p.ficha}\` y el catálogo \`${p.catalogo}\``, `  - ${p.url}`);
  }
  if (malos.length) l.push('', 'Se mira la ficha y se corrige `PUERTOS` en `legacyData/fortinet.js` citándola, o se declara el caso con su motivo en `scripts/puertos-fortinet.js`.');
  l.push('', 'IGUAL: con la misma caja, la edición nueva da el mismo dibujo; la figura servida sigue valiendo. DISTINTA: el dibujo cambió o se movió de sitio: hay que traer la ficha a una rama `fuente/*`, mirar su página «Hardware» y volver a medir la caja. Nada se ha escrito en el repositorio.', '');
  return l;
}

// Cuando la corrida no llega a publicarse: la medición no terminó, no se pudo bajar o no pasó la
// validación. El motivo puede citar una clave del artefacto, así que va en código en línea.
const TITULO_FALLO = 'Vigía de fuentes: la corrida no se publicó';
function cuerpoFallo(motivo, corrida) {
  const m = String(motivo == null ? '' : motivo).replace(/\s+/g, ' ').replace(/`/g, "'").trim().slice(0, 300) || 'sin detalle';
  return ['## La corrida de la vigía no se publicó', '',
    `Motivo: \`${m}\``, '',
    'No se copió nada al repositorio ni se empujó la rama. Si el motivo es la validación, lo medido',
    'no respeta lo que la vigía puede hacer sola (el lock solo crece y un hash verificado no se mueve',
    'sin `--revisado`): hay que mirarlo antes de volver a lanzarla.', '',
    `Corrida: ${corrida}`, '',
    '---', '_Generado por [Claude Code](https://claude.ai/code)_'].join('\n');
}

// `lock` dice qué pasó con la medición de esta semana: {estado, enlace}. `estado` es el que
// deja el paso de la rama (empujada, sin-cambios, retenida o fallida) y `enlace`, el PR
// abierto o el enlace para abrirlo.
function cuerpoIssue(inf, lock, matrix, cisco, figuras) {
  const l = [];
  if (matrix) l.push(...seccionMatrix(matrix, matrix.url || 'la URL del Product Matrix'));
  if (cisco && (!cisco.limpio || cisco.nFuera)) l.push(...seccionCisco(cisco));
  if (figuras && !figuras.limpio) l.push(...seccionFiguras(figuras));
  if (inf.cambiados.length) {
    l.push('## Fuentes que cambiaron', '');
    l.push('El documento oficial ya no es el mismo que se usó para verificar el catálogo.');
    l.push('Abrirlo, leerlo y aplicar el dato con el importador que corresponda');
    l.push('(`npm run cps`, `npm run juniper`, `npm run huawei`), que contrasta antes de escribir.', '');
    for (const r of inf.cambiados) {
      l.push(`- **${r.vendor}** — ${r.documento}`);
      l.push(`  - ${r.url}`);
      l.push(`  - medido antes: \`${r.antes}\` el ${r.medidoAntes || 'desconocido'}`);
      l.push(`  - ahora: \`${r.ahora}\` (${r.bytes} bytes)`);
    }
    l.push('');
  }
  if ((inf.reaparecidas || []).length) {
    l.push('## Fuentes retiradas que vuelven a publicarse', '');
    l.push('`fuentes.js` las declara retiradas por el fabricante, y esta semana se leyeron: hay que abrirlas,');
    l.push('contrastarlas con lo que el catálogo tomó de la copia y, si siguen, quitar `retirada`.', '');
    for (const r of inf.reaparecidas) l.push(`- **${r.vendor}** — ${r.documento}`, `  - ${r.url}`);
    l.push('');
  }
  if (inf.inalcanzables.length) {
    l.push('## Fuentes que no se pudieron leer', '');
    l.push('Esto **no** es «sin cambios»: es que no se pudo comprobar. Un 403 es política de');
    l.push('egreso y se reporta, no se rodea; en ese caso el pendiente vuelve a la ruta A de');
    l.push('`IMPORTAR-CATALOGO.md`, correrlo desde una máquina propia.', '');
    for (const r of inf.inalcanzables) {
      l.push(`- **${r.vendor}** — ${r.documento}: \`${r.detalle}\``);
      l.push(`  - ${r.url}`);
    }
    l.push('');
  }
  if (lock && lock.estado === 'empujada') {
    l.push('## El lock de esta corrida', '');
    l.push(`Lo medido está en la rama \`${RAMA}\`. Para que el vigía lo recuerde la semana que viene hay que fusionarlo: ${lock.enlace}`);
    l.push('');
  } else if (lock && lock.estado === 'retenida') {
    l.push('## El lock de esta corrida', '');
    l.push(`La rama \`${RAMA}\` tiene encima un commit que no es del vigía y no se pisó: lo medido esta semana está solo en el artefacto de la corrida.`);
    l.push('');
  } else if (lock && lock.estado === 'fallida') {
    l.push('## El lock de esta corrida', '');
    l.push(`No se pudo empujar la rama \`${RAMA}\` (el motivo está en la corrida): lo medido esta semana está solo en el artefacto.`);
    l.push('');
  }
  l.push('---', '_Generado por [Claude Code](https://claude.ai/code)_');
  return l.join('\n');
}

// CLI del job `publicar`: `node scripts/vigia-publicar.js <carpeta del artefacto>`. Valida,
// copia el lock al repositorio y deja `informe.json` en la misma carpeta para el paso del
// issue. Sale con 1 si algo no pasa la validación, sin escribir nada.
function principal(dir, lockRepo = LOCK) {
  const leer = (rel) => JSON.parse(fs.readFileSync(path.join(dir, rel), 'utf8'));
  const fuentes = fuentesPorClave();
  const nuevo = leer('server/seed/legacyData/fuentes.lock.json');
  let viejo = { documentos: {} };
  if (fs.existsSync(lockRepo)) viejo = JSON.parse(fs.readFileSync(lockRepo, 'utf8'));
  const malLock = validarLock(viejo, nuevo, fuentes);
  if (malLock) throw new Error(`el lock de la corrida no pasa la validación: ${malLock}`);
  const { error, informe } = informeDe(leer('vigia.json'), fuentes);
  if (error) throw new Error(`vigia.json no pasa la validación: ${error}`);
  fs.writeFileSync(lockRepo, `${JSON.stringify(nuevo, null, 2)}\n`);
  fs.writeFileSync(path.join(dir, 'informe.json'), `${JSON.stringify(informe, null, 2)}\n`);
  return informe;
}

if (require.main === module) {
  const dir = process.argv[2] || '.';
  try {
    const inf = principal(dir);
    console.log(`[vigia] lock validado y copiado · ${inf.cambiados.length} cambio(s) · ${inf.inalcanzables.length} inalcanzable(s)`);
  } catch (e) {
    console.error(`[vigia] ${e.message}`);
    // Para que el paso del issue diga por qué no se publicó.
    try { fs.writeFileSync(path.join(dir, 'rechazo.json'), JSON.stringify({ motivo: e.message })); } catch { /* sin carpeta */ }
    process.exit(1);
  }
}

module.exports = {
  RAMA, TITULO_FALLO, fuentesPorClave, validarLock, informeDe, tituloIssue, hayQueAvisar, cuerpoIssue, cuerpoFallo, principal,
  resumenMatrix, resumenCisco, resumenFiguras,
};
