# Traspaso: juniper-ipsec-imix-cps

- **Tema:** Juniper SRX dimensiona IPsec con la cifra IMIX y suma el eje de conexiones por segundo; un dato que falta ya no pasa en silencio; motor 1.1.0
- **Rama:** claude/juniper-ipsec-imix-cps
- **Cuenta:** (no consta)
- **Estado:** en revisión (PR abierto; fusionar espera el sí del dueño)
- **Actualizado:** 2026-12-14 21:30
- **Archivos que toca:** public/js/juniper-motor.js, public/js/dimensionador-juniper-srx.js, public/dimensionador-juniper-srx.html, test/juniper-ipsec-imix-cps.test.js, test/juniper-motor.test.js, test/juniper-motor-orden.test.js, scripts/contrastes/juniper.js, scripts/equivalencias/juniper-orden.js
- **Siguiente paso:** esperar CI y el sí del dueño para fusionar; al fusionar, entrega en docs/entregas, RELEVO/PENDIENTES y borrar este traspaso

## Encargo del dueño

«Ahora avanza con la mejora de los dimensionadores de todos los fabricantes de presale utiliza los Skills e investiga en la web oficial de cada fabricante mejoras en el dimensionamiento como un arquitecto senior» (2026-12-14). Aquí, Juniper SRX. Fusionar y desplegar espera su sí.

## Hecho

- Motor Juniper 1.1.0: IPsec con `vpnImix`; con IPS o Threat Prevention y túnel, se exige también `vpnImix`; eje de conexiones por segundo (sesiones / vida media, 30 s por defecto, campo `vidaSes`); un eje pedido sin dato aparta (`sinDatoEje`). Página: capa IPsec `vpnImix`, medidores, porqué, resumen y ficha con las dos cifras IPsec; perfiles viejos con `capaSeg: vpn` se leen como `vpnImix`.

## Falta

- CI verde y el sí del dueño para fusionar.
- Aparte (otro tema): el portal y la calculadora siguen usando `vpn` para IPsec de Juniper (test/servidor-produccion.test.js, mapa `ipsec`).

## Decisiones y hallazgos

- La medición de equivalencias vigila `juniper-orden` (por public/js/juniper-motor.js, public/js/dimensionador-juniper-srx.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- Medido el 2026-12-15 en la página (13 caudales, 30 % de margen): con solo IPsec, 8 de 13 recomendaban un equipo cuya cifra IMIX no llega (100 Mbps: SRX300, 116 Mbps IMIX frente a 130 pedidos); con IPS o Threat Prevention más túnel, 3 de 26.
- `juniper-orden`: se añaden casos con la capa IPsec IMIX, el túnel con IPS o Threat Prevention y una vida de sesión de 1 s; 26 de 2.925 casos cambian, todos en esos casos nuevos (la base no conoce `ipsec` ni `vidaSesionS`). El contraste de la página «IPsec de 2 Gbps» pasa del SRX380 al SRX1600.
- Las fichas de los 12 SRX traen `vpnImix`, `sess` y `cps`: la regla de «sin dato aparta» no aparta hoy a ninguno.

## Verificación

- `node --test test/*.test.js` en el contenedor: sin fallos nuevos (los que fallan necesitan dependencias sin instalar). Lint, pantallas y visibles los corre CI.
