# Traspaso: ultimo-pedido-bogota

- **Tema:** El último día de pedido de un fin de venta anunciado vence al terminar ese día en Bogotá, no a las 00:00 UTC (19:00 del día anterior en Bogotá); mismo criterio en ficha, motores, BOM, comparador, portal y caché
- **Rama:** claude/ultimo-pedido-bogota
- **Cuenta:** (no consta)
- **Estado:** PR abierto, esperando el sí del dueño para fusionar
- **Actualizado:** 2026-12-15 07:30
- **Archivos que toca:** public/js/ficha.js, public/js/cisco-motor.js, public/js/bom.js, public/js/comparador.js, server/services/catalogProjection.js, server/services/cacheRespuestas.js, scripts/catalogo-check.js, test/ultimo-pedido-bogota.test.js, test/cache-respuestas.test.js
- **Siguiente paso:** fusionar cuando el dueño lo diga; al cerrar, entrega, PENDIENTES.md (cerrar «Último día de pedido en hora de Bogotá») y borrar este traspaso

## Encargo del dueño

«Arregla también la fecha» (2026-12-15). Es el pendiente que dejó la entrega de los PR #220 y #221: un
equipo con fin de venta anunciado salía como vencido desde las 7 p. m. de Bogotá del día anterior a su
último día de pedido, porque la fecha AAAA-MM-DD se leía como las 00:00 UTC.

## Hecho

- Un `lastOrder` vence cuando el día de Bogotá (UTC-5, sin horario de verano) es posterior: el último día
  entero aún se pide. Mismo criterio en `FICHA.eosVencido` (y nuevos `FICHA.diaBogota`,
  `FICHA.pedidoVencido`), el aviso de Cisco (`avisoFinVentaAnunciado`), el Excel (`BOM.cicloDelEquipo`),
  el comparador (que además marcaba vencido el propio último día con `<=`), el portal y el cotizador
  (`catalogProjection.fueraDeVenta`), la clave de la caché de respuestas (`diaBogota`, antes `diaUtc`)
  y el resumen de `catalogo-check`.
- `test/ultimo-pedido-bogota.test.js`: la víspera a las 19:30, el último día y su último minuto aún se
  piden; a las 00:00 del día siguiente vence; portal y Excel dicen lo mismo; ningún archivo vuelve a leer
  un `lastOrder` con `Date.parse` ni con el día UTC.
- `test/cache-respuestas.test.js` (b): mide a las 07:00 del último día (aún se ofrece) y a las 07:00 del
  día siguiente (ya no).

## Falta

- Fusionar con el sí del dueño y cerrar el tema.

## Decisiones y hallazgos

- Reservado pasando por alto los archivos de claude/cisco-fin-venta-anunciado, claude/juniper-ipsec-imix-cps (`--aunque`): rama parada cuyo tema ya está en main.
- La medición de equivalencias vigila `cisco-bom` (por public/js/cisco-motor.js), `cisco-orden` (por public/js/cisco-motor.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.
- Sin subir `VERSION_MOTOR`: la regla (fuera de venta pasado el último día de pedido) es la misma; solo
  se corrige el reloj con que se mide, y fuera de esas cinco horas nada cambia.
- Se quedan con el día UTC, a propósito, el nombre del Excel y la fecha de un perfil guardado: no deciden
  si un equipo se vende.

## Verificación

- `node --test test/ultimo-pedido-bogota.test.js`: 3 de 3 (con el código de main, 0 de 3).
- `node scripts/equivalencia.js --todos --base=origin/main`: cisco-bom 2610 casos y cisco-orden 1080
  casos, 0 diferencias.
- La suite completa necesita las dependencias (`npm ci`), que esta máquina no tiene: la corre el CI.
