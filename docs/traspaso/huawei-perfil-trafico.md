# Traspaso: huawei-perfil-trafico

- **Tema:** Perfiles de tráfico de Huawei: el factor por tamaño de paquete va en el sentido de las fichas (más bytes, nunca más exigencia) y los Mpps no se penalizan dos veces
- **Rama:** claude/huawei-perfil-trafico
- **Cuenta:** servicioiptv2025@gmail.com (Claude)
- **Estado:** reservado
- **Actualizado:** 2026-12-15 12:12
- **Archivos que toca:** public/js/huawei-motor.js, public/dimensionador-huawei-netengine.html, test/huawei-motor.test.js, scripts/contrastes/huawei.js
- **Siguiente paso:** Cambiar TRAFICO y needMpps en huawei-motor.js, ajustar pruebas y contraste, abrir el PR

## Encargo del dueño

<Las palabras del dueño, literales, y lo que se entendió de ellas.>

## Hecho

- <Lo terminado, con el commit que lo contiene.>

## Falta

- <Lo pendiente de este tema, en orden.>

## Decisiones y hallazgos

- La medición de equivalencias vigila `huawei-bom` (por public/js/huawei-motor.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- <Lo decidido y su porqué; lo medido; lo que no funcionó, para no repetirlo.>

## Verificación

- <Qué se corrió (`npm run verificar`, `auditar`, `pantallas`…) y con qué resultado.>
