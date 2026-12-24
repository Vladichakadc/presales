'use strict';
/* ══ FORTIWIFI, FORTIGATE CON MODEM 4G/5G Y FORTIEXTENDER (2026-11-04) ══════════════════════
   Encargo del dueño: «En el dimensionador de Fortinet revisa ya que no estás trayendo los
   fortigates que tienen funcionalidades de WIFI y fortiextender para soluciones de 4G/5G e
   incluye en el dimensionador opciones para calcular el equipo cuando se necesite esta
   funcionalidad». Hasta hoy el catalogo solo traia el SKU base de cada FortiGate: el Product
   Matrix lista «WiFi», «3G4G» y «5G» como VARIANTES de la serie (MATRIX_PLATAFORMA) y ninguna
   era un modelo, asi que pedir Wi-Fi o un enlace celular no tenia con que responderse.

   QUE ES UNA VARIANTE AQUI. Un SKU de hardware propio que la ficha por serie publica en la MISMA
   tabla de rendimiento que su FortiGate base: en las cuatro fichas leidas (30G, 40F, 50G, 70G) las
   cifras de IPS, NGFW, Threat Protection, firewall, sesiones, IPsec, inspeccion SSL, tuneles,
   VDOM, FortiAP, FortiSwitch y FortiToken van en una sola celda que abarca todas las columnas
   (FG y FWF, o FG y FG-3G4G). Por eso la variante hereda esas cifras de su base en fortinet.js
   —es lo que el documento imprime, no una deduccion por silicio— y aqui solo se escribe lo que
   la ficha publica DISTINTO por columna: el SKU, las interfaces, la alimentacion, la radio Wi-Fi
   y el modem. Lo que la ficha no da queda en null y la pantalla lo dice.

   LO QUE NO SE HEREDA, A PROPOSITO:
     · el precio y las licencias: salen por SKU EXACTO de la lista firmada (fortinetSkus.js). La
       lista extraida trae el equipo y las licencias de las variantes celulares (familias
       FC-10-F40FG, FC-10-F50G5 y FC-10-F51G5, y sus BDL) porque `npm run skus` extrae el bloque
       de cada FortiGate. Los FortiWiFi (FWF-...), cuyas filas no nombran un FortiGate, tienen
       bloque propio desde el 2026-11-06; con la 2026Q4 Mid Price list (2026-12-07) lo traen el
       30G, el 31G, el 51G, el 50G-SFP y el 50G-DSL, y sus `lic` se declaran el 2026-12-14 con lo
       que sugirio el importador, mirado en la lista: un solo codigo FC-10-<lic>-… por bloque, con
       Enterprise, UTP, ATP y FortiCare. Sin `lic` (sin bloque extraido) van sin precio y sin SKU
       de suscripcion, diciendo que la lista NO SE EXTRAJO para ellos (`listaSinExtraer`), que no
       es lo mismo que «la lista no los trae» (`fueraDeLista`).
       Su `bdl` NO se declara: la lista publica un SKU combinado por codigo regional
       (FWF-30G-A-BDL-…, FWF-30G-B-BDL-…), y elegir uno seria elegir el pais a ojo. El BOM los arma
       con el equipo y la licencia en lineas separadas.
     · la PQC y los vecinos BGP: la Maximum Values Table de FortiOS 7.6.7, que los respalda, lista
       modelos (30G, 50G…) y no nombra a ninguna variante. Sin documento, «no consta».
     · el fin de venta: ningun boletin leido nombra estas referencias.

   [RC] ES EL CODIGO REGIONAL que la ficha imprime en el SKU de los FortiWiFi («[RC] = regional
   code: A, B, D, E, F, I, J, N, P, S, V, and Y»). Depende del dominio regulatorio del pais donde
   se instala la radio, y la ficha no dice cual corresponde a cada pais: se conserva tal cual y la
   linea del BOM pide elegirlo. No se elige uno a ojo.

   LO QUE NO ENTRA, Y POR QUE (2026-11-04). Los FortiWiFi 40F, 60F y 80F-2R y el FG-80F-3G4G, que el
   Product Matrix nombra como variantes. Las fichas vigentes que Fortinet publica en la URL de esas
   series («fortigate-fortiwifi-40f/60f/80f-series.pdf», ediciones FG-40F-DAT-R49, FG-60F-DAT-R51 y
   FG-80F-DAT-R48, todas del 2026-10-01; rama fuente/fortinet-wifi-celular-4-2026-11-04) ya no traen
   columnas FortiWiFi ni el 80F-3G4G en su tabla ni en su «Ordering Information»: el documento vigente
   no los publica, y sin el no hay de donde sacar su SKU, su consumo ni su radio. El 40F-3G4G si sigue
   en la R49, con la misma columna que la R48. */

