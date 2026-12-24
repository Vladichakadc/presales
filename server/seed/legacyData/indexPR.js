// Copiado de index.html const PR={...} (lineas 686-774) en la migracion.
//
// UNA SOLA COPIA DE CADA CIFRA (2026-10-02). La siembra funde cada fila con la del dimensionador
// del mismo equipo, y las cifras que los dos traen con el mismo nombre (`fwd`, `ipsec`, `cap`,
// `fw`...) se pisan con las del dimensionador, que es el que dimensiona. Aqui estaban repetidas:
// 234 cifras que nadie veia —diecisiete ya no coincidian, el Catalyst 8300-2N2S-6T con 10 Gbps de
// forwarding frente a los 5 de su ficha— y que habia que corregir en dos sitios cada vez que se
// leia una ficha (el NE8000 M14 en tres). Ahora las pone solo la siembra. Si una fila pierde su
// pareja en el dimensionador, el portal la pintaria sin cifra en vez de con una vieja, y lo frena
// `test/catalogo-contraste-pantallas.test.js`; si la conserva pero la siembra no le funde las
// cifras, lo frena `test/servidor-produccion.test.js` («calla»).
//
// LO QUE QUEDA AQUI ES LO QUE EL DIMENSIONADOR NO TRAE: el texto descriptivo, el precio de
// referencia, las cifras de los equipos que no tienen pareja (AR6300, AR8700-10, NetEngine A811 E,
// la linea MX de Juniper) y las que el portal escribe con otro nombre (el `cap` de texto de los
// SRX, el `sdwan` de los AR, el `fwd` de Aruba; el de Cisco se quito el 2026-10-20). Esas se contrastan con el dimensionador en
// `npm run catalogo` (seccion «PORTAL Y GUIA FRENTE AL DIMENSIONADOR»), y
// `test/catalogo-contraste-pantallas.test.js` exige que coincidan y que no vuelva a repetirse
// ninguna. Las ocho filas duplicadas de Cisco, que la siembra ignoraba enteras, se quitaron.
const { SECURE_FIREWALL } = require('./cisco');

