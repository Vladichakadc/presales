// Copiado tal cual de cotizador.html const CATALOG=[...] (lineas 224-290)
//
// UNA SOLA COPIA DE CADA CIFRA (2026-10-03). Una linea cuyo equipo tiene pareja en el
// dimensionador no escribe sus cifras de rendimiento: deja un hueco con el nombre del campo del
// dimensionador —«{fwd} FWD · IPsec {ipsec} · 6 GE»— y la siembra lo rellena con la cifra de esa
// pareja (`cifrasCotizador.rellenarSpec`), asi que una ficha corregida en el dimensionador llega
// sola al cotizador y a la guia. Eran 293 cifras copiadas: 286 exactas, 5 redondeadas al alza
// (la de mas, el NGFW del FortiGate 30G: «0.6 Gbps» frente a 570 Mbps) y 2 a la baja (el FW del
// 4400F y el 4401F: «1.1 Tbps» frente a 1,15); esas siete citan desde ese dia la cifra exacta,
// que es la que eligio el equipo. Los campos posibles son los que cada fabricante declara en
// `CONTRASTE_COTIZADOR`. Una linea SIN pareja (o una cifra cuyo campo el dimensionador no trae)
// conserva su cifra escrita, porque es la unica. `test/catalogo-contraste-cotizador.test.js`
// exige las dos caras: ni una cifra copiada que el dimensionador ya trae, ni un hueco sin rellenar.
module.exports = [
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR611',           seg:'SOHO / Acceso',           spec:'{fwd} FWD · 1 GE WAN + 4 GE LAN',                          elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR611W',          seg:'SOHO + Wi-Fi 5',          spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ} · 1 GE WAN + 4 GE LAN + Wi-Fi 5', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR617VW-LTE4',    seg:'SOHO + LTE + Wi-Fi',      spec:'{fwd} FWD · GE + VDSL + LTE + Wi-Fi',                      elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR651',           seg:'Sucursal pequeña',        spec:'{fwd} FWD · 2 GE WAN + 8 GE LAN',                            elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR651W-8P',       seg:'Sucursal + PoE + Wi-Fi',  spec:'{fwd} FWD · 8 GE PoE++ + Wi-Fi',                             elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-S8T2X',    seg:'Sucursal mediana',        spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}',             elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-S8T2XE',   seg:'Sucursal reforzada',      spec:'{fwd} FWD · IPsec {ipsec} · 4 GB RAM',                    elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-S8T2XE-NRGL',seg:'Sucursal + 5G',       spec:'{fwd} FWD · 5G SA/NSA · 2 SIM',                             elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR6710-L8T3TS1X2',seg:'Campus pequeño',         spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}',              elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H8T2TS1', seg:'Sucursal mediana, WAN GE', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H8T2TS1-T', seg:'Sucursal mediana con TPM', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H4T4N2X', seg:'Sucursal mediana, WAN 10GE', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H4T4N2X-LTE4EA', seg:'Sucursal + LTE', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H2T4N2X-NRGL', seg:'Sucursal + 5G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H2T4PN2X-NRGL', seg:'Sucursal + PoE++ y 5G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H2T4N2XW', seg:'Todo en uno + Wi-Fi 7', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H2T4N2XW-NRGL', seg:'Todo en uno: Wi-Fi 7 y 5G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710-H2T4N2XW-Q', seg:'Todo en uno + Wi-Fi 7, sin ventilador', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR5710I-RU-NRGL', seg:'Industrial IP65 + 5G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR6121E', seg:'Sucursal modular SIC/WSIC', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR6140E-9G-2AC', seg:'Sucursal modular, doble fuente', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {typ}', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR6300',          seg:'Campus grande / Hub',     spec:'5 Gbps FWD · IPsec 4 Gbps · SD-WAN 3 Gbps · WSIC slots',     elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine AR8700-10',       seg:'Hub / Gateway modular',   spec:'20 Gbps FWD · IPsec 12 Gbps · SD-WAN 8 Gbps · 10 slots',     elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine A811 E',          seg:'CPE acceso SRv6',         spec:'20 Gbps · 4.4 Mpps · SRv6, L2/L3VPN, IFIT',                  elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine A821 E',          seg:'Acceso 10GE + FlexE',     spec:'{cap} · {mpps} · 2x10GE + 8 GE ópticas',                 elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine NE8000 M4',       seg:'Agregación 2U',           spec:'{cap} · {mpps} · 4 tarjetas 400G',                       elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine NE8000 M8',       seg:'Agregación grande 3U',    spec:'{cap} · 8 tarjetas 400G con IPU-2T4',                      elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine NE8000 F1A',      seg:'Alta densidad 1U',        spec:'{cap} · {mpps} · 1U · 1200 G/U',                         elp:'Consultar', elpN:0},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine NE8000 F1A-C',    seg:'Alta densidad 1U, 56 puertos', spec:'{cap} · 1U · 420 mm', elp:'Consultar', elpN:null},
  {vendor:'Huawei', color:'#C7000B', model:'NetEngine NE8000 F8',       seg:'Núcleo compacto 13U',     spec:'{cap} · {mpps} · 8 tarjetas 800G',                     elp:'Consultar', elpN:0},
  // Las cifras de rendimiento de Cisco se alinearon el 2026-10-01 con las del dimensionador,
  // despues de contrastar las dos contra las fichas oficiales (ver la cabecera de
  // legacyData/cisco.js): las de aqui venian de la copia estatica de antes de la Fase 2 y no
  // coincidian en 14 de 17. El cotizador comprueba en cada peticion que sigan coincidiendo y
  // retira la que no (`server/services/cifrasCotizador.js`).
  {vendor:'Cisco',  color:'#049FD9', model:'ISR 1111-8P',               seg:'Sucursal SOHO',           spec:'{fwd} FWD · IPsec {ipsec} · 2 GE WAN + 8 GE LAN',               elp:'Consultar', elpN:0},
  {vendor:'Cisco',  color:'#049FD9', model:'ISR 1111X-8P',              seg:'Sucursal pequeña',        spec:'{fwd} FWD · IPsec {ipsec} · HSEC habilitado',             elp:'Consultar', elpN:0},
  {vendor:'Cisco',  color:'#049FD9', model:'ISR 1116-4P',               seg:'Sucursal + DSL',          spec:'{fwd} FWD · IPsec {ipsec} · 1 GE WAN + DSL · 4 GE LAN',                 elp:'Consultar', elpN:0},
  {vendor:'Cisco',  color:'#049FD9', model:'Catalyst 8200L',            seg:'Sucursal SD-WAN compacta',spec:'{fwd} FWD · IPsec {ipsec} · 4 GE + 1 NIM + 1 PIM',               elp:'Consultar', elpN:0},
  {vendor:'Cisco',  color:'#049FD9', model:'Catalyst 8200',             seg:'Sucursal SD-WAN estándar',spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN nativo · 1 NIM + 1 PIM',         elp:'$6,967.76', elpN:6967.76},
  {vendor:'Cisco',  color:'#049FD9', model:'Catalyst 8300-1N1S-6T',     seg:'Hub regional SD-WAN',     spec:'{fwd} FWD · IPsec {ipsec} · 6 GE + 1 NIM + 1 SM',          elp:'$21,286.41', elpN:21286.41},
  {vendor:'Cisco',  color:'#049FD9', model:'Catalyst 8300-2N2S-6T',     seg:'Hub SD-WAN doble NIM',    spec:'{fwd} FWD · IPsec {ipsec} · 6 GE + 2 NIM + 2 SM',           elp:'$29,026.93', elpN:29026.93},
  {vendor:'Cisco',  color:'#049FD9', model:'Catalyst 8500-12X4QC',      seg:'Hub DC / Edge',           spec:'{fwd} FWD · IPsec {ipsec} · 12x10GE + 4x40GE',              elp:'Consultar', elpN:0},
  // Secure Router (G2) y Meraki MX (2026-10-20): las cifras las pone el dimensionador; el precio
  // solo donde consta en el export de CCW (C8355-G2). El resto sale «Consultar» y total «—».
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8130-G2', seg:'Sucursal pequeña', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 6 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8130-VAI-G2', seg:'Sucursal pequeña + DSL (Annex B/J)', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 5 GE + DSL + XGSPON/10GBASE-T', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8130-VAP-G2', seg:'Sucursal pequeña + DSL (Annex A)', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 5 GE + DSL + XGSPON/10GBASE-T', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8130H-G2', seg:'Sucursal pequeña, WAN 10GBASE-T', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 5 GE + 10GBASE-T', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8131-G2', seg:'Sucursal pequeña + Threat Protection', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 6 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8140-G2', seg:'Sucursal pequeña', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 10 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8151-G2', seg:'Sucursal pequeña + 5G/LTE', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 10 GE + 1 PIM', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8151-CVAI-G2', seg:'Sucursal pequeña + DSL (Annex B/J) + 5G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 9 GE + DSL + XGSPON/10GBASE-T + 5G RedCap', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8151-CVAP-G2', seg:'Sucursal pequeña + DSL (Annex A) + 5G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 9 GE + DSL + XGSPON/10GBASE-T + 5G RedCap', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8151H-C-G2', seg:'Sucursal pequeña, WAN 10GBASE-T + 5G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 9 GE + 10GBASE-T + 5G RedCap', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8161-G2', seg:'Sucursal pequeña + PoE + 5G/LTE', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 10 GE (6 PoE) + 1 PIM', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8211-G2', seg:'Sucursal mediana de entrada', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 6 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8221-G2', seg:'Sucursal mediana, WAN 10G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G SFP+ + 8 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8221L-G2', seg:'Sucursal mediana, WAN 10GBASE-T', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G RJ45 + 8 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8225-G2', seg:'Sucursal mediana, WAN 10G y 16 GB', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G SFP+ + 8 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8231-G2', seg:'Sucursal mediana, mGig', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G SFP+ + 4x 2,5G + 4 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8231-E-G2', seg:'Sucursal mediana modular', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G SFP+ + 2x 2,5G + 1 NIM + 1 PIM', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8235-G2', seg:'Sucursal mediana, 8x mGig', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G SFP+ + 8x 2,5G + 1 PIM', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8235-E-G2', seg:'Sucursal mediana modular, 16 GB', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G SFP+ + 2x 2,5G + 1 NIM + 1 PIM', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8355-G2', seg:'Hub regional', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 4x 10G SFP+ + 4x 5G mGig + 2 GE + 1 PIM', elp:'$15,552.28', elpN:15552.28},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8375-E-G2', seg:'Hub regional modular', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10G SFP+ + 4x 2,5G + 1 NIM + 1 SM + 1 PIM', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8455-G2', seg:'Internet edge / campus', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 10/25G + 2x 10G + 8x 1G SFP', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8475-G2', seg:'Internet edge / campus de alta densidad', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 4x 10/25G + 8x 10G + 8x 1G SFP', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8550-G2', seg:'Agregación / headend DC', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 12x 1/10G SFP+', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8570-G2', seg:'Agregación / headend DC 40/100G', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 12x 10G + 2x 40G + 2x 40/100G', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8650-G2', seg:'Núcleo SD-WAN / headend', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 20x 10G + 6x 40/100G', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX67', seg:'Sucursal pequeña', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 5 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX67C', seg:'Sucursal pequeña + LTE', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 5 GE + LTE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX68', seg:'Sucursal pequeña + PoE+', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 12 GE (2 PoE+)', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX68CW', seg:'Sucursal pequeña + PoE+, LTE y Wi-Fi', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 12 GE + LTE + Wi-Fi', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX75', seg:'Sucursal mediana', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 13 GE (1 SFP)', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX85', seg:'Sucursal mediana-grande', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 14 GE (4 SFP)', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX95', seg:'Campus', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 4x 10G SFP+ + 2x 2,5G + 4 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX105', seg:'Campus / hub, fuentes modulares', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 4x 10G SFP+ + 2x 2,5G + 4 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX250', seg:'Concentrador VPN / campus grande', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 10x 10G SFP+ + 8x 1G SFP + 8 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Meraki MX450', seg:'Concentrador VPN / hub', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 10x 10G SFP+ + 8x 1G SFP + 8 GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8111-G2-MX', seg:'Sucursal G2 en la nube', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2 WAN mGig + LAN GE', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8121-G2-MX', seg:'Sucursal G2 en la nube + PoE', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2 WAN mGig + 10 GE LAN', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8355-G2-MX', seg:'Sucursal grande G2 en la nube', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 4x 10G SFP+ + 4 mGig', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'Cisco Secure Router C8455-G2-MX', seg:'Campus y concentrador VPN G2 en la nube', spec:'{fwd} FWD · IPsec {ipsec} · SD-WAN {sdwan} · 2x 25G SFP28 + 2x 10G SFP+', elp:'Consultar', elpN:null},
  {vendor:'Cisco',  color:'#049FD9', model:'ASR 1006-X',                seg:'Core WAN (hasta EoS Jul-2026)',spec:'{fwd} FWD · IPsec {ipsec} · 6 slots modular',         elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7210 SAS-Sx',         seg:'Acceso Ethernet',         spec:'48 Gbps · 24x1GE + 6x10GE · MPLS, Eth OAM',                  elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7210 SAS-Mxp',        seg:'Acceso / Agregación',     spec:'240 Gbps · 48x1GE + 4x10GE + 2x100GE · SR-MPLS',             elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7250 IXR-6e',         seg:'Leaf datacenter',         spec:'{cap} · 36x100GE o 12x400GE · SR Linux, EVPN-VXLAN',       elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7250 IXR-10e',        seg:'Spine datacenter',        spec:'{cap} · 36x400GE · SR Linux, EVPN-VXLAN',                 elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7750 SR-1s',          seg:'PE / Edge 2U',            spec:'{cap} · 36x100GE o 12x400GE · SR-MPLS, SRv6, FlexE',      elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7750 SR-2s',          seg:'Edge / Agregación',       spec:'{cap} · 144x100GE o 36x400GE · SR-MPLS, SRv6',              elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7750 SR-7s',          seg:'Core IP/MPLS',            spec:'{cap} · 7 slots IOM · SR-MPLS, SRv6, FlexE',              elp:'Consultar', elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7750 SR-14s',         seg:'Core grande',             spec:'{cap} · 14 slots IOM · SR-MPLS, SRv6',                    elp:'Consultar', elpN:0},
  // Precios verificados contra "2026Q4 Mid Price list_AMER_FINAL_EFF 120726.xlsx" (Fortinet AMER price list
  // oficial, vigente desde 07-dic-2026). Su Cover Sheet declara "Previous Version: Nov 2, 2026" -> "Current Version:
  // Dec 7, 2026"; la del 02-nov no se trajo al repositorio, asi que el contraste es contra la Q3 Mid del 07-sep-2026,
  // que era la fuente anterior. Contrastada el 2026-12-14 casando los 57 equipos por su SKU de hardware (hwSku de
  // fortinet.js) contra la hoja DataSet: 55 casaron y TODOS suben, entre +5,00 % y +5,06 % (redondeo a dolar entero
  // de la lista); ninguno quedo igual. Cada cambio se aplico ANCLADO: solo si el elpN que tenia el catalogo era el de
  // la Q3. La hoja Changes no sirve de tercera fuente esta vez: compara con la version del 02-nov, que ya traia la subida.
  // FortiGate 1000F y 1001F ya no estan en esta lista (ultimo pedido 13-oct-2026, EOL_ANNOUNCED de fortinet.js): salen
  // de aqui y quedan eol:true en seedCatalog.js, como el 70F/100F/200F/600F.
  // FortiGate 1200G y 1201G son nuevos en esta lista ("New Product/ Call for Availability", FG-1200G 85.000 y FG-1201G
  // 100.000). Entran el 2026-12-15 a pedido del dueño («Dar de alta con cifras») con las cifras OBJETIVO del folleto
  // FG-1200G-PB-20260813: Fortinet no ha publicado su ficha, y toda cotizacion con ellos sale con advertencia.
  // elpN = precio de lista MSRP de la unidad de hardware base (hoja "FortiGate", columna Price), sin bundles de licencia/soporte.
  // FortiGate 100F/200F/600F no tienen precio en esta lista (200F con "End of Order Announcement" explícito; 100F/600F ya ausentes) — ver eol:true en seedCatalog.js.
  // FortiGate 70F: sin SKU de hardware nuevo vigente (solo renovación de servicios UTP/ATP a 1 año) — reemplazado por
  // FortiGate 71F, que sí tiene SKU FG-71F y bundles completos. 70F queda eol:true en seedCatalog.js; 71F es el modelo cotizable.
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 30G', seg:'SOHO / Teletrabajo', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4 GE RJ45', elp:'~ $732', elpN:732},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 50G', seg:'SOHO / Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 5 GE + variantes SFP/5G', elp:'~ $1,148', elpN:1148},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 70G', seg:'Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + variantes Wi-Fi/5G', elp:'~ $1,641', elpN:1641},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 90G', seg:'Sucursal med', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + 2x10GE SFP+', elp:'~ $3,820', elpN:3820},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 120G', seg:'Sucursal gde', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · GE + SFP/SFP+ (alta densidad)', elp:'~ $5,787', elpN:5787},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 200G', seg:'Campus / Agr', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 10GE SFP+ + GE SFP + GE RJ45', elp:'~ $12,051', elpN:12051},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 400G', seg:'Campus / DC edge', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x25GE SFP28 + 16x GE SFP + 5x GE RJ45', elp:'~ $25,931', elpN:25931},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 700G', seg:'DC edge / Enterprise', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x25GE SFP28 + 16x GE SFP + 5x GE RJ45', elp:'~ $36,820', elpN:36820},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 900G', seg:'DC Edge / Enterprise', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x25GE SFP28 + 8 GE SFP + 17 GE RJ45', elp:'~ $43,659', elpN:43659},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3000G', seg:'Carrier grade / DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 6x100GE QSFP28/40GE + 16x25GE SFP28 + 18x10GE RJ45', elp:'~ $207,679', elpN:207679},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3500G', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 2x400GE QSFP-DD + 4x100GE QSFP28 + 30x25GE SFP28', elp:'~ $317,838', elpN:317838},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3800G', seg:'DC core / Carrier', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x400GE + 6x200GE QSFP56 + 18x10GE SFP56', elp:'~ $519,195', elpN:519195},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 40F', seg:'SOHO', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 5 GE', elp:'~ $917', elpN:917},
  // Variantes con módem 4G/5G (2026-11-04): precio del SKU de hardware en la lista firmada.
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 40F-3G4G', seg:'SOHO', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 5 GE + módem 3G/4G LTE CAT-12', elp:'~ $1,538', elpN:1538},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 50G-5G', seg:'SOHO / Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 5 GE + módem 5G', elp:'~ $2,499', elpN:2499},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 51G-5G', seg:'SOHO / Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 5 GE + módem 5G + 64GB SSD', elp:'~ $2,798', elpN:2798},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 60F', seg:'Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 10 GE + Wi-Fi opcional', elp:'~ $1,040', elpN:1040},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 71F', seg:'Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 10 GE RJ45 + 128GB SSD onboard', elp:'~ $1,416', elpN:1416},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 80F', seg:'Sucursal + PoE', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + 2 SFP', elp:'~ $1,945', elpN:1945},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 400F', seg:'Campus / Agr', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + 8 SFP + 8x10GE', elp:'~ $18,449', elpN:18449},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 1200G', seg:'DC edge', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x100GE QSFP28 + 4x25GE SFP28 + 12x10GE SFP+ + 8x10GE RJ45 (cifras objetivo)', elp:'~ $85,000', elpN:85000},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 1800F', seg:'DC / Enterprise', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 2x100GE QSFP28 + 12x25GE SFP28 + 8x10GE RJ45', elp:'~ $69,136', elpN:69136},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 2600F', seg:'DC / Carrier', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x100GE QSFP28/40GE + 16x25GE SFP28 + 16x10GE SFP+', elp:'~ $90,741', elpN:90741},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3000F', seg:'Carrier grade', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 6x100GE QSFP28/40GE + 18x10GE RJ45', elp:'~ $136,076', elpN:136076},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3200F', seg:'Carrier grade', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x400GE QSFP-DD + 12x50GE SFP28 + 4x25GE SFP28', elp:'~ $181,913', elpN:181913},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3500F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 6x100GE QSFP28/40GE + 32x25GE SFP28', elp:'~ $298,337', elpN:298337},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3700F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x400GE QSFP-DD + 4x25GE SFP28 ULL + 20x50GE SFP56', elp:'~ $318,711', elpN:318711},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 4200F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8x100GE QSFP28/40GE + 18x25GE SFP28', elp:'~ $337,647', elpN:337647},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 4400F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 12x100GE QSFP28/40GE + 20x25GE SFP28', elp:'~ $438,587', elpN:438587},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 4800F', seg:'Hyperscale DC', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8x400GE + 12x50GE SFP56', elp:'~ $474,012', elpN:474012},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 7081F', seg:'Carrier / ISP', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · Chasis modular FPM (interfaces variables)', elp:'~ $467,412', elpN:467412},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 7121F', seg:'Carrier / National', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · Chasis modular FPM (interfaces variables)', elp:'~ $761,487', elpN:761487},
  // Variantes con SSD onboard (mismo ASIC/throughput que su modelo base, ver comentario en fortinet.js) —
  // agregadas tras validar contra el price list que 25 de los 33 modelos base tienen un SKU hermano activo.
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 31G', seg:'SOHO / Teletrabajo', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4 GE RJ45 + 30GB SSD onboard', elp:'~ $920', elpN:920},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 51G', seg:'SOHO / Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 5 GE + variantes SFP/5G + 64GB SSD onboard', elp:'~ $1,309', elpN:1309},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 71G', seg:'Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + variantes Wi-Fi/5G + 64GB SSD onboard', elp:'~ $1,915', elpN:1915},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 91G', seg:'Sucursal med', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + 2x10GE SFP+ + 120GB SSD onboard', elp:'~ $4,530', elpN:4530},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 121G', seg:'Sucursal gde', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · GE + SFP/SFP+ (alta densidad) + 480GB SSD onboard', elp:'~ $6,654', elpN:6654},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 201G', seg:'Campus / Agr', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 10GE SFP+ + GE SFP + GE RJ45 + 480GB SSD onboard', elp:'~ $13,328', elpN:13328},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 401G', seg:'Campus / DC edge', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x25GE SFP28 + 16x GE SFP + 5x GE RJ45 + 960GB SSD onboard', elp:'~ $29,162', elpN:29162},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 701G', seg:'DC edge / Enterprise', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x25GE SFP28 + 16x GE SFP + 5x GE RJ45 + 960GB SSD onboard', elp:'~ $40,167', elpN:40167},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 901G', seg:'DC Edge / Enterprise', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x25GE SFP28 + 8 GE SFP + 17 GE RJ45 + 2x 480GB SSD onboard', elp:'~ $51,882', elpN:51882},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3001G', seg:'Carrier grade / DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 6x100GE QSFP28/40GE + 16x25GE SFP28 + 18x10GE RJ45 + 2TB SSD onboard', elp:'~ $223,429', elpN:223429},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3501G', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 2x400GE QSFP-DD + 4x100GE QSFP28 + 30x25GE SFP28 + 2x 1.92TB SSD onboard', elp:'~ $333,588', elpN:333588},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3801G', seg:'DC core / Carrier', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x400GE + 6x200GE QSFP56 + 18x10GE SFP56 + 2x 1.92TB SSD onboard', elp:'~ $534,945', elpN:534945},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 61F', seg:'Sucursal peq', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 10 GE + Wi-Fi opcional + 128GB SSD onboard', elp:'~ $1,375', elpN:1375},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 81F', seg:'Sucursal + PoE', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + 2 SFP + 128GB SSD onboard', elp:'~ $2,513', elpN:2513},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 401F', seg:'Campus / Agr', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8 GE + 8 SFP + 8x10GE + 960GB SSD onboard', elp:'~ $22,802', elpN:22802},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 1201G', seg:'DC edge', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x100GE QSFP28 + 4x25GE SFP28 + 12x10GE SFP+ + 8x10GE RJ45 + 2x 960GB SSD onboard (cifras objetivo)', elp:'~ $100,000', elpN:100000},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 1801F', seg:'DC / Enterprise', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 2x100GE QSFP28 + 12x25GE SFP28 + 8x10GE RJ45 + 2x 960GB SSD onboard', elp:'~ $74,898', elpN:74898},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 2601F', seg:'DC / Carrier', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x100GE QSFP28/40GE + 16x25GE SFP28 + 16x10GE SFP+ + 2x 960GB SSD onboard', elp:'~ $98,519', elpN:98519},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3001F', seg:'Carrier grade', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 6x100GE QSFP28/40GE + 18x10GE RJ45 + 2x 960GB SSD onboard', elp:'~ $143,717', elpN:143717},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3201F', seg:'Carrier grade', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x400GE QSFP-DD + 12x50GE SFP28 + 4x25GE SFP28 + 2x 960GB SSD onboard', elp:'~ $189,189', elpN:189189},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3501F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 6x100GE QSFP28/40GE + 32x25GE SFP28 + 2x 1.92TB SSD onboard', elp:'~ $305,613', elpN:305613},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 3701F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 4x400GE QSFP-DD + 4x25GE SFP28 ULL + 20x50GE SFP56 + 2x 1.92TB SSD onboard', elp:'~ $325,988', elpN:325988},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 4201F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8x100GE QSFP28/40GE + 18x25GE SFP28 + 2x 1.92TB SSD onboard', elp:'~ $348,902', elpN:348902},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 4401F', seg:'DC core', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 12x100GE QSFP28/40GE + 20x25GE SFP28 + 2x 1.92TB SSD onboard', elp:'~ $446,071', elpN:446071},
  {vendor:'Fortinet',color:'#EE3124',model:'FortiGate 4801F', seg:'Hyperscale DC', spec:'FW {fw} · NGFW {ngfw} · IPsec {vpn} · 8x400GE + 12x50GE SFP56 + 2x 1.92TB SSD onboard', elp:'~ $480,942', elpN:480942},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX 320',           seg:'SOHO / Sucursal',         spec:'FW {fw} · 8 GE · SD-WAN, UTM, routing',                     elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX 345',           seg:'Sucursal mediana',        spec:'FW {fw} · 16 GE + 4 MPIM · NGFW, SD-WAN, IPsec',            elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX 1500',          seg:'Sucursal grande',         spec:'FW {fw} · 16 GE + 4x10GE SFP+ · NGFW, campus edge',         elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX 4100',          seg:'DC Edge',                 spec:'FW {fw} · 8x10GE + 2x40GE · NGFW, IPsec concentrador',     elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX 4200',          seg:'DC Edge grande',          spec:'FW {fw} · 16x10GE + 4x40GE · NGFW, seguridad DC',          elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper MX204',             seg:'PE compacto / Edge',      spec:'400 Gbps · 4x100GE + 8x10GE · 1U · edge, peering, DCI',       elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper MX304',             seg:'Edge / Agregación',       spec:'4.8 Tbps · 3 ranuras MIC (48x100GE / 12x400GE) · 2U · MPLS PE, broadband', elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper MX480',             seg:'Core / Edge',             spec:'7.5 Tbps · 6 MPC slots · core IP, LSR, peering, BNG',          elp:'Consultar', elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper MX960',             seg:'Core grande',             spec:'12 Tbps · 11 MPC slots · ISP peering, backbone',               elp:'Consultar', elpN:0},
  // HPE Aruba Networking — SKU de hardware reales (buy.hpe.com), sin precio de lista
  // verificado (ver server/seed/legacyData/aruba.js). Filas generadas desde MODELS de
  // ese archivo, para que el cotizador no sea un segundo listado que se desincronice.
  // elp/elpN de las 15 filas de abajo: List Price de HPE (2026-09-10), extraido de un export
  // de lista de precios de un distribuidor autorizado — sin su % de descuento negociado, que
  // es la parte confidencial de ese documento (ver public/datasheets/aruba-lista-precios-hpe.csv
  // y la cabecera de DATASHEETS.priceList en aruba.js). No es precio neto ni cotizacion firme.
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-XS',                 seg:'Sucursal peq / Oficina remota', spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU JM962A',  elp:'~ $2,752', elpN:2752},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-S',                  seg:'Sucursal grande / Oficina remota', spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU S3N73A',  elp:'~ $13,479',elpN:13479},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-M',                  seg:'Hub / Sucursal grande',         spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU JZ872A',  elp:'~ $21,323',elpN:21323},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-L',                  seg:'Datacenter / Hub grande',       spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU JZ878A',  elp:'~ $34,592',elpN:34592},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-XL',                 seg:'Datacenter / Head-end de fabric', spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU S0B67A',  elp:'~ $46,664',elpN:46664},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-V',                  seg:'Virtual / Cloud (VMware, KVM, Hyper-V, AWS, Azure)', spec:'EdgeConnect SD-WAN · WAN según licencia y vCPU',  elp:'Consultar',elpN:0},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-10104',              seg:'Sucursal peq / oficina en casa', spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU R9D72A',  elp:'~ $1,546', elpN:1546},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-10106',              seg:'Sucursal pequeña',              spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU S0E22A',  elp:'~ $4,318', elpN:4318},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-10108',              seg:'Sucursal mediana',              spec:'EdgeConnect SD-WAN · WAN {wanMin} - {wanMax} · SKU S0E23A',  elp:'~ $5,588', elpN:5588},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba EC-10150',              seg:'Datacenter / Hub grande',       spec:'EdgeConnect SD-WAN · WAN hasta {wanMax} · SKU S2N65A',  elp:'~ $47,304',elpN:47304},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba Gateway 9004',          seg:'Sucursal peq',                  spec:'Serie 9000 · FW {fw} · 2.048 clientes · 128 APs (AOS 10) · SKU R1B20A',  elp:'~ $2,505', elpN:2505},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba Gateway 9004-LTE',      seg:'Sucursal peq + LTE',            spec:'Serie 9000 · FW {fw} · 2.048 clientes · 128 APs (AOS 10) · SKU R3V91A',  elp:'~ $3,247', elpN:3247},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba Gateway 9012',          seg:'Sucursal med / gde',            spec:'Serie 9000 · FW {fw} · 2.048 clientes · 256 APs (AOS 10) · SKU R1B31A',  elp:'~ $4,441', elpN:4441},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba Gateway 9106',          seg:'Sucursal gde / Campus peq',     spec:'Serie 9100 Hybrid · FW {fw} · 8.000 clientes · 2.000 APs · SKU S5H02A',  elp:'~ $9,228', elpN:9228},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba Gateway 9114',          seg:'Campus peq / Sucursal grande',  spec:'Serie 9100 Hybrid · FW {fw} · 10.000 clientes · 4.000 APs · SKU R9M45A',  elp:'~ $19,944',elpN:19944},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba Gateway 9240',          seg:'Campus / Hub regional',         spec:'Serie 9200 · FW {fw} · 32.000 clientes · 4.000 APs sin licencia (AOS 10) · SKU R7H95A',  elp:'~ $37,614',elpN:37614},
  // Serie 7000/7200 (2026-09-13): la unidad NUEVA no esta en la lista del distribuidor;
  // lo que tiene List Price es la unidad remanufacturada HPE (sufijo AR). Se cotiza esa y
  // se declara "(Reman)" en la fila — ver aruba.js, skus de cada modelo. 7024 y 7240XM no
  // tienen ni una ni otra en la lista: siguen en Consultar.
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7005',                  seg:'Sucursal peq (fanless)',        spec:'Serie 7000 · FW {fw} · 1.024 clientes · 16 APs · SKU JW633AR (Reman)',  elp:'~ $1,567', elpN:1567},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7008',                  seg:'Sucursal peq + PoE',            spec:'Serie 7000 · FW {fw} · 1.024 clientes · 16 APs · SKU JX927AR (Reman)',  elp:'~ $2,718', elpN:2718},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7010',                  seg:'Sucursal med',                  spec:'Serie 7000 · FW {fw} · 2.048 clientes · 32 APs · SKU JW678AR (Reman)',  elp:'~ $4,185', elpN:4185},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7024',                  seg:'Sucursal med · acceso unificado 24p', spec:'Serie 7000 · FW {fw} · 2.048 clientes · 32 APs',  elp:'Consultar',elpN:0},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7030',                  seg:'Sucursal gde',                  spec:'Serie 7000 · FW {fw} · 4.096 clientes · 64 APs · SKU JW686AR (Reman)',  elp:'~ $7,326', elpN:7326},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7205',                  seg:'Campus med',                    spec:'Serie 7200 · FW {fw} · 8.192 clientes · 256 APs · SKU JW735AR (Reman)',  elp:'~ $13,609',elpN:13609},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7210',                  seg:'Campus gde',                    spec:'Serie 7200 · FW {fw} · 16.384 clientes · 512 APs · SKU JW743AR (Reman)',  elp:'~ $17,798',elpN:17798},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7220',                  seg:'Campus grande / alta densidad', spec:'Serie 7200 · FW {fw} · 24.576 clientes · 1.024 APs · SKU JW751AR (Reman)',  elp:'~ $26,699',elpN:26699},
  {vendor:'Aruba',   color:'#01A982',model:'Aruba 7240XM',                seg:'Campus máxima escala',          spec:'Serie 7200 · FW {fw} · 32.768 clientes · 2.048 APs',  elp:'Consultar',elpN:0},
  // Ampliacion Juniper y Nokia (ago-2026), tomada de datasheets oficiales — ver la cabecera
  // de cada bloque en legacyData/indexPR.js para las URLs. Las cifras tecnicas estan
  // verificadas; el PRECIO NO: no hay lista de precios de estos dos fabricantes en el
  // material disponible, asi que van como 'Consultar' con elpN:0 y el BOM las cuenta como
  // sin cotizar, igual que Aruba. Inventar un precio plausible es el fallo que este
  // catalogo ya cometio una vez.
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX300',              seg:'SOHO / Teletrabajo',      spec:'FW {fw} · IPsec {vpnImix} · 8 GE',                           elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX340',              seg:'Sucursal mediana',        spec:'FW {fw} · IPsec {vpnImix} · 16 GE + 4 MPIM',               elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX380',              seg:'Sucursal grande / PoE',   spec:'FW {fw} · IPsec {vpnImix} · 16x1GE PoE+ + 4x10GE',          elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX1600',             seg:'Campus / DC empresarial', spec:'FW {fw} · 25GE · MACsec a velocidad de línea · 1U',        elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX2300',             seg:'Campus grande / DC',      spec:'FW {fw} · 100GE · MACsec a velocidad de línea · 1U',       elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX4300',             seg:'DC Edge',                 spec:'FW {fw} · 100GE · MACsec a velocidad de línea · 1U',       elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SRX4700',            seg:'Cloud / Service Provider', spec:'FW {fw} · 400GE · MACsec a velocidad de línea · 1U',      elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SSR120',              seg:'Sucursal pequeña SD-WAN', spec:'{cap} sin cifrar · HMAC {capHmac} · SD-WAN sin túneles · gestión Mist',                elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SSR130',              seg:'Sucursal mediana SD-WAN', spec:'{cap} sin cifrar · HMAC {capHmac} · SD-WAN sin túneles · gestión Mist',                  elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SSR1200',             seg:'Sucursal gde / DC peq',   spec:'{cap} sin cifrar · HMAC {capHmac} · SD-WAN sin túneles · hub de sucursales',            elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SSR1300',             seg:'DC / Campus mediano',     spec:'{cap} sin cifrar · HMAC {capHmac} · SD-WAN sin túneles · concentrador',                 elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SSR1400',             seg:'DC / Campus grande',      spec:'{cap} sin cifrar · HMAC {capHmac} · SD-WAN sin túneles · hub regional',                 elp:'Consultar',elpN:0},
  {vendor:'Juniper', color:'#84B135',model:'Juniper SSR1500',             seg:'DC / Campus extra grande', spec:'{cap} sin cifrar · HMAC {capHmac} · SD-WAN sin túneles · hub nacional',                elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7220 IXR-D1',           seg:'Acceso / Gestión DC',     spec:'{cap} · 48x1GE RJ45 + 4x SFP+ · SR Linux · 1U',             elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7220 IXR-D2L',          seg:'Leaf datacenter',         spec:'{cap} · 48x25GE + 8x100GE + 2x10GE · SR Linux · 1U',         elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7220 IXR-D3L',          seg:'Leaf / Spine compacto',   spec:'{cap} · 32x100GE QSFP28 + 2x SFP+ · SR Linux · 1U',        elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7220 IXR-D5',           seg:'Spine datacenter 400G',   spec:'{cap} · 32x400GE QSFP-DD + 2x SFP+ · SR Linux · 1U',      elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7250 IXR-e2',           seg:'Cell site / Acceso',      spec:'{cap} · GE/10GE/25GE · SR-MPLS, SRv6, EVPN',               elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7250 IXR-X1b',          seg:'Agregación / Edge',       spec:'{cap} · 24x100GE + 12x400GE · SR Linux · 1U',              elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7250 IXR-X3b',          seg:'Spine / Core DC',         spec:'{cap} · 36x400GE QSFP-DD · SR Linux · 1U',                elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7250 IXR-R6dl',         seg:'Agregación modular',      spec:'{cap} · 6 slots · 4x400GE · interfaces TDM heredadas · 7U', elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7750 SR-1x-48D',        seg:'PE / Edge alta densidad', spec:'{cap} · 48x400GE QSFP-DD o 192x100GE · 2U',                  elp:'Consultar',elpN:0},
  {vendor:'Nokia',  color:'#124191', model:'Nokia 7750 SR-1x-92S',        seg:'PE / Edge multiservicio', spec:'{cap} · 12x400GE + 80x100GE SFP-DD · 2U',                    elp:'Consultar',elpN:0},
  // MikroTik. Las cifras ({fwd}, {ipsec}) salen de MODELS en legacyData/mikrotik.js, que las
  // deriva de la matriz de pruebas de cada ficha oficial; el precio es el «Suggested price» de
  // la misma ficha (2026-10-13). Un equipo cuya ficha no publica IPsec lo dice en vez de
  // dejar un hueco sin cifra.
  {vendor:'MikroTik',color:'#C8102E',model:'hEX lite RB750r2', seg:'Hogar / Básico', spec:'{fwd} FWD · sin IPsec publicado · 5x Fast Ethernet · línea anterior', elp:'~ $39.95', elpN:39.95},
  {vendor:'MikroTik',color:'#C8102E',model:'hEX PoE lite RB750UPr2', seg:'Hogar / Básico + PoE-out', spec:'{fwd} FWD · sin IPsec publicado · 5x Fast Ethernet · PoE-out pasivo en ether2-ether5 (2 A en total)', elp:'~ $59.95', elpN:59.95},
  {vendor:'MikroTik',color:'#C8102E',model:'hEX RB750Gr3', seg:'SOHO / Home', spec:'{fwd} FWD · IPsec {ipsec} · 5x GE · línea anterior', elp:'~ $59.95', elpN:59.95},
  {vendor:'MikroTik',color:'#C8102E',model:'hEX E50UG', seg:'SOHO / Home (hEX refresh)', spec:'{fwd} FWD · IPsec {ipsec} · 5x GE', elp:'~ $59.95', elpN:59.95},
  {vendor:'MikroTik',color:'#C8102E',model:'hEX S RB760iGS', seg:'SOHO + SFP', spec:'{fwd} FWD · IPsec {ipsec} · 5x GE + 1x SFP · PoE-out pasivo en ether5 (0,5 A)', elp:'~ $79', elpN:79},
  {vendor:'MikroTik',color:'#C8102E',model:'hEX S E60iUGS', seg:'SOHO + SFP 2,5G (hEX S 2025)', spec:'{fwd} FWD · IPsec {ipsec} · 5x GE + 1x SFP (admite 2,5G) · PoE-out pasivo en ether5 (0,5 A)', elp:'~ $69', elpN:69},
  {vendor:'MikroTik',color:'#C8102E',model:'hEX PoE RB960PGS', seg:'SOHO + PoE-out 802.3af/at', spec:'{fwd} FWD · sin IPsec publicado · 5x GE + 1x SFP · PoE-out 802.3af/at en ether2-ether5 (2 A en total)', elp:'~ $89', elpN:89},
  {vendor:'MikroTik',color:'#C8102E',model:'PowerBox Pro RB960PGS-PB', seg:'Exterior + PoE-out 802.3af/at', spec:'{fwd} FWD · sin IPsec publicado · 5x GE + 1x SFP · PoE-out 802.3af/at en ether2-ether5 (2 A en total) · caja de exterior', elp:'~ $109', elpN:109},
  {vendor:'MikroTik',color:'#C8102E',model:'L009UiGS-2HaxD', seg:'Sucursal pequeña + Wi-Fi 6', spec:'{fwd} FWD · sin IPsec publicado · 8x GE + 1x SFP (admite 2,5G) · Wi-Fi 6 a 2,4 GHz (AX600) · PoE-out pasivo en ether8 (1 A)', elp:'~ $129', elpN:129},
  {vendor:'MikroTik',color:'#C8102E',model:'L009UiGS-RM', seg:'Sucursal pequeña rackmount', spec:'{fwd} FWD · sin IPsec publicado · 8x GE + 1x SFP (admite 2,5G) · PoE-out pasivo en ether8 (1 A) · rack', elp:'~ $119', elpN:119},
  {vendor:'MikroTik',color:'#C8102E',model:'RB4011iGS+RM', seg:'Sucursal pequeña rackmount', spec:'{fwd} FWD · IPsec {ipsec} · 10x GE + 1x SFP+ · PoE-out pasivo en ether10 (0,6 A) · rack 1U', elp:'~ $219', elpN:219},
  {vendor:'MikroTik',color:'#C8102E',model:'RB1100AHx4', seg:'Sucursal rackmount 13 GE', spec:'{fwd} FWD · IPsec {ipsec} · 13x GE · rack 1U', elp:'~ $329', elpN:329},
  {vendor:'MikroTik',color:'#C8102E',model:'RB5009UG+S+IN', seg:'Sucursal mediana', spec:'{fwd} FWD · IPsec {ipsec} · 7x GE + 1x 2.5G + 1x SFP+', elp:'~ $219', elpN:219},
  {vendor:'MikroTik',color:'#C8102E',model:'RB5009UPr+S+IN', seg:'Sucursal mediana + PoE-out', spec:'{fwd} FWD · IPsec {ipsec} · 7x GE + 1x 2.5G (PoE-out 802.3af/at en los 8) + 1x SFP+', elp:'~ $299', elpN:299},
  {vendor:'MikroTik',color:'#C8102E',model:'RB5009UPr+S+OUT', seg:'Sucursal mediana exterior (IP66) + PoE-out', spec:'{fwd} FWD · IPsec {ipsec} · 7x GE + 1x 2.5G (PoE-out 802.3af/at en los 8) + 1x SFP+ · exterior IP66', elp:'~ $319', elpN:319},
  {vendor:'MikroTik',color:'#C8102E',model:'CCR2004-16G-2S+', seg:'Hub campus', spec:'{fwd} FWD · IPsec {ipsec} · 16x GE + 2x SFP+ · 2 ranuras de fuente', elp:'~ $465', elpN:465},
  {vendor:'MikroTik',color:'#C8102E',model:'CCR2004-16G-2S+PC', seg:'Hub campus sin ventiladores', spec:'{fwd} FWD · IPsec {ipsec} · 16x GE + 2x SFP+ · refrigeración pasiva', elp:'~ $465', elpN:465},
  {vendor:'MikroTik',color:'#C8102E',model:'CCR2004-1G-12S+2XS', seg:'Sucursal grande / Agregación', spec:'{fwd} FWD · IPsec {ipsec} · 1x GE + 12x SFP+ + 2x SFP28 (25G)', elp:'~ $595', elpN:595},
  {vendor:'MikroTik',color:'#C8102E',model:'CCR2116-12G-4S+', seg:'Hub regional / DC Edge', spec:'{fwd} FWD · IPsec {ipsec} · 13x GE + 4x SFP+ · 2 ranuras de fuente', elp:'~ $995', elpN:995},
  {vendor:'MikroTik',color:'#C8102E',model:'CCR2216-1G-12XS-2XQ', seg:'Core WAN / ISP', spec:'{fwd} FWD · IPsec {ipsec} · 1x GE + 12x SFP28 (25G) + 2x QSFP28 (100G) · 2 ranuras de fuente', elp:'~ $2,795', elpN:2795},
  {vendor:'MikroTik',color:'#C8102E',model:'CHR P1', seg:'Virtual — licencia perpetua 1 Gbps', spec:'RouterOS CHR · tope de licencia {fwd} por interfaz · licencia perpetua', elp:'~ $45', elpN:45},
  {vendor:'MikroTik',color:'#C8102E',model:'CHR P10', seg:'Virtual — licencia perpetua 10 Gbps', spec:'RouterOS CHR · tope de licencia {fwd} por interfaz · licencia perpetua', elp:'~ $95', elpN:95},
  {vendor:'MikroTik',color:'#C8102E',model:'CHR P-Unlimited', seg:'Virtual — sin límite de throughput', spec:'RouterOS CHR · sin tope de throughput · licencia perpetua', elp:'~ $250', elpN:250},
];