// ── FICHAS POR SERIE DE DONDE SALE CADA COLUMNA ─────────────────────────────────────────────
// Las cuatro se trajeron el 2026-09-03 a la rama fuente/fortinet-serie (archivos
// fortigate-fortiwifi-<serie>-series.pdf). El identificador es el que la ficha imprime al pie.
const FICHAS = {
  '30G': 'FGFWF-30G-DAT-R07-20260414',
  // La R49 (2026-10-01, rama fuente/fortinet-wifi-celular-4-2026-11-04) imprime la misma columna
  // del 40F-3G4G que la R48 de fuente/fortinet-serie.
  '40F': 'FG-40F-DAT-R49-20261001',
  '50G': 'FGFWF-50G-DAT-R17-20260901',
  '70G': 'FGFWF-70G-DAT-R09-20260527',
};

const P = (n, vel, ...medios) => ({ n, vel, medios });
// La radio Wi-Fi integrada, como la imprime la ficha: «Wireless Interface: Dual Radio (2.4 GHz /
// 5 GHz), 802.11 a/b/g/n/ac/ax» y, en Hardware Features, «a built-in dual-band, dual-stream access
// point […] WiFi-6 (802.11ax)». La 50G publica ademas su tabla «Radio Specifications»; la 30G y la
// 70G no, y esos campos quedan en null.
const RADIO = (extra) => ({ estandar: '802.11 a/b/g/n/ac/ax (Wi-Fi 6)', radios: 'doble radio, 2,4 GHz y 5 GHz',
  mimo: null, velocidades: null, ...extra });
const RADIO_50G = RADIO({ mimo: '2x2 (MU-MIMO)', velocidades: '1201 Mbps a 5 GHz, 574 Mbps a 2,4 GHz' });

/* Cada variante: `de` es el modelo base cuya tabla comparte; `sku` el de su «Ordering
   Information»; `lic` el codigo de modelo de sus licencias en la lista firmada y `bdl` el prefijo
   de su SKU combinado (solo donde la lista extraida los trae); `psu` la fila «Power Consumption
   (Average / Maximum)» y «Maximum Current» de su columna. */
