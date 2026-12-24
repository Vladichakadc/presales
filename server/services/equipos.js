'use strict';
/* TODOS LOS EQUIPOS POR SU NOMBRE (2026-12-23, mejora propuesta al cerrar el PR #232).
   El buscador del portal necesita dos cosas que ninguna proyección daba: la lista completa —el portal
   solo trae los equipos de `indexPR.js`, y a los dimensionadores les sobran más de cien que allí no
   están, además de los fuera de venta, que el portal oculta— y la ficha de UNO sin pasar por un
   escenario.

   Se arma con lo que ya sirven las dos proyecciones, sin una copia nueva de ninguna cifra: manda el
   dimensionador y el portal completa lo que solo él dice. Un equipo que está en los dos sale una vez
   (`normalizarModelo`: «SRX 345» y «SRX345» son el mismo).

   LAS CIFRAS SALEN EN Mbps (`aMbps`, el único sitio que sabe que Nokia guarda Gbps): el navegador las
   pinta con las filas del Comparador, que leen un número como Mbps.

   EL ENLACE AL DIMENSIONADOR LO DECIDE EL SERVIDOR CON LOS MOTORES: qué plataforma hay que pulsar para
   que el equipo esté en la lista lo dice el `PLATAFORMAS` de cada uno, no una expresión copiada. */
const proyecciones = require('./catalogProjection');
const cifras = require('./cifrasCotizador');
const { cuerpo } = require('./cacheRespuestas');
const CiscoMotor = require('../../public/js/cisco-motor.js');
const HuaweiMotor = require('../../public/js/huawei-motor.js');

const PAGINAS = {
  huawei: 'dimensionador-huawei-netengine.html',
  cisco: 'dimensionador-cisco-catalyst8k.html',
  fortinet: 'dimensionador-fortinet-fortigate.html',
  juniper: 'dimensionador-juniper-srx.html',
  mikrotik: 'dimensionador-mikrotik-routeros.html',
  aruba: 'dimensionador-aruba-edgeconnect.html',
  nokia: 'dimensionador-nokia-7750sr.html',
};
const PAGINA_FABRIC = 'dimensionador-nokia-7220ixr.html';

const plataformaDe = (plataformas, prueba, m) => Object.keys(plataformas)
  .find((k) => k !== 'all' && plataformas[k][prueba](m)) || null;

// Cómo se llega a ese equipo en su dimensionador. `abre: false`: la página existe, pero no elige ese
// equipo de una lista (la fabric 7220, el firewall dedicado de Cisco, lo que solo está en el portal).
// Aruba y Fortinet eligen por su propio desplegable (`pickModel`); las demás, por la ficha (ficha.js, `consulta`).
const ENLACES = {
  huawei: (m) => ({ consulta: m.id, platSeg: plataformaDe(HuaweiMotor.PLATAFORMAS, 'de', m) }),
  cisco: (m) => ({ consulta: m.id, plataforma: plataformaDe(CiscoMotor.PLATAFORMAS, 'es', m) }),
  juniper: (m, familia) => ({ consulta: m.id, platSeg: familia === 'ssr' ? 'ssr' : 'srx' }),
  mikrotik: (m) => ({ consulta: m.id }),
  nokia: (m) => ({ consulta: m.id }),
  aruba: (m) => ({ consulta: m.id, pickModel: m.id }),
  fortinet: (m) => ({ consulta: m.id, pickModel: m.id }),
};

// Lo que no es del equipo sino de su cotización, y pesa: la ficha de consulta no lo lee.
const FUERA_DE_LA_FICHA = ['lic', 'optics', 'parts', 'skus', 'prGroup', 'pruebas'];

function enMbps(vendor, m) {
  const out = { ...m };
  for (const [k, v] of Object.entries(out)) if (typeof v === 'number') out[k] = cifras.aMbps(vendor, k, v);
  return out;
}

const sinCiclo = (motivo) => ({ respaldado: false, motivo });

