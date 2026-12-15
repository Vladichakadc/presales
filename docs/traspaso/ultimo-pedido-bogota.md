# Traspaso: ultimo-pedido-bogota

- **Tema:** El último día de pedido de un fin de venta anunciado vence al terminar ese día en Bogotá, no a las 00:00 UTC (19:00 del día anterior en Bogotá); mismo criterio en ficha, motores, BOM, comparador, portal y caché
- **Rama:** claude/ultimo-pedido-bogota
- **Cuenta:** (no consta)
- **Estado:** reservado
- **Actualizado:** 2026-12-15 06:55
- **Archivos que toca:** public/js/ficha.js, public/js/cisco-motor.js, public/js/bom.js, public/js/comparador.js, server/services/catalogProjection.js, server/services/cacheRespuestas.js, scripts/catalogo-check.js, test/ultimo-pedido-bogota.test.js
- **Siguiente paso:** implementar y abrir el PR; fusionar espera el sí del dueño

## Encargo del dueño

<Las palabras del dueño, literales, y lo que se entendió de ellas.>

## Hecho

- <Lo terminado, con el commit que lo contiene.>

## Falta

- <Lo pendiente de este tema, en orden.>

## Decisiones y hallazgos

- Reservado pasando por alto los archivos de claude/cisco-fin-venta-anunciado, claude/juniper-ipsec-imix-cps (`--aunque`): rama parada cuyo tema ya está en main.
- La medición de equivalencias vigila `cisco-bom` (por public/js/cisco-motor.js), `cisco-orden` (por public/js/cisco-motor.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- <Lo decidido y su porqué; lo medido; lo que no funcionó, para no repetirlo.>

## Verificación

- <Qué se corrió (`npm run verificar`, `auditar`, `pantallas`…) y con qué resultado.>
