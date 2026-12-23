# Traspaso: no-cumplen-seis

- **Tema:** El grupo «No cumplen este escenario» en los otros seis dimensionadores (mejora propuesta al cerrar el PR #231)
- **Rama:** claude/no-cumplen-seis
- **Cuenta:** (no consta)
- **Estado:** reservado
- **Actualizado:** 2026-12-23 12:20
- **Archivos que toca:** public/js/ficha.js, public/js/bom.js, public/js/dimensionador-cisco-catalyst8k.js, public/js/dimensionador-mikrotik-routeros.js, public/js/dimensionador-fortinet-fortigate.js, public/js/dimensionador-juniper-srx.js, public/js/dimensionador-aruba-edgeconnect.js, public/js/dimensionador-nokia-7750sr.js, public/js/juniper-motor.js, public/js/nokia-sr-motor.js, public/js/aruba-reglas.js
- **Siguiente paso:** empezar: el tema está reservado y todavía no tiene código

## Encargo del dueño

<Las palabras del dueño, literales, y lo que se entendió de ellas.>

## Hecho

- <Lo terminado, con el commit que lo contiene.>

## Falta

- <Lo pendiente de este tema, en orden.>

## Decisiones y hallazgos

- La medición de equivalencias vigila `aruba-bom` (por public/js/aruba-reglas.js), `aruba-eleccion` (por public/js/aruba-reglas.js), `aruba-estado` (por public/js/aruba-reglas.js), `aruba-orden` (por public/js/aruba-reglas.js), `cisco-orden` (por public/js/dimensionador-cisco-catalyst8k.js), `juniper-orden` (por public/js/dimensionador-juniper-srx.js, public/js/juniper-motor.js), `nokia-sr` (por public/js/nokia-sr-motor.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- <Lo decidido y su porqué; lo medido; lo que no funcionó, para no repetirlo.>

## Verificación

- <Qué se corrió (`npm run verificar`, `auditar`, `pantallas`…) y con qué resultado.>
