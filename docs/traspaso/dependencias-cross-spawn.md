# Traspaso: dependencias-cross-spawn

- **Tema:** dependencias-cross-spawn
- **Rama:** claude/dependencias-cross-spawn
- **Cuenta:** (no consta)
- **Estado:** PR abierto; espera la decisión del dueño sobre unzipper y su sí para fusionar
- **Actualizado:** 2026-12-14 14:35
- **Archivos que toca:** package-lock.json
- **Siguiente paso:** cuando el dueño decida lo de unzipper (override a 0.12.5 o excepción con caducidad), sumarlo aquí, verificar y fusionar con su sí; después, fusionar el #211

## Encargo del dueño

«Arreglar primero» (2026-12-14), al elegir arreglar las librerías antes de publicar el #211, cuyo `verificar` frena `npm run auditar` con cuatro avisos que también tiene `main`.

## Hecho

- `npm audit fix --package-lock-only`: cross-spawn 7.0.6 → 7.1.2 y minimatch → 11.0.13, ambos por eslint (dependencia de desarrollo); eslint queda en 10.17.0 dentro del `^10.14.0` de `package.json`. Solo cambia `package-lock.json` (commit 2eab16a).

## Falta

- unzipper (GHSA-2756-j7rr-9464, ALTO): decide el dueño.

## Decisiones y hallazgos

- unzipper llega por exceljs 4.4.0 (`unzipper ^0.10.11`); el arreglo está en unzipper 0.12.5. npm solo propone exceljs 1.7.0, una versión de 2019: no sirve.
- El servidor no usa exceljs para leer: `server.js` solo sirve `exceljs/dist/exceljs.min.js` al navegador, que escribe el Excel del BOM. unzipper solo lo usa el lector en streaming de exceljs (`stream/xlsx/workbook-reader.js`), que la app no llama.
- Probado aparte: con `"overrides": { "unzipper": "^0.12.5" }` `auditar` queda sin avisos que frenen, el lector en streaming de exceljs lee la 2026Q4 Mid Price list entera (35 hojas, 42.756 filas) y las pruebas pasan.
- PR #209 de Dependabot también sube eslint en `package-lock.json`: al fusionar uno, el otro necesita rehacer su lock.

## Verificación

- `npm test`: 1634/1634. `npm run lint`: 13 avisos, los mismos que `main`. `npm run auditar`: queda 1 aviso que frena (unzipper).