module.exports = {
hw_ar:[
  {model:'AR611',ser:'AR610',seg:'SOHO',sdwan:'50 Mbps',ports:'1 GE WAN + 4 GE LAN'},
  {model:'AR611W',ser:'AR610',seg:'SOHO + Wi-Fi 5',sdwan:'50 Mbps',ports:'1 GE WAN + 4 GE LAN + Wi-Fi 5'},
  {model:'AR617VW-LTE4',ser:'AR610',seg:'SOHO + móvil',sdwan:'50 Mbps',ports:'GE + VDSL + LTE + Wi-Fi'},
  {model:'AR651',ser:'AR650',seg:'Sucursal pequeña',sdwan:'600 Mbps',ports:'2 GE WAN + 8 GE LAN'},
  {model:'AR651W-8P',ser:'AR650',seg:'Sucursal + PoE + Wi-Fi',sdwan:'600 Mbps',ports:'2 GE WAN + 8 GE PoE + Wi-Fi'},
  {model:'AR5710-S8T2X',ser:'AR5710-S',seg:'Sucursal mediana',sdwan:'620 Mbps',ports:'2x10GE WAN + 8 GE LAN'},
  {model:'AR5710-S8P2X',ser:'AR5710-S',seg:'Sucursal mediana + PoE++',sdwan:'620 Mbps',ports:'2x10GE WAN + 8 GE PoE++'},
  {model:'AR5710-S8T2XE',ser:'AR5710-SE',seg:'Sucursal reforzada',sdwan:'720 Mbps',ports:'2x10GE WAN + 8 GE LAN · 4 GB RAM'},
  {model:'AR5710-S8T2XE-NRGL',ser:'AR5710-SE',seg:'Sucursal + 5G integrado',sdwan:'720 Mbps',ports:'2x10GE WAN + 5G SA/NSA · 2 SIM'},
  {model:'AR5710-S8T1XWE-NRGL',ser:'AR5710-SE',seg:'Todo en uno Wi-Fi 7 + 5G',sdwan:'720 Mbps',ports:'1x10GE WAN + 5G + Wi-Fi 7 doble banda'},
  {model:'AR5710-S28T2S2XE4',ser:'AR5710-SE',seg:'Sucursal grande 24p',sdwan:'720 Mbps',ports:'2x10GE + 2 GE WAN + 24 GE LAN + 4 SIC'},
  {model:'AR6710-L8T3TS1X2',ser:'AR6700-L',seg:'Campus pequeño',sdwan:'1200 Mbps',ports:'1x10GE + 2 GE WAN + 9 GE LAN + SIC'},
  {model:'AR6710-L26T2X4',ser:'AR6700-L',seg:'Campus mediano 24p',sdwan:'1200 Mbps',ports:'2x10GE + 2 GE WAN + 24 GE LAN'},
  {model:'AR6710-L50T2X4',ser:'AR6700-L',seg:'Campus mediano 48p',sdwan:'1200 Mbps',ports:'2x10GE + 2 GE WAN + 48 GE LAN'},
  {model:'AR6300',ser:'AR6700',seg:'Campus grande / Hub',fwd:5000,ipsec:4000,sdwan:'3000 Mbps',lan:24,ports:'4x10GE + 24 GE LAN + WSIC slots'},
  {model:'AR8700-10',ser:'AR8700',seg:'Hub / Gateway Modular',fwd:20000,ipsec:12000,sdwan:'8000 Mbps',lan:48,ports:'Chasis modular 10 slots FIC/SIC'},
],
hw_wan:[
  {model:'NetEngine A811 E',ser:'A800 E',seg:'CPE acceso',cap:'20 Gbps',mpps:4.4,ports:'1U · SRv6, L2/L3VPN, EVPN, IFIT · fuente AC 120W'},
  {model:'NetEngine A813 E',ser:'A800 E',seg:'CPE acceso multiservicio',ports:'1U · slicing, SRv6, IFIT · fuente AC 120W'},
  {model:'NetEngine A821 E',ser:'A800 E',seg:'Acceso 10GE + FlexE',ports:'2x10GE + 8 GE ópt + 8 GE elec · 70W'},
  {model:'NE8000 M6',ser:'NE8000 M',seg:'Agregación compacta 2U',ports:'2U · 6 tarjetas DC 50G · MPU 1:1'},
  {model:'NE8000 M4',ser:'NE8000 M',seg:'Agregación 2U',ports:'2U · 4 tarjetas de 400G'},
  {model:'NE8000 F1A',ser:'NE8000 F',seg:'Alta densidad 1U',ports:'1U · 1200 G/U — mayor densidad/rack'},
  {model:'NE8000 M8',ser:'NE8000 M',seg:'Agregación grande 3U',ports:'3U · 8 tarjetas de 400G · MPU y SFU 1:1'},
  {model:'NE8000 M14',ser:'NE8000 M',seg:'Agregación 5U 14 slots',ports:'5U · 14 tarjetas de 400G'},
  {model:'NE8000 F8',ser:'NE8000 F',seg:'Núcleo compacto 13U',ports:'13U · 8 tarjetas de 800G · hasta 5+1 DC'},
  {model:'NE8000 X4',ser:'NE8000 X',seg:'Núcleo / DCI 9.8U',ports:'4 tarjetas de 19.2T · SFU 7+1'},
  {model:'NE8000 X8',ser:'NE8000 X',seg:'Núcleo WAN 15.8U',ports:'8 tarjetas de 19.2T · SFU 7+1'},
  {model:'NE8000 X16',ser:'NE8000 X',seg:'Core máxima capacidad 32.3U',ports:'16 tarjetas 14.4T · hasta 42x400GE'},
],
cisco:[
  // Desde el 2026-10-20 las filas de Cisco no traen cifras ni puertos: los dos los pone la
  // siembra desde `legacyData/cisco.js`, que es el que dimensiona (el `cap` de texto que
  // quedaba aqui citaba 600 Mbps para un MX67 de 700 y 5 Gbps para un MX450 de 10).
  // Tampoco precio: el «~» heredado no tenia documento (decision del dueno del 2026-10-20); el
  // precio lo pone el cotizador, del export de CCW donde consta y «Consultar» donde no.
  {model:'ISR 1111-8P',ser:'ISR 1000',seg:'Sucursal pequeña'},
  {model:'ISR 1111X-8P',ser:'ISR 1000',seg:'Sucursal pequeña'},
  {model:'ISR 1116-4P',ser:'ISR 1000',seg:'Sucursal + DSL'},
  {model:'ISR 1121X-8P',ser:'ISR 1000',seg:'Sucursal pequeña, 8 GB',protos:'SD-WAN, IPSec'},
  {model:'ISR 1161X-8P',ser:'ISR 1000',seg:'Sucursal pequeña de alto reenvío',protos:'SD-WAN, IPSec'},
  // Catalyst 8000 (fin de venta anunciado: ver `eolAnnounced`)
  {model:'Catalyst 8200L',ser:'Catalyst 8000',seg:'Sucursal SD-WAN compacta',protos:'SD-WAN, IPSec'},
  {model:'Catalyst 8200',ser:'Catalyst 8000',seg:'Sucursal mediana'},
  {model:'Catalyst 8300-1N1S-6T',ser:'Catalyst 8000',seg:'Sucursal grande'},
  {model:'Catalyst 8300-1N1S-4T2X',ser:'Catalyst 8000',seg:'Hub regional, WAN 10G',protos:'SD-WAN, IPSec'},
  {model:'Catalyst 8300-2N2S-6T',ser:'Catalyst 8000',seg:'Hub regional'},
  {model:'Catalyst 8300-2N2S-4T2X',ser:'Catalyst 8000',seg:'Hub regional doble NIM, WAN 10G',protos:'SD-WAN, IPSec'},
  {model:'Catalyst 8500L-8S4X',ser:'Catalyst 8000',seg:'Agregación / hub DC compacto',protos:'SD-WAN, IPSec'},
  {model:'Catalyst 8500-12X',ser:'Catalyst 8000',seg:'Hub DC / agregación 10G',protos:'SD-WAN, IPSec'},
  {model:'Catalyst 8500-12X4QC',ser:'Catalyst 8000',seg:'Hub datacenter / Agregación'},
  {model:'Catalyst 8500-20X6C',ser:'Catalyst 8000',seg:'Núcleo SD-WAN / DC',protos:'SD-WAN, IPSec'},
  // Secure Router (G2): la línea vigente, sucesora de los Catalyst 8000
  {model:'Cisco Secure Router C8130-G2',ser:'Secure Router (G2)',seg:'Sucursal pequeña',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8131-G2',ser:'Secure Router (G2)',seg:'Sucursal pequeña con Threat Protection',protos:'SD-WAN, IPSec, NGFW'},
  {model:'Cisco Secure Router C8140-G2',ser:'Secure Router (G2)',seg:'Sucursal pequeña, 10 GE',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8151-G2',ser:'Secure Router (G2)',seg:'Sucursal pequeña + 5G/LTE',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8161-G2',ser:'Secure Router (G2)',seg:'Sucursal pequeña + PoE + 5G/LTE',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8211-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana de entrada',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8221-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana, WAN 10G',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8221L-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana, WAN 10GBASE-T',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8225-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana, WAN 10G',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8231-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana, mGig',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8231-E-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana modular',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8235-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana, 8x mGig',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8235-E-G2',ser:'Secure Router (G2)',seg:'Sucursal mediana modular, 16 GB',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8355-G2',ser:'Secure Router (G2)',seg:'Hub regional',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8375-E-G2',ser:'Secure Router (G2)',seg:'Hub regional modular',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8455-G2',ser:'Secure Router (G2)',seg:'Internet edge / campus',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8475-G2',ser:'Secure Router (G2)',seg:'Internet edge / campus de alta densidad',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8550-G2',ser:'Secure Router (G2)',seg:'Agregación / headend DC',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8570-G2',ser:'Secure Router (G2)',seg:'Agregación / headend DC 40/100G',protos:'SD-WAN, IPSec'},
  {model:'Cisco Secure Router C8650-G2',ser:'Secure Router (G2)',seg:'Núcleo SD-WAN / headend',protos:'SD-WAN, IPSec'},
  // ASR 1000 (fuera de venta: el portal no los muestra; siguen en el dimensionador)
  {model:'ASR 1001-X',ser:'ASR 1000',seg:'WAN Edge compacto',protos:'IPSec'},
  {model:'ASR 1002-HX',ser:'ASR 1000',seg:'WAN Edge',protos:'IPSec'},
  {model:'ASR 1006-X',ser:'ASR 1000',seg:'DC Core'},
  // Meraki MX y Secure Router gestionados en la nube
  {model:'Meraki MX67',ser:'Meraki MX',seg:'Sucursal pequeña',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX67C',ser:'Meraki MX',seg:'Sucursal pequeña + LTE',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX68',ser:'Meraki MX',seg:'Sucursal pequeña + PoE+',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX68CW',ser:'Meraki MX',seg:'Sucursal pequeña + PoE+, LTE y Wi-Fi',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX75',ser:'Meraki MX',seg:'Sucursal mediana',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX85',ser:'Meraki MX',seg:'Sucursal mediana-grande',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX95',ser:'Meraki MX',seg:'Campus',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX105',ser:'Meraki MX',seg:'Campus / Hub',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX250',ser:'Meraki MX',seg:'Concentrador VPN / campus grande',protos:'Auto VPN, SD-WAN'},
  {model:'Meraki MX450',ser:'Meraki MX',seg:'Concentrador VPN / Hub',protos:'Auto VPN, SD-WAN'},
  {model:'Cisco Secure Router C8111-G2-MX',ser:'Meraki MX',seg:'Sucursal G2 en la nube',protos:'Auto VPN, SD-WAN'},
  {model:'Cisco Secure Router C8121-G2-MX',ser:'Meraki MX',seg:'Sucursal G2 en la nube + PoE',protos:'Auto VPN, SD-WAN'},
  {model:'Cisco Secure Router C8355-G2-MX',ser:'Meraki MX',seg:'Sucursal grande G2 en la nube',protos:'Auto VPN, SD-WAN'},
  {model:'Cisco Secure Router C8455-G2-MX',ser:'Meraki MX',seg:'Campus y concentrador VPN G2 en la nube',protos:'Auto VPN, SD-WAN'},
  // Cisco Secure Firewall 1200, 3100 y 4200 (2026-10-31, decisión del dueño: «Sí, ficha completa»).
  // No tienen pareja en el dimensionador (no son routers): sus filas salen de `SECURE_FIREWALL` de
  // legacyData/cisco.js, la misma copia que usa el firewall dedicado, con las cifras de Threat Defense
  // de cada ficha. No se escribe `fwd`: las fichas no dan un firewall sin inspección, así que la
  // calculadora los aparta del perfil de reenvío en vez de usar la cifra de otra capa. Sin precio.
  ...SECURE_FIREWALL.modelos.map((m) => ({
    model: m.id, ser: `Secure Firewall ${m.serie}`, seg: m.seg, ips: m.ips, ipsec: m.vpn, tls: m.tls,
    fwAvc: m.fwAvc, sess: m.sesiones, cps: m.cps, pares: m.peers, ports: m.ports, gestion: m.gestion,
    ru: m.ru, poe: m.poe, redund: m.redund, psu: m.psu, formato: m.formato, hwSku: m.pid,
    bases: SECURE_FIREWALL.bases, elp: 'Consultar',
  })),
],

nokia:[
  {model:'7250 IXR-e',ser:'7250 IXR',seg:'Cell Site / Edge compacto',ports:'GE / 10GE',protos:'SR-MPLS, EVPN'},
  {model:'7250 IXR-6e',ser:'7250 IXR',seg:'Leaf datacenter',ports:'36x100GE o 12x400GE · 1U',protos:'SR Linux, EVPN-VXLAN, ECMP'},
  {model:'7250 IXR-10e',ser:'7250 IXR',seg:'Spine datacenter',ports:'36x400GE · 1U',protos:'SR Linux, EVPN-VXLAN'},
  {model:'7750 SR-1',ser:'7750 SR',seg:'PE compacto / Edge',ports:'36x10GE o 8x100GE · 1U',protos:'SR-MPLS, SRv6, EVPN, FlexAlgo'},
  {model:'7750 SR-1s',ser:'7750 SR-s',seg:'PE / Edge',ports:'36x100GE o 12x400GE · 2U',protos:'SR-MPLS, SRv6, EVPN, FlexE'},
  {model:'7750 SR-2s',ser:'7750 SR-s',seg:'Edge / Agregación',ports:'144x100GE o 36x400GE · 4U',protos:'SR-MPLS, SRv6, EVPN'},
  {model:'7750 SR-7s',ser:'7750 SR-s',seg:'Core IP/MPLS',ports:'7 slots IOM · hasta 400GE',protos:'SR-MPLS, SRv6, FlexE, EVPN'},
  {model:'7750 SR-14s',ser:'7750 SR-s',seg:'Core grande',ports:'14 slots IOM · hasta 400GE',protos:'SR-MPLS, SRv6, FlexE, EVPN'},
  // ── 7220 IXR: fabric de datacenter sobre SR Linux ─────────────────────────
  // nokia.com/data-center-networks/data-center-fabric/7220-interconnect-router/
  // La capacidad la trae `nokia.js`, de los datasheets de las series 7220 IXR-D y 7220 IXR-H.
  {model:'7220 IXR-D1',ser:'7220 IXR',seg:'Acceso / Gestion DC',ports:'48x1GE RJ45 + 4x SFP+ · 1U',protos:'SR Linux, EVPN-VXLAN'},
  {model:'7220 IXR-D2L',ser:'7220 IXR',seg:'Leaf datacenter',ports:'48x25GE SFP28 + 8x100GE QSFP28 + 2x10GE · 1U',protos:'SR Linux, EVPN-VXLAN'},
  {model:'7220 IXR-D3L',ser:'7220 IXR',seg:'Leaf / Spine compacto',ports:'32x100GE QSFP28 + 2x SFP+ · 1U',protos:'SR Linux, EVPN-VXLAN'},
  {model:'7220 IXR-D5',ser:'7220 IXR',seg:'Spine datacenter 400G',ports:'32x400GE QSFP-DD + 2x SFP+ · 1U',protos:'SR Linux, EVPN-VXLAN'},
  // ── 7250 IXR: agregacion y transporte IP ──────────────────────────────────
  // Datasheets: nokia.com/asset/206825 (IXR-e/e2) y nokia.com/asset/214173 (IXR-X)
  {model:'7250 IXR-e2',ser:'7250 IXR',seg:'Cell site / Acceso',ports:'GE / 10GE / 25GE',protos:'SR-MPLS, SRv6, EVPN'},
  {model:'7250 IXR-X1b',ser:'7250 IXR-X',seg:'Agregacion / Edge',ports:'24x100GE QSFP28 + 12x400GE QSFP-DD · 1U',protos:'SR Linux, SR-MPLS, EVPN'},
  {model:'7250 IXR-X3b',ser:'7250 IXR-X',seg:'Spine / Core DC',ports:'36x400GE QSFP-DD · 1U',protos:'SR Linux, SR-MPLS, EVPN'},
  {model:'7250 IXR-R6dl',ser:'7250 IXR-R',seg:'Agregacion modular',ports:'6 slots · 4x400GE QSFP-DD · 7U',protos:'SR-MPLS, SRv6, EVPN, interfaces TDM heredadas'},
  // ── 7750 SR-1x: servicio de borde de alta densidad ────────────────────────
  // Datasheet: nokia.com/asset/212738
  {model:'7750 SR-1x-48D',ser:'7750 SR-1x',seg:'PE / Edge alta densidad',ports:'48x400GE QSFP-DD o 192x100GE · 2U',protos:'SR-MPLS, SRv6, EVPN, FlexE'},
  {model:'7750 SR-1x-92S',ser:'7750 SR-1x',seg:'PE / Edge multiservicio',ports:'12x400GE + 80x100GE SFP-DD · 2U',protos:'SR-MPLS, SRv6, EVPN, FlexE'},
],
// elp verificado contra "2026Q3 Main Price list_AMER_FINAL_EFF 080326.xlsx" (Fortinet AMER price list oficial). Son cifras de agosto que NO se sirven: las vigentes (2026Q4 Mid, 07-dic-2026) las pone cotizadorCatalog.js, que gana en el merge para los modelos que casan por nombre. Un equipo que sale de la lista pasa aquí a «Descontinuado (EOL)», o esta cifra reaparece (test/fortinet-precios-servidos.test.js).
fortinet:[
  {model:'FortiGate 30G',seg:'SOHO / Teletrabajo',ifaces:'4 GE',elp:'~ $634'},
  {model:'FortiGate 50G',seg:'SOHO / Sucursal peq',ifaces:'5 GE',elp:'~ $994'},
  {model:'FortiGate 70G',seg:'Sucursal pequeña',ifaces:'8 GE',elp:'~ $1,420'},
  {model:'FortiGate 90G',seg:'Sucursal mediana',ifaces:'8 GE + 2x10GE',elp:'~ $3,307'},
  {model:'FortiGate 120G',seg:'Sucursal grande',ifaces:'GE + SFP/SFP+',elp:'~ $4,792'},
  {model:'FortiGate 200G',seg:'Campus / Agregación',ifaces:'10GE + GE SFP + RJ45',elp:'~ $11,477'},
  {model:'FortiGate 900G',seg:'DC Edge / Enterprise',ifaces:'25GE + 10GE + SFP + RJ45',elp:'~ $41,580'},
  {model:'FortiGate 40F',seg:'SOHO / Teletrabajo',ifaces:'5 GE',elp:'~ $759'},
  {model:'FortiGate 60F',seg:'Sucursal pequeña',ifaces:'10 GE + Wi-Fi opt.',elp:'~ $990'},
  {model:'FortiGate 71F',seg:'Sucursal pequeña',ifaces:'10 GE + 128GB SSD',elp:'~ $1,348'},
  {model:'FortiGate 80F',seg:'Sucursal + PoE',ifaces:'8 GE + 2 SFP',elp:'~ $1,852'},
  {model:'FortiGate 100F',seg:'Sucursal mediana',ifaces:'22 GE + 2x10GE',elp:'Descontinuado (EOL)'},
  {model:'FortiGate 200F',seg:'Sucursal grande',ifaces:'16 GE + 4x10GE',elp:'Descontinuado (EOL)'},
  {model:'FortiGate 400F',seg:'Campus / Agregación',ifaces:'8 GE + 8 SFP + 8x10GE',elp:'~ $17,570'},
  {model:'FortiGate 600F',seg:'Campus / DC Edge',ifaces:'4x25GE + 16x10GE',elp:'Descontinuado (EOL)'},
  {model:'FortiGate 1000F',seg:'DC Edge',ifaces:'4x100GE + 16x25GE + 16x10GE',elp:'Descontinuado (EOL)'},
  {model:'FortiGate 1800F',seg:'DC / Enterprise',ifaces:'4x100GE + 16x25GE + 16x10GE',elp:'~ $65,843'},
  {model:'FortiGate 2600F',seg:'DC / Carrier',ifaces:'4x100GE + 16x25GE + 16x10GE',elp:'~ $86,420'},
  {model:'FortiGate 3000F',seg:'Carrier grade',ifaces:'4x400GE + 4x100GE + 16x25GE',elp:'~ $129,596'},
  {model:'FortiGate 3500F',seg:'DC Core',ifaces:'Chasis modular',elp:'~ $284,130'},
  {model:'FortiGate 4400F',seg:'DC Core',ifaces:'Chasis modular',elp:'~ $417,701'},
  {model:'FortiGate 4800F',seg:'Hyperscale DC',ifaces:'Chasis multi-Tbps',elp:'~ $451,440'},
  {model:'FortiGate 7081F',seg:'Carrier / ISP',ifaces:'Chasis FPM',elp:'~ $387,090'},
  {model:'FortiGate 7121F',seg:'Carrier / National',ifaces:'Chasis FPM',elp:'~ $630,630'},
],
juniper:[
  {model:'SRX 320',ser:'SRX 300',seg:'SOHO / Sucursal',cap:'1.9 Gbps FW',ports:'8 GE',use:'SD-WAN, UTM, branch routing'},
  {model:'SRX 345',ser:'SRX 300',seg:'Sucursal mediana',cap:'5 Gbps FW',ports:'16 GE + 4 MPIM',use:'NGFW, SD-WAN, IPsec'},
  {model:'SRX 1500',ser:'SRX 1500',seg:'Sucursal grande',cap:'9 Gbps FW',ports:'16 GE + 4x10GE SFP+',use:'NGFW, campus edge'},
  {model:'SRX 4100',ser:'SRX 4000',seg:'DC Edge',cap:'40 Gbps FW',ports:'8x10GE + 2x40GE',use:'NGFW, IPsec concentrador'},
  {model:'SRX 4200',ser:'SRX 4000',seg:'DC Edge grande',cap:'80 Gbps FW',ports:'16x10GE + 4x40GE',use:'NGFW, seguridad DC'},
  {model:'MX204',ser:'MX',seg:'PE compacto / Edge',cap:'400 Gbps',ports:'4x100GE + 8x10GE · 1U',use:'Edge routing, peering, DCI'},
  {model:'MX304',ser:'MX',seg:'Edge / Agregación',cap:'4.8 Tbps',ports:'3 ranuras MIC · 48x100GE / 12x400GE · 2U',use:'MPLS PE, broadband, 5G'},
  {model:'MX480',ser:'MX',seg:'Core / Edge',cap:'7.5 Tbps',ports:'6 MPC slots',use:'Core IP, LSR, peering, BNG'},
  {model:'MX960',ser:'MX',seg:'Core grande',cap:'12 Tbps',ports:'11 MPC slots',use:'ISP peering, backbone'},
  {model:'MX10008',ser:'MX',seg:'Core máxima capacidad',cap:'115 Tbps',ports:'8 LCC slots',use:'Hyperscale core, 400GE'},
  // ── Linea SRX de sucursal (SRX300) ────────────────────────────────────────
  // Cifras de firewall e IPsec del datasheet oficial "SRX300 Line of Firewalls for the
  // Branch": juniper.net/gb/en/products/security/srx-series/srx300-line-firewalls-branch-datasheet.html
  {model:'SRX300',ser:'SRX 300',seg:'SOHO / Teletrabajo',cap:'1.9 Gbps FW',ports:'8 GE',use:'FW 1.9 Gbps · IPsec 336 Mbps · sucursal pequena'},
  {model:'SRX340',ser:'SRX 300',seg:'Sucursal mediana',cap:'4.7 Gbps FW',ports:'16 GE + 4 MPIM',use:'FW 4.7 Gbps · IPsec 733 Mbps · switching y WAN integrados'},
  {model:'SRX380',ser:'SRX 300',seg:'Sucursal grande / PoE',cap:'20 Gbps FW',ports:'16x1GE PoE+ + 4x10GE · fuente redundante',use:'FW 20 Gbps · IPsec 4.4 Gbps · mayor densidad de la linea 300'},
  // ── Generacion SRX 2024 (SRX1600 / 2300 / 4300 / 4700) ────────────────────
  // Anuncio oficial: juniper.net/us/en/the-feed/topics/security/introducing-new-srxs-srx1600-srx2300-srx4300-srx4700.html
  // Todas 1U con MACsec a velocidad de linea. Sustituyen en posicionamiento a SRX1500/4100/4200,
  // pero Juniper no publica (a la fecha de esta revision) boletin de fin de venta de aquellas,
  // asi que se mantienen en el catalogo sin marcar. Ver PENDIENTES.md.
  {model:'SRX1600',ser:'SRX 1600',seg:'Campus / DC empresarial',cap:'24 Gbps FW',ports:'25GE · MACsec a velocidad de linea · 1U',use:'NGFW, campus edge, MACsec'},
  {model:'SRX2300',ser:'SRX 2300',seg:'Campus grande / DC',cap:'39 Gbps FW',ports:'100GE · MACsec a velocidad de linea · 1U',use:'NGFW, agregacion de seguridad'},
  {model:'SRX4300',ser:'SRX 4000',seg:'DC Edge',cap:'98 Gbps FW',ports:'100GE · MACsec a velocidad de linea · 1U',use:'NGFW, concentrador IPsec, DC edge'},
  {model:'SRX4700',ser:'SRX 4000',seg:'Cloud / Service Provider',cap:'1.4 Tbps FW',ports:'400GE · MACsec a velocidad de linea · 1U',use:'NGFW de maxima densidad por unidad de rack'},
  // ── Session Smart Router (SD-WAN sin tuneles) ─────────────────────────────
  // Es la respuesta SD-WAN vigente de Juniper, gestionada desde Mist: no usa tuneles, enruta
  // por sesion. Datasheet: juniper.net/us/en/products/routers/session-smart-router.html
  {model:'SSR120',ser:'SSR 100',seg:'Sucursal pequena SD-WAN',ports:'GE',use:'SD-WAN sin tuneles, gestion Mist'},
  {model:'SSR130',ser:'SSR 100',seg:'Sucursal mediana SD-WAN',ports:'GE a velocidad de linea',use:'SD-WAN sin tuneles, gestion Mist'},
  {model:'SSR1200',ser:'SSR 1000',seg:'Sucursal grande / DC pequeno',ports:'GE / 10GE',use:'SD-WAN sin tuneles, hub de sucursales'},
  {model:'SSR1300',ser:'SSR 1000',seg:'DC / Campus mediano',ports:'10GE en NIC',use:'SD-WAN sin tuneles, concentrador'},
  {model:'SSR1400',ser:'SSR 1000',seg:'DC / Campus grande',ports:'10/25GE en NIC',use:'SD-WAN sin tuneles, hub regional'},
  {model:'SSR1500',ser:'SSR 1000',seg:'DC / Campus extra grande',ports:'12x 1/10/25GE SFP28',use:'SD-WAN sin tuneles, hub nacional'},
],
// ── MikroTik ──────────────────────────────────────────────────────────────────
// Las cifras (ruteo, IPsec) y el precio («Suggested price») salen de las fichas oficiales de
// mikrotik.com, transcritas por `npm run mikrotik` y derivadas en `mikrotik.js` (2026-10-13).
// Esta lista solo lleva la prosa del portal; se genero desde MODELS para no desincronizarse.
mikrotik:[
  // ── hEX ──
  {model:'hEX lite RB750r2',ser:'hEX',seg:'Hogar / Básico',sdwan:'—',ports:'5x FE (100 Mbps)',elp:'~ $39.95'},
  {model:'hEX PoE lite RB750UPr2',ser:'hEX',seg:'Hogar / Básico + PoE-out',sdwan:'—',ports:'5x FE (100 Mbps) · PoE-out pasivo en ether2-ether5 (2 A en total)',elp:'~ $59.95'},
  {model:'hEX RB750Gr3',ser:'hEX',seg:'SOHO / Home',sdwan:'OVPN / WireGuard (software)',ports:'5x GE',elp:'~ $59.95'},
  {model:'hEX E50UG',ser:'hEX',seg:'SOHO / Home (hEX refresh)',sdwan:'OVPN / WireGuard (software)',ports:'5x GE',elp:'~ $59.95'},
  {model:'hEX S RB760iGS',ser:'hEX',seg:'SOHO + SFP',sdwan:'OVPN / WireGuard (software)',ports:'5x GE + 1x SFP · PoE-out pasivo en ether5 (0,5 A)',elp:'~ $79'},
  {model:'hEX S E60iUGS',ser:'hEX',seg:'SOHO + SFP 2,5G (hEX S 2025)',sdwan:'OVPN / WireGuard (software)',ports:'5x GE + 1x SFP (admite 2,5G) · PoE-out pasivo en ether5 (0,5 A)',elp:'~ $69'},
  {model:'hEX PoE RB960PGS',ser:'hEX',seg:'SOHO + PoE-out 802.3af/at',sdwan:'OVPN / WireGuard (software)',ports:'5x GE + 1x SFP · PoE-out 802.3af/at en ether2-ether5 (2 A en total)',elp:'~ $89'},
  // ── PowerBox ──
  {model:'PowerBox Pro RB960PGS-PB',ser:'PowerBox',seg:'Exterior + PoE-out 802.3af/at',sdwan:'OVPN / WireGuard (software)',ports:'5x GE + 1x SFP · PoE-out 802.3af/at en ether2-ether5 (2 A en total) · caja de exterior',elp:'~ $109'},
  // ── L009 ──
  {model:'L009UiGS-2HaxD',ser:'L009',seg:'Sucursal pequeña + Wi-Fi 6',sdwan:'OVPN / WireGuard (software)',ports:'8x GE + 1x SFP (admite 2,5G) · Wi-Fi 6 a 2,4 GHz (AX600) · PoE-out pasivo en ether8 (1 A)',elp:'~ $129'},
  {model:'L009UiGS-RM',ser:'L009',seg:'Sucursal pequeña rackmount',sdwan:'OVPN / WireGuard (software)',ports:'8x GE + 1x SFP (admite 2,5G) · PoE-out pasivo en ether8 (1 A) · rack',elp:'~ $119'},
  // ── RB4011 ──
  {model:'RB4011iGS+RM',ser:'RB4011',seg:'Sucursal pequeña rackmount',sdwan:'IPsec acelerado / OVPN',ports:'10x GE + 1x SFP+ · PoE-out pasivo en ether10 (0,6 A) · rack 1U',elp:'~ $219'},
  // ── RB1100 ──
  {model:'RB1100AHx4',ser:'RB1100',seg:'Sucursal rackmount 13 GE',sdwan:'IPsec acelerado / OVPN',ports:'13x GE · rack 1U',elp:'~ $329'},
  // ── RB5009 ──
  {model:'RB5009UG+S+IN',ser:'RB5009',seg:'Sucursal mediana',sdwan:'IPsec acelerado / WireGuard',ports:'7x GE + 1x 2.5G + 1x SFP+',elp:'~ $219'},
  {model:'RB5009UPr+S+IN',ser:'RB5009',seg:'Sucursal mediana + PoE-out',sdwan:'IPsec acelerado / WireGuard',ports:'7x GE + 1x 2.5G (PoE-out 802.3af/at en los 8) + 1x SFP+',elp:'~ $299'},
  {model:'RB5009UPr+S+OUT',ser:'RB5009',seg:'Sucursal mediana exterior (IP66) + PoE-out',sdwan:'IPsec acelerado / WireGuard',ports:'7x GE + 1x 2.5G (PoE-out 802.3af/at en los 8) + 1x SFP+ · exterior IP66',elp:'~ $319'},
  // ── CCR2004 ──
  {model:'CCR2004-16G-2S+',ser:'CCR2004',seg:'Hub campus',sdwan:'IPsec acelerado / WireGuard',ports:'16x GE + 2x SFP+ · 2 ranuras de fuente',elp:'~ $465'},
  {model:'CCR2004-16G-2S+PC',ser:'CCR2004',seg:'Hub campus sin ventiladores',sdwan:'IPsec acelerado / WireGuard',ports:'16x GE + 2x SFP+ · refrigeración pasiva',elp:'~ $465'},
  {model:'CCR2004-1G-12S+2XS',ser:'CCR2004',seg:'Sucursal grande / Agregación',sdwan:'IPsec acelerado / WireGuard',ports:'1x GE + 12x SFP+ + 2x SFP28 (25G)',elp:'~ $595'},
  // ── CCR2116 ──
  {model:'CCR2116-12G-4S+',ser:'CCR2116',seg:'Hub regional / DC Edge',sdwan:'IPsec acelerado / L3HW',ports:'13x GE + 4x SFP+ · 2 ranuras de fuente',elp:'~ $995'},
  // ── CCR2216 ──
  {model:'CCR2216-1G-12XS-2XQ',ser:'CCR2216',seg:'Core WAN / ISP',sdwan:'IPsec acelerado / L3HW / BGP ECMP',ports:'1x GE + 12x SFP28 (25G) + 2x QSFP28 (100G) · 2 ranuras de fuente',elp:'~ $2,795'},
  // ── CHR ──
  {model:'CHR P1',ser:'CHR',seg:'Virtual — licencia perpetua 1 Gbps',sdwan:'WireGuard / OVPN / L2TP',ports:'vNIC ilimitadas · tope de 1 Gbps de subida por interfaz',elp:'~ $45'},
  {model:'CHR P10',ser:'CHR',seg:'Virtual — licencia perpetua 10 Gbps',sdwan:'WireGuard / OVPN / L2TP',ports:'vNIC ilimitadas · tope de 10 Gbps de subida por interfaz',elp:'~ $95'},
  {model:'CHR P-Unlimited',ser:'CHR',seg:'Virtual — sin límite de throughput',sdwan:'WireGuard / OVPN / L2TP',ports:'vNIC ilimitadas · sin tope de throughput',elp:'~ $250'},
],
aruba:[
  {model:'EC-XS',ser:'EdgeConnect',seg:'Sucursal peq / Oficina remota',fwd:1000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'4x RJ45 10/100/1000 LAN/WAN + 2x RJ45 10/100/1000 gestión + serie RJ-45',elp:'Consultar'},
  // Los 4 siguientes se sumaron el 2026-09-10 junto con la fila homonima en aruba.js — sin
  // esto backfillPricesFromCotizador no tenia fila de PR que igualar por nombre y creaba una
  // fila fantasma con el nombre completo de cotizadorCatalog.js ("Aruba EC-10104") en vez de
  // encontrar/actualizar la real (ver el comentario en seedCatalog.js, backfillPricesFromCotizador).
  {model:'EC-10104',ser:'EdgeConnect',seg:'Sucursal peq / oficina en casa',fwd:500,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'4x RJ45 10/100/1000',elp:'Consultar'},
  {model:'EC-10106',ser:'EdgeConnect',seg:'Sucursal pequeña',fwd:1000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'2x SFP+ 1/10G + 2x Combo (SFP/1GbE) + 2x GbE PoE+',elp:'Consultar'},
  {model:'EC-10108',ser:'EdgeConnect',seg:'Sucursal mediana',fwd:2000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'2x SFP+ 1/10G + 2x Combo (SFP/1GbE) + 2x GbE PoE+',elp:'Consultar'},
  {model:'EC-10150',ser:'EdgeConnect',seg:'Datacenter / Hub grande',fwd:12000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'2x RJ45 10/100/1000 gestión + 8x SFP28 1/10/25G · 2x PSU',elp:'Consultar'},
  {model:'EC-S',ser:'EdgeConnect',seg:'Sucursal grande / Oficina remota',fwd:3000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'8x RJ45 10/100/1000 + 4x SFP+ 1/10G',elp:'Consultar'},
  {model:'EC-M',ser:'EdgeConnect',seg:'Hub / Sucursal grande',fwd:5000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'8x RJ45 1GbE + 4x SFP+ 1/10G (SR o LR)',elp:'Consultar'},
  {model:'EC-L',ser:'EdgeConnect',seg:'Datacenter / Hub grande',fwd:10000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'6x SFP+ 10G (SR o LR)',elp:'Consultar'},
  {model:'EC-XL',ser:'EdgeConnect',seg:'Datacenter / Head-end de fabric',fwd:10000,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'hasta 6x SFP+ 10G y/o SFP28 25G · network memory en flash PCIe · PSU y almacenamiento redundantes',elp:'Consultar'},
  {model:'EC-V',ser:'EdgeConnect',seg:'Virtual / Cloud (VMware, KVM, Hyper-V, AWS, Azure)',fwd:0,ipsec:0,sdwan:'Foundation/Advanced + Boost',ports:'vNIC según hipervisor · dimensionado por vCPU y por el tier de licencia contratado',elp:'Consultar'},
  {model:'Gateway 9004',ser:'Serie 9000',seg:'Sucursal peq',fwd:4000,ipsec:0,sdwan:'Gateway · Serie 9000',ports:'4x GbE RJ45 · 2.048 clientes · 128 APs (AOS 10; 32 en AOS 8)',elp:'Consultar'},
  {model:'Gateway 9004-LTE',ser:'Serie 9000',seg:'Sucursal peq + LTE',fwd:4000,ipsec:0,sdwan:'Gateway · Serie 9000',ports:'4x GbE RJ45 + LTE integrado (uplink dedicado o redundante) · 2.048 clientes · 128 APs (AOS 10; 32 en AOS 8)',elp:'Consultar'},
  {model:'Gateway 9012',ser:'Serie 9000',seg:'Sucursal med / gde',fwd:6000,ipsec:0,sdwan:'Gateway · Serie 9000',ports:'12x GbE RJ45 (6x PoE+) · 2.048 clientes · 256 APs (AOS 10; 32 en AOS 8)',elp:'Consultar'},
  {model:'Gateway 9106',ser:'Serie 9100 Hybrid',seg:'Sucursal gde / Campus peq',fwd:0,ipsec:0,sdwan:'Gateway · Serie 9100 Hybrid',ports:'2x SFP+ 10GbE + 2x combo SFP/RJ45 1GbE + 2x RJ45 1GbE con PoE hasta 60W · 8.000 clientes · 2.000 APs',elp:'Consultar'},
  {model:'Gateway 9114',ser:'Serie 9100 Hybrid',seg:'Campus peq / Sucursal grande',fwd:0,ipsec:0,sdwan:'Gateway · Serie 9100 Hybrid',ports:'4x SFP+ 10GbE + 4x combo SFP/RJ45 1GbE + 1 ranura de expansión reservada para uso futuro · 10.000 clientes · 4.000 APs',elp:'Consultar'},
  {model:'Gateway 9240',ser:'Serie 9200',seg:'Campus / Hub regional',fwd:20000,ipsec:0,sdwan:'Gateway · Serie 9200',ports:'4x SFP28 + 1 ranura de expansión reservada para uso futuro · 1U rack · 32.000 clientes · 4.000 APs sin licencia (AOS 10; 16.000 / 512 en AOS 8)',elp:'Consultar'},
  {model:'7005',ser:'Serie 7000',seg:'Sucursal peq (fanless)',fwd:4000,ipsec:0,sdwan:'Gateway · Serie 7000',ports:'4x RJ45 10/100/1000 · sin ventilador · alimentable por PoE · 1.024 clientes · 16 APs',elp:'Consultar'},
  {model:'7008',ser:'Serie 7000',seg:'Sucursal peq + PoE',fwd:4000,ipsec:0,sdwan:'Gateway · Serie 7000',ports:'8x RJ45 10/100/1000 con PoE y PoE+ integrados · sin ventilador · 1.024 clientes · 16 APs',elp:'Consultar'},
  {model:'7010',ser:'Serie 7000',seg:'Sucursal med',fwd:8000,ipsec:0,sdwan:'Gateway · Serie 7000',ports:'16x RJ45 10/100/1000 + 2x SFP · 2.048 clientes · 32 APs',elp:'Consultar'},
  {model:'7024',ser:'Serie 7000',seg:'Sucursal med · acceso unificado 24p',fwd:8000,ipsec:0,sdwan:'Gateway · Serie 7000',ports:'24x RJ45 10/100/1000 + 2x SFP+ 10G · 2.048 clientes · 32 APs',elp:'Consultar'},
  {model:'7030',ser:'Serie 7000',seg:'Sucursal gde',fwd:8000,ipsec:0,sdwan:'Gateway · Serie 7000',ports:'8x dual-media (10/100/1000BASE-T o 1000BASE-X por SFP) · sin 10G · 4.096 clientes · 64 APs',elp:'Consultar'},
  {model:'7205',ser:'Serie 7200',seg:'Campus med',fwd:12000,ipsec:0,sdwan:'Gateway · Serie 7200',ports:'2x 10GBASE-X (SFP+) + 4x dual-media (1000BASE-X o 10/100/1000BASE-T) · 8.192 clientes · 256 APs',elp:'Consultar'},
  {model:'7210',ser:'Serie 7200',seg:'Campus gde',fwd:20000,ipsec:0,sdwan:'Gateway · Serie 7200',ports:'4x 10GBASE-X (SFP+) · 16.384 clientes · 512 APs',elp:'Consultar'},
  {model:'7220',ser:'Serie 7200',seg:'Campus grande / alta densidad',fwd:40000,ipsec:0,sdwan:'Gateway · Serie 7200',ports:'4x 10GBASE-X (SFP+) · 24.576 clientes · 1.024 APs',elp:'Consultar'},
  {model:'7240XM',ser:'Serie 7200',seg:'Campus máxima escala',fwd:40000,ipsec:0,sdwan:'Gateway · Serie 7200',ports:'4x 10GBASE-X (SFP+) · 32.768 clientes · 2.048 APs',elp:'Consultar'},
]
};
