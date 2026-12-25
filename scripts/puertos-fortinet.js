'use strict';
// LOS PUERTOS DE LOS FORTIGATE, CONTRA LA «ORDERING INFORMATION» DE SU FICHA (2026-12-25, mejora propuesta
// al cerrar el PR #235 y aprobada por el dueño: «ejecuta mejora propuesta»).
//
// `PUERTOS` (legacyData/fortinet.js) se transcribe a mano y de ahí salen el eje de puertos del motor y el
// texto «Interfaces» de la ficha, el portal y el cotizador. Hasta el PR #235 quince series decían otra cosa
// que su ficha. Aquí se lee, SKU a SKU, la línea de pedido («4x 100GE/40GE QSFP28 slots, 12x 25GE SFP28…»)
// y se compara con el catálogo. Solo compara: nunca escribe en legacyData/.
//
// Quien lo corre cada lunes es `contrastar_figuras` (scripts/figuras-fortinet.js --traer), que ya baja esas
// fichas. A mano, sobre una carpeta de fichas traídas:
//   npm run puertos-fortinet -- <carpeta> [--json]      0 todo casa · 1 algo difiere · 2 algo no se pudo leer
//
// FALLA CERRADO: una línea que no aparece, un puerto sin velocidad o sin medio, o dos líneas distintas para
// el mismo SKU son ERROR, nunca «casa».
const fs = require('fs');
const path = require('path');
const cp = require('child_process');

// Qué modelos trae cada ficha. La prueba exige que todo modelo con puertos esté aquí o en SIN_FICHA.
const MODELOS_DE = {
  'fortigate-fortiwifi-30g-series.pdf': ['FortiGate 30G', 'FortiGate 31G', 'FortiWiFi 30G', 'FortiWiFi 31G'],
  'fortigate-fortiwifi-40f-series.pdf': ['FortiGate 40F', 'FortiGate 40F-3G4G'],
  'fortigate-fortiwifi-50g-series.pdf': ['FortiGate 50G', 'FortiGate 51G', 'FortiWiFi 50G', 'FortiWiFi 51G', 'FortiWiFi 50G-SFP',
    'FortiWiFi 50G-DSL', 'FortiGate 50G-5G', 'FortiGate 51G-5G', 'FortiWiFi 50G-5G-II'],
  'fortigate-fortiwifi-60f-series.pdf': ['FortiGate 60F', 'FortiGate 61F'],
  'fortigate-70f-series.pdf': ['FortiGate 71F'],
  'fortigate-fortiwifi-70g-series.pdf': ['FortiGate 70G', 'FortiGate 71G', 'FortiWiFi 70G', 'FortiWiFi 71G', 'FortiWiFi 70G-POE'],
  'fortigate-fortiwifi-80f-series.pdf': ['FortiGate 80F', 'FortiGate 81F'],
  'fortigate-90g-series.pdf': ['FortiGate 90G', 'FortiGate 91G'],
  'fortigate-120g-series.pdf': ['FortiGate 120G', 'FortiGate 121G'],
  'fortigate-200g-series.pdf': ['FortiGate 200G', 'FortiGate 201G'],
  'fortigate-400f-series.pdf': ['FortiGate 400F', 'FortiGate 401F'],
  'fortigate-400g-series.pdf': ['FortiGate 400G', 'FortiGate 401G'],
  'fortigate-600f-series.pdf': ['FortiGate 600F'],
  'fortigate-700g-series.pdf': ['FortiGate 700G', 'FortiGate 701G'],
  'fortigate-900g-series.pdf': ['FortiGate 900G', 'FortiGate 901G'],
  'fortigate-1000f-series.pdf': ['FortiGate 1000F', 'FortiGate 1001F'],
  'fortigate-1800f-series.pdf': ['FortiGate 1800F', 'FortiGate 1801F'],
  'fortigate-2600f-series.pdf': ['FortiGate 2600F', 'FortiGate 2601F'],
  'fortigate-3000f-series.pdf': ['FortiGate 3000F', 'FortiGate 3001F'],
  'fortigate-3000g-series.pdf': ['FortiGate 3000G', 'FortiGate 3001G'],
  'fortigate-3200f-series.pdf': ['FortiGate 3200F', 'FortiGate 3201F'],
  'fortigate-3500f-series.pdf': ['FortiGate 3500F', 'FortiGate 3501F'],
  'fortigate-3500g-series.pdf': ['FortiGate 3500G', 'FortiGate 3501G'],
  'fortigate-3700f-series.pdf': ['FortiGate 3700F', 'FortiGate 3701F'],
  'fortigate-3800g-series.pdf': ['FortiGate 3800G', 'FortiGate 3801G'],
  'fortigate-4200f-series.pdf': ['FortiGate 4200F', 'FortiGate 4201F'],
  'fortigate-4400f-series.pdf': ['FortiGate 4400F', 'FortiGate 4401F'],
  'fortigate-4800f-series.pdf': ['FortiGate 4800F', 'FortiGate 4801F'],
};
const SIN_FICHA = {
  'FortiGate 70F': 'su ficha por serie ya solo pide el 71F («FortiGate 71F Series»); sus puertos salen del Product Matrix',
  'FortiGate 100F': 'fuera de venta: solo queda su ficha coreana, que el vigía no baja',
  'FortiGate 200F': 'fuera de venta: solo queda su ficha coreana, que el vigía no baja',
  'FortiGate 1200G': 'sin ficha por serie todavía: sus puertos salen del folleto FG-1200G-PB-20260813',
  'FortiGate 1201G': 'sin ficha por serie todavía: sus puertos salen del folleto FG-1200G-PB-20260813',
};

