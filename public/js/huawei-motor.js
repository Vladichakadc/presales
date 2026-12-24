'use strict';
/* global module, require */
/* ══ MOTOR PURO DEL DIMENSIONADOR HUAWEI ═════════════════════════════════════
   Salio de `dimensionador-huawei-netengine.js` (revision de arquitectura del 2026-09-29,
   `docs/revision-huawei-2026-09-29.md`, hallazgos H-08 y H-09): `render()` decidia el equipo
   leyendo el formulario y `renderBom()` volvia a leerlo y recalculaba las licencias con otro
   contexto, asi que el BOM perdia la licencia de rendimiento que el calculo exigia.

   AHORA HAY UNA SOLA VERDAD: `evaluar(escenario, modelos)` devuelve todo lo que la pagina
   pinta y todo lo que el BOM necesita (necesidad, filas evaluadas, elegido, licencias).
   Sin DOM ni estado, mismo patron UMD que `aruba-reglas.js` y `fortinet-reglas.js`: global
   `HuaweiMotor` en el navegador, require() en Node (`test/huawei-motor.test.js`).

   POR DEFECTO NO DIVIDE POR IMIX. Huawei ya publica fwd/ipsec/typ en IMIX; el motor de ingenieria
   de Aruba (÷ 0,70) penalizaria dos veces. Desde el 2026-10-12 el dueño pidio un perfil de trafico
   con factor (VoIP 0,55, empresa 0,70, ISP 0,85, DCI 1,00): existe, pero es OPCIONAL y su valor por
   defecto («IMIX de la ficha») conserva el comportamiento anterior. Los factores, el 45 % de UTM,
   el 70/30 del breakout y el 20 % de A-FEC son SUPUESTOS DE DISEÑO declarados y editables, no cifras
   de Huawei: ninguna ficha las publica, y la memoria de calculo lo dice. */
