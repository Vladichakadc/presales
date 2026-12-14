# Traspaso: main-en-verde-pdfjs

- **Tema:** Volver pdfjs-dist a 5.4.296 (la del pdf-parse 2): la 5.7.284 del #213 trae GHSA-hq66-cqwq-w95j y deja main en rojo por npm run auditar
- **Rama:** claude/main-en-verde-pdfjs
- **Cuenta:** Claude (sesión de la app, para Vladisegunda)
- **Estado:** listo para fusionar
- **Actualizado:** 2026-12-14 16:50
- **Archivos que toca:** package.json, package-lock.json, .github/dependabot.yml, test/pdfjs-version.test.js
- **Siguiente paso:** Con el sí del dueño a producción: commit de cierre (entrega docs/entregas/2026-12-14-pr-216.md, RELEVO.md, PENDIENTES.md si toca, borrar este traspaso), CI en verde, fusionar y confirmar el despliegue en Railway

## Encargo del dueño

«Arréglalos» (2026-12-14), sobre los fallos de `verificar` en main tras las actualizaciones de
Dependabot #210 y #213. Se entendió: dejar main en verde para que el próximo cambio se despliegue.
Fusionar y publicar espera un sí aparte del dueño.

## Hecho

- `pdfjs-dist` de 5.7.284 a 5.4.296, exacta, como antes del #213 (package.json y package-lock.json).
- `.github/dependabot.yml`: Dependabot deja de subir `pdfjs-dist`.
- `test/pdfjs-version.test.js`: pdfjs-dist igual a la que fija pdf-parse, y una sola copia en el lock.

## Falta

- El cierre de la entrega, al fusionar.

## Decisiones y hallazgos

- Lo que frenaba `verificar` en main no era el lint (13 avisos, 0 errores, los mismos de antes) sino
  `npm run auditar`: GHSA-hq66-cqwq-w95j (alto) afecta a pdfjs-dist >=5.6.83 <6.2.108, y el #213
  la subió a 5.7.284. La 5.4.296 queda fuera del rango.
- El #210 (@anthropic-ai/sdk 1.20.0, helmet 8.3.1) pasó su `verificar`; no se toca. axe-core 4.14.1
  del #213 tampoco.
- Se vuelve a 5.4.296 y no se sube a la 6: `scripts/contrastar-matrix.js` usa el mismo pdf.js que
  pdf-parse 2 (que fija 5.4.296) porque sus umbrales se midieron con esa versión. Subir a la 6 es un
  cambio mayor, a mano, junto con pdf-parse.
- Queda el aviso informativo de glob (moderado, vía exceljs), que no frena.

## Verificación

- `npm run lint`: 0 errores, 13 avisos (los de antes).
- `npm test`: 1637/1637.
- `npm run auditar`: 0 que frenan.
- Arranque con NODE_ENV=production: línea [seed] y /salud {"ok":true,"fabricantes":7,"modelos":329}.
- La prueba nueva falla con el package.json y el lock de main (las dos comprobaciones).