// Puertos dedicados que la línea de pedido suma sin decirlo y la tabla de hardware de la MISMA ficha separa.
// El catálogo cuenta los de datos. Si Fortinet pasa a desglosarlos en la línea, la resta sobra y el
// contraste da DISTINTO: es lo que se quiere, que alguien lo mire.
const DEDICADOS = {
  '1800F': { clave: '1|RJ45', n: 2, motivo: '«GE RJ45 Management Ports: 2» y «Hardware Accelerated GE RJ45 Ports: 16»' },
  '4200F': { clave: '25|SFP28', n: 2, motivo: '2 ranuras HA' },
  '4400F': { clave: '25|SFP28', n: 2, motivo: '2 ranuras HA' },
  '4800F': { clave: '50|SFP56', n: 4, motivo: '2 ranuras HA y 2 AUX' },
};
// Erratas de la ficha: la línea escribe dos veces, idéntico, el mismo tramo de puertos. Se cuenta una vez solo
// en el SKU declarado; en cualquier otro, una repetición sale DISTINTO y la mira una persona.
const REPETIDAS = {
  'FortiGate 51G-5G': '«5x GE RJ45 ports (including 4x Internal Ports, 1x WAN Ports)» sale dos veces seguidas en la ficha R17',
};
const serieDe = (modelo) => modelo.replace(/^Forti(?:Gate|WiFi) /, '').replace(/^(\d+)1([A-Z])$/, '$10$2');

const VEL_DEL_MEDIO = { SFP: 1, 'SFP+': 10, SFP28: 25, SFP56: 50, QSFP28: 100, QSFP56: 200, 'QSFP-DD': 400 };
const MEDIOS = ['QSFP-DD', 'QSFP56', 'QSFP28', 'QSFP+', 'SFP56', 'SFP28', 'SFP+', 'SFP'];

const limpiar = (t) => String(t).replace(/[‐‑‒–]/g, '-').replace(/ /g, ' ').replace(/\s+/g, ' ');
const escapar = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// El SKU como lo escribe la ficha; el de un FortiWiFi puede llevar detrás el código regional.
const skuDe = (modelo) => modelo.replace(/^FortiGate /, 'FG-').replace(/^FortiWiFi /, 'FWF-');

// La descripción que sigue al SKU, hasta el siguiente producto. Un SKU sin una cantidad detrás es una
// mención (un accesorio que lo nombra), no su línea de pedido.
function lineasDe(texto, modelo) {
  const re = new RegExp(`(?<![A-Za-z0-9-])${escapar(skuDe(modelo))}(?:-\\[RC\\])? (?=\\d+ ?[xX] )(.*?)(?=Forti(?:Gate|WiFi)[ -]|Hyperscale|Optional|Accessories|Transceivers|$)`, 'g');
  return [...limpiar(texto).matchAll(re)].map((m) => m[1].trim().slice(0, 600));
}