(function (root, factory) {
  let PQC = root && root.PQC;
  if (!PQC && typeof require === 'function') PQC = require('./pqc.js');
  const api = factory(PQC);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.HuaweiMotor = api;
})(typeof window !== 'undefined' ? window : globalThis, function (PQC) {

  /* PLATAFORMA ANTES QUE EL CAUDAL (H-04, etapa H3). Tres lineas que no son intercambiables
     aunque coincidan en Gbps: la serie AR es CPE/SD-WAN empresarial y se mide por throughput de
     servicio IMIX; A800 E es acceso de operador (CPE, cell site) y NE8000 es agregacion y nucleo
     IP/MPLS, las dos medidas por capacidad de conmutacion y Mpps. Antes la familia se DEDUCIA de
     siete casillas (`wanOk`), y con reenvio puro un AR y un NE8000 competian en la misma lista
     ordenada por cifras que no se miden igual. Es la regla que Cisco (`PLATAFORMAS`) y Nokia (dos
     paginas) ya aplican. */
  const PLATAFORMAS = {
    ar: { n: 'NetEngine AR', d: 'SD-WAN y router de sucursal o hub', de: (m) => m.cls === 'AR' && !m.virtual },
    // vCPE (2026-10-14): el AR6700V-L virtual, para sitios en la nube o en un servidor. No compite con
    // los equipos físicos: su cifra depende del servidor con que Huawei la midió.
    vcpe: { n: 'vCPE AR6700V-L', d: 'router virtual en nube pública o hipervisor', de: (m) => m.cls === 'AR' && !!m.virtual },
    a800: { n: 'NetEngine A800 E', d: 'acceso de operador (CPE y cell site)', de: (m) => m.ser === 'A800 E' },
    ne8000: { n: 'NetEngine 8000', d: 'agregación y núcleo IP/MPLS', de: (m) => /^NE8000/.test(m.ser || '') },
  };

  /* PERFILES DE TRAFICO (2026-10-12, encargo del dueño; factores rehechos el 2026-12-15).
     `imix` es el de las fichas y no aplica factor; los otros fijan el tamaño de paquete de los Mpps
     y, si sus paquetes son MÁS CORTOS que el IMIX, dividen la necesidad entre su factor.
     El factor sale del tamaño, no de una constante: `min(1, bytes / IMIX_BYTES)`.
       · Más bytes nunca exige más. Las fichas de Huawei publican la misma capa a varios tamaños y
         siempre crece con el paquete: el AR5710-H da SD-WAN típico de 900 Mbps en IMIX, 1,2 Gbps a
         512 B y 3 Gbps a 1.400 B (ficha R26C00, `F_H` en legacyData/huawei.js). Hasta el 2026-12-15 «empresa»
         (570 B) dividía entre 0,70 e «ISP» (700 B) entre 0,85: pedían más equipo con paquetes más
         grandes, al revés que la ficha. Ahora no se les aplica factor, y desde el 2026-12-16 (motor
         1.3.0) se comparan con la cifra que la ficha publica a 512 o 1.400 B (`cifraCapa`).
       · Más corto que el IMIX: la cota prudente es que el equipo procese los mismos paquetes por
         segundo, así que el caudal cae en proporción al tamaño (250 / 340 = 0,74). Es el peor caso
         de un equipo limitado por paquetes; el 0,55 de antes no tenía fuente y pedía más que ese
         peor caso.
     Los Mpps se calculan con la necesidad SIN el factor: el límite de paquetes ya compara a ese
     tamaño, y dividir antes por el factor penalizaba dos veces el paquete corto.
     UN SOLO TAMAÑO DE PAQUETE (2026-12-16, encargo del dueño). Hasta ahora la página tenía además
     «Tamaño de trama para el cálculo de paquetes» (`frame`: 64, 340 o 1.500 B): decía lo mismo que
     este perfil, solo movía los Mpps y el perfil la pisaba en silencio cuando no era IMIX (VoIP con
     trama de 1.500 B medía los Mpps a 250). Se retira y sus dos extremos pasan a ser perfiles
     (`p64`, `p1500`), con la misma regla que los demás. `frame` solo se lee en la línea base legada.
     EL FACTOR SOLO EN LO QUE SE PUBLICA EN IMIX. Las cifras de los AR (y del vCPE) son caudal de
     servicio IMIX: ahí el paquete corto baja el caudal. En A800 E y NE8000 la cifra es capacidad de
     conmutación a velocidad de línea y el paquete corto ya lo mide el límite de Mpps: dividir
     además la capacidad lo cobraba dos veces (`factorTrafico` = 1 en transporte).
     LOS 340 BYTES SON UN SUPUESTO, NO UN DATO DE LA FICHA (2026-12-16, validación del dueño). Las
     fichas AR rotulan sus cifras «IMIX» sin decir qué mezcla es: ni la AR5710-H, ni la AR6710-L, ni la
     página de producto del AR5710I-RU-NRGL traen nota al pie con tamaños, proporción o tamaño medio
     (sus notas solo dicen la función medida y que es la suma de los dos sentidos). 340 B es el Simple
     IMIX de la industria (paquetes IP de 40, 576 y 1.500 B en proporción 7:4:1: 4.084 / 12 = 340,3 B).
     Si Huawei midiera con tramas Ethernet de 64, 594 y 1.518 B (362 B), el factor de un perfil corto
     cambiaría un 6 %. Por eso la etiqueta dice «supuesto» y no «de la ficha». */
  const IMIX_BYTES = 340;
  const factorPorBytes = (b) => (b ? Math.min(1, b / IMIX_BYTES) : 1);
  const TRAFICO = {
    p64: { n: 'Peor caso: 64 bytes (voz G.729, señalización)', factor: factorPorBytes(64), bytes: 64 },
    voip: { n: 'VoIP / fintech (≈ 250 bytes)', factor: factorPorBytes(250), bytes: 250 },
    imix: { n: 'IMIX de las fichas (Huawei no lo define; supuesto: Simple IMIX ≈ 340 bytes)', factor: 1, bytes: null },
    ent: { n: 'Empresa estándar (≈ 570 bytes)', factor: factorPorBytes(570), bytes: 570 },
    isp: { n: 'Internet / ISP (≈ 700 bytes)', factor: factorPorBytes(700), bytes: 700 },
    dci: { n: 'DCI y respaldos (≈ 1.400 bytes)', factor: factorPorBytes(1400), bytes: 1400 },
    p1500: { n: 'Tramas completas: 1.500 bytes (transferencias, respaldo)', factor: factorPorBytes(1500), bytes: 1500 },
  };
  // Escenarios anteriores al 2026-12-16 (perfil IMIX con trama de 64 o 1.500 B): la trama era el
  // tamaño de los Mpps, que ahora fija el perfil. Un perfil distinto de IMIX ya la pisaba.
  const TRAFICO_DE_TRAMA = { 64: 'p64', 1500: 'p1500' };
  /* LA CIFRA AL TAMAÑO DEL PERFIL (2026-12-16, mejora aprobada al cerrar el PR #227). Las fichas AR
     publican IPsec y SD-WAN típico también a 512 y 1.400 (o 1.420) bytes (`m.porTamano`, leído de la
     ficha y anclado a la cifra IMIX en legacyData/huawei.js). Con un perfil de paquetes más grandes que
     el IMIX se compara con la cifra publicada al MAYOR tamaño que no pase del perfil: 570 y 700 B usan la
     de 512 B, 1.400 y 1.500 B la de 1.400 B (y la de 1.420 B solo con 1.500 B). Nunca se interpola ni se
     extrapola, y sin cifra a ese tamaño se queda la IMIX. Solo AR y vCPE: en transporte manda la
     capacidad de conmutación. Devuelve { cap, base } con `base` 'IMIX' o el tamaño en bytes. */
  function cifraCapa(m, capa, bytes) {
    const imix = { cap: m[capa], base: 'IMIX' };
    const lista = m.porTamano && m.porTamano[capa];
    if (!lista || !(bytes > IMIX_BYTES) || m[capa] == null) return imix;
    const fila = lista.filter(([b, v]) => b <= bytes && v > m[capa]).pop();
    return fila ? { cap: fila[1], base: fila[0] } : imix;
  }
  const traficoDe = (esc) => {
    if (TRAFICO[esc.trafico] && esc.trafico !== 'imix') return esc.trafico;
    return TRAFICO_DE_TRAMA[Number(esc.frame)] || 'imix';
  };
  // Valores por defecto de los supuestos editables (porcentajes).
  const SUPUESTOS = { dia: 70, fec: 20, utm: 45 };
  const UMBRAL_NGFW_MBPS = 1000;

  /* REQUISITOS SD-WAN (2026-10-14, encargo del dueño). Lo que la ficha de cada serie AR publica en
     su tabla «Software Features and Protocols» (`m.capSdwan`, en legacyData/huawei.js). Tres estados,
     como FlexE: `true` lo lista la ficha; `false` la ficha lo RESTRINGE con nota al pie (el
     AR5710-S de 2 GB no tiene A-FEC, IPS, URL ni antivirus) y APARTA; `null` no consta: no aparta,
     va detras de los que si lo confirman y se declara. SD-WAN EVPN lo listan las once series, asi
     que no es un filtro: se muestra en la ficha. */
  const REQUISITOS = {
    srv6: { n: 'SRv6', campos: ['srv6'] },
    mpls: { n: 'MPLS L3VPN', campos: ['mpls'] },
    mcast: { n: 'multicast IP sobre SD-WAN', campos: ['mcast'] },
    dsvpn: { n: 'DSVPN', campos: ['dsvpn'] },
    compresion: { n: 'compresión de datos', campos: ['compresion'] },
    fec: { n: 'A-FEC', campos: ['fec'] },
    utm: { n: 'IPS, filtrado URL y antivirus', campos: ['ips', 'url', 'av'] },
  };
  // Estado de un requisito en un modelo: 'si' | 'no' | 'parcial' (FEC sin la A de adaptativa) | 'nc'.
  function estadoRequisito(m, clave) {
    const fx = m && m.capSdwan;
    if (!fx) return 'nc';
    if (clave === 'fec') return fx.fec === 'A-FEC' ? 'si' : fx.fec === false ? 'no' : fx.fec === 'FEC' ? 'parcial' : 'nc';
    const vals = REQUISITOS[clave].campos.map((k) => fx[k]);
    if (vals.some((v) => v === false)) return 'no';
    return vals.every((v) => v === true) ? 'si' : 'nc';
  }

  const CAPAS = ['fwd', 'ipsec', 'typ'];
  const PROFUNDIDAD = { fwd: 0, ipsec: 1, typ: 2 };
  // Nombre corto de cada capa para los motivos por fila (la traza usa el largo, `PROFILE`).
  const CAPA_CORTA = { fwd: 'reenvío', ipsec: 'IPsec', typ: 'SD-WAN típico' };
  const PROFILE = { fwd: 'Forwarding (NAT+ACL+QoS, IMIX)', ipsec: 'IPsec (IMIX)', typ: 'SD-WAN típico (IPsec+QoS+SA+AppFlow, IMIX)' };

  /* PISO DE CAPA POR FUNCION (H-01). Una funcion activa fija la capa MINIMA contra la que se
     dimensiona; el perfil elegido solo puede ir mas hondo, nunca mas superficial. Antes, con
     perfil `fwd` y SD-WAN marcado se cobraba la licencia de SD-WAN pero se dimensionaba contra
     el reenvio: 1.300 frente a 620 Mbps en la serie AR5710-S, 2,1x por debajo. */
  const PISO_POR_FUNCION = { sdwan: 'typ', utm: 'typ' };

  function capaEfectiva(perfil, svc) {
    let capa = CAPAS.includes(perfil) ? perfil : 'typ';
    const motivos = [];
    for (const f of Object.keys(PISO_POR_FUNCION)) {
      if (svc && svc[f] && PROFUNDIDAD[PISO_POR_FUNCION[f]] > PROFUNDIDAD[capa]) {
        capa = PISO_POR_FUNCION[f]; motivos.push(f);
      }
    }
    return { capa, motivos, subida: motivos.length > 0 };
  }

  function evaluar(esc, modelos, opciones) {
    const o = opciones || {};
    const rango = o.rango || (() => 0);
    const recomendable = o.recomendable || ((m) => rango(m) < 2);
    const mode = esc.mode || 'link';
    // Un caudal negativo no es un escenario: se lee como «sin caudal», que la página ya trata
    // como «ingrese valores». Sin el tope, -5 Mbps dimensionaba contra -13 Mbps y recomendaba.
    const raw = Math.max(0, (Number(esc.bw) || 0) * (Number(esc.unit) || 1));
    // Menos de una sede no es un hub: con -5 el requerimiento salía negativo y el aviso pedía «-5 túneles».
    const sites = Math.max(1, parseInt(esc.sites, 10) || 1);
    // Un margen o una concurrencia ausentes o no numericos daban NaN: la necesidad quedaba en NaN, ningun
    // equipo se descartaba y se recomendaba un AR611 para 5 Gbps (auditoria 2026-11-09). Se leen con el
    // valor por defecto de la pagina (margen 30 %, concurrencia 40 %).
    const numODef = (v, def) => (v != null && Number.isFinite(Number(v)) ? Number(v) : def);
    const conc = numODef(esc.conc, 40); const head = numODef(esc.head, 30);
    const dirMult = Number(esc.dirMult) || 2;
    const frame = Number(esc.frame) || 340;
    const base = mode === 'agg' ? raw * sites * conc / 100 : raw;
    const fisico = base * dirMult;                       // caudal fisico sin margen
    const necesidadPura = fisico * (1 + head / 100);     // lo que se calculaba hasta el 2026-10-12
    const perfil = CAPAS.includes(esc.profile) ? esc.profile : 'typ';
    const svc = { sdwan: !!(esc.svc && esc.svc.sdwan), utm: !!(esc.svc && esc.svc.utm), slice: !!(esc.svc && esc.svc.slice) };
    const want = { poe: !!(esc.want && esc.want.poe), wan: !!(esc.want && esc.want.wan), wifi: !!(esc.want && esc.want.wifi) };
    // `legado: true` reproduce el comportamiento anterior a la revision (linea base del contraste).
    const legado = !!o.legado;
    // Sin plataforma declarada: el modo «core» de los enlaces viejos era el nodo de nucleo.
    const plataforma = legado ? null : (PLATAFORMAS[esc.plataforma] ? esc.plataforma : (mode === 'core' ? 'ne8000' : 'ar'));
    const transporte = plataforma === 'a800' || plataforma === 'ne8000';
    const virtual = plataforma === 'vcpe';
    const minLan = transporte || virtual ? 0 : (parseInt(esc.lan, 10) || 0);
    const aps = transporte || virtual ? 0 : (parseInt(esc.aps, 10) || 0);
    // Lo que no aplica a la plataforma sale del calculo (la pagina lo marca `data-inactivo` y
    // conserva el valor): SD-WAN, UTM, WAC, PoE, 4G/5G, Wi-Fi, LAN y perfil son de la serie AR;
    // el slicing FlexE es de la red de transporte.
    if (!legado && transporte) { svc.sdwan = false; svc.utm = false; want.poe = false; want.wan = false; want.wifi = false; }
    if (!legado && !transporte) svc.slice = false;
    // Un router virtual no tiene PoE, radio móvil ni Wi-Fi: no se piden (la página los oculta).
    if (virtual) { want.poe = false; want.wan = false; want.wifi = false; }
    // Requisitos SD-WAN pedidos: los marcados en pantalla mas los que ya implican otras casillas
    // (A-FEC con su supuesto y UTM). Solo en la serie AR y fuera de la linea base.
    const req = [];
    if (!legado && !transporte) {
      const r = esc.req || {};
      ['srv6', 'mpls', 'mcast', 'dsvpn', 'compresion'].forEach((k) => { if (r[k]) req.push(k); });
      if (esc.fec) req.push('fec');
      if (svc.utm) req.push('utm');
    }
    // ── SUPUESTOS DE DISEÑO (opcionales, editables; con los valores por defecto no cambian nada) ──
    const pct = (v, def) => { const n = Number(v); return Number.isFinite(n) && n >= 0 ? n : def; };
    const trafico = legado ? 'imix' : traficoDe(esc);
    // En transporte la capacidad es de conmutación y el paquete corto lo mide el límite de Mpps.
    const factorTrafico = transporte ? 1 : TRAFICO[trafico].factor;
    const fecPct = !legado && esc.fec ? pct(esc.fecPct, SUPUESTOS.fec) : 0;
    const utmPct = !legado && !transporte && svc.utm ? pct(esc.utmPct, SUPUESTOS.utm) : 0;
    // El breakout local solo existe en una sucursal AR (enlace unico): una parte del trafico sale
    // a Internet en claro y solo el resto cruza el motor de cifrado.
    const dia = !legado && !transporte && mode === 'link' && !!esc.dia;
    const diaPct = dia ? Math.min(100, pct(esc.diaPct, SUPUESTOS.dia)) : 0;
    const needSinPerfil = necesidadPura * (1 + fecPct / 100) * (1 + utmPct / 100);
    const need = needSinPerfil / factorTrafico;
    const needTun = dia ? need * (1 - diaPct / 100) : need;   // lo que cruza el motor de cifrado
    const bytesMpps = legado ? frame : (TRAFICO[trafico].bytes || IMIX_BYTES);
    // Sin el factor del perfil: el límite de paquetes ya se mide a `bytesMpps` (ver TRAFICO).
    const needMpps = needSinPerfil / (bytesMpps * 8);
    const distribucion = { fisico, dia: dia ? fisico * diaPct / 100 : 0, tuneles: dia ? fisico * (1 - diaPct / 100) : fisico, sobrecarga: Math.max(0, need - fisico) };
    const ef = legado ? { capa: perfil, motivos: [], subida: false } : transporte ? { capa: 'fwd', motivos: [], subida: false } : capaEfectiva(perfil, svc);
    const pk = ef.capa;
    const wanOk = !legado ? transporte
      : (pk === 'fwd') && !svc.sdwan && !svc.utm && aps === 0 && !want.poe && !want.wan && !want.wifi;
    const avisos = [];
    if (ef.subida) avisos.push(`La capa dimensionada sube de «${PROFILE[perfil]}» a «${PROFILE[pk]}» porque ${ef.motivos.map((f) => ({ sdwan: 'SD-WAN', utm: 'UTM' }[f])).join(' y ')} está activo: una función activa fija la capa mínima, nunca se dimensiona con una más superficial.`);
    // EJE DE HUB (H-11). En modo agregado cada sede termina un tunel IPsec en el equipo, y el
    // caudal no lo dice: 100 sedes de 50 Mbps caben en un AR6710-H por caudal y nadie ha
    // comprobado que aguante 100 tuneles. El catalogo NO trae el tope de tuneles de ningun
    // modelo, asi que hoy se DECLARA (cuantos se piden y que falta el tope) y no se filtra;
    // el dia que un modelo traiga `tuneles` numerico, el filtro de abajo lo aplica solo.
    // `null` es «el catalogo no lo dice», nunca «sin limite». Las sesiones concurrentes y las
    // nuevas por segundo no se piden aqui: exigirian usuarios por sede, que esta pantalla no
    // pregunta, y derivarlas seria inventar un dato.
    const tuneles = !legado && mode === 'agg' && (plataforma === 'ar' || plataforma === 'vcpe') ? sites : 0;
    const modelosConTope = tuneles ? modelos.filter((m) => m.cls !== 'WAN' && m.tuneles != null).length : 0;
    if (tuneles) {
      avisos.push(`Hub con ${tuneles} sede${tuneles === 1 ? '' : 's'}: se piden ${tuneles} túneles IPsec terminando en el equipo. `
        + (modelosConTope ? `${modelosConTope} modelos publican su tope de túneles y se comprueba; el resto no lo trae este catálogo.`
          : 'Huawei no publica el tope de túneles (IPsec ni SD-WAN EVPN) ni de sesiones: ni en la ficha de ningún AR, ni en la de su solución SD-WAN, ni en la consulta de especificaciones de Info-Finder. El equipo propuesto cumple por caudal; pide el tope a Huawei (o al configurador eDeal) antes de cotizar.'));
    }
    // ALTA DISPONIBILIDAD 1+1 (H-12). Regla de Aruba, aqui igual: el par suma DISPONIBILIDAD,
    // no caudal. Un equipo lleva el trafico y el otro toma el relevo en fallo, asi que CADA
    // uno se dimensiona al requerimiento completo (no a la mitad) y el BOM cotiza los dos.
    // No sustituye a la fuente doble del chasis: son dos niveles de redundancia distintos.
    const ha = !legado && !!esc.ha;
    const unidades = ha ? 2 : 1;
    const crit = parseInt(esc.crit, 10) || 0;
    if (ha) avisos.push('Alta disponibilidad 1+1: se cotizan 2 equipos por sitio y cada uno se dimensiona al caudal completo, porque el par suma disponibilidad y no capacidad. Reserva un puerto para el enlace entre los dos equipos. No sustituye a la fuente de alimentación doble del chasis: son dos niveles de redundancia distintos.');
    else if (!legado && crit >= 4) avisos.push('Criticidad «misión crítica» sin alta disponibilidad: con un solo equipo por sitio, una falla del chasis deja el sitio sin servicio hasta que llegue el repuesto. Marca «Alta disponibilidad 1+1» para cotizar el par.');
    if (virtual) avisos.push('vCPE AR6700V-L: las cifras son las que Huawei midió en un RH2288X V5 con Xeon Gold 6238R a 2,2 GHz y tarjeta Intel X710 con SR-IOV. En otra nube, otro tipo de instancia o con VirtIO el rendimiento cambia: confírmalo con una prueba en la instancia real antes de cotizar.');
    if (svc.utm && !legado) avisos.push(`UTM (IPS, filtrado URL, antivirus): este catálogo no trae cifra de inspección para ningún modelo AR. Se dimensiona contra SD-WAN típico con un +${utmPct} % de carga, que es un SUPUESTO DE DISEÑO declarado y editable (no una cifra de Huawei); confírmalo con una prueba de concepto antes de cotizar.`);
    if (trafico !== 'imix' && transporte) avisos.push(`Perfil de tráfico «${TRAFICO[trafico].n}»: los Mpps exigidos se calculan a ${bytesMpps} bytes y se comparan con el límite de paquetes de cada equipo. La capacidad de conmutación no se divide: es a velocidad de línea y el paquete corto ya lo cuenta el límite de Mpps. Es un supuesto de diseño, no una cifra de Huawei.`);
    else if (trafico !== 'imix') avisos.push(factorTrafico < 1
      ? `Perfil de tráfico «${TRAFICO[trafico].n}»: paquetes más cortos que el IMIX de las fichas (supuesto: ${IMIX_BYTES} bytes, Simple IMIX; Huawei no publica el tamaño de su IMIX), así que la necesidad se divide entre ${factorTrafico.toFixed(2)} (${bytesMpps} ÷ ${IMIX_BYTES} bytes: el equipo procesa los mismos paquetes por segundo, el peor caso) y los Mpps se calculan a ${bytesMpps} bytes. Es un supuesto de diseño, no una cifra de Huawei.`
      : `Perfil de tráfico «${TRAFICO[trafico].n}»: los Mpps se calculan a ${bytesMpps} bytes y la necesidad no se divide: con paquetes más grandes que el IMIX las fichas de Huawei dan más caudal, nunca menos. Es un supuesto de diseño, no una cifra de Huawei.`);
    if (!legado && !transporte && bytesMpps > IMIX_BYTES) {
      const conTam = modelos.filter((m) => PLATAFORMAS[plataforma].de(m) && cifraCapa(m, pk, bytesMpps).base !== 'IMIX').length;
      avisos.push(conTam
        ? `Perfil de paquetes de ${bytesMpps} bytes: se compara con la cifra que la ficha de cada AR publica al mayor tamaño que no pasa del perfil (512 o 1.400 bytes) en «${CAPA_CORTA[pk]}», no con la IMIX: las fichas dan más caudal con paquetes más grandes. ${conTam} modelos de la plataforma la publican; el resto se compara con su cifra IMIX. Nunca se interpola. Confírmalo con el tráfico real: si la mezcla trae paquetes cortos, manda la IMIX.`
        : `Perfil de paquetes de ${bytesMpps} bytes: ningún modelo de la plataforma publica «${CAPA_CORTA[pk]}» a ese tamaño, así que se compara con la cifra IMIX.`);
    }
    if (fecPct) avisos.push(`A-FEC activo: +${fecPct} % de paridad sobre el caudal. Es el sobrecoste de la corrección de errores que declaras; ninguna ficha publica la cifra de rendimiento con A-FEC encendido.`);
    if (dia) avisos.push(`Local Internet Breakout: el ${diaPct} % del tráfico sale a Internet en claro y solo el ${100 - diaPct} % cruza los túneles cifrados. El equipo debe reenviar todo el tráfico (reenvío) y cifrar solo esa parte (capa SD-WAN/IPsec). El reparto es un supuesto declarado.`);

    // La línea base legada no conocía el vCPE (2026-10-14): fuera, para que reproduzca lo de entonces.
    const enPlataforma = legado ? modelos.filter((m) => !m.virtual) : modelos.filter(PLATAFORMAS[plataforma].de);
    const sinDatoAps = new Set();
    // EXPLICABILIDAD DE LO APARTADO (2026-10-19). `miss` conserva el texto corto de siempre (la
    // tabla, las pruebas y el contraste lo leen); `motivos` dice lo mismo con sus cifras y su
    // categoria, para que el ingeniero vea el cuello de botella exacto sin rehacer la cuenta.
    // Mismo orden en los dos: `motivos[0]` es el cuello que la tabla pinta primero.
    const exigidoCapa = (isWan) => (dia && !isWan && pk !== 'fwd' ? needTun : need);
    const rows = enPlataforma.map((m) => {
      const isWan = m.cls === 'WAN', miss = [], motivos = [];
      const cifra = isWan || legado ? { cap: isWan ? m.cap : m[pk], base: 'IMIX' } : cifraCapa(m, pk, bytesMpps);
      const cap = cifra.cap, capBase = cifra.base;
      const apartar = (tipo, corto, largo) => { miss.push(corto); motivos.push({ tipo, texto: largo || corto }); };
      const capaTxt = isWan ? 'capacidad de conmutación' : CAPA_CORTA[pk] + (capBase === 'IMIX' ? '' : ` a ${capBase} bytes`);
      if (isWan && !wanOk) apartar('plataforma', 'serie de transporte: no hace SD-WAN, UTM ni WAC');
      if (cap == null) apartar('sinCifra', 'sin cifra publicada para este perfil', `el catálogo no trae su cifra en «${capaTxt}» y no se sustituye por la de otra capa`);
      else if (cap < exigidoCapa(isWan)) {
        const exig = exigidoCapa(isWan);
        // La nota bidireccional es comun a todas las filas: la dice el resumen (`formulaBidireccional`),
        // y aqui solo va el techo frente a lo exigido, para que la tabla siga siendo compacta.
        apartar('capacidad', 'capacidad insuficiente',
          `techo de ${fmt(cap)} en «${capaTxt}» frente a ${fmt(exig)} exigidos${dia && !isWan && pk !== 'fwd' ? ' por los túneles' : ''}: faltan ${fmt(exig - cap)}`);
      }
      if (dia && !isWan && pk !== 'fwd' && m.fwd != null && m.fwd < need) apartar('capacidad', 'reenvío insuficiente para el tráfico a Internet', `reenvía ${fmt(m.fwd)} frente a ${fmt(need)} que debe reenviar en total (túneles más Internet en claro)`);
      if (isWan && m.mpps != null && m.mpps < needMpps) apartar('mpps', `límite de paquetes: ${m.mpps} Mpps`, `reenvía ${m.mpps} Mpps frente a ${needMpps.toFixed(2)} Mpps exigidos a ${bytesMpps} bytes`);
      if (want.poe && !m.poe) apartar('hardware', 'sin PoE');
      if (want.wan && !m.wan) apartar('hardware', 'sin 4G/5G integrado');
      if (want.wifi && !m.wifi) apartar('hardware', 'sin Wi-Fi');
      // `lan: null` es «el catalogo no lo dice» (puertos configurables en los hubs): no descarta.
      if (legado || m.lan != null) { if ((m.lan || 0) < minLan) apartar('hardware', `${m.lan || 0} puertos LAN`, `${m.lan || 0} puertos LAN frente a ${minLan} pedidos`); }
      // `apsMax: null` es «la ficha no dice cuantos APs gestiona» (AR6000): no descarta, se declara.
      // Antes se leia como 0 y un modelo sin dato salia «gestiona 0 APs», que es falso.
      if (!isWan && aps > 0 && m.apsMax != null && aps > m.apsMax) apartar('hardware', `gestiona ${m.apsMax} APs`, `gestiona ${m.apsMax} APs frente a ${aps} pedidos`);
      if (!isWan && aps > 0 && m.apsMax === null) sinDatoAps.add(m.id);
      if (tuneles && !isWan && m.tuneles != null && m.tuneles < tuneles) apartar('tuneles', `soporta ${m.tuneles} túneles`, `soporta ${m.tuneles} túneles frente a ${tuneles} sedes`);
      // Criptografía post-cuántica (2026-10-27): la regla única de pqc.js, en las tres plataformas.
      const pqc = PQC.motivo(m, esc.pqc);
      if (pqc) apartar('pqc', pqc);
      const sinConfirmar = [];
      if (!isWan) {
        for (const k of req) {
          const e = estadoRequisito(m, k);
          if (e === 'no') apartar('requisito', `la ficha no admite ${REQUISITOS[k].n}${m.capSdwan && m.capSdwan.nota ? ' (' + m.capSdwan.nota + ')' : ''}`);
          else if (e === 'parcial') sinConfirmar.push('A-FEC (la ficha lista FEC, sin la corrección adaptativa)');
          else if (e === 'nc') sinConfirmar.push(REQUISITOS[k].n);
        }
      }
      // `capImix` ordena (el tamaño del equipo); `cap` decide si cumple. Ordenar por la cifra a otro
      // tamaño ponía delante a un modelo sin cifras por tamaño (un gateway industrial) solo por no tenerlas.
      return { m, cap, capBase, capImix: isWan ? m.cap : m[pk], miss, motivos, isWan, sinConfirmar };
    });
    // Se ordena por el rango del MODELO (no de la fila) y despues por capacidad.
    // Empate de capacidad (la serie AR5710-S publica la misma cifra en ocho variantes): sin un
    // desempate el elegido dependia del ORDEN en que la API sirve el catalogo. Gana el que trae
    // menos extras que nadie pidio (PoE, 4G/5G, Wi-Fi, puertos) y despues el id en orden natural (S8… antes que S10…).
    // Un gateway industrial (carril DIN, IP40/IP65, –40 °C) empata en cifras con equipos de oficina y
    // gana por traer menos puertos: en el desempate va detrás, para no proponer un AR502H a una
    // sucursal de oficina (2026-10-14). Solo desempata: si es el único que cumple, se recomienda.
    const extras = (m) => (m.poe ? 1 : 0) + (m.wan ? 1 : 0) + (m.wifi ? 1 : 0) + (m.lan || 0) / 100 + (m.industrial ? 0.5 : 0);
    // Con slicing pedido, lo CONFIRMADO va antes que lo que no consta: no se aparta a nadie, pero
    // no se recomienda un equipo sin FlexE declarado habiendo uno que si lo declara.
    const flexeAntes = (a, b) => (!legado && transporte && svc.slice ? (b.m.flexe === true) - (a.m.flexe === true) : 0);
    // Igual con los requisitos SD-WAN: va antes el que la ficha confirma en todos.
    const confirmadoAntes = (a, b) => (req.length ? (a.sinConfirmar || []).length - (b.sinConfirmar || []).length : 0);
    const fit = rows.filter((r) => !r.miss.length).sort((a, b) => rango(a.m) - rango(b.m) || flexeAntes(a, b) || confirmadoAntes(a, b) || a.capImix - b.capImix
      || extras(a.m) - extras(b.m) || a.m.id.localeCompare(b.m.id, 'en', { numeric: true }));
    const pick = fit.find((r) => recomendable(r.m)) || null;
    const next = fit.filter((r) => recomendable(r.m))[1] || null;
    if (req.length) {
      const apartados = rows.filter((r) => r.miss.some((x) => x.startsWith('la ficha no admite'))).map((r) => r.m.id);
      avisos.push(`Requisitos SD-WAN pedidos: ${req.map((k) => REQUISITOS[k].n).join(', ')}. Se contrastan con la tabla de funciones de la ficha de cada serie; `
        + (apartados.length ? `se apartan ${apartados.length} modelos cuya ficha lo restringe` : 'ninguna ficha de la plataforma lo restringe')
        + '. Lo que una ficha no lista no se da por soportado ni se aparta: va detrás de los que lo confirman.');
      if (pick && pick.sinConfirmar.length) avisos.push(`El ${pick.m.id} cumple por caudal, pero su ficha no lista: ${pick.sinConfirmar.join(', ')}. Confírmalo con Huawei antes de proponerlo.`);
    }
    if (!legado && aps > 0 && pick && sinDatoAps.has(pick.m.id)) {
      avisos.push(`El ${pick.m.id} no publica cuántos APs gestiona su WAC: no se descarta por eso, pero confírmalo con su ficha antes de proponer ${aps} APs.`);
    }
    // FLEXE: solo se afirma donde el catalogo lo dice (`flexe: true`); `undefined` es «no consta»,
    // no «no lo soporta», asi que no aparta a nadie: lo declara.
    if (!legado && transporte && svc.slice) {
      const con = enPlataforma.filter((x) => x.flexe === true).map((x) => x.id);
      avisos.push(con.length
        ? `Slicing FlexE: en esta plataforma el catálogo lo declara en ${con.join(', ')}; en el resto no consta, así que confírmalo en su datasheet antes de proponerlo.`
        : 'Slicing FlexE: ningún modelo de esta plataforma lo declara en el catálogo. No se aparta a nadie por eso; confírmalo en el datasheet del equipo propuesto.');
    }
    // Un equipo que el catalogo declara con doble fuente (`redund: true`) ya cubre esa falla:
    // el par protege ante la perdida del chasis completo. Solo se dice si el dato existe.
    if (ha && pick && pick.m.redund === true) {
      avisos.push(`El ${pick.m.id} ya declara fuentes redundantes en el catálogo: el par 1+1 protege ante la pérdida del equipo completo, no solo de una fuente.`);
    }
    // ── FIREWALL DEDICADO (2026-10-12). Inspeccion de mas de 1 Gbps, o SSL/TLS profundo o DMZ,
    // se desacopla del router: la recomendacion nombra la FAMILIA (HiSecEngine USG6000E/F) y no
    // un modelo, porque este catalogo no trae firewalls ni sus cifras.
    const ngfwPedido = !legado && !transporte && !!esc.ngfw;
    const recomiendaNgfw = !legado && !transporte && (ngfwPedido || (svc.utm && fisico > UMBRAL_NGFW_MBPS));
    if (recomiendaNgfw) {
      avisos.push(ngfwPedido
        ? 'Inspección SSL/TLS profunda o DMZ: se recomienda desacoplar la seguridad en un firewall dedicado de la serie Huawei HiSecEngine USG6000E/USG6000F. Este catálogo no trae firewalls ni sus cifras: dimensiónalo con su datasheet; el router queda para enrutar y SD-WAN.'
        : `Inspección de seguridad por encima de ${fmt(UMBRAL_NGFW_MBPS)}: se recomienda desacoplarla en un firewall dedicado de la serie Huawei HiSecEngine USG6000E/USG6000F en lugar de cargarla en el router. Este catálogo no trae firewalls ni sus cifras: dimensiónalo con su datasheet.`);
    }
    // ── METRICAS DE OPERADOR (informativas). El catalogo no trae FIB, CGNAT ni suscriptores BNG
    // por modelo: se registran en la memoria de calculo y NO filtran, y se dice.
    const car = esc.carrier || {};
    const carrier = { bgp: String(car.bgp || ''), cgnat: Math.max(0, Number(car.cgnat) || 0), bng: Math.max(0, Number(car.bng) || 0) };
    const carrierPedido = !legado && (carrier.bgp || carrier.cgnat || carrier.bng);
    if (carrierPedido) avisos.push('Rutas BGP, sesiones CGNAT y suscriptores BNG: el catálogo no trae la FIB, el CGNAT ni el BNG de ningún modelo, así que estas cifras se registran en la memoria de cálculo y no filtran el equipo. Confírmalas con el datasheet o el configurador de Huawei.');

    // Los que ni compiten: son de otra plataforma (#platSeg). Se cuentan para decirlo, no se evaluan.
    const fueraDePlataforma = legado ? [] : modelos.filter((m) => !PLATAFORMAS[plataforma].de(m));
    const resultado = { fueraDePlataforma, req, raw, base, fisico, necesidadPura, need, needTun, needMpps, bytesMpps, mode, sites, conc, head, dirMult, frame, perfil, pk, ef, svc, want, aps, minLan, wanOk, plataforma, transporte, tuneles, ha, unidades, trafico, factorTrafico, fecPct, utmPct, dia, diaPct, distribucion, recomiendaNgfw, carrier, avisos, rows, fit, pick, next, escalada: null };

    // ── ESCALADO ENTRE PLATAFORMAS (2026-10-12). En vez de «fuera de la plataforma», si ningun
    // modelo de la serie cumple por capacidad y la siguiente plataforma si, se PROPONE la
    // siguiente con el aviso, sin cambiarla en silencio. AR → NE8000 y A800 E → NE8000.
    if (!legado && !o.escalando && raw > 0 && !pick && plataforma !== 'ne8000' && plataforma !== 'vcpe') {
      const porCapacidad = rows.length && rows.every((r) => r.cap == null || r.cap < (dia && !r.isWan && pk !== 'fwd' ? needTun : need));
      if (porCapacidad) {
        const alt = evaluar({ ...esc, plataforma: 'ne8000', mode: mode === 'core' ? 'link' : mode, svc: {}, want: {} }, modelos, { ...o, escalando: true });
        if (alt.pick) {
          resultado.escalada = { plataforma: 'ne8000', ev: alt, modelo: alt.pick.m.id, capacidad: alt.pick.cap, mpps: alt.pick.m.mpps };
          avisos.push(`Optimización de plataforma: el caudal requerido (${fmt(need)} / ${needMpps.toFixed(2)} Mpps) excede la envolvente de ${PLATAFORMAS[plataforma].n}. Se propone ${alt.pick.m.id} de NetEngine 8000 (${fmt(alt.pick.cap)}) para conmutar por hardware a velocidad de línea; SD-WAN, UTM y WAC no aplican en esa plataforma.`);
        }
      }
    }
    return resultado;
  }

  /* LICENCIAS. Una sola funcion para el calculo y el BOM: recibe la NECESIDAD del escenario,
     porque la de rendimiento depende de ella (H-08: el BOM la pasaba en 0 y la perdia). */
  // Funciones que solo trae el paquete N1 Advanced (ficha «Huawei SD-WAN Solution Datasheet» R25C00,
  // tabla «Software Package Functions»), por la clave de requisito del motor.
  const N1_SOLO_ADVANCED = { mcast: 'multicast IP sobre SD-WAN', compresion: 'compresión de datos' };

  // Cada línea que existe solo porque se pidió algo dice qué la trajo (`req`: la clave de `c.svc` o de
  // `c.req`), en el mismo `if` que la crea; la página la marca con su casilla (2026-10-29).
  function licencias(pick, c) {
    const m = pick.m, L = [];
    // Plazo de las suscripciones (1, 3 o 5 anos): el texto de cada linea dice el termino real.
    const T = `${12 * (parseInt(c.anios, 10) || 1)} meses`;
    if (m.boost && c.need > m.boost) L.push({ on: 1, t: 'Licencia de rendimiento (Boost)', d: `Sin ella el ${m.id} entrega ${fmt(m.boost)}. La licencia lo lleva a ${fmt(m.fwd)}.` });
    if (!pick.isWan) {
      // CODIGOS DE PEDIDO (2026-10-14): los de la «Ordering Information» de la ficha de cada serie
      // (`m.capSdwan`). Una linea con alternativas no lleva codigo: dice las opciones en el texto.
      const fx = m.capSdwan || null;
      const doc = fx ? ` (ficha ${fx.doc})` : '';
      const anios = parseInt(c.anios, 10) || 1;
      const req = c.req || [];
      // FOUNDATION O ADVANCED (2026-10-14): la tabla «Software Package Functions» de la ficha de la
      // solución SD-WAN R25C00 (págs. 13-14) marca qué funciones solo trae Advanced. Si se pide una,
      // el paquete deja de ser una elección: va Advanced con su código. Si no, se deja elegir.
      const soloAdv = req.filter((k) => N1_SOLO_ADVANCED[k]);
      if (c.pk !== 'fwd' || c.svc.sdwan) {
        L.push(fx && fx.n1 && soloAdv.length
          ? { on: 1, t: `Paquete N1 CloudCampus Advanced ${fx.n1.a}`, sku: fx.n1.a, d: `Advanced porque se pide ${soloAdv.map((k) => N1_SOLO_ADVANCED[k]).join(' y ')}, que el paquete Foundation no incluye (ficha de la solución SD-WAN R25C00, «Software Package Functions»)${doc ? '; código de la ficha ' + fx.doc : ''}.` }
          : fx && fx.n1
          ? { on: 1, t: 'Paquete N1 CloudCampus con SD-WAN, por equipo — elegir uno', d: `${fx.n1.f} (Foundation) o ${fx.n1.a} (Advanced)${doc}. Los dos traen topologías hub-spoke, full-mesh y partial-mesh, multi-hub y multi-VPN, IWG, A-FEC y duplicación de paquetes; Advanced añade multicast sobre SD-WAN, compresión, QoS adaptativo, ITP, NetStream, IFIT estático y orquestación de vCPE (ficha de la solución SD-WAN R25C00).` }
          : { on: 1, t: 'Licencia de función SD-WAN por equipo', d: 'Habilita identificación de aplicaciones, selección inteligente de ruta y túneles gestionados. La ficha de este modelo no se ha leído: código por confirmar.' });
        // EL CONTROLADOR, SIN CODIGO NI MODELO DE LICENCIA PUBLICADO (2026-11-01). Hasta hoy la linea
        // daba por hecho, sin fuente, que se licenciaba por cada nodo. La ficha del modelo de negocio N1
        // (feb-2022, V100R019) dice que el paquete N1 ya «combines the NCE controller» con el software
        // del gateway, pero solo para las series AR6300, AR6200, AR6100 y AR600; la de iMaster
        // NCE-Campus R24C00 no da escala ni licencias. Se dice eso y se pide confirmarlo.
        L.push({ on: 1, t: `Suscripción iMaster NCE-WAN — ${T}`, d: 'Controlador y gestión del overlay. Huawei no publica su código ni '
          + 'su modelo de licencia: la ficha del modelo de negocio N1 (feb-2022; series AR6300, AR6200, AR6100 y AR600) dice que el '
          + 'paquete N1 ya combina el controlador NCE con el software del gateway, y la de iMaster NCE-Campus R24C00 no da escala ni '
          + 'licencias. Confirmar con Huawei si la versión de hoy pide una suscripción aparte antes de cotizarla.' });
      } else if (fx && fx.n1 && fx.n1.sin) {
        L.push({ on: 0, t: 'Paquete N1 sin SD-WAN', d: `${fx.n1.sin}: CloudCampus sin SD-WAN, para gestionar el equipo desde iMaster NCE sin overlay${doc}.` });
      }
      // El SnS del N1 del vCPE tiene código por plazo (1, 3 o 5 años) y es obligatorio con el paquete.
      if (fx && fx.n1 && fx.n1.sns && (c.pk !== 'fwd' || c.svc.sdwan)) {
        const plazo = [1, 3, 5].includes(anios) ? anios : null;
        const cod = (k) => fx.n1.sns[k].replace('{años}', plazo);
        L.push(plazo
          ? soloAdv.length
            ? { on: 1, t: `SnS del paquete N1 ${cod('a')} — ${T}`, sku: cod('a'), d: `Obligatorio con el paquete N1 (License Usage Guide del AR6700V-L).` }
            : { on: 1, t: `SnS del paquete N1 — ${T}, elegir el del paquete`, d: `${cod('f')} con Foundation o ${cod('a')} con Advanced: obligatorio con el paquete N1 (License Usage Guide del AR6700V-L).` }
          : { on: 1, t: `SnS del paquete N1 — ${T}`, d: 'Huawei lo vende a 1, 3 o 5 años: elige uno de esos plazos para ver su código.' });
      }
      if (c.svc.utm) {
        const pq = fx ? (fx.paquetes || []).filter((p) => p.para === 'utm') : [];
        pq.forEach((p) => L.push({ req: 'utm', on: 1, t: `Paquete de seguridad ${p.sku}`, sku: p.sku, d: `${p.d}${doc}.` }));
        if (!pq.length) L.push({ req: 'utm', on: 1, t: 'Licencia de seguridad: IPS, filtrado URL y antivirus', d: 'Funciones licenciadas aparte en la serie AR, no vienen activas.' });
        const tp = fx && fx.amenazas ? fx.amenazas[Math.min(5, Math.max(1, anios))] : null;
        L.push(tp
          ? { req: 'utm', on: 1, t: `Suscripción de amenazas ${tp} — ${T}`, sku: tp, d: `Actualiza las firmas de IPS y antivirus y la consulta remota de URL${doc}. Va aparte del paquete N1: ni Foundation ni Advanced traen IPS, URL ni antivirus, que son el add-on «Security Threat Prevention» (ficha de la solución SD-WAN R25C00).` }
          : { req: 'utm', on: 1, t: `Suscripción de bases de firmas — ${T}`, d: 'Sin firmas vigentes el IPS y el antivirus quedan sin actualizar. La ficha de este modelo no lista su código.' });
      }
      ['dsvpn', 'compresion'].forEach((k) => {
        if (!req.includes(k) || !fx) return;
        const pq = (fx.paquetes || []).filter((p) => p.para === k);
        pq.forEach((p) => L.push({ req: k, on: 1, t: `Paquete de valor añadido ${p.sku}`, sku: p.sku, d: `${p.d}${doc}.` }));
        if (!pq.length) L.push({ on: 0, t: `${k === 'dsvpn' ? 'DSVPN' : 'Compresión de datos'}: sin paquete en la ficha`, d: `La ficha de la serie ${m.ser} no lista un paquete aparte para esta función: confirma con Huawei si va incluida.` });
      });
      if (c.aps > 0) {
        const extra = Math.max(0, c.aps - (m.apsFree || 0));
        L.push({ on: extra > 0 ? 1 : 0, t: extra > 0 ? `Licencia de recursos AP — ${extra} APs adicionales` : 'Licencia de recursos AP no requerida',
          d: extra > 0 ? `El ${m.id} gestiona ${m.apsFree} APs sin costo y llega a ${m.apsMax}.` : `Los ${c.aps} APs caben en los ${m.apsFree} gratuitos.` });
      }
    } else {
      L.push({ on: 1, t: 'Licencia base del sistema VRP por chasis', d: 'Habilita el conjunto de funciones de la plataforma.' });
      L.push({ on: 1, t: 'Licencias de función de transporte: L3VPN, EVPN, SRv6', d: 'Se licencian por funcionalidad activada.' });
      if (c.svc.slice) L.push({ req: 'slice', on: 1, t: 'Licencia de slicing FlexE / SRv6', d: 'Aislamiento duro de red y ajuste de ancho de banda por rebanada.' });
      L.push({ on: 1, t: 'Licencia de capacidad por puerto y tarjeta', d: 'La capacidad se habilita por incrementos. Cotiza la densidad del año 1 y crece por licencia.' });
      L.push({ on: 1, t: `Suscripción iMaster NCE — ${T}`, d: 'Gestión, automatización y O&M proactiva del nodo.' });
    }
    L.push({ on: 1, t: `SnS — Software Subscription and Support, ${T}`, d: 'Vía para actualizaciones y parches de VRP. Va separada del paquete de hardware.' });
    L.push({ on: 0, t: 'Registro de ESN', d: 'Todas las licencias se emiten contra el ESN del equipo y se descargan del portal ESDP de Huawei.' });
    return L;
  }

  /* PIEZAS DEL BOM (H-06). `parts` del catalogo dice que es COMPATIBLE con el chasis, no que se
     pida: el BOM metia todas como obligatorias (en el AR8700-8, dos MPU y tres tipos de fuente;
     en el AR6710, las dos WSIC y la tarjeta 5G sin haberla pedido). Cada codigo declara aqui su
     papel; lo que depende de una eleccion se agrupa en UNA linea «elegir una», nunca se decide
     por el usuario. El papel NO viene de la base: es una regla de pedido, no un dato del equipo.
     LO QUE DICE LA SECCION «ORDERING INFORMATION» DE CADA FICHA (2026-10-06). El AR8700-8 se pide
     como «assembly chassis» y la SPU-700H es la que lleva TODOS los puertos de servicio: el BOM
     cotizaba un chasis sin puertos. La placa de control del AR6710-H (SRU-700S) es un paso de
     pedido aparte, y el BOM no la pedia. Y las dos fichas dejan elegir UNA o DOS placas de
     control: se dice en la linea, con lo que cambia (`nota`), en vez de fijarlo sin explicarlo. */
  const ROL_PIEZA = {
    PAC350: { grupo: 'fuente' }, PAC180: { grupo: 'fuente' }, PDC240: { grupo: 'fuente' }, PAC1000: { grupo: 'fuente' },
    PAC600: { grupo: 'fuente' }, PDC1000: { grupo: 'fuente' },
    PAC300: { grupo: 'fuente' }, PDC260: { grupo: 'fuente' }, PDC260DL: { grupo: 'fuente' },
    MPU100: { grupo: 'mpu' }, MPU100T: { grupo: 'mpu' },
    SPU700H: { base: 'sin ella el AR8700-8 no tiene puertos de servicio', nota: 'obligatoria: el AR8700-8 se pide como chasis sin puertos («assembly chassis») y la SPU lleva todos los de servicio (ficha AR8000 R25C10)' },
    SRU700S: { base: 'la ficha la pide como paso aparte; si el configurador la trae dentro del equipo, esta línea sobra', nota: 'la ficha hace de la placa de control un paso de pedido aparte y deja elegir una o dos («Select a single or dual main control boards»); con dos, 145 W típicos en vez de 83 (ficha AR6710-H R25C10), y las dos del mismo modelo desde la V600R024C00 (descripción de hardware)' },
    // Se piden: ninguna de las nueve fichas AR dice si vienen con el chasis (releidas el 2026-12-24). Llevaban
    // una marca `incluida` que nadie leia.
    FAN240: {}, RACK: {}, CONSOLE: {},
    WSIC4GE: { opcional: 'ampliación WAN por tarjeta WSIC' }, WSIC8GE: { opcional: 'ampliación WAN por tarjeta WSIC' },
    SICNR: { condicional: 'wan', motivo: 'solo si se pide 4G/5G integrado' },
    PAC36: { opcional: 'adaptador AC para un sitio sin alimentación DC' },
    RU5G: { condicional: 'wan', motivo: 'solo si se pide 4G/5G (unidad remota externa)' },
  };
  /* BASE DEL CHASIS FRENTE A LO OPCIONAL (2026-10-19). Lo que hace falta para encender el chasis
     que se pide (la placa de servicio y la de control que la «Ordering Information» pide aparte, la
     MPU y la fuente de un chasis modular) se marca `base` con su motivo; lo demas es opcional,
     condicional o accesorio. El motivo dice lo que consta: nunca afirma cuantas fuentes vienen de
     serie, que ninguna ficha de estos cinco AR publica (ver PENDIENTES, «fuentes de serie»). */
  const BASE_GRUPO = {
    fuente: 'sin fuente el chasis no enciende; se cotiza aunque la ficha no diga si alguna viene de serie',
    mpu: 'el AR8700-8 se pide sin unidad de procesamiento («Ordering Information» de la ficha AR8000)',
  };
  const NOMBRE_GRUPO = { fuente: 'Fuente de alimentación', mpu: 'Unidad de procesamiento (MPU)' };
  const NOTA_GRUPO = {
    mpu: 'la ficha deja pedir una o dos MPU; se cotizan dos, que son las que dan la conmutación sin corte, y con SD-WAN las dos exigen la versión 25.1 o posterior (ficha AR8000 R25C10)',
  };

  function piezasBom(m, partsCat, ev) {
    const codigos = (m.parts || []).filter((k) => partsCat[k]);
    const pedir = [], elegir = [], opcionales = [], noAplican = [];
    const grupos = {};
    for (const k of codigos) {
      const r = ROL_PIEZA[k] || {};
      if (r.grupo) (grupos[r.grupo] = grupos[r.grupo] || []).push(k);
      else if (r.condicional) (ev.want[r.condicional] ? pedir : noAplican).push({ codigo: k, motivo: r.motivo });
      else if (r.opcional) opcionales.push({ codigo: k, motivo: r.opcional });
      else pedir.push({ codigo: k, qty: 1, ...(r.nota ? { nota: r.nota } : {}), ...(r.base ? { base: r.base } : {}) });
    }
    for (const [g, ks] of Object.entries(grupos)) {
      // Un solo codigo en el grupo: no hay nada que elegir. Doble fuente declarada: se piden 2.
      const qty = g === 'mpu' ? 2 : (m.redund === true ? 2 : 1);
      const nota = { ...(NOTA_GRUPO[g] ? { nota: NOTA_GRUPO[g] } : {}), ...(BASE_GRUPO[g] ? { base: BASE_GRUPO[g] } : {}) };
      if (ks.length === 1) pedir.push({ codigo: ks[0], qty, ...nota });
      else elegir.push({ grupo: g, nombre: NOMBRE_GRUPO[g] || g, opciones: ks, qty, ...nota });
    }
    return { pedir, elegir, opcionales, noAplican };
  }

  /* OPTICAS POR ENLACE (H-07). Antes el BOM tomaba una optica arbitraria de cada familia y la
     multiplicaba por un contador suelto: el medio y el alcance los decidia el orden del catalogo.
     Ahora cada fila DECLARA familia, modelo de optica y cantidad por equipo. Lo unico que el
     catalogo respalda es a nivel de FAMILIA (`optics` del modelo: «este chasis admite 10GE
     SFP+»); no hay matriz por chasis y por version de VRP, y eso se dice en pantalla. Una fila
     que ya no encaja (cambio de equipo) NO se descarta en silencio: sale como invalida. */
  function opticasBom(m, declaradas, opticas) {
    const validas = [], invalidas = [];
    (declaradas || []).forEach((d) => {
      const qty = Math.max(0, parseInt(d.qty, 10) || 0);
      if (!qty) return;
      const o = ((opticas || {})[d.fam] || []).find((x) => x.sku === d.sku);
      if (!(m.optics || []).includes(d.fam)) invalidas.push({ ...d, qty, motivo: `el ${m.id} no lista la familia «${d.fam}» como compatible` });
      else if (!o) invalidas.push({ ...d, qty, motivo: 'la óptica elegida no está en el catálogo' });
      else validas.push({ fam: d.fam, o, qty });
    });
    return { validas, invalidas };
  }

  /* H-03 (cerrado el 2026-10-06). ¿Con qué se respalda dimensionar contra la SUMA de las dos
     direcciones? Las seis fichas de la línea AR (AR610 y AR6710-L de R26C00; AR5710-S, AR6710-H
     y AR8000 de R25C10; AR650 de 20250810) lo dicen literal en la nota al pie de su tabla, de
     sus tres cifras SD-WAN —IPsec, IPsec + QoS y la típica—: «This specification applies to the
     combined total of traffic in inbound and outbound directions». Del reenvío (NAT + ACL + QoS)
     no dicen nada, y la conmutación de las NE8000 es la convención del sector. Devuelve si hay
     documento y el texto que la traza pinta: el ×2 por defecto sigue igual, ahora con su porqué. */
  function respaldoBidireccional(capa, esConmutacion) {
    if (esConmutacion) return { documento: false, texto: 'la capacidad de conmutación se publica como suma de las dos direcciones, que es la convención del sector' };
    if (capa === 'ipsec' || capa === 'typ') {
      return { documento: true, texto: 'las fichas de la línea AR lo dicen de esta cifra: «combined total of traffic in inbound and outbound directions» (nota al pie de su tabla de rendimiento)' };
    }
    return { documento: false, texto: 'la ficha no dice si el reenvío (NAT + ACL + QoS) se mide por dirección o sumado: el ×2 es la convención de la página, y «Total agregado» lo quita' };
  }

  /* FORMULA BIDIRECCIONAL EXPLICITA (2026-10-19). Lo que la traza dice del ×2, con las cifras del
     escenario: «bajada + subida» frente al techo que la ficha publica sumado. No cambia ninguna
     cifra del calculo (`fisico` ya era base × dirMult): solo la escribe entera para el ingeniero.
     `capa` es la capa que dimensiona y `esConmutacion` si el techo es de una NE8000/A800 E. */
  function formulaBidireccional(ev, esConmutacion) {
    const bid = respaldoBidireccional(ev.pk, !!esConmutacion);
    if (ev.dirMult !== 2) {
      return { suma: false, documento: bid.documento,
        texto: `Tomado como total agregado (bajada y subida ya sumadas): ${fmt(ev.fisico)}, sin duplicar.` };
    }
    const techo = esConmutacion ? 'la capacidad de conmutación publicada' : `el techo publicado en «${PROFILE[ev.pk]}»`;
    return { suma: true, documento: bid.documento,
      texto: `Medido por dirección: bajada ${fmt(ev.base)} + subida ${fmt(ev.base)} = ${fmt(ev.fisico)}, que se contrasta con ${techo}`
        + (bid.documento ? ', que Huawei publica como suma de los dos sentidos' : '') + ` — ${bid.texto}.` };
  }

  /* RESUMEN DE LO APARTADO (2026-10-19). Cuenta por cuello de botella los modelos de la plataforma
     activa que no cumplen, y los que ni compiten por ser de otra plataforma. Cada fila lleva su
     primer motivo (`motivos[0]`), que es el que decide la categoria: un modelo que falla por caudal
     y por PoE cuenta en caudal. Devuelve [] sin caudal: sin escenario no hay nada que explicar. */
  const ETIQUETA_CUELLO = {
    capacidad: 'superan su techo en la capa que se pide',
    sinCifra: 'no publican cifra en esa capa (no se sustituye por otra)',
    mpps: 'superan su límite de paquetes por segundo',
    hardware: 'les falta hardware pedido (puertos LAN, PoE, 4G/5G, Wi-Fi o WAC)',
    requisito: 'su ficha restringe un requisito SD-WAN pedido',
    tuneles: 'no llegan a los túneles del hub',
    plataforma: 'son de una serie de transporte',
    pqc: 'no consta en ningún documento oficial la criptografía post-cuántica pedida',
  };
  function resumenApartados(ev) {
    if (!ev || !ev.raw) return { grupos: [], fuera: [] };
    const grupos = {};
    for (const r of ev.rows) {
      if (!r.miss.length) continue;
      const tipo = (r.motivos && r.motivos[0] && r.motivos[0].tipo) || 'capacidad';
      (grupos[tipo] = grupos[tipo] || []).push(r.m.id);
    }
    const orden = Object.keys(ETIQUETA_CUELLO);
    const fuera = {};
    for (const m of ev.fueraDePlataforma || []) {
      const p = Object.keys(PLATAFORMAS).find((k) => PLATAFORMAS[k].de(m));
      if (p) fuera[p] = (fuera[p] || 0) + 1;
    }
    return {
      grupos: orden.filter((t) => grupos[t]).map((t) => ({ tipo: t, etiqueta: ETIQUETA_CUELLO[t], modelos: grupos[t] })),
      fuera: Object.entries(fuera).map(([p, n]) => ({ plataforma: p, nombre: PLATAFORMAS[p].n, n })),
    };
  }

  /* MEMORIA TECNICA (2026-10-12). Informe descargable del escenario: resumen, memoria de calculo
     paso a paso con los supuestos DECLARADOS como tales, lista de materiales y cuadro fisico.
     Es una funcion pura (devuelve Markdown): la pagina solo lo convierte en archivo. `ctx` trae el
     modelo elegido (`m`), las filas del BOM en el formato de bom.js (`filas`), el plazo (`anios`),
     el precio neto si lo hay y la fecha. */
  const BTU_POR_WATT = 3.412; // 1 W = 3,412 BTU/h (factor de conversion fisico)
  function memoria(ev, ctx) {
    const c = ctx || {}, m = c.m || (ev.pick && ev.pick.m) || null;
    const f = (n) => fmt(n);
    const L = [];
    L.push(`# Memoria técnica — Dimensionamiento Huawei NetEngine`);
    L.push('');
    L.push(`Fecha: ${c.fecha || '—'} · Plataforma: ${PLATAFORMAS[ev.plataforma] ? PLATAFORMAS[ev.plataforma].n : '—'}`);
    L.push('');
    L.push('## 1. Resumen ejecutivo');
    L.push('');
    if (m) {
      L.push(`- Equipo propuesto: **${m.id}** (serie ${m.ser}, ${m.fam}).`);
      L.push(`- Necesidad de diseño: **${f(ev.need)}** y **${ev.needMpps.toFixed(2)} Mpps** a ${ev.bytesMpps} bytes.`);
      if (ev.pick) L.push(`- Capacidad publicada en la capa «${ev.transporte ? 'conmutación' : PROFILE[ev.pk]}»${ev.pick.capBase && ev.pick.capBase !== 'IMIX' ? `, a ${ev.pick.capBase} bytes` : ''}: **${f(ev.pick.cap)}** (${Math.min(100, (ev.dia && ev.pk !== 'fwd' ? ev.needTun : ev.need) / ev.pick.cap * 100).toFixed(0)} % de ocupación).`);
      if (ev.unidades > 1) L.push(`- Alta disponibilidad 1+1: ${ev.unidades} equipos por sitio.`);
    } else {
      L.push('- Ningún modelo del catálogo cumple el escenario; ver los avisos.');
    }
    if (ev.escalada) L.push(`- Escalado de plataforma: se propone **${ev.escalada.modelo}** (NetEngine 8000, ${f(ev.escalada.capacidad)}).`);
    if (ev.recomiendaNgfw) L.push('- Seguridad: se recomienda un firewall dedicado de la serie Huawei HiSecEngine USG6000E/USG6000F (este catálogo no trae firewalls).');
    L.push('');
    L.push('## 2. Memoria de cálculo');
    L.push('');
    L.push('| Paso | Operación | Resultado |');
    L.push('|---|---|---|');
    L.push(`| Caudal base | ${ev.mode === 'agg' ? `${ev.sites} sedes × ${f(ev.raw)} × ${ev.conc} % de simultaneidad` : 'caudal contratado'} | ${f(ev.base)} |`);
    L.push(`| Dirección | ×${ev.dirMult} (${ev.dirMult === 2 ? 'por dirección' : 'total agregado'}) | ${f(ev.fisico)} |`);
    L.push(`| Margen | +${ev.head} % | ${f(ev.necesidadPura)} |`);
    L.push(`| Perfil de tráfico | ${TRAFICO[ev.trafico].n}; ÷ ${ev.factorTrafico.toFixed(2)} (supuesto de diseño) | ${f(ev.necesidadPura / ev.factorTrafico)} |`);
    if (ev.fecPct) L.push(`| A-FEC | +${ev.fecPct} % de paridad (supuesto declarado) | ${f(ev.necesidadPura / ev.factorTrafico * (1 + ev.fecPct / 100))} |`);
    if (ev.utmPct) L.push(`| UTM | +${ev.utmPct} % de carga de inspección (supuesto declarado, no cifra de Huawei) | ${f(ev.need)} |`);
    if (ev.dia) L.push(`| Local breakout | ${ev.diaPct} % a Internet en claro; ${100 - ev.diaPct} % por túneles | túneles: ${f(ev.needTun)} |`);
    L.push(`| **Necesidad de diseño** | | **${f(ev.need)}** |`);
    L.push(`| Paquetes por segundo | necesidad ÷ (${ev.bytesMpps} B × 8)${ev.bytesMpps === IMIX_BYTES ? ' (supuesto: Simple IMIX; las fichas de Huawei no publican el tamaño de su IMIX)' : ''} | ${ev.needMpps.toFixed(2)} Mpps |`);
    if (ev.tuneles) L.push(`| Túneles IPsec | ${ev.sites} sedes terminando en el equipo | ${ev.tuneles} (Huawei no publica el tope por modelo: ni fichas ni Info-Finder; pedirlo a Huawei) |`);
    L.push('');
    if (ev.carrier && (ev.carrier.bgp || ev.carrier.cgnat || ev.carrier.bng)) {
      L.push('Métricas de operador declaradas (no filtran el equipo: el catálogo no trae FIB, CGNAT ni BNG por modelo): '
        + [ev.carrier.bgp && `rutas BGP: ${ev.carrier.bgp}`, ev.carrier.cgnat && `sesiones CGNAT: ${ev.carrier.cgnat}`, ev.carrier.bng && `suscriptores BNG: ${ev.carrier.bng}`].filter(Boolean).join(' · ') + '.');
      L.push('');
    }
    if (ev.avisos.length) { L.push('### Avisos del motor'); L.push(''); ev.avisos.forEach((a) => L.push(`- ${a}`)); L.push(''); }
    L.push('## 3. Lista de materiales');
    L.push('');
    const filas = c.filas || [];
    if (filas.length) {
      L.push('| Categoría | Descripción | Código | Cant. | Precio unitario |');
      L.push('|---|---|---|---|---|');
      filas.forEach((r) => L.push(`| ${r.cat || ''} | ${String(r.desc || '').replace(/\|/g, '/')} | ${r.sku || 'por confirmar'} | ${r.qty || 1} | ${r.unit != null ? `$${r.unit.toLocaleString('en-US')}` : 'consultar'} |`));
    } else {
      L.push('Sin equipo elegido: no hay lista de materiales.');
    }
    L.push('');
    L.push(`Suscripciones y soporte a ${(c.anios || 1) * 12} meses.`);
    L.push('');
    L.push('## 4. Cuadro de especificaciones físicas');
    L.push('');
    if (m) {
      const w = m.psu && m.psu.watts != null ? m.psu.watts : null;
      L.push('| Concepto | Valor |');
      L.push('|---|---|');
      L.push(`| Puertos | ${m.ports || '—'} |`);
      L.push(`| Consumo típico | ${w != null ? `${String(w).replace('.', ',')} W` : 'no consta'} |`);
      L.push(`| Disipación | ${w != null ? `${(w * BTU_POR_WATT).toFixed(0)} BTU/h (1 W = ${String(BTU_POR_WATT).replace('.', ',')} BTU/h)` : 'no consta'} |`);
      const montaje = m.ficha ? m.ficha.grupos.flatMap((g) => g.f).find(([k]) => /^Montaje|^Dimensiones/.test(k)) : null;
      L.push(`| Montaje / dimensiones | ${montaje ? montaje[1] : 'ver la ficha del fabricante'} |`);
      if (m.redund != null) L.push(`| Fuentes redundantes | ${m.redund === true ? 'sí' : 'no'} |`);
    }
    L.push('');
    L.push('_Los supuestos de diseño (factor de perfil, A-FEC, breakout y carga UTM) son parámetros editables del dueño del dimensionador, no cifras publicadas por Huawei. El catálogo no trae precios de lista de Huawei: lo que sale «consultar» no se ha cotizado._');
    return L.join('\n');
  }

  function fmt(m) {
    if (m == null) return '—';
    if (m >= 1000000) return (m / 1000000).toFixed(m % 1000000 ? 2 : 0).replace(/\.00$/, '') + ' Tbps';
    if (m >= 1000) return (m / 1000).toFixed(m % 1000 ? 1 : 0) + ' Gbps';
    return Math.round(m) + ' Mbps';
  }

  // Sube cuando una misma entrada puede dar otra recomendacion o otra lista; viaja a «Supuestos»
  // (fase 2 de la auditoria del 2026-11-09, ADR-1).
  // 1.1.0 (2026-12-15): el factor del perfil de tráfico sale del tamaño de paquete (`min(1, bytes / 340)`)
  // y los Mpps se miden sin él; antes 570 y 700 B pedían más equipo que el IMIX.
  // 1.3.0 (2026-12-16): con un perfil de paquetes más grandes que el IMIX, cada AR se compara con la cifra
  // que su ficha publica a 512 o 1.400 bytes (`cifraCapa`, `m.porTamano`), no con la IMIX.
  // 1.2.0 (2026-12-16): un solo tamaño de paquete (el perfil de tráfico; la trama se retira y sus 64 y
  // 1.500 B pasan a perfiles) y el factor no divide la capacidad de conmutación de A800 E y NE8000.
  const VERSION_MOTOR = '1.3.0';

  /* LA LISTA DE MATERIALES (fase 2 de la auditoria del 2026-11-09, ADR-1, corte 5). Las filas que
     filasBom() armaba en la pagina, sin DOM: lo que la pagina calcula (las piezas de piezasBom, las
     opticas validas de opticasBom, las licencias, el soporte Hi-Care, el termino y el precio de
     referencia del cotizador) llega en `ctx`. La equivalencia la mide scripts/equivalencias/huawei-bom.js.
       ctx { m, qty, opticas, piezas, lics, soporte, anios, precioRef, datos: { PARTS, OPTIC_LABEL, CASILLA_REQ } } */
  function lineasBom(ctx) {
    const { m, qty, opticas, piezas, lics, anios, precioRef } = ctx;
    const s = ctx.soporte;
    const { PARTS, OPTIC_LABEL, CASILLA_REQ } = ctx.datos;
    const filas=[
      {cat:'Equipo', desc:m.id, sku:null, qty, unit:precioRef ?? null,
        nota:`Serie ${m.ser} · ${m.fam} · ${m.ports}`+(precioRef != null ? ' · Precio de referencia estimado del cotizador, sin descuentos ni impuestos.' : '')},
    ];
    // H-06: solo lo que se PIDE; lo que es una alternativa va en una sola linea «elegir una»
    // (sin codigo, marcada por confirmar) y lo condicional o de ampliacion no se cotiza solo.
    // Lo que hace falta para encender el chasis abre su nota con «Base del chasis» (2026-10-19), para
    // que el Excel y el texto distingan la configuracion minima de lo que se anade por eleccion.
    const base = p => (p.base ? `Base del chasis: ${p.base}` : null);
    piezas.pedir.forEach(p=>{ const c=PARTS[p.codigo];
      filas.push({cat:'Componentes de hardware', desc:c.sku, sku:c.bom||null, qty:qty*(p.qty||1), unit:null, nota:[base(p), c.d, p.nota].filter(Boolean).join(' · ')}); });
    piezas.elegir.forEach(g=>filas.push({cat:'Componentes de hardware', desc:`${g.nombre} — elegir una`, sku:null,
      qty:qty*g.qty, unit:null, nota:[base(g), 'Opciones: '+g.opciones.map(k=>PARTS[k].sku).join(' · '), g.nota].filter(Boolean).join(' · ')}));
    // H-07: una linea por optica DECLARADA (familia, modelo, cantidad por equipo), con su codigo.
    opticas.forEach(v => filas.push({cat:'Ópticas', desc:`${OPTIC_LABEL[v.fam] || v.fam} — ${v.o.sku}`,
      sku:(v.o.bom && v.o.bom.length) ? v.o.bom.join(' / ') : null, qty:v.qty*qty, unit:null,
      nota:`${v.o.d || ''} · cada extremo del enlace necesita el suyo`}));
    // SnS ya sale en Soporte: dejarlo tambien como licencia lo cotizaba dos veces.
    // Huawei no publica lista: ninguna licencia tiene precio, y las que la ficha no codifica (RTU de
    // capacidad, NCE, la de funcion sin ficha leida) tampoco tienen codigo. Se dice en la linea.
    lics.filter(l=>l.on && !/^SnS/.test(l.t)).forEach(l=>filas.push({por:CASILLA_REQ[l.req], cat:'Licencias', desc:l.t, sku:l.sku||null, qty, unit:null,
      nota:[l.d, l.sku ? 'Precio: consultar (Huawei no publica lista)' : 'Sin código en la ficha ni precio de lista: consultar con Huawei o su configurador'].filter(Boolean).join(' · ')}));
    filas.push({cat:'Soporte', desc:s.n, sku:null, qty, unit:null, nota:`${s.sla} · ${anios * 12} meses`});
    filas.push({cat:'Soporte', desc:'SnS — Software Subscription and Support', sku:null, qty, unit:null,
      nota:'Actualizaciones y parches de VRP. Va separada del paquete de hardware. '+(anios * 12)+' meses.'});
    return filas;
  }

  return { VERSION_MOTOR, TRAFICO_DE_TRAMA, traficoDe, cifraCapa, lineasBom, N1_SOLO_ADVANCED, REQUISITOS, estadoRequisito, PLATAFORMAS, TRAFICO, IMIX_BYTES, SUPUESTOS, UMBRAL_NGFW_MBPS, CAPAS, PROFILE, PISO_POR_FUNCION, capaEfectiva, evaluar, licencias, piezasBom, opticasBom, ROL_PIEZA, respaldoBidireccional, formulaBidireccional, resumenApartados, ETIQUETA_CUELLO, memoria, fmt };
});
