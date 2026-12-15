# Traspaso: cisco-fin-venta-anunciado

- **Tema:** Cisco no recomienda un equipo con fin de venta anunciado mientras un vigente sin anuncio cumple (como Fortinet 7.5.0); motor 1.1.0
- **Rama:** claude/cisco-fin-venta-anunciado
- **Cuenta:** (no consta)
- **Estado:** en revisión (PR abierto; fusionar espera el sí del dueño)
- **Actualizado:** 2026-12-14 21:30
- **Archivos que toca:** public/js/cisco-motor.js, public/js/dimensionador-cisco-catalyst8k.js, test/cisco-fin-venta-anunciado.test.js, scripts/contrastes/cisco.js
- **Siguiente paso:** esperar CI y el sí del dueño para fusionar; al fusionar, entrega en docs/entregas, RELEVO/PENDIENTES y borrar este traspaso

## Encargo del dueño

«Ahora avanza con la mejora de los dimensionadores de todos los fabricantes de presale utiliza los Skills e investiga en la web oficial de cada fabricante mejoras en el dimensionamiento como un arquitecto senior» (2026-12-14). Se entendió: revisar cada motor contra las guías oficiales y corregir lo que propone mal; aquí, Cisco. Fusionar y desplegar espera su sí.

## Hecho

- Motor Cisco 1.1.0: el recomendado prefiere un vigente sin fin de venta anunciado; el anunciado solo sale si nada más cumple. Aviso por equipo (último pedido y sucesor del boletín) y `finVentaEvitado` en la evaluación, que la página explica en «avisosMotor». Prueba `test/cisco-fin-venta-anunciado.test.js`.

## Falta

- CI verde y el sí del dueño para fusionar.

## Decisiones y hallazgos

- La medición de equivalencias vigila `cisco-bom` (por public/js/cisco-motor.js), `cisco-orden` (por public/js/cisco-motor.js, public/js/dimensionador-cisco-catalyst8k.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- Medido el 2026-12-15 con los escenarios del contrato: 14 de 60 recomendaban un Catalyst 8200/8300/8500 con boletín de fin de venta mientras un Secure Router G2 sin anuncio cumplía; tras el cambio, 0. La regla va en el motor de Cisco y no en `FICHA.recomendar` para no mover a los demás fabricantes sin medir (en Juniper, Huawei, MikroTik, Nokia y Aruba se midieron 0 casos).
- Revisión de código: un legacy o un EoL (rango distinto de 0) ya no gana a un vigente anunciado (`sinAnuncio` exige rango 0); el recuadro «Se propone…» solo se ve mientras la ficha enseña el recomendado, y se repinta con la elección de la ficha actual.
- Contraste Cisco: 4 de 12 escenarios cambian de recomendado (Catalyst anunciado → Secure Router G2 vigente); medido con una réplica en Node que reproduce exacto los 8 que no cambian. Pantallas de CI lo confirma en Chromium.
- `cisco-orden`: 148 de 1.080 casos cambian de recomendado, todos de un anunciado a un vigente sin anuncio; el orden de candidatos no cambia. `cisco-bom`: 0 diferencias.

## Verificación

- `node --test test/*.test.js` en el contenedor: sin fallos nuevos (los que fallan necesitan dependencias sin instalar: `npm ci` no se corrió). Lint y pantallas los corre CI.
