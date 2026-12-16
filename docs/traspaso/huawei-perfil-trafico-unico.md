# Traspaso: huawei-perfil-trafico-unico

- **Tema:** huawei-perfil-trafico-unico
- **Rama:** claude/huawei-perfil-trafico-unico
- **Cuenta:** (no consta)
- **Estado:** en curso
- **Actualizado:** 2026-12-16 11:40
- **Archivos que toca:** public/js/huawei-motor.js, public/dimensionador-huawei-netengine.html, public/js/dimensionador-huawei-netengine.js, test/huawei-motor.test.js, scripts/contrastes/huawei.js
- **Siguiente paso:** abrir el PR, esperar a CI (verificar y pantallas) y fusionar con su entrega

## Encargo del dueño

«Revisa en presales en el dimensionador de Huawei si estas dos condiciones se están duplicando para recomendar el mejor router: 1- Tamaño de trama para el cálculo de paquetes, 2- perfil de tráfico. Si es necesario unifica. Revisa como un experto arquitecto en soluciones de Huawei.» Se entendió: decidir si `#frame` y `#trafico` dicen lo mismo y, si es así, dejar uno.

## Hecho

- Motor 1.2.0: un solo tamaño de paquete (`trafico`, con `p64` y `p1500`), `traficoDe()` traduce la trama vieja, factor 1 en A800 E/NE8000. Página sin `#frame`, enlaces y perfiles viejos traducidos. Pruebas y caso de contraste.

## Falta

- PR, CI, entrega y fusión.

## Decisiones y hallazgos

- La medición de equivalencias vigila `huawei-bom` (por public/js/huawei-motor.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- Sí se duplicaban: los dos fijaban el tamaño de paquete; con perfil distinto de IMIX la trama se ignoraba en silencio, y con IMIX la trama solo movía los Mpps (que ningún AR publica) sin tocar el caudal.
- En transporte el factor dividía la capacidad de conmutación además de medir los Mpps a ese tamaño: doble penalización. Ahora factor 1 ahí.
- `npm run equivalencia -- scripts/equivalencias/huawei-bom.js`: 0 diferencias en 2.400 casos.

## Verificación

- `node --test`: 1.621 de 1.657; las 36 que fallan son por dependencias que este contenedor no puede instalar (sin red para npm: `express`, `dotenv`, `pdf-parse`, `@anthropic-ai/sdk`). Las de Huawei y motores, 147/147. Lint, pantallas, e2e y contraste: en CI.