// Cuántos de los puertos de un tramo son de gestión o HA, según su propio paréntesis.
function dedicadosDelParentesis(p) {
  let n = 0;
  for (const trozo of p.split(/,| and /)) {
    if (!/\b(?:HA|MGMT|Management)\b/i.test(trozo)) continue;
    const m = /(\d+) ?x\b/i.exec(trozo);
    n += m ? Number(m[1]) : 1;
  }
  return n;
}

// Pura: la descripción de un SKU → {'100|QSFP28': 4, …} con solo los puertos de datos. Lanza si no la entiende.
function leerLinea(linea, { repetida = false } = {}) {
  const parentesis = [];
  // Los paréntesis se apartan: sus «3x Internal Ports» no son puertos nuevos.
  const plano = linea.replace(/\(([^)]*)\)/g, (_, p) => { parentesis.push(p); return `#${parentesis.length - 1}#`; });
  const cuenta = {};
  const vistos = new Set();
  for (const m of plano.matchAll(/(\d+) ?[xX] (.*?)(?=(?:,| and| with|\.)? ?\d+ ?[xX] |$)/g)) {
    const n = Number(m[1]);
    // Lo que sigue a la primera frase (chips, fuentes, radio) no describe el puerto.
    let t = m[2].split(/,|\. |\.$| with | SPU | NP\d|Wireless/)[0].trim();
    const notas = [...t.matchAll(/#(\d+)#/g)].map((x) => parentesis[Number(x[1])]);
    t = t.replace(/#\d+#/g, '').trim();
    const esPuerto = /\b(?:ports?|slots?)\b/i.test(t) || /RJ45|SFP|BASE-?T/i.test(t);
    if (!esPuerto || /\bDSL\b/i.test(t)) continue; // discos, fuentes, módulo DSL
    if (/\b(?:HA|MGMT|Management)\b/i.test(t)) continue; // tramo entero dedicado
    const tramo = `${n}|${t}|${notas.join('|')}`;
    if (repetida && vistos.has(tramo)) continue;
    vistos.add(tramo);
    const datos = n - notas.reduce((a, p) => a + dedicadosDelParentesis(p), 0);
    if (datos < 0) throw new Error(`«${n}x ${t}» tiene más puertos dedicados que puertos`);
    if (!datos) continue;
    const rj = /RJ45|BASE-?T|\bPoE\b/i.test(t);
    const jaula = MEDIOS.find((x) => new RegExp(`(?<![A-Z])${escapar(x)}(?![A-Z0-9+-])`).test(t));
    if (!rj && !jaula) throw new Error(`«${n}x ${t}» no dice su medio`);
    const vels = [...t.matchAll(/(?<![A-Z0-9])(\d+(?:\.\d+)?) ?G(?:E|b)?(?![A-Za-z0-9])/g)].map((x) => Number(x[1]));
    if (/(?<!\d ?)(?<![A-Za-z0-9])GE\b/.test(t)) vels.push(1);
    let vel = Math.max(0, ...vels);
    if (!vel && jaula) vel = VEL_DEL_MEDIO[jaula] || 0;
    if (!vel) throw new Error(`«${n}x ${t}» no dice su velocidad`);
    const medio = rj ? (jaula ? 'RJ45/SFP' : 'RJ45') : jaula;
    const clave = `${vel}|${medio}`;
    cuenta[clave] = (cuenta[clave] || 0) + datos;
  }
  if (!Object.keys(cuenta).length) throw new Error('la línea no da ningún puerto');
  return cuenta;
}

// Lo mismo, desde el catálogo. Un par compartido con cobre es «RJ45/SFP», sea la jaula SFP o SFP+.
function delCatalogo(puertos) {
  const cuenta = {};
  for (const { n, vel, medios } of puertos) {
    const medio = medios[0] === 'RJ45' && medios.length > 1 ? 'RJ45/SFP' : medios[0];
    cuenta[`${vel}|${medio}`] = (cuenta[`${vel}|${medio}`] || 0) + n;
  }
  return cuenta;
}

const texto = (c) => Object.entries(c).sort(([a], [b]) => parseFloat(b) - parseFloat(a) || a.localeCompare(b))
  .map(([k, n]) => { const [v, m] = k.split('|'); return `${n}x ${v}GE ${m}`; }).join(' + ');

// Una ficha (su texto) contra los modelos que trae. Pura.
function comparar(documento, textoFicha, modelos) {
  return (MODELOS_DE[documento] || []).map((modelo) => {
    const r = { modelo, resultado: 'error', catalogo: null, ficha: null, error: null };
    try {
      const m = modelos.find((x) => x.id === modelo);
      if (!m || !m.puertos) throw new Error('el catálogo no trae sus puertos');
      r.catalogo = texto(delCatalogo(m.puertos));
      const lineas = lineasDe(textoFicha, modelo);
      if (!lineas.length) throw new Error(`${skuDe(modelo)} no sale en la «Ordering Information»`);
      const leidas = [...new Set(lineas.map((l) => {
        const c = leerLinea(l, { repetida: Object.prototype.hasOwnProperty.call(REPETIDAS, modelo) });
        const d = DEDICADOS[serieDe(modelo)];
        if (d) c[d.clave] = (c[d.clave] || 0) - d.n;
        return texto(c);
      }))];
      if (leidas.length > 1) throw new Error(`dos líneas distintas para el mismo SKU: ${leidas.join(' / ')}`);
      r.ficha = leidas[0];
      r.resultado = r.ficha === r.catalogo ? 'igual' : 'distinto';
    } catch (e) { r.error = String(e.message).slice(0, 200); }
    return r;
  });
}

// `-raw` sigue el orden del contenido: cada SKU queda junto a su descripción; con `-layout` se cruzan columnas.
const textoDe = (pdf) => cp.execFileSync('pdftotext', ['-q', '-raw', pdf, '-'], { maxBuffer: 64 * 1024 * 1024, stdio: ['ignore', 'pipe', 'ignore'] }).toString();

// Un PDF que no se puede leer es un error de cada uno de sus modelos, nunca una lista vacía.
function compararPdf(documento, pdf, modelos = require('../server/seed/legacyData/fortinet').MODELS, leer = textoDe) {
  let t;
  try { t = leer(pdf); } catch (e) {
    const error = e.code === 'ENOENT' ? 'falta pdftotext (Poppler)' : 'pdftotext no pudo leer la ficha';
    return (MODELOS_DE[documento] || []).map((modelo) => ({ modelo, resultado: 'error', catalogo: null, ficha: null, error }));
  }
  return comparar(documento, t, modelos);
}

const lineaDe = (p) => (p.resultado === 'igual' ? `CASA     ${p.modelo}: ${p.ficha}`
  : p.resultado === 'distinto' ? `DISTINTO ${p.modelo}: la ficha da ${p.ficha}; el catálogo, ${p.catalogo}`
    : `ERROR    ${p.modelo}: ${p.error}`);

function main(argv) {
  const args = argv.slice(2);
  const carpeta = args.find((a) => !a.startsWith('--'));
  if (!carpeta) { console.error('Uso: npm run puertos-fortinet -- <carpeta con las fichas en PDF> [--json]'); return 2; }
  const todo = Object.keys(MODELOS_DE).flatMap((d) => {
    const pdf = path.join(carpeta, d);
    return fs.existsSync(pdf) ? compararPdf(d, pdf)
      : MODELOS_DE[d].map((modelo) => ({ modelo, resultado: 'error', catalogo: null, ficha: null, error: `no está ${d} en la carpeta` }));
  });
  const n = (e) => todo.filter((p) => p.resultado === e).length;
  if (args.includes('--json')) console.log(JSON.stringify(todo, null, 1));
  else {
    for (const p of todo) console.log(lineaDe(p));
    for (const [m, motivo] of Object.entries(SIN_FICHA)) console.log(`SIN FICHA ${m}: ${motivo}`);
    console.log(`${todo.length} modelos · casan ${n('igual')} · distintos ${n('distinto')} · sin comprobar ${n('error')} · sin ficha ${Object.keys(SIN_FICHA).length}`);
  }
  return n('error') ? 2 : n('distinto') ? 1 : 0;
}

if (require.main === module) process.exit(main(process.argv));

module.exports = { MODELOS_DE, SIN_FICHA, DEDICADOS, REPETIDAS, lineasDe, leerLinea, delCatalogo, texto, comparar, compararPdf, lineaDe };
