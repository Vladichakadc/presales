# Traspaso: fortinet-mejoras-auditoria

- **Tema:** Mejoras 1 a 6 de la auditoria del dimensionador de Fortinet del 2026-12-14
- **Rama:** claude/fortinet-mejoras-auditoria
- **Cuenta:** (no consta)
- **Estado:** en revision (PR abierto; la 5, 1200G/1201G, va aparte)
- **Actualizado:** 2026-12-14 18:55
- **Archivos que toca:** public/js/fortinet-motor.js, server/seed/legacyData/fortinet.js, server/seed/legacyData/fortinetSkus.js, scripts/importar-skus-fortinet.js, public/js/dimensionador-fortinet-fortigate.js, public/dimensionador-fortinet-fortigate.html, test/fortinet-*.test.js, test/importar-skus-fortinet.test.js, CLAUDE.md
- **Siguiente paso:** el dueño revisa el PR; fusionar y publicar esperan su si

## Encargo del dueño

«Realiza una auditoría para mejorar el dimensionador de Fortinet» y, leído el informe, «Si avanza con
las 6 mejoras»: las mejoras 1 a 6 de la tabla del informe (la 7 queda fuera). Fusionar y publicar en
produccion esperan su si.

## Hecho

- 1 · Precio: entre los que cumplen, uno mas barato de lista con la misma holgura o mas gana (`porPrecio`).
- 2 · Renovacion: el BOM sale del modelo de `serieInstalada` (`modeloInstalado`); el importador trae los
  servicios a 12 meses de 70F, 100F, 200F, 600F, 1000F y 1001F (ancla: nombre + codigo de licencias).
- 3 · Puertos de 19 modelos mas (y sus -1), de las fichas por serie. Sin puertos: 100F, 200F, 7081F, 7121F.
- 4 · `FIN_VENTA_ANUNCIADO` y orden por debajo de los vigentes; `porSegmento` explica la subida.
- 6 · `escala.sesionesPorUsuario` requerido con usuarios (bloquea la cotizacion); aviso `tp-con-ssl-sin-cifra`.

## Falta

- 5 · 1200G/1201G desde su ficha oficial por el transporte de Actions: PR aparte.

## Decisiones y hallazgos

- Los chasis (`modular`) no compiten por precio: el 7081F salia elegido.
- Las sesiones por usuario no paran el diseno (`NO_PARAN`): bloquean la cotizacion por dato requerido.
- La inspeccion SSL profunda eleva NGFW a TP, asi que tambien avisa de TP con SSL.
- Los precios de renovacion nuevos salen de la lista Q4 Mid (marcada confidencial), por el mismo camino
  que #211 y #214.

## Verificación

- `node --test test/*.test.js`: 1583 pasan; las 36 que fallan son las mismas que en `main` sin
  `node_modules` (paquetes no instalados en esta sesion). CI corre lint, e2e, pantallas y visibles.
- `npm run equivalencia -- scripts/equivalencias/fortinet-porque.js`: 1586 casos, 0 diferencias.
- Barrido branch/campus/dc x fw/ngfw/tp de 50 Mbps a 200 Gbps: 0 recomendaciones con un vigente mas
  barato de igual holgura.
