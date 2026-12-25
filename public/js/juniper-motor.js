'use strict';
/* global module, require */
// `module` existe solo en Node (tests); en el navegador el typeof lo degrada.
/* ══ MOTOR DEL DIMENSIONADOR JUNIPER (2026-10-19) ══

   Módulo puro, sin DOM ni estado, con el mismo patrón UMD que `motor-ingenieria.js`: en el
   navegador cuelga `JuniperMotor` de `window`, en Node se carga con require() desde las pruebas.

   DE DÓNDE SALE. El dueño trajo una herramienta externa («Dimensionador Carrier-Grade Juniper
   Networks», 30 equipos, HTML suelto) y pidió integrarla «como un arquitecto senior». Se
   contrastó cifra a cifra con `legacyData/juniper.js` y lo que entra aquí es su MÉTODO, no sus
   datos. La auditoría completa está en PENDIENTES.md («Herramienta externa Juniper»); en
   resumen, lo que NO entra y por qué:

   - Sus cifras de seguridad del SRX son las del método TPS o de revisiones viejas: daba al
     SRX1600 21 Gbps de IPS (4,7x los 4,5 verificados por CPS) y al SRX4300 45 Gbps de NGFW
     (4x los 11 de ATP). Dimensionar con ellas propone equipos cortos: el mismo error de
     factor 10 que este dimensionador existe para evitar.
   - Inventaba capas que el catálogo no tiene: IDP y NGFW para los Session Smart Router, SKU
     de ventiladores y fuentes (`JNP-FAN-*`), precios de lista (Juniper no tiene lista aquí) y
     las familias ACX, MX y PTX sin una sola fuente oficial.
   - Su fórmula sumaba la inspección como recargo porcentual sobre el caudal. En un SRX la
     inspección CAMBIA LA CIFRA QUE APLICA (capa efectiva), no la encarece un tanto por ciento.
   - Contaba el «Local Breakout 70/30» en la etiqueta y nunca en la cuenta, y modelaba la
     duplicación de paquetes como +35 %: duplicar un flujo lo duplica entero.

   LO QUE SÍ ENTRA:

   1. Demanda del Session Smart Router como sucursal o como concentrador (hub). En una sucursal
      el breakout local NO descarga el equipo —todo el tráfico del sitio pasa por él—; donde sí
      descarga es en el hub, que solo recibe la parte que viaja por el overlay. Es la cuenta que
      la herramienta externa no hacía.
   2. EL SSR SE DIMENSIONA POR CAPA DE CIFRADO, COMO EL SRX POR CAPA DE INSPECCIÓN (corregido el
      mismo 2026-10-19, al leer las fichas de las líneas SSR100 y SSR1000). La primera versión
      dividía la demanda por un factor IMIX «homologado con EdgeConnect» y sumaba ~62 B de túnel
      IPsec, porque el `cap` del catálogo no declaraba su base. Las fichas la declaran: `cap` es
      «Unencrypted (IMIX)», y publican además «Encrypted only» y «Encrypted + HMAC», en IMIX y
      con paquetes de 1.500 B. Dividir otra vez por IMIX contaba la mezcla dos veces, y el túnel
      no aplica: el overlay del SSR es SVR, y su coste es justo la capa de cifrado. Ahora la
      demanda se compara con la cifra IMIX de la capa elegida y la de 1.500 B se enseña como
      portada, igual que el `fw` del SRX. Un SSR1200 pasa de 10 Gbps sin cifrar a 2,5 con HMAC.
   3. Duplicación de paquetes (resiliencia de sesión del SSR) sobre la fracción de tráfico que
      el usuario declara protegida.
   4. Seguridad desacoplada: las fichas del SSR no publican cifra de IDP ni de filtrado URL, así
      que si el diseño necesita inspección va en un SRX dimensionado por CAPA, con el mismo
      filtro que la plataforma SRX (`candidatosSrx`), o en el servicio cloud.
   5. Pool de IPv4 públicas para NAT por bloques de puertos (PBA): aritmética pura sobre los
      64.512 puertos útiles de una dirección.

   LAS CIFRAS SON DEL FABRICANTE; LOS COEFICIENTES (breakout, simultaneidad, duplicación) LOS
   DECLARA QUIEN DIMENSIONA, y la pantalla los enseña en el desglose. Si alguien «afina» uno, rompe
   `test/juniper-motor.test.js` y no la propuesta de un cliente. */
