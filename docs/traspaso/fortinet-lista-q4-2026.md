# Traspaso: fortinet-lista-q4-2026

- **Tema:** Precios, referencias y fin de venta de Fortinet desde la 2026Q4 Mid Price list (07-dic-2026), a pedido del dueño
- **Rama:** claude/fortinet-lista-q4-2026
- **Cuenta:** (no consta)
- **Estado:** PR #211 abierto; espera el sí del dueño para fusionar
- **Actualizado:** 2026-12-14 14:10
- **Archivos que toca:** public/dimensionador-fortinet-fortigate.html, public/js/dimensionador-fortinet-fortigate.js, public/js/fortinet-reglas.js, server/seed/legacyData/cotizadorCatalog.js, server/seed/legacyData/fortinet.js, server/seed/legacyData/fortinetSkus.js, server/seed/legacyData/fuentes.js, server/seed/seedCatalog.js, server/services/referencias.js, test/catalogo-fortinet-lista.test.js, test/fortinet-bgp.test.js, test/fortinet-fin-de-venta-fechas.test.js, test/fortinet-ha-licencia.test.js, test/fortinet-precios.test.js, test/fortinet-reglas.test.js, test/fortinet-wifi-celular.test.js
- **Siguiente paso:** con el sí del dueño, rebase sobre main, `npm run verificar`, borrar este traspaso, actualizar RELEVO.md/PENDIENTES.md/CLAUDE.md (la lista citada en CLAUDE.md) y fusionar

## Encargo del dueño

Ver docs/entregas/2026-12-14-pr-211.md.

## Hecho

- Precios, fin de venta, referencias y pruebas desde la Q4 Mid (commit 62236f3). Entrega en docs/entregas/2026-12-14-pr-211.md.

## Falta

- Fusionar cuando el dueño lo apruebe (pidió esperar su sí para producción).

## Decisiones y hallazgos

- Ver la sección Estado de la entrega.

## Verificación

- `npm run verificar` 1634/1634; `npm run auditar` marca unzipper vía exceljs, igual que en main.
