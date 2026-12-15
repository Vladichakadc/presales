# Traspaso: juniper-ipsec-portal

- **Tema:** El portal, la calculadora, el comparador y el cotizador citan el IPsec IMIX de los SRX (vpnImix), la misma cifra con que dimensiona el motor Juniper 1.1.0
- **Rama:** claude/juniper-ipsec-portal
- **Cuenta:** (no consta)
- **Estado:** PR abierto, esperando el sí del dueño para fusionar
- **Actualizado:** 2026-12-15 07:01
- **Archivos que toca:** public/js/calculadora.js, public/js/comparador.js, public/js/index.js, server/services/cifrasCotizador.js, server/seed/legacyData/cotizadorCatalog.js, test/servidor-produccion.test.js, test/calculadora.test.js, test/juniper-ipsec-portal.test.js
- **Siguiente paso:** fusionar cuando el dueño lo diga; al cerrar, entrega, PENDIENTES.md (cerrar «IPsec de Juniper en el portal y la calculadora») y borrar este traspaso

## Encargo del dueño

«Sí, también IPsec» (2026-12-15), a la pregunta «¿Unifico también la cifra IPsec entre el portal y los
dimensionadores?». Se entendió: que el portal, la calculadora, el comparador y el cotizador citen, para
cada fabricante, la misma cifra IPsec con que dimensiona su dimensionador.

## Hecho

- Juniper era el único que no coincidía: desde el motor 1.1.0 (PR #221) el dimensionador usa `vpnImix`
  y el resto seguía con `vpn` (paquetes grandes). Ahora leen `vpnImix` la calculadora (perfil IPsec,
  rótulo «IPsec VPN (IMIX)»), el comparador (fila «IPsec VPN», con nota), la portada del portal (antes
  «—» para los SRX), el cotizador (SRX300, SRX340 y SRX380: «IPsec {vpnImix}») y su contraste
  (`CONTRASTE_COTIZADOR.juniper.campos.IPsec`). `CONTRASTE_PORTAL` compara también `vpnImix`.
- `test/juniper-ipsec-portal.test.js` fija las cinco lecturas y que el campo es `JuniperMotor.CAPA_IPSEC`.
- `test/calculadora.test.js` y el mapa de `test/servidor-produccion.test.js` leen `vpnImix`.

## Falta

- Fusionar con el sí del dueño y cerrar el tema.
- Pregunta abierta al dueño: MikroTik (ver abajo).

## Decisiones y hallazgos

- Reservado pasando por alto los archivos de claude/ultimo-pedido-bogota, claude/cisco-fin-venta-anunciado, claude/juniper-ipsec-imix-cps (`--aunque`): rama parada cuyo tema ya está en main.
- Revisado fabricante por fabricante: Huawei (`ipsec`, IMIX), Cisco (`ipsec`; los Secure Firewall, la
  misma cifra de su ficha, 5 Gbps en el 1210CE en portal y dimensionador) y Fortinet (`vpn`, 512 B)
  ya citan en el portal la cifra con que dimensiona su dimensionador. Aruba no dimensiona IPsec por caudal.
- MikroTik no se tocó: el portal cita la fila de 1400 B (`ipsec`) y el dimensionador deja elegir el
  tamaño de trama y arranca en 512 B (`TRAMA_DEFECTO`). Cuál cita el portal es una decisión del dueño.
- Sin subir `VERSION_MOTOR`: ningún motor cambia; cambian las pantallas que citan la cifra.

## Verificación

- `node --test test/juniper-ipsec-portal.test.js`: 5 de 5 (con el código de main, 0).
- Calculadora, comparador, contraste, cotizador y Juniper: 199 pruebas pasan; las que fallan aquí
  piden dependencias que esta máquina no tiene (`npm ci`), y las corre el CI.
- `node scripts/equivalencia.js --todos --base=origin/main`: ningún caso vigilado por estos archivos.