async function equipos() {
  const [portal, huawei, cisco, fortinet, juniper, mikrotik, aruba, router, fabric] = await Promise.all([
    proyecciones.toIndexPR(), proyecciones.toDimensionadorHuawei(), proyecciones.toDimensionadorCisco(),
    proyecciones.toDimensionadorFortinet(), proyecciones.toDimensionadorJuniper(), proyecciones.toDimensionadorMikrotik(),
    proyecciones.toDimensionadorAruba(), proyecciones.toDimensionadorNokiaRouter(), proyecciones.toDimensionadorNokia(),
  ]);
  const porClave = new Map();
  const clave = (vendor, id) => `${vendor}::${cifras.normalizarModelo(id)}`;
  const meter = (vendor, grupo, m, extra) => {
    const e = { vendor, grupo, id: m.id, m: enMbps(vendor, m), ...extra };
    porClave.set(clave(vendor, m.id), e);
  };
  const lista = (vendor, grupo, modelos, familia) => modelos.forEach((m) => {
    const enlace = Object.fromEntries(Object.entries(ENLACES[vendor](m, familia)).filter(([, v]) => v));
    meter(vendor, typeof grupo === 'function' ? grupo(m) : grupo, m, {
      familia: familia || null, pagina: PAGINAS[vendor], enlace, abre: true,
      cicloVida: familia === 'ssr'
        ? sinCiclo('la fuente de ciclo de vida de Juniper (tabla de hitos de la serie SRX) no cubre los Session Smart Router')
        : proyecciones.respaldoCicloVida(vendor),
    });
  });
  lista('huawei', (m) => (m.cls === 'WAN' ? 'hw_wan' : 'hw_ar'), huawei.models);
  lista('cisco', 'cisco', cisco.models);
  lista('fortinet', 'fortinet', fortinet.models);
  lista('juniper', 'juniper', juniper.models);
  lista('juniper', 'juniper', juniper.sdwan, 'ssr');
  lista('mikrotik', 'mikrotik', mikrotik.models);
  lista('aruba', 'aruba', aruba.models);
  lista('nokia', 'nokia', router.models);
  fabric.models.forEach((m) => meter('nokia', 'nokia', m, {
    familia: 'fabric', pagina: PAGINA_FABRIC, enlace: {}, abre: false, cicloVida: proyecciones.respaldoCicloVida('nokia'),
  }));

  // El portal completa: lo que solo él dice de un equipo, y los equipos que solo están en él.
  for (const [grupo, filas] of Object.entries(portal)) {
    const vendor = grupo.startsWith('hw_') ? 'huawei' : grupo;
    for (const { model, ...resto } of filas) {
      const previo = porClave.get(clave(vendor, model));
      if (previo) {
        for (const [k, v] of Object.entries(resto)) if (previo.m[k] == null) previo.m[k] = v;
        continue;
      }
      const firewall = /^Secure Firewall /.test(resto.ser || '');
      porClave.set(clave(vendor, model), {
        vendor, grupo, id: model, m: { ...resto, id: model }, familia: firewall ? 'firewall' : null,
        pagina: firewall ? PAGINAS.cisco : null, enlace: {}, abre: false, soloPortal: !firewall,
        cicloVida: sinCiclo(firewall ? 'ninguna fuente del catálogo respalda el fin de venta de los Secure Firewall'
          : 'este equipo solo figura en el catálogo del portal y ninguna fuente declara su fin de venta'),
      });
    }
  }
  // En los AR el SD-WAN que se anuncia es el típico, que es como lo escribe el portal en los suyos.
  for (const e of porClave.values()) if (e.grupo === 'hw_ar' && e.m.sdwan == null && e.m.typ != null) e.m.sdwan = e.m.typ;
  return [...porClave.values()].sort((a, b) => (a.vendor < b.vendor ? -1 : a.vendor > b.vendor ? 1
    : a.id.localeCompare(b.id, 'es', { numeric: true })));
}

// La lista entera se guarda una vez al día con las demás respuestas del catálogo (cacheRespuestas.js):
// armarla cuesta nueve proyecciones, y cada ficha volvía a pagarlas.
const guardados = async () => JSON.parse(await cuerpo('equipos:todos', equipos));

// Lo justo para buscar y para marcar el ciclo de vida con la misma regla que las demás pantallas.
async function indice() {
  return (await guardados()).map(({ vendor, id, m }) => ({
    v: vendor, id, ser: m.ser || m.fam || m.serie || null, seg: m.seg || null,
    ...(m.eol ? { eol: true } : {}), ...(m.legacy ? { legacy: true } : {}),
    ...(m.eolAnnounced ? { eolAnnounced: { lastOrder: m.eolAnnounced.lastOrder } } : {}),
  }));
}

async function detalle(vendor, id) {
  const e = (await guardados()).find((x) => x.vendor === vendor && x.id === id);
  if (!e) return null;
  const m = Object.fromEntries(Object.entries(e.m).filter(([k]) => !FUERA_DE_LA_FICHA.includes(k)));
  return { ...e, m };
}

module.exports = { equipos, indice, detalle, PAGINAS };
