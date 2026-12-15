# Traspaso: fortinet-1200g

- **Tema:** Mejora 5 de la auditoria: alta del FortiGate 1200G y 1201G desde su ficha oficial
- **Rama:** claude/fortinet-1200g
- **Cuenta:** (no consta)
- **Estado:** en curso
- **Actualizado:** 2026-12-15 00:30
- **Archivos que toca:** .github/workflows/traer-fortinet-pendientes.yml, server/seed/legacyData/{fortinet,fortinetSkus,cotizadorCatalog,fuentes}.js, fuentes.lock.json, public/js/fortinet-motor.js, CLAUDE.md, RELEVO.md, pruebas de Fortinet
- **Siguiente paso:** abrir el PR contra main (va despues de la #218) y esperar el si del dueño para fusionar

## Encargo del dueño

«Si avanza con las 6 mejoras» (2026-12-14): la 5 del informe de la auditoria es dar de alta el FortiGate 1200G y 1201G desde su ficha oficial, traida por Actions. Las otras cinco van en el PR #218.

## Hecho

- La ficha del 1200G entra al transporte (`fg-1200g-serie.pdf`), con la URL que enlazan la nota de prensa y la pagina NGFW de Fortinet.

- 2026-12-15: el dueño eligio «Dar de alta con cifras». 1200G y 1201G en MODELS con las cifras objetivo
  del folleto y la marca `cifrasObjetivo`; SSL, consumo, VDOM y topes en null. HW_SKU, licencias (G1K2G y
  G12G1, lista Q4 2026), puertos, grupo ASIC NP7 + CP10, SKU regenerados (8164 refs, 71 equipos) y precio de
  hardware en el catalogo del cotizador. Motor 7.6.0: aviso `cifras-objetivo` (warning) en toda cotizacion.
  Folleto registrado en `fuentes.js` y en el lock.

## Falta

- Cuando Fortinet publique la ficha final: sustituir las cifras, completar SSL, consumo y plataforma, quitar la marca.

## Decisiones y hallazgos


- `www.fortinet.com` sigue cerrado por el proxy de esta sesion: la ficha solo entra por Actions.
- Corrida 49424573986 (2026-12-14): `fg-1200g-serie.pdf` bajo con 200, 281.327 bytes, en
  `fuente/fortinet-pendientes-2026-12-14-49424573986`. NO es una ficha: es un «Product Brochure»
  (FG-1200G-PB-20260813) de dos paginas. Da FW 397 Gbps, VPN 102 Gbps, IPS 54, NGFW 45, TP 40 Gbps,
  1 M sesiones nuevas/s, 40 M sesiones y las interfaces (4x QSFP28 100/40 GE, 4x SFP28 25/10 GE,
  12x SFP+ 10 GE, 8x RJ45 10G/5G/2.5G/1G/100M, 2x 5 GE RJ45 de gestion y FAZ), con la nota
  «* Target performance, subject to final values». No trae SSL Inspection, ni almacenamiento del
  1201G, ni consumo, ni unidades de rack, ni VDOM ni topes. Sin la ficha final, darlo de alta seria
  cotizar con cifras que el fabricante dice que no son finales: se pregunta al dueño.

## Verificación

- Transporte: corrida 49424573986 en verde (traer y comparar).
- Pruebas de los workflows (`comparar-fuente`, `traer-exploracion`, `workflows-permisos`): 128 pasan.
- Fortinet (`fortinet-*`, importador, contrato de motores): 222 pasan. Bateria completa: los mismos 88 fallos
  locales de antes (falta node_modules), ninguno nuevo. Equivalencia contra la rama de la #218: porque 1588
  casos y pqc 3060 casos, 0 diferencias. eslint limpio.
