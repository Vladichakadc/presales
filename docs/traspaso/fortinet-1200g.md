# Traspaso: fortinet-1200g

- **Tema:** Mejora 5 de la auditoria: alta del FortiGate 1200G y 1201G desde su ficha oficial
- **Rama:** claude/fortinet-1200g
- **Cuenta:** (no consta)
- **Estado:** reservado
- **Actualizado:** 2026-12-14 18:57
- **Archivos que toca:** .github/workflows/traer-fortinet-pendientes.yml
- **Siguiente paso:** correr `traer-fortinet-pendientes.yml` desde esta rama y leer `fg-1200g-serie.pdf` de su rama `fuente/*`

## Encargo del dueño

«Si avanza con las 6 mejoras» (2026-12-14): la 5 del informe de la auditoria es dar de alta el FortiGate 1200G y 1201G desde su ficha oficial, traida por Actions. Las otras cinco van en el PR #218.

## Hecho

- La ficha del 1200G entra al transporte (`fg-1200g-serie.pdf`), con la URL que enlazan la nota de prensa y la pagina NGFW de Fortinet.

## Falta

- Correr el transporte y leer la ficha.
- Con la ficha: modelo, cifras, puertos y licencias en `fortinet.js` (y sus SKU de la Q4 Mid), con pruebas. Ese paso toca archivos del PR #218: va despues de su fusion o encima de su rama.

## Decisiones y hallazgos


- `www.fortinet.com` sigue cerrado por el proxy de esta sesion: la ficha solo entra por Actions.

## Verificación

- Pruebas de los workflows (`comparar-fuente`, `traer-exploracion`, `workflows-permisos`): 128 pasan.
