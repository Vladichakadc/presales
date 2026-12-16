# Traspaso: huawei-cifra-por-tamano

- **Tema:** huawei-cifra-por-tamano (mejora propuesta al cerrar el PR #227)
- **Rama:** claude/huawei-cifra-por-tamano
- **Cuenta:** (no consta)
- **Estado:** en curso
- **Actualizado:** 2026-12-16 13:13
- **Archivos que toca:** public/js/huawei-motor.js, server/seed/legacyData/huawei.js, public/js/dimensionador-huawei-netengine.js, test/huawei-cifra-por-tamano.test.js, scripts/contrastes/huawei.js
- **Siguiente paso:** abrir el PR, esperar a CI y fusionar con su entrega

## Encargo del dueño

«Avanzar con la mejor propuesta» (2026-12-16), sobre la mejora propuesta al cerrar el PR #227: comparar cada AR con la cifra que su ficha publica a 512 o 1.400 B cuando el perfil de tráfico tiene paquetes más grandes que el IMIX.

## Hecho

- `porTamano` derivado de las fichas con anclaje IMIX (legacyData/huawei.js); `cifraCapa` y motor 1.3.0; página con la base de cada cifra; pruebas y caso de contraste.

## Falta

- PR, CI, entrega y fusión.

## Decisiones y hallazgos

- La medición de equivalencias vigila `huawei-bom` (por public/js/huawei-motor.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- Ordenar por la cifra al tamaño ponía delante al AR502H industrial (sin cifras por tamaño): el orden sigue a la cifra IMIX (`capImix`) y la cifra al tamaño solo decide si cumple.
- Medido contra main en 1.008 escenarios AR: 220 cambian, todos con perfiles de 570 B o más; 200 a un equipo menor y 20 que antes escalaban a NE8000 y ahora caben en un AR8140; ninguno a uno mayor. IMIX y paquetes cortos: 0 cambios.

## Verificación

- `node --test`: 1.626 de 1.662 (las 36 restantes, por dependencias que este contenedor no instala). Equivalencia `huawei-bom`: 0 diferencias.
