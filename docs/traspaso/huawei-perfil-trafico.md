# Traspaso: huawei-perfil-trafico

- **Tema:** Perfiles de tráfico de Huawei: el factor por tamaño de paquete va en el sentido de las fichas (más bytes, nunca más exigencia) y los Mpps no se penalizan dos veces
- **Rama:** claude/huawei-perfil-trafico
- **Cuenta:** servicioiptv2025@gmail.com (Claude)
- **Estado:** en revisión (PR abierto, sin fusionar)
- **Actualizado:** 2026-12-15 13:05
- **Archivos que toca:** public/js/huawei-motor.js, public/dimensionador-huawei-netengine.html, test/huawei-motor.test.js, scripts/contrastes/huawei.js
- **Siguiente paso:** Esperar el sí del dueño para fusionar; luego commit de cierre y confirmar el despliegue en Railway

## Encargo del dueño

«Quiero que actúes como un arquitecto de soluciones señor y analiza, revisa y mejora la página investigando en la web si la mejor forma de dimensionar los equipos es la más adecuada» (2026-12-15).

Se entendió: revisar el método de cada dimensionador contra las guías oficiales y corregir lo que contradiga una fuente, sin publicar en producción sin su sí.

## Hecho

- TRAFICO en huawei-motor.js: el factor sale del tamaño de paquete, min(1, bytes ÷ 340). VoIP 250 B queda en 0,74; empresa, ISP y DCI sin factor.
- needMpps se calcula sobre la necesidad sin el factor (antes el paquete corto se castigaba dos veces).
- Aviso con dos ramas, etiquetas y ayuda de la página, prueba unitaria nueva y caso de contraste VoIP (707 Mbps). VERSION_MOTOR 1.1.0.

## Falta

- Sí del dueño para fusionar.
- Commit de cierre: entrega, RELEVO, PENDIENTES y borrar este traspaso.
- Confirmar el despliegue (SUCCESS, [seed], /salud, sonda-produccion).

## Decisiones y hallazgos

- La medición de equivalencias vigila `huawei-bom` (por public/js/huawei-motor.js): se corre en cada PR; un cambio a propósito se declara con `equivalencia-acepta: <caso>: <motivo>`.

- Los factores 0,55/0,70/0,85/1,0 (prompt maestro del 2026-10-12) dividían la necesidad en sentido contrario a la ficha: la AR5710-H R26C00 da SD-WAN 900 Mbps en IMIX, 1,2 Gbps a 512 B y 3 Gbps a 1400 B, así que un perfil de paquetes más grandes no puede pedir más equipo. Se conserva la idea del perfil; cambia solo el sentido del factor.
- Medido con todas las plataformas × capas × perfiles × 17 anchos de banda (1020 casos): cambian 58 recomendaciones, todas a un equipo igual o menor en empresa e ISP y en VoIP; 11 casos que antes no tenían recomendación ahora la tienen; DCI e IMIX no cambian.
- La equivalencia huawei-bom no ve diferencias (1800 casos, 0), así que no hace falta declarar nada.

## Verificación

- `node --test test/huawei-motor.test.js`: 76 de 76.
- `node --test test/*.test.js` sin dependencias instaladas: 1613 pasan; las 36 que fallan son por módulos ausentes (dotenv, express, @anthropic-ai/sdk, pdf-parse), ninguna de Huawei. La corrida completa queda para la CI.
- `node scripts/equivalencia.js --todos`: huawei-bom 0 diferencias.