(function (root, factory) {
  let PQC = root && root.PQC;
  if (!PQC && typeof require === 'function') PQC = require('./pqc.js');
  const api = factory(PQC);
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.JuniperMotor = api;
})(typeof window !== 'undefined' ? window : globalThis, function (PQC) {

  // Capas de cifrado del SVR, con el campo del catálogo que trae cada una (IMIX, la que
  // dimensiona) y su pareja con paquetes de 1.500 B (portada, que se muestra y no dimensiona).
  const CIFRADOS = {
    plano: { n: 'Sin cifrar', k: 'cap', k1500: 'cap1500' },
    cif: { n: 'Solo cifrado', k: 'capCif', k1500: 'capCif1500' },
    hmac: { n: 'Cifrado + HMAC', k: 'capHmac', k1500: 'capHmac1500' },
  };

  // Puertos útiles de una IPv4 para NAT de origen: 1.024-65.535.
  const PUERTOS_UTILES = 64512;

  const num = (v, min = 0) => {
    const n = Number(v);
    return Number.isFinite(n) ? Math.max(min, n) : min;
  };
  const pct = (v) => Math.min(100, num(v)) / 100;
  // Techo a prueba de coma flotante: 10 × 100 × 0,3 da 300,00000000000006 y un ⌈ ⌉ directo
  // lo subiría a 301 (la misma trampa que motor-ingenieria cuenta con 539,9999…).
  const techo = (x) => Math.ceil(Math.round(x * 1e6) / 1e6);

  // Caudal que atraviesa el SSR antes de factores: el del sitio en una sucursal; en un hub, lo
  // que las sucursales mandan por el overlay (lo que no sale en local) por la simultaneidad.
  function cargaBase(p) {
    const bw = num(p.bwMbps);
    if (p.rol !== 'hub') return bw;
    const spokes = Math.floor(num(p.spokes));
    return spokes * bw * (1 - pct(p.breakoutPct)) * pct(p.simultPct == null ? 100 : p.simultPct);
  }

  // Demanda de diseño del Session Smart Router, que se compara con la cifra IMIX de la capa
  // de cifrado (`capa.k`). Sin factor IMIX: la cifra ya está medida en IMIX.
  //   need = ⌈ base × (1 + duplicación) × (1 + margen) ⌉
  function demandaSsr(p) {
    const capa = CIFRADOS[p.cifrado] || CIFRADOS.hmac;
    const base = cargaBase(p);
    const dup = pct(p.dupPct);
    const head = pct(p.headroomPct);
    const need = base > 0 ? techo(base * (1 + dup) * (1 + head)) : 0;
    return {
      base, need, capa, duplicacion: dup, headroom: head,
      pasos: [
        { n: p.rol === 'hub' ? 'Overlay recibido de las sucursales' : 'Caudal del sitio', v: base },
        { n: `Duplicación de paquetes (+${Math.round(dup * 100)} %)`, v: base * (1 + dup) },
        { n: `Margen de crecimiento (+${Math.round(head * 100)} %)`, v: need },
      ],
    };
  }

  /* POR QUÉ SE APARTA CADA MODELO (2026-12-23). Los filtros contaban los descartes; ahora además
     devuelven `noCumplen` ([{ m, motivo }]) para que la ficha los pueda abrir diciendo qué les
     falta. Solo explica: ni la elegibilidad ni los contadores cambian. */
  const NOMBRE_CAPA = { fwImix: 'firewall (IMIX)', vpnImix: 'IPsec VPN (IMIX)', vpn: 'IPsec VPN', ips: 'IPS', atp: 'Threat Prevention',
    cap: 'capacidad sin cifrar (IMIX)', capCif: 'capacidad solo cifrado (IMIX)', capHmac: 'capacidad cifrado + HMAC (IMIX)' };
  const mbps = (v) => (v >= 1000 ? `${Math.round(v / 10) / 100} Gbps` : `${v} Mbps`);
  const miles = (v) => Number(v).toLocaleString('en-US');
  const nombreCapa = (k) => NOMBRE_CAPA[k] || k;
  const sinCifraDe = (k) => `el catálogo no trae su cifra de ${nombreCapa(k)}`;
  const cortoEn = (m, k, need) => `${nombreCapa(k)} de ${mbps(m[k])}, por debajo de los ${mbps(need)} pedidos`;

  // El filtro del SSR: la cifra de la capa de cifrado; un modelo sin ella se aparta y se cuenta.
  // `pqc` (2026-10-27): el nivel de criptografía post-cuántica exigido; lo que no lo documenta se
  // aparta con su motivo (la regla única de pqc.js), solo si cumple todo lo demás.
  function candidatosSsr(models, k, need, pqc) {
    let sinCifra = 0;
    const outByPqc = [], noCumplen = [];
    const fuera = (m, motivo) => { noCumplen.push({ m, motivo }); return false; };
    const candidatos = (models || []).filter((m) => {
      if (m[k] == null) { sinCifra++; return fuera(m, sinCifraDe(k)); }
      if (m[k] < need) return fuera(m, cortoEn(m, k, need));
      const mot = PQC.motivo(m, pqc);
      if (mot) { outByPqc.push({ id: m.id, motivo: mot }); return fuera(m, mot); }
      return true;
    });
    return { candidatos, sinCifra, outByPqc, noCumplen };
  }

  // Caudal que un SRX desacoplado tiene que inspeccionar. En una sucursal puede ser todo el
  // tráfico o solo el que sale en local (DIA); en un hub, todo lo que llega del overlay. No se
  // divide por IMIX: las cifras del SRX ya son por capa (fwImix es IMIX; ips y atp, CPS).
  function inspeccionSrx(p) {
    const base = cargaBase(p);
    const dia = p.rol !== 'hub' && p.alcance === 'dia';
    const mbps = dia ? num(p.bwMbps) * pct(p.breakoutPct) : base;
    return { mbps, need: mbps > 0 ? techo(mbps * (1 + pct(p.headroomPct))) : 0, soloDia: dia };
  }

  // El filtro de la plataforma SRX, compartido con el SRX desacoplado. Un modelo sin cifra en
  // la capa NO se cuela con la de otra capa: se aparta y se cuenta.
  // `extra` (1.1.0, 2026-12-15):
  //   cpsNeed   conexiones nuevas por segundo exigidas: el SRX publica `cps` en cada ficha y es el
  //             eje que manda en una sede de muchas sesiones cortas; antes solo se enseñaba.
  //   tambien   otras capas que el mismo tráfico tiene que pasar además de `k`: con túnel IPsec e
  //             IPS a la vez, el caudal tiene que caber en las dos cifras, no solo en la más baja
  //             de la escala de la página.
  // Un eje pedido sin dato en la ficha ya no pasa en silencio: el modelo se aparta y se cuenta
  // (`sinDatoEje`), la misma regla que la cifra de la capa. Antes un SRX sin `sess` cumplía
  // cualquier cantidad de sesiones.
  function candidatosSrx(models, k, need, sessNeed, pqc, extra) {
    const x = extra || {};
    const cpsNeed = Number(x.cpsNeed) || 0;
    const tambien = (x.tambien || []).filter((t) => t && t !== k);
    let sinCifra = 0, outBySess = 0, outByCps = 0, outByTambien = 0, sinCifraTambien = 0, sinDatoEje = 0;
    const outByPqc = [], noCumplen = [];
    const fuera = (m, motivo) => { noCumplen.push({ m, motivo }); return false; };
    // Una cifra de escala a 0 es un hueco del catálogo, no un tope: cuenta como sin dato.
    const sinDato = (v) => !(Number(v) > 0);
    const candidatos = (models || []).filter((m) => {
      if (m[k] == null) { sinCifra++; return fuera(m, sinCifraDe(k)); }
      if (m[k] < need) return fuera(m, cortoEn(m, k, need));
      if (tambien.some((t) => m[t] == null)) { sinCifraTambien++; return fuera(m, sinCifraDe(tambien.find((t) => m[t] == null))); }
      if (tambien.some((t) => m[t] < need)) { outByTambien++; return fuera(m, `el túnel: ${cortoEn(m, tambien.find((t) => m[t] < need), need)}`); }
      if ((sessNeed && sinDato(m.sess)) || (cpsNeed && sinDato(m.cps))) { sinDatoEje++;
        return fuera(m, `el catálogo no trae sus ${sessNeed && sinDato(m.sess) ? 'sesiones concurrentes' : 'conexiones nuevas por segundo'}`); }
      if (sessNeed && m.sess < sessNeed) { outBySess++; return fuera(m, `${miles(m.sess)} sesiones concurrentes, por debajo de las ${miles(sessNeed)} pedidas`); }
      if (cpsNeed && m.cps < cpsNeed) { outByCps++; return fuera(m, `${miles(m.cps)} conexiones nuevas por segundo, por debajo de las ${miles(cpsNeed)} pedidas`); }
      const mot = PQC.motivo(m, pqc);
      if (mot) { outByPqc.push({ id: m.id, motivo: mot }); return fuera(m, mot); }
      return true;
    });
    return { candidatos, sinCifra, outBySess, outByCps, outByTambien, sinCifraTambien, sinDatoEje, outByPqc, noCumplen };
  }

  // NAT de origen con asignación por bloques de puertos (PBA). Prefijo: el menor que contiene
  // las direcciones necesarias.
  function poolCgnat(p) {
    const usuarios = Math.floor(num(p.usuarios));
    const bloque = Math.floor(num(p.bloque, 1)) || 1;
    if (!usuarios || bloque > PUERTOS_UTILES) return null;
    const porIp = Math.floor(PUERTOS_UTILES / bloque);
    const ips = Math.ceil(usuarios / porIp);
    const prefijo = 32 - Math.ceil(Math.log2(ips));
    return { usuarios, bloque, porIp, ips, prefijo, enPrefijo: 2 ** (32 - prefijo) };
  }

  /* ══ EL CONTRATO COMUN DE MOTOR (fase 2 de la auditoria del 2026-11-09, ADR-1, corte 2) ══
     Hasta aqui el motor filtraba y la PAGINA ordenaba, en tres sitios (SRX, SSR y el SRX
     desacoplado) y sin desempate: con dos equipos de la misma cifra mandaba el orden en que el
     servidor servia el catalogo, que es el binario del nombre (SRX1500 antes que SRX380, que dan
     los dos 2.000 Mbps de IPS). Ahora el motor ordena y recomienda, y la pagina solo pinta. */

  // Sube cuando una misma entrada puede dar otra recomendacion; viaja a «Supuestos».
  const VERSION_MOTOR = '1.1.0';

  const porId = (a, b) => String(a.id).localeCompare(String(b.id), 'en', { numeric: true });

  // Ciclo de vida (la regla unica de FICHA.rango, que pasa quien llama), cifra de la capa y, al
  // final, el id en orden natural: el SRX380 antes que el SRX1500, como en Fortinet y Cisco.
  function ordenar(lista, k, rango) {
    const r = typeof rango === 'function' ? rango : () => 0;
    return [...(lista || [])].sort((a, b) => r(a) - r(b) || a[k] - b[k] || porId(a, b));
  }

  // Demanda de diseno de la plataforma SRX: el caudal con el margen y, como en Fortinet, las
  // sesiones de usuarios × sesiones por usuario con el mismo margen. La misma cuenta que hacia la
  // pagina: `head` es la fraccion del margen (0,3 = 30 %).
  // Conexiones nuevas por segundo (1.1.0): las sesiones concurrentes entre su vida media, la misma
  // derivación que Fortinet (vida media de 30 s, supuesto que se declara y se puede cambiar). Con
  // una cifra medida (`cpsMedido`) manda la medida, con el mismo margen.
  const VIDA_SESION_S = 30;
  function demandaSrx(p) {
    const head = Number(p.head) || 0;
    const need = Math.round((Number(p.bwMbps) || 0) * (1 + head));
    const users = Number(p.users) || 0, sesUser = Number(p.sesUser) || 0;
    const sessNeed = users && sesUser ? Math.round(users * sesUser * (1 + head)) : 0;
    const vida = Number(p.vidaSesionS) > 0 ? Number(p.vidaSesionS) : VIDA_SESION_S;
    const medido = Number(p.cpsMedido) > 0 ? Number(p.cpsMedido) : 0;
    const cpsNeed = medido ? Math.round(medido * (1 + head)) : (sessNeed ? Math.round(sessNeed / vida) : 0);
    return { need, sessNeed, cpsNeed, vidaSesionS: vida, cpsMedido: !!medido, head };
  }

  // El túnel IPsec se dimensiona con la cifra IMIX de la ficha (`vpnImix`), no con la de paquetes
  // grandes (`vpn`), por la misma razón que el firewall va con `fwImix`: en un SRX380 son 1,4 Gbps
  // frente a 4,4. Cuando la capa de la página es otra (IPS, Threat Prevention) y el diseño lleva
  // túnel, el tráfico cifrado tiene que caber también en `vpnImix`.
  const CAPA_IPSEC = 'vpnImix';

  /* evaluar(escenario, catalogo, opciones): el sobre del contrato comun.
       escenario.plat   'srx' (la plataforma SRX), 'ssr' (Session Smart) o 'inspeccion' (el SRX
                        desacoplado de un SSR, con la capa `k`)
       escenario        lo que lee cada demanda: bwMbps, head, users, sesUser, k, ipsec (el diseño lleva
                        túnel: también se exige `vpnImix`), vidaSesionS y cpsMedido en SRX; los campos
                        de demandaSsr en SSR; los de inspeccionSrx y k en la inspeccion; pqc
       catalogo         { srx, ssr }: los modelos como los sirve la ruta
       opciones.rango   FICHA.rango (sin el, todo cuenta como vigente)
       opciones.recomendar   FICHA.recomendar (sin el, el primero)
     Devuelve { version, plat, k, need, candidatos (ordenados), recomendado, apartados } y, segun
     la plataforma, sessNeed, demanda o inspeccion. */
  function evaluar(escenario, catalogo, opciones) {
    const e = escenario || {};
    const cat = catalogo || {};
    const o = opciones || {};
    const recomendar = typeof o.recomendar === 'function' ? o.recomendar : (l) => l[0] || null;
    const sobre = (base, k, r) => {
      const candidatos = ordenar(r.candidatos, k, o.rango);
      const apartados = { sinCifra: r.sinCifra, outByPqc: r.outByPqc };
      if ('outBySess' in r) apartados.outBySess = r.outBySess;
      for (const c of ['outByCps', 'outByTambien', 'sinCifraTambien', 'sinDatoEje']) if (r[c]) apartados[c] = r[c];
      const cif = (m) => (m[k] == null ? Infinity : m[k]);
      const noCumplen = [...r.noCumplen].sort((a, b) => (cif(a.m) === cif(b.m) ? 0 : cif(a.m) - cif(b.m)) || porId(a.m, b.m));
      return { version: VERSION_MOTOR, ...base, k, candidatos, recomendado: recomendar(candidatos), apartados, noCumplen };
    };
    if (e.plat === 'ssr') {
      const demanda = demandaSsr(e);
      const k = demanda.capa.k;
      return sobre({ plat: 'ssr', need: demanda.need, demanda }, k, candidatosSsr(cat.ssr, k, demanda.need, e.pqc));
    }
    if (e.plat === 'inspeccion') {
      const inspeccion = inspeccionSrx(e);
      return sobre({ plat: 'inspeccion', need: inspeccion.need, inspeccion }, e.k, candidatosSrx(cat.srx, e.k, inspeccion.need, 0));
    }
    const d = demandaSrx(e);
    const tambien = e.ipsec && e.k !== CAPA_IPSEC ? [CAPA_IPSEC] : [];
    return sobre({ plat: 'srx', need: d.need, sessNeed: d.sessNeed, cpsNeed: d.cpsNeed, vidaSesionS: d.vidaSesionS, cpsMedido: d.cpsMedido, tambien },
      e.k, candidatosSrx(cat.srx, e.k, d.need, d.sessNeed, e.pqc, { cpsNeed: d.cpsNeed, tambien }));
  }

  return {
    CIFRADOS, PUERTOS_UTILES, VERSION_MOTOR, VIDA_SESION_S, CAPA_IPSEC,
    cargaBase, demandaSsr, candidatosSsr, inspeccionSrx, candidatosSrx, poolCgnat,
    ordenar, demandaSrx, evaluar,
  };
});