const VARIANTES = [
  // ── FortiWiFi ───────────────────────────────────────────────────────────────────────────
  { id: 'FortiWiFi 30G', de: 'FortiGate 30G', ficha: '30G', sku: 'FWF-30G-[RC]', rc: true, lic: 'FW30G',
    ifaces: '4 GE RJ45 (1 WAN, 2 internos, 1 FortiLink) + Wi-Fi 6 doble radio',
    puertos: [P(4, 1, 'RJ45')], almacenamientoGB: 0, wifi: RADIO(),
    psu: { watts: 11.3, maxW: 13.6, amps: '0,17 A @110 V · 0,085 A @240 V' } },
  { id: 'FortiWiFi 31G', de: 'FortiGate 31G', ficha: '30G', sku: 'FWF-31G-[RC]', rc: true, lic: 'WF31G',
    ifaces: '4 GE RJ45 (1 WAN, 2 internos, 1 FortiLink) + Wi-Fi 6 doble radio + 30 GB SSD',
    puertos: [P(4, 1, 'RJ45')], almacenamientoGB: 30, wifi: RADIO(),
    psu: { watts: 12.85, maxW: 14.2, amps: '0,17 A @110 V · 0,085 A @240 V' } },
  { id: 'FortiWiFi 50G', de: 'FortiGate 50G', ficha: '50G', sku: 'FWF-50G-[RC]', rc: true,
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + Wi-Fi 6 doble radio, 3 SMA',
    puertos: [P(5, 1, 'RJ45')], almacenamientoGB: 0, wifi: RADIO_50G,
    psu: { watts: 12.74, maxW: 14, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  { id: 'FortiWiFi 51G', de: 'FortiGate 51G', ficha: '50G', sku: 'FWF-51G-[RC]', rc: true, lic: 'FW51G',
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + Wi-Fi 6 doble radio, 3 SMA + 64 GB SSD',
    puertos: [P(5, 1, 'RJ45')], almacenamientoGB: 64, wifi: RADIO_50G,
    psu: { watts: 12.74, maxW: 14, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  // Las columnas FWF-50G-SFP y FWF-50G-DSL de la misma ficha R17 (p. 8 y 9 «Hardware», p. 12 a 15
  // «Specifications», «Ordering Information»), que comparten con la 50G toda la tabla de rendimiento
  // (IPS 2,25 Gbps, NGFW 1,25 Gbps, Threat Protection 1,1 Gbps, firewall 5/5/4 Gbps, IPsec 4,5 Gbps,
  // 720 000 sesiones, 85 000 por segundo) y la «Radio Specifications» de la 50G. Faltaban desde el
  // PR #140; entran el 2026-11-10. Sus FortiGate (FG-50G-SFP, FG-50G-DSL) no son variante de nada aqui:
  // el SFP y el DSL solo cuentan como puertos de esta columna.
  { id: 'FortiWiFi 50G-SFP', de: 'FortiGate 50G', ficha: '50G', sku: 'FWF-50G-SFP-[RC]', rc: true, lic: 'WS50G',
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + 1 GE SFP + Wi-Fi 6 doble radio, 3 SMA',
    puertos: [P(5, 1, 'RJ45'), P(1, 1, 'SFP')], almacenamientoGB: 0, wifi: RADIO_50G,
    psu: { watts: 12.5, maxW: 13.9, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  // «xDSL Modem Supported Mode»: VDSL2, ADSL2, ADSL2+, G.DMT, T1.413 y G.Lite; «Supported Type»:
  // anexos A, B, I, J, M y L. La tabla no da caudal del modem DSL: no se dimensiona con el.
  { id: 'FortiWiFi 50G-DSL', de: 'FortiGate 50G', ficha: '50G', sku: 'FWF-50G-DSL-[RC]', rc: true, lic: 'W50GD',
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + 1 DSL RJ11 (VDSL2, ADSL2/2+, G.DMT, T1.413, G.Lite; anexos A, B, I, J, M, L) + Wi-Fi 6 doble radio, 3 SMA',
    puertos: [P(5, 1, 'RJ45')], almacenamientoGB: 0, wifi: RADIO_50G,
    psu: { watts: 17.74, maxW: 19, amps: '0,3 A @100 V · 0,15 A @240 V' } },
  { id: 'FortiWiFi 70G', de: 'FortiGate 70G', ficha: '70G', sku: 'FWF-70G-[RC]', rc: true,
    ifaces: '10 GE RJ45 (2 WAN, 6 internos, 2 FortiLink) + Wi-Fi 6 doble radio, 3 SMA',
    puertos: [P(10, 1, 'RJ45')], almacenamientoGB: 0, wifi: RADIO(),
    psu: { watts: 16.9, maxW: 17.6, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  { id: 'FortiWiFi 71G', de: 'FortiGate 71G', ficha: '70G', sku: 'FWF-71G-[RC]', rc: true,
    ifaces: '10 GE RJ45 (2 WAN, 6 internos, 2 FortiLink) + Wi-Fi 6 doble radio, 3 SMA + 64 GB SSD',
    puertos: [P(10, 1, 'RJ45')], almacenamientoGB: 64, wifi: RADIO(),
    psu: { watts: 16.9, maxW: 17.6, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  // La ficha imprime este SKU sin [RC].
  { id: 'FortiWiFi 70G-POE', de: 'FortiGate 70G', ficha: '70G', sku: 'FWF-70G-POE', rc: false,
    ifaces: '10 GE RJ45 (2 WAN, 2 internos, 2 FortiLink, 4 PoE/PoE+) + Wi-Fi 6 doble radio, 3 SMA',
    puertos: [P(10, 1, 'RJ45')], almacenamientoGB: 0, wifi: RADIO(),
    poe: { puertos: 4, presupuestoW: 60, nota: '30 W como maximo por puerto (802.3at)' },
    psu: { watts: 74.9, maxW: 77.7, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  // ── FortiGate con modem celular integrado ───────────────────────────────────────────────
  // «Embedded 3G/4G/LTE wireless wan module, 3 external SMA WWAN antennas».
  { id: 'FortiGate 40F-3G4G', de: 'FortiGate 40F', ficha: '40F', sku: 'FG-40F-3G4G', rc: false,
    lic: 'F40FG', bdl: 'FG-40F-3G4G-BDL', skuHa: 'FG-40F-3G4G-HA',
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + modem 3G/4G LTE CAT-12, 2 nano SIM, 3 SMA',
    puertos: [P(5, 1, 'RJ45')], almacenamientoGB: 0,
    celular: { gen: '4G', modem: 'Sierra Wireless EM7565', categoria: 'LTE CAT-12', sims: '2 nano SIM (activo/pasivo)',
      antenas: '3 SMA externas', regiones: 'todas las regiones', caudal: null },
    psu: { watts: 15.8, maxW: 18.6, amps: '0,3 A @100 V · 0,2 A @240 V' } },
  // «Embedded 3G/4G/LTE/5G wireless wan module, 5 external SMA WWAN antennas». La ficha imprime
  // para la columna FG-50G-5G/51G-5G el mismo consumo que la FG-50G (8,3 W / 8,9 W): se transcribe
  // asi, aunque lleve el modem, porque es lo que el documento dice.
  { id: 'FortiGate 50G-5G', de: 'FortiGate 50G', ficha: '50G', sku: 'FG-50G-5G', rc: false,
    lic: 'F50G5', bdl: 'FG-50G-5G-BDL',
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + modem 5G/LTE, 2 nano SIM, 5 SMA',
    puertos: [P(5, 1, 'RJ45')], almacenamientoGB: 0,
    celular: { gen: '5G', modem: 'Telit Cinterion FN990A28-HP', categoria: '5G NR (sub-6) y LTE', sims: '2 nano SIM (activo/pasivo)',
      antenas: '5 SMA externas', regiones: 'todas las regiones', caudal: null },
    psu: { watts: 8.3, maxW: 8.9, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  { id: 'FortiGate 51G-5G', de: 'FortiGate 51G', ficha: '50G', sku: 'FG-51G-5G', rc: false,
    lic: 'F51G5', bdl: 'FG-51G-5G-BDL',
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + modem 5G/LTE, 2 nano SIM, 5 SMA + 64 GB SSD',
    puertos: [P(5, 1, 'RJ45')], almacenamientoGB: 64,
    celular: { gen: '5G', modem: 'Telit Cinterion FN990A28-HP', categoria: '5G NR (sub-6) y LTE', sims: '2 nano SIM (activo/pasivo)',
      antenas: '5 SMA externas', regiones: 'todas las regiones', caudal: null },
    psu: { watts: 8.3, maxW: 8.9, amps: '0,4 A @100 V · 0,2 A @240 V' } },
  // Wi-Fi y 5G a la vez: «Embedded 3G/4G/LTE/5G HP wireless wan module». La tabla imprime 3
  // puertos SMA en esta columna y la «Ordering Information» «8 external SMA WWAN antennas»: no
  // casan, y por eso las antenas quedan en null.
  { id: 'FortiWiFi 50G-5G-II', de: 'FortiGate 50G', ficha: '50G', sku: 'FWF-50G-5G-II', rc: false,
    ifaces: '5 GE RJ45 (1 WAN, 3 internos, 1 FortiLink) + Wi-Fi 6 doble radio + modem 5G/LTE, 2 nano SIM',
    puertos: [P(5, 1, 'RJ45')], almacenamientoGB: 0, wifi: RADIO_50G,
    celular: { gen: '5G', modem: 'Telit Cinterion FN990A28-HP', categoria: '5G NR (sub-6) y LTE', sims: '2 nano SIM (activo/pasivo)',
      antenas: null, regiones: 'todas las regiones', caudal: null },
    psu: { watts: 20.43, maxW: 23.59, amps: '0,4 A @100 V · 0,2 A @240 V' } },
];

/* ── FORTIEXTENDER: EL ENLACE 4G/5G FUERA DEL FORTIGATE ────────────────────────────────────
   «FortiExtender 5G/LTE Gateways Series Data Sheet» FEXT-DAT-R57-20260831, traida por
   traer-cisco-huawei.yml el 2026-11-04 (corrida 41845481466, rama
   fuente/fortinet-wifi-celular-2026-11-04) desde la URL que enlaza la pagina de producto:
   https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/FortiExtender.pdf

   `bajada`/`subida` (Mbps) son las del modem, de su «Ordering Information» («DL/UL=300M/50Mbps»;
   en la FEW-50G «DL-7Gbps/UL-2.5Gbps max in 5G/Sub6 SA mode»). La FEX-511G no la publica: null,
   y el motor no comprueba su modem, lo dice. `nat` es la fila «LAN-WAN NAT'ed Layer-3 packets» de
   la tabla «Bandwidth Information» (lo que el equipo reenvia de la LAN a la WAN), y `ipsec` la fila
   «IPsec VPN (LTE/5G)». Un caudal declarado se compara con las dos que existan: el modem y el
   reenvio. Las cifras de modem son el maximo de la categoria, no un caudal garantizado en campo:
   depende de la cobertura del operador, y la pantalla lo dice.
   `region` = «Applied Region» de su tabla de modem; los regionales no se recomiendan solos.
   `care` = el SKU de FortiCare Premium de su «Ordering Information»; lleva el marcador -DD y el
   precio no esta en la lista extraida, asi que va «consultar». */
const FORTIEXTENDER = {
  fuente: 'FortiExtender 5G/LTE Gateways Series Data Sheet (FEXT-DAT-R57-20260831)',
  url: 'https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/FortiExtender.pdf',
  // «FortiGate WAN Extension: 2 per FGT», en todas las columnas de su guía de pedido (traída el
  // 2026-11-04 en la rama fuente/fortinet-wifi-celular-2-2026-11-04, enlazada desde la misma página).
  maxPorFortiGate: { n: 2, fuente: 'FortiExtender Ordering Guide (FEX-OG-R19-20261005), «FortiGate WAN Extension: 2 per FGT»',
    url: 'https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/og-fortiextender.pdf' },
  modelos: [
    { id: 'FortiExtender 101G', skus: ['FEX-101G'], gen: '4G', categoria: 'LTE CAT-6', modem: 'Telit LN920A6-WW',
      modems: 1, bajada: 300, subida: 50, nat: 900, ipsec: 160, region: null, regionN: 'operadores globales',
      puertos: '1 GE WAN + 4 GE LAN', poePd: '802.3at (25,5 W) en el puerto 4', maxW: 10.45,
      care: 'FC-10-X101G-247-02-DD' },
    { id: 'FortiExtender 211G', skus: ['FEX-211G'], gen: '4G', categoria: 'LTE CAT-12', modem: 'Telit LN920A12-WW',
      modems: 1, bajada: 600, subida: 150, nat: 900, ipsec: 170, region: null, regionN: 'operadores globales',
      puertos: '1 GE WAN + 4 GE LAN', poePd: '802.3at (25,5 W) en el puerto 4', maxW: 10.64,
      care: 'FC-10-X211G-247-02-DD' },
    { id: 'FortiExtender 201F', skus: ['FEX-201F-EA'], gen: '4G', categoria: 'LTE CAT-7', modem: 'Sierra Wireless EM7421',
      modems: 1, bajada: 300, subida: 150, nat: 930, ipsec: 100, region: 'EA', regionN: 'operadores de EMEA y APAC',
      puertos: '5 GE RJ45 (WAN o LAN)', poePd: '802.3af (15,4 W)', maxW: 8.5,
      care: 'FC-10-FE21F-247-02-DD' },
    { id: 'FortiExtender 202F', skus: ['FEX-202F-AM'], gen: '4G', categoria: 'LTE CAT-7 (dos modems)', modem: 'Sierra Wireless EM7411 (2 modems)',
      modems: 2, bajada: 300, subida: 150, nat: 930, ipsec: 100, region: 'AM', regionN: 'operadores de Norteamérica',
      puertos: '5 GE RJ45 (WAN o LAN)', poePd: '802.3af (15,4 W)', maxW: 9.4,
      care: 'FC-10-FA22F-247-02-DD' },
    { id: 'FortiExtender 511G', skus: ['FEX-511G'], gen: '5G', categoria: '5G sub-6 GHz y LTE', modem: 'Sierra Wireless EM9291',
      modems: 1, bajada: null, subida: null, nat: 900, ipsec: 400, region: null, regionN: 'operadores globales',
      puertos: '1 WAN 2,5 GE + 1 combo SFP/RJ45 1 GE + 3 GE LAN', poePd: '802.3at (25,5 W) en el puerto 4', maxW: 18,
      care: 'FC-10-FX51G-247-02-DD' },
    // El 511G con Wi-Fi 6 integrado (2026-11-10): lo trae la misma ficha FEXT-DAT-R57 (columna
    // FEX-511G-WIFI, p. 3 y tablas de especificaciones) y su guía de pedido FEX-OG-R18 («511G-WiFi»,
    // «FEX-511G-WiFi-x», «FC-10-XW51G-247-02-DD»). Mismo módem y cifras que el 511G; lo que cambia es
    // la radio y el consumo. Su SKU lleva un código regional que ninguno de los dos documentos enumera:
    // `skuRegional` lo dice y el importador no lo ancla (sigue «consultar»). A igualdad de cifras el
    // motor deja primero al 511G, que va antes en esta tabla: el Wi-Fi no se recomienda sin pedirlo.
    { id: 'FortiExtender 511G-WiFi', skus: ['FEX-511G-WiFi-[RC]'], skuRegional: true, gen: '5G', categoria: '5G sub-6 GHz y LTE, con Wi-Fi 6',
      modem: 'Sierra Wireless EM9291', modems: 1, bajada: null, subida: null, nat: 900, ipsec: 400, region: null,
      regionN: 'operadores globales (código regional en el SKU)', wifi: 'Wi-Fi 6 (802.11ax) 2x2, 2,4 y 5 GHz simultáneos',
      puertos: '1 WAN 2,5 GE + 1 combo SFP/RJ45 1 GE + 3 GE LAN', poePd: '802.3at (25,5 W) en el puerto 4', maxW: 22.5,
      care: 'FC-10-XW51G-247-02-DD' },
    // Dos SKU por region, el mismo equipo: la linea del BOM pide elegir.
    { id: 'FortiExtender WAN 50G', skus: ['FEW-50G-AM', 'FEW-50G-EA'], gen: '5G', categoria: '5G sub-6 GHz y LTE', modem: 'MediaTek T830',
      modems: 1, bajada: 7000, subida: 2500, nat: 2810, ipsec: 430, region: 'AM/EA',
      regionN: 'FEW-50G-AM para Norteamérica, FEW-50G-EA para EMEA, APAC y LATAM',
      puertos: '2 RJ45 5/2,5/1 GE (LAN o WAN)', poePd: '802.3at (25,5 W) en LAN2', maxW: 19,
      care: 'FC-10-FA50G-247-02-DD (AM) o FC-10-FE50G-247-02-DD (EA)' },

    /* ── TODOS LOS DEMÁS DE LA FICHA Y DE LA GUÍA DE PEDIDO (2026-11-11, encargo del dueño:
       «todos los equipos referencia FEX») ────────────────────────────────────────────────────
       La ficha R57 trae además el FEX-200F, y la guía de pedido FEX-OG-R18 los FortiExtender
       Vehicle 211F, 212F y 511G y el Rugged 511G. Sus cifras salen de la segunda ficha que enlaza
       la página de producto, «FortiExtender Rugged Data Sheet» FEXR-DAT-R08-20260805 (traída el
       2026-11-11 por traer-cisco-huawei.yml, corrida 43099163600, rama fuente/fex-fortios8-2026-11-11):
       tablas «Hardware Specifications», «Bandwidth and Throughput Information», «Cellular Wireless
       Specifications» y «Ordering Information». Cada uno lleva su `fuente` y su `url`, porque no
       son los de la tabla.

       `entorno` dice para qué es el equipo: 'vehiculo' (IP64, alimentación de 7 a 36 o 50 V de la
       batería) o 'exterior' (IP67, poste o pared, alimentado por PoE). Un equipo con `entorno` SOLO
       compite cuando el escenario lo pide (`fisico.celularEntorno`); sin pedirlo, la recomendación
       es la de siempre. `sinModem`: el 200F es una extensión de LAN por Ethernet («Modem Support:
       N/A» en la ficha R57) y nunca sirve un enlace 4G/5G: está para que la pantalla lo diga.

       Lo que NO entra: FEX-101F, 201E/211E, 212F, 311F y 511F. La ficha vigente ya no los trae en
       sus tablas ni en su «Ordering Information» (el 101F solo aparece en la descripción de un
       adaptador de corriente), y la guía de pedido R18 tampoco. */
    { id: 'FortiExtender 200F', skus: ['FEX-200F'], gen: null, sinModem: true, categoria: 'extensión de LAN por Ethernet, sin módem',
      modem: null, modems: 0, bajada: null, subida: null, nat: null, ipsec: null, region: null, regionN: 'sin módem',
      puertos: '5 GE RJ45 (WAN o LAN)', poePd: null, maxW: 6.81, care: null },
    { id: 'FortiExtender Vehicle 211F', skus: ['FEV-211F-AM', 'FEV-211F'], gen: '4G', entorno: 'vehiculo', categoria: 'LTE CAT-12, para vehículo (IP64)',
      modem: 'Sierra Wireless EM7511 (-AM) o EM7565', modems: 1, bajada: 600, subida: 150, nat: 930, ipsec: 120, region: 'AM/EA',
      regionN: 'FEV-211F-AM para Norteamérica, FEV-211F para Europa, APAC y LATAM',
      wifi: 'Wi-Fi 5 (802.11ac Wave 2) 2x2, 2,4 y 5 GHz',
      puertos: '1 GE WAN + 4 GE LAN', poePd: null, alimentacion: '7 a 36 V CC (batería de 12 o 24 V)', maxW: 22.74,
      care: 'FC-10-FV21F-247-02-DD (AM) o FC-10-FG21F-247-02-DD',
      fuente: 'FortiExtender Rugged Data Sheet (FEXR-DAT-R08-20260805)',
      url: 'https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortiextender-rugged.pdf' },
    { id: 'FortiExtender Vehicle 212F', skus: ['FEV-212F-AM', 'FEV-212F'], gen: '4G', entorno: 'vehiculo', categoria: 'LTE CAT-12 (dos módems), para vehículo (IP64)',
      modem: 'Sierra Wireless EM7511 (-AM) o EM7565 (2 módems)', modems: 2, bajada: 600, subida: 150, nat: 930, ipsec: 120, region: 'AM/EA',
      regionN: 'FEV-212F-AM para Norteamérica, FEV-212F para Europa, APAC y LATAM',
      wifi: 'Wi-Fi 5 (802.11ac Wave 2) 2x2, 2,4 y 5 GHz',
      puertos: '1 GE WAN + 4 GE LAN', poePd: null, alimentacion: '7 a 36 V CC (batería de 12 o 24 V)', maxW: 22.74,
      care: 'FC-10-FV22F-247-02-DD (AM) o FC-10-FG22F-247-02-DD',
      fuente: 'FortiExtender Rugged Data Sheet (FEXR-DAT-R08-20260805)',
      url: 'https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortiextender-rugged.pdf' },
    // La ficha R08 (ago-2026) escribe los SKU FEV-511G y FER-511G; la guía de pedido R18 (jun-2025),
    // FEV-511G-x y FER-511G-x. Manda el documento más reciente; `regionN` deja dicho lo de la guía.
    { id: 'FortiExtender Vehicle 511G', skus: ['FEV-511G'], gen: '5G', entorno: 'vehiculo', categoria: '5G sub-6 GHz y LTE, con Wi-Fi 6, para vehículo (IP64)',
      modem: 'Telit FN990A28-HP', modems: 1, bajada: 3400, subida: 460, nat: 940, ipsec: 400, region: null,
      regionN: 'operadores globales (la guía de pedido R18 escribe el SKU con un sufijo regional, FEV-511G-x: confirmarlo al pedir)',
      wifi: 'Wi-Fi 6 (802.11ax) 2x2, 2,4 y 5 GHz simultáneos',
      puertos: '1 WAN 2,5 GE + 4 GE LAN', poePd: null, alimentacion: '7 a 50 V CC', maxW: 20,
      care: 'FC-10-FV51G-247-02-DD',
      fuente: 'FortiExtender Rugged Data Sheet (FEXR-DAT-R08-20260805)',
      url: 'https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortiextender-rugged.pdf' },
    // Su «Ordering Information» no da la bajada del módem (la del Vehicle 511G, sí): null, y el motor
    // comprueba solo su reenvío, como con el FEX-511G. No se le pone la del Vehicle por llevar el mismo módem.
    { id: 'FortiExtender Rugged 511G', skus: ['FER-511G'], gen: '5G', entorno: 'exterior', categoria: '5G sub-6 GHz y LTE, con Wi-Fi 6, de exterior (IP67)',
      modem: 'Telit FN990A28-HP', modems: 1, bajada: null, subida: null, nat: 940, ipsec: 400, region: null,
      regionN: 'operadores de América y Europa según su «Ordering Information» (la guía de pedido R18 escribe el SKU FER-511G-x: confirmarlo al pedir)',
      wifi: 'Wi-Fi 6 (802.11ax) 2x2, 2,4 y 5 GHz simultáneos',
      puertos: '1 RJ45 2,5 GE con PoE + 1 GE', poePd: '802.3at (25,5 W) en el puerto de 2,5 GE; no admite otra alimentación', maxW: 16,
      care: 'FC-10-XR51G-247-02-DD',
      fuente: 'FortiExtender Rugged Data Sheet (FEXR-DAT-R08-20260805)',
      url: 'https://www.fortinet.com/content/dam/fortinet/assets/data-sheets/fortiextender-rugged.pdf' },
  ],
};

/* [RC] en el SKU de la ficha: «[RC] = regional code: A, B, D, E, F, I, J, N, P, S, V, and Y». Un
   SKU de la lista casa con el de la ficha si es el mismo, o si pone en [RC] uno de esos codigos.
   Lo usan fortinet.js (la fila de hardware del bloque) y scripts/importar-skus-fortinet.js (el
   ancla del bloque). */
const CODIGOS_REGIONALES = ['A', 'B', 'D', 'E', 'F', 'I', 'J', 'N', 'P', 'S', 'V', 'Y'];
const partesRc = (skuFicha) => (/\[RC\]/.test(skuFicha) ? skuFicha.split('[RC]') : null);
function casaSku(skuFicha, sku) {
  const p = partesRc(skuFicha);
  if (!p) return sku === skuFicha;
  const [antes, despues] = p;
  if (sku.length <= antes.length + despues.length || !sku.startsWith(antes) || !sku.endsWith(despues)) return false;
  return CODIGOS_REGIONALES.includes(sku.slice(antes.length, sku.length - despues.length));
}

/* ── LO QUE «SUPPORTED MODELS» DE FORTIOS 7.6.7 NOMBRA (2026-11-09) ─────────────────────────
   Release Notes de FortiOS 7.6.7, «Supported models» (copia traida el 2026-10-27 a la rama
   fuente/relevo-2026-10-27, fortinet-rn-7.6.7.html). Sus lineas, tal como las imprime:
     FortiGate  «FG-30G, FG-31G, FG-40F, FG-40F-3G4G, FG-50G, FG-50G-5G, … FG-51G, FG-51G-5G, …»
     FortiWiFi  «FWF-30G, FWF-31G, FWF-40F, FWF-40F-3G4G, FWF-50G, FWF-50G-5G, FWF-50G-SFP,
                 FWF-50G-DSL, FWF-51G, FWF-60F, FWF-61F, FWF-70G, FWF-70G-POE, FWF-71G, FWF-80F-2R, …»
   Aqui van los codigos de esas lineas que casan con una variante del catalogo, por su SKU sin el
   codigo regional. Una variante nombrada corre una 7.6 posterior a la 7.6.1, que trae ML-KEM en
   IPsec: lleva la misma PQC que el 3800G (fortinet.js, PQC_POR_RN). El FortiWiFi 50G-5G-II no esta:
   la linea dice FWF-50G-5G y su SKU es FWF-50G-5G-II, y ningun documento traido dice que sean el
   mismo equipo; sigue en «no consta». Las limitaciones de los modelos de 2 GB de RAM que dan esas
   notas (funciones de proxy, Security Rating, cp-accel-mode) no tocan IPsec. */
const RN767_SOPORTADOS = ['FG-40F-3G4G', 'FG-50G-5G', 'FG-51G-5G',
  'FWF-30G', 'FWF-31G', 'FWF-50G', 'FWF-51G', 'FWF-70G', 'FWF-70G-POE', 'FWF-71G',
  // 2026-11-10: las dos variantes que entraron ese dia, nombradas en la misma linea.
  'FWF-50G-SFP', 'FWF-50G-DSL'];
const codigoRn = (v) => v.sku.replace(/-\[RC\]$/, '');

module.exports = { FICHAS, VARIANTES, FORTIEXTENDER, CODIGOS_REGIONALES, casaSku, RN767_SOPORTADOS, codigoRn };
