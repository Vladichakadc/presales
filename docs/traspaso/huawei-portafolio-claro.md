# Traspaso: huawei-portafolio-claro

- **Tema:** Portafolio NetEngine AR de la diapositiva: alta de los modelos que faltan, con cifras de ficha oficial, y marca «Portafolio Claro» en los que la llevan
- **Rama:** claude/huawei-portafolio-claro
- **Cuenta:** Claude
- **Estado:** en revisión
- **Actualizado:** 2026-12-15 12:22
- **Archivos que toca:** server/seed/legacyData/huawei.js, server/seed/legacyData/fuentes.js, public/js/dimensionador-huawei-netengine.js, public/data/huawei-vistas-equipos.json, test/huawei-portafolio-claro.test.js, test/huawei-motor.test.js, test/fuentes-modelos.test.js, scripts/contrastes/huawei.js
- **Siguiente paso:** Esperar el sí del dueño para fusionar

## Encargo del dueño

«Valida si estos equipos de Huawei están en el dimensionador sino inclúyelos y los que tienen el logo de claro márcalos dentro de la característica» (2026-12-15, con la foto de la diapositiva «NetEngine AR Major Product Portfolio»). Se entendió: comparar cada caja de la diapositiva con el catálogo, dar de alta lo que falte con cifras de ficha oficial y marcar como «Portafolio Claro» los equipos que llevan el logo.

## Hecho

- 20 modelos nuevos: 13 AR610 (AR611W, AR611-LTE4EA, AR611W-LTE6EA, AR611E, AR611E-LTE4EA, AR611EW, AR617, AR617-LTE4EA, AR617VW, AR617VW-LTE4EA, AR617E-LTE4EA, AR617EVW, AR617EVW-LTE4EA), 3 AR650 (AR651W, AR651EW, AR657W), 3 AR5710-SE (S8T1XWE, S8TWDSE-LTE4EA, S8P1XDSE-2LTE4EA) y el industrial AR631I-LTE4EA, con su ficha ampliada.
- `claro:true` en 34 modelos; la página lo enseña como etiqueta en el catálogo y como fila «Portafolio Claro» en «Características del equipo».
- Registros de `fuentes.js` ampliados y uno nuevo para la ficha del AR631I-LTE4EA.

## Falta

- Recortar las figuras de los 20 modelos nuevos de sus fichas (declarados sin figura en `_procedencia`).
- Si aparece la ficha del AR631I-LTE4CN, darlo de alta.

## Decisiones y hallazgos

- Cifras: fichas AR610 R26C00 (tablas AR610 y AR610E), AR650 20250810-v3, AR5710-S R25C10 y AR631I-LTE4EA, leídas con Firecrawl (parser PDF) porque el proxy de este entorno da 403 a los dominios de Huawei.
- El AR631I-LTE4EA no publica reenvío, IPsec ni SD-WAN: `fwd`, `ipsec` y `typ` en null y sin `capSdwan`; el motor lo aparta con «sin cifra publicada para este perfil». La prueba de `capSdwan` lo excluye por nombre.
- De la familia AR5710-S8T2X(E) solo llevan el logo el S8T2X y el S8T2XE; sus variantes LTE4EA y NRGL no se marcan.
- La 5G RU-201 es un accesorio (unidad remota 5G), no un router: no se da de alta.
- Con logo pero sin caja propia en la diapositiva quedan cubiertos por serie: «AR617 (4 modelos)» y «AR611 (5 modelos)» se marcaron todos los AR617* y AR611* del catálogo.
- El motor no cambia: no sube `VERSION_MOTOR`.

## Verificación

- `node --test test/*.test.js`: 1617 pasan; las 36 que fallan son las mismas de main por módulos sin instalar en este entorno (dotenv, express, @anthropic-ai/sdk, pdf-parse).
- `node scripts/equivalencia.js --todos`: huawei-bom 0 diferencias en 2400 casos.
- Contraste de pantalla (`scripts/contrastes/huawei.js`): la recomendación no cambia; la lista de candidatos crece de 36 a 42 (300 Mbps IPsec sin SD-WAN) y de 12 a 14 (con 4G/5G integrado) por los modelos nuevos.
- Arnés de 1020 escenarios (plataforma × capa × tráfico × ancho de banda): 0 recomendaciones cambian frente a main.
