# CLAUDE.md

Guía para Claude Code (claude.ai/code) en este repositorio. Aquí va **la regla vigente y su
porqué**, no su historia: la crónica (qué día, qué se midió, qué corrida, qué sabotaje) está en
`docs/claude-md-cronica.md`, que no se carga en cada sesión, y lo cerrado en `docs/entregas/`
(una entrega por archivo; antes del 2026-10-31, `PENDIENTES.md` → *Cerrado recientemente*). Si una regla de aquí parece arbitraria, su motivo
completo está allí.

## Instrucciones permanentes del dueño

- **Idioma: todo el texto visible (UI, etiquetas, mensajes, comentarios explicativos) en
  español**, y la conversación también. Los identificadores de código, en inglés.
- **El trabajo va a producción.** El servicio `presales-web` de Railway (proyecto `Presales`,
  entorno `production`) despliega desde `main`: terminar un cambio es fusionarlo en `main` y
  empujar, sin preguntar y sin dejarlo aparcado en una rama. Eso no autoriza a empujar sin
  verificar: ver *Desplegar*.
- **Recordar siempre lo que falta.** `PENDIENTES.md` es el registro vivo. Al empezar una tarea se
  buscan los puntos abiertos que la tocan (no se lee entero: casi todo es historia); al terminar
  se actualiza (lo cerrado sale de su sección y va a la entrega, lo nuevo a su sección) y **se resume al
  usuario al cerrar cada entrega**, aunque no lo pida. Un pendiente bloqueado por política de
  egreso se reporta como tal, con el dominio y el comando que lo cierra desde una máquina con
  acceso; no se rodea el bloqueo ni se rellena el dato a ojo.
- **Proponer una mejora al cerrar cada entrega**, junto al resumen de pendientes: **una**, la
  mejor, salida de lo que se acaba de tocar (no de un catálogo genérico), con su porqué y su coste
  (qué evita, qué cuesta, qué se rompe si se hace mal). Se puede rechazar sin discusión: no se
  implementa sola ni se da por aprobada por silencio. Si no hay ninguna que merezca la pena, se
  dice eso en vez de inventarla.
- **Informe de relevo en cada entrega** (decisión del dueño, 2026-10-27: «de aquí en adelante, un
  informe de pendientes y mejoras para que la cuenta servicioiptv2025@gmail.com continúe; van a
  trabajar en el proyecto juntos»). **Cada entrega es un archivo**, `docs/entregas/AAAA-MM-DD-pr-N.md`
  (de `docs/entregas/PLANTILLA.md`: encargo, `## Cerrado` y `## Estado` con su «Criterio que conviene
  conservar»), escrito en el commit que la fusiona en `main`; `npm run entregas` resume las más
  recientes (mejora aprobada el 2026-10-31: las cabeceras de `PENDIENTES.md` y `RELEVO.md` chocaban en
  cada fusión en paralelo, y ya no reciben entradas). En ese mismo commit se reescriben las secciones
  vivas de `RELEVO.md` que cambien: los pendientes por prioridad con lo que los cierra, las mejoras
  propuestas sin decidir, lo que decide el dueño y cómo retomar. Complementa el traspaso (punto
  siguiente): el traspaso es el estado de UN tema en SU rama mientras se trabaja; la entrega y el
  relevo, lo que queda en `main` al cerrar. Lo que está en curso no se apunta en el relevo (una
  tabla común chocaría en cada fusión): lo dice `npm run traspasos`. `test/relevo.test.js` frena un
  relevo sin sus secciones, una entrega mal formada o repetida y la vuelta a las cabeceras de antes.
  **Una entrega se nombra por fecha y número de PR** (el nombre del archivo y su cabecera
  `# AAAA-MM-DD · PR #N · título`), nunca por ordinal: dos sesiones en paralelo tomaban el mismo
  número. Por eso el PR se abre antes del commit de cierre, que ya lleva su número. El registro
  anterior al 2026-10-31 sigue en `PENDIENTES.md` y `RELEVO.md` y no se toca.
- **Las decisiones del dueño no se toman por silencio.** Cuando el dueño pide «ejecuta los
  pendientes», la opción recomendada de una decisión pendiente se ejecuta y se anota; si no, se
  pregunta.
- **Trabajo en paralelo y traspaso entre sesiones** (`docs/traspaso/README.md`). Varias sesiones,
  a veces de cuentas distintas, trabajan a la vez y solo comparten GitHub. Al empezar, `npm run
  traspasos` dice qué temas tienen rama y qué archivos declaran, y los PR abiertos sin traspaso
  con los suyos: **no se toma un tema ni un archivo ajeno**. **El tema se reserva antes de escribir código** (`npm run reservar -- <tema> --archivos "…"`, 2026-11-01): empuja la rama con su traspaso en el primer minuto y se niega si otro tema declara alguno de esos archivos; la carrera la arbitra GitHub (push sin `--force`). Una sesión con rama fija reserva con `--en-esta-rama` (2026-11-03, PR #131): el traspaso va en un commit de su rama, sin crear `claude/<tema>`, y tras empujar manda la reserva más antigua. **Las dos formas vuelven a mirar tras empujar** (2026-11-09, PR #164: el #160 y el #161 reservaron lo mismo con 15 s de diferencia y nombres distintos): la reserva normal que pierde no borra su rama, la deja cedida, con el traspaso en «cerrado (cedido: <rama> reservó lo mismo antes)», que no bloquea. `npm run traspasos` la marca «CEDIDA a <rama>» y, como las CERRADO EN MAIN, la cuenta aparte de los temas en curso (PR #165). **Y avisa de la misma mejora propuesta con otro nombre** (2026-11-12, PR #199: el #192 y el #193 hicieron la misma prueba con archivos distintos): lee la «propuesta al cerrar el PR #N» del Tema y el Encargo de cada traspaso, y del título y la descripción de cada PR sin traspaso; avisa, nunca frena. Un tema que sale de una mejora propuesta la cita con `--propuesta <N>`. Cada tema va en su rama con `docs/traspaso/<tema>.md` (de `PLANTILLA.md`) al
  día en cada commit, y se empuja a menudo: lo no empujado se pierde si la sesión se corta.
  Retomar es leer ese traspaso y seguir su «Siguiente paso». `PENDIENTES.md` y `CLAUDE.md` se
  tocan solo al fusionar, y en ese commit el traspaso se borra.
- **Nunca se inventa un dato.** Un campo sin fuente queda en `null` y la pantalla lo dice («sin
  dato», «consultar», «sin cotizar»). Un resumen de buscador o de un tercero no es fuente: el dato
  entra desde el documento oficial, por los importadores con anclaje o leído y citado en
  `server/seed/legacyData/fuentes.js`.

## Skills instaladas

Claude Code carga solo lo que hay en `.claude/skills/`; esta tabla dice qué es cada una **en este
repositorio**, que es lo que se desincroniza. Una skill que describe otro stack (React, Vite,
Tailwind…) se retira: empuja el trabajo hacia una arquitectura que aquí no existe.

| Skill | Para qué sirve aquí |
|---|---|
| `deployment-practical` | Arquitectura e IaC concretas; la que aplica al ciclo de Railway. |
| `file-style-conventions` | Sin emoji fuera de `.md`; los `.yml` terminan con un solo salto de línea. |
| `vibesec` · `insecure-defaults` · `sharp-edges` | Código seguro, valores por defecto que fallan abiertos, APIs fáciles de usar mal. |
| `supply-chain-risk-auditor` · `codeql` · `semgrep` · `semgrep-rule-creator` · `sarif-parsing` | Dependencias y análisis estático. |
| `variant-analysis` · `fp-check` · `audit-context-building` · `differential-review` · `code-review-guide` | Auditoría y revisión de diffs. |
| `frontend-design` · `feature-planning` · `project-kickoff` · `database-designer` | Interfaz (HTML y JS a mano, sin build), planes por archivo, arranque, modelo de datos (el catálogo en memoria imita el subconjunto de Sequelize que usaba). |
| `accessibility` | WCAG 2.2 sobre HTML y ARIA nativos (de ECC, MIT; las secciones de iOS y Android no aplican). Lo que manda es `e2e-accesibilidad.js` (axe 2.1 AA): un criterio 2.2 que merezca frenar se convierte en una comprobación de esa batería. Ver su `LEEME.md`. |
| `agent-browser` | Explorar una pantalla por su árbol de accesibilidad. **Explorar con agent-browser, comprobar con Playwright**: `pantallas`, `contraste`, `e2e` y `manual` siguen en Playwright porque son lo que CI mira. Pide `--executable-path` al Chromium de `/opt/pw-browsers`. |
| `agent-reach` | Router a 16 plataformas sociales. **Desde este contenedor no trae nada** (el proxy de egreso corta las 16); sirve desde una máquina con salida. Lo que traiga es lectura humana, nunca vía de escritura a `legacyData/`. Credenciales: ver su `LEEME.md`. |
| `graphify` | Grafo de conocimiento del código (`graphify update .`, `query`, `path`). Solo la skill: el modo «siempre activo» se dejó fuera a propósito. CLI fijada a 0.9.77 con su extensión `pdf`, que el arranque instala si falta (el grafo no lo construye). **El grafo orienta, no es fuente**: enlaza bien el servidor (`require`) y no los módulos de `public/js/` (globales del navegador). |
| `skill-creator` · `skill-usage-insights` · `skill-feedback-adaptation` · `skill-official-updater` · `self-learning` | Sobre las propias skills y el registro de corridas (`.claude/learning/`, ignorado por git). |

Siete skills tienen copia para Copilot en `.github/instructions/*.instructions.md`: se regeneran
con `node scripts/copilot-instrucciones.js`, y `test/copilot-instrucciones.test.js` frena una copia
que ya no dice lo que su skill.

## Overview

Presales: herramientas internas de preventa de equipos de red —calculadoras de
dimensionamiento, cotizador/BOM y guía de diseño— para **Huawei, Cisco, Fortinet, MikroTik,
Aruba, Nokia y Juniper** (siete fabricantes; Arista se retiró por completo en agosto de 2026),
más el módulo de Starlink LEO. Express, con el catálogo en memoria, que sirve páginas HTML/CSS/JS a mano tras un
login, en un solo servicio de Railway (mismo patrón que los proyectos hermanos `chikisdtv` y
`credifuturo`, sin cliente compilado).

## Desarrollo

```
npm install
npm run dev        # node --watch server/server.js, http://localhost:4000
npm start          # node server/server.js
```

Sin build: `public/*.html` y `public/js/*.js` se sirven tal cual. **El catálogo vive en memoria**
(ADR-3, 2026-11-11, PR #183): `server/seed/seedCatalog.js` lo siembra desde `legacyData/` en cada
arranque (unos 100 ms), así que un cambio de `legacyData/` se ve al reiniciar. No hay base de datos.
Sin `AUTH_PASSWORD` nadie entra: en local el servidor avisa, y con `NODE_ENV=production` **se
niega a arrancar** (fallo cerrado deliberado). `AUTH_USER`, `SESSION_SECRET` y `AUTH_STATE_DIR`,
en `.env.example`.

```
npm run verificar   # lint + pruebas: lo que hay que pasar antes de empujar
npm test            # node --test, sin dependencias
npm run lint        # eslint
npm run pruebas-de-noche # las pruebas que tocan fechas, a las 00:30 UTC con faketime (--hora=HH:MM); lo corre CI en cada PR
npm run auditar     # freno de las dependencias: npm audit con excepciones declaradas y caducidad
npm run catalogo    # inventario: cobertura por campo, ciclo de vida, precios, procedencia, pantallas
npm run pantallas   # conduce las pantallas en Chromium y captura cada una
npm run contraste   # contraste antes/después de un refactor (casos en scripts/contrastes/)
npm run e2e         # batería de flujos completos en Chromium (levanta su servidor)
npm run visibles    # lo visible paso a paso, contra origin/main (levanta los dos servidores; --ref, --solo)
npm run limites     # recorrido de valores límite por los dimensionadores (semanal en CI)
npm run puerta      # comprueba que el muro de acceso sigue cerrado en una instancia en marcha

# Una sola pieza
node --test test/sync-seguridad.test.js                              # un archivo de pruebas
node --test --test-name-pattern="firma" test/sync-seguridad.test.js  # una prueba, por nombre
E2E_SOLO=e2e-asentar npm run e2e                                     # una batería
npm run contraste -- nokia-sr --base=http://127.0.0.1:4000          # un caso de contraste

# Importadores: anclan contra lo ya verificado antes de escribir en legacyData/
npm run cps         # cps de Fortinet desde el Product Matrix (ancla contra sess)
npm run matrix      # contrasta una edición del Product Matrix (PDF) celda a celda; solo compara
npm run cisco       # contrasta las fichas HTML de Cisco y Meraki (carpeta traída) celda a celda; solo compara
npm run juniper     # cifras de la línea SRX
npm run mikrotik    # matriz de pruebas de las fichas de MikroTik (carpeta de HTML traída; --check, --dry)
npm run huawei      # cifras y fin de venta de Huawei (--check, --plantilla, --eol, --force)
npm run figuras-huawei # figuras de Huawei bajadas con la sesión del dueño (procedencia.json; dry-run salvo --aplicar)
npm run figuras-fortinet # las figuras de Fortinet contra su lock (documento, página, caja, huella); --rehacer <pdf> las vuelve a sacar; --traer <carpeta> las baja de su URL y rehace las de otra edición (job del vigía)
npm run puertos-fortinet # los puertos de cada FortiGate contra la «Ordering Information» de su ficha (carpeta de PDF); solo compara, falla cerrado; lo corre el vigía cada lunes
npm run skus        # referencias de pedido de Fortinet desde la price list
npm run lista-aruba # lista del distribuidor de Aruba: dry-run salvo --aplicar
npm run propuesta   # aplica una propuesta de la sincronización sobre legacyData/, con anclaje

# Fuentes y documentos (lo que descarga necesita salida a internet: IMPORTAR-CATALOGO.md)
npm run traspasos   # temas en curso: ramas con docs/traspaso/<tema>.md y PR abiertos sin él; marca las paradas y las cerradas en main (solo lee)
npm run reservar    # reserva un tema antes de escribir código: empuja claude/<tema> con su traspaso si nadie declara sus archivos (--en-esta-rama: en la rama de la sesión); avisa del caso de equivalencia que los vigila
npm run equivalencia # mide main contra la versión nueva de un script de public/js/ (caso en scripts/equivalencias/; exige mutación de control; --todos en cada PR)
npm run entregas    # las entregas más recientes, de docs/entregas/ (--todas, --n=N; solo lee)
npm run vigia       # ¿cambió el documento de cada fuente? (hash contra fuentes.lock.json)
npm run comparar-fuente # una rama fuente/* contra la copia anterior de cada documento: IGUAL, BYTES, TEXTO (con sus líneas), NUEVO o SIN-TEXTO (--buscar=<regex>, --lineas=N; solo lee)
npm run vigencia    # ¿desapareció algún modelo de Aruba de su guía de pedido oficial?
npm run candidatas  # grupo de control: distingue el 403 de un fabricante del de un proxy
npm run datasheets  # PDF oficiales de HPE a public/datasheets/
npm run manual      # manual de usuario a PDF (docs/manual-usuario/)
```

`pantallas` y `contraste` hablan con un servidor ya arrancado en modo producción (`e2e` levanta el
suyo), con base y credenciales de usar y tirar: un `AUTH_STATE_DIR` reutilizado conserva el
`usuarios.json` anterior y rechaza la clave nueva.

```
NODE_ENV=production PORT=4000 AUTH_USER=presales AUTH_PASSWORD=local SESSION_SECRET=local \
  AUTH_STATE_DIR="$(mktemp -d)" node server/server.js &
AUTH_USER=presales AUTH_PASSWORD=local npm run pantallas -- --base=http://127.0.0.1:4000 --salida=/tmp/capturas
AUTH_PASSWORD=local npm run contraste -- --todos --base=http://127.0.0.1:4000
```

`contraste --todos` reescribe además `scripts/contrastes/cobertura.lock.json`, que se versiona en
un commit aparte. **Cada script de `package.json` tiene que aparecer en este archivo**
(`test/claude-md-comandos.test.js`): uno que no se menciona es uno que la siguiente sesión no sabe
que existe.

**Hooks de `.claude/`** (registrados en `.claude/settings.json`, versionado; `settings.local.json`
sigue ignorado):
- `session-start.sh` (solo en remoto): lista los temas en curso de otras sesiones (`npm run
  traspasos`) y las tres últimas entregas (`npm run entregas -- --n=3`; una mal formada avisa), las
  dos cosas antes de instalar nada y sin cortar el arranque si fallan, `npm install`, comprueba Playwright y Chromium, **instala
  la CLI de graphify fijada al sello de la skill si falta** (con `uv`, nunca `--upgrade`; si falla,
  dice el comando y sigue; otra versión ya instalada no la toca), avisa si el grafo local no refleja
  algún archivo que lee (se lo pregunta a graphify contra su manifiesto; sin CLI, compara el commit)
  y si `npm install` reescribió el lock. No instala Playwright, no construye el grafo, no
  inventa `AUTH_PASSWORD`, no siembra el catálogo.
- `aprendizaje.sh`: anota cada `npm run …` en `.claude/learning/runs.jsonl` con tres estados
  (`PreToolUse` abre, `PostToolUse` cierra, lo que queda abierto lo salda el arranque como fallo),
  porque `PostToolUse` no se dispara cuando el comando falla. Antes de cada corrida, si las dos
  últimas de la misma acción acabaron mal, **recuerda consultar al asesor** (`lib-fallos.js`, en
  `additionalContext`, nunca `permissionDecision`: avisa, no aprueba ni frena;
  `test/aprendizaje-hook.test.js`). Cuando el código de la línea no es el de npm (npm seguido de `|`,
  `;` o `||`, o en segundo plano) apunta **`rc: null`, «no se sabe», nunca 0** (`rcEsDeNpm` en
  `lib-comando.js`; decisión del dueño, 2026-11-04): cuenta con `&&` detrás, o con `set -o pipefail`
  antes de la tubería.
- `pre-push.sh`: **avisa, no bloquea**, si el último `verificar` en verde (o el último `auditar`,
  que caduca a las 12 h) es anterior al último cambio, o si el último `verificar` es de resultado
  desconocido. Los dos usan `lib-comando.js`, que distingue
  un comando que se ejecuta de uno que solo se menciona dentro de una cadena.

**Modelo, asesor y subagentes** (2026-10-31, PR #94, petición del dueño). `.claude/settings.json`
fija la sesión en Sonnet 5.5 (`model`) con Opus 5.5 de asesor (`advisorModel`); quien quiera otro
modelo lo pone en su `settings.local.json`. **Se consulta al asesor antes de fijar un plan, cuando
el mismo error aparece dos veces y antes de dar una tarea por terminada**: ningún ajuste fuerza la
consulta, la fuerza esta regla; el segundo fallo seguido de un mismo `npm run` la recuerda
(`aprendizaje.sh`, 2026-11-04). El asesor aconseja; las decisiones siguen siendo del dueño y no se
toman por silencio. Para mapear, buscar y leer documentación se delega en los subagentes de
`.claude/agents/` (versionados), los tres en Haiku 5.5 y de solo lectura —Write, Edit,
NotebookEdit y Bash denegados en su lista de herramientas, no en su prompt—: `search` (mapa del
repositorio), `grep` (sitios de llamada de un símbolo) y `docs` (referencia de API, también por
`WebFetch`, que el proxy de egreso corta como a todo lo demás). `test/claude-agentes.test.js` frena un subagente
que gana una herramienta de escritura (salvo en `EXCEPCIONES`, con su motivo), uno sin `model`, un
asesor de gama inferior al modelo de la sesión y un subagente que este archivo no nombra.

**Las pruebas cubren lo que ya falló, no lo que es fácil de probar.** Una prueba que calcula «hoy» o «ayer» para un
`lastOrder` usa el día de Bogotá, como la regla: con el UTC, CI salía en rojo de 00:00 a 05:00 UTC (2026-12-25);
`npm run pruebas-de-noche` las corre a las 00:30 UTC en cada PR (`test/pruebas-de-noche.test.js`). `test/servidor-produccion.test.js`
arranca el servidor real con `NODE_ENV=production` y lo interroga por HTTP: es la única que cruza
todas las capas. `test/ayuda/navegador.js` carga los módulos de `public/js/` en Node con un doble
mínimo de `document` (sin jsdom). **El lint no es un manual de estilo**: cada regla activada
corresponde a un fallo que este repositorio ya tuvo (`no-undef`, `no-use-before-define`,
`no-eval`/`no-new-func` por la CSP); no se activa nada de formato.

## Desplegar

**Railway espera a CI** (`source.checkSuites: true` desde el 2026-10-05): un push con `verificar`
o `pantallas` en rojo se salta, y cada despliegue tarda lo que el job de `pantallas` (~7 min).
Los workflows programados (vigía, recorrido de límites) terminan en verde a propósito y reportan
en un issue, para no saltar un despliegue que espera.

**Antes de fusionar en `main`:**
- `npm run verificar` y `npm run auditar`.
- Arrancar con `NODE_ENV=production`: tres comportamientos solo existen ahí (el fallo cerrado sin
  `AUTH_PASSWORD`, la cookie `Secure` y el `NODE_ENV` que leen las pantallas).
- Conducir la pantalla cambiada en un navegador, no solo la API: toda regresión real de este
  repositorio era invisible a `curl`. `npm run pantallas`, los casos de `contraste` que toquen, la
  batería `e2e`, `npm run visibles` si se tocó `public/` y `npm run puerta`.

**Después de empujar:** el despliegue en SUCCESS, sus logs con `[seed]`, la línea `[catalogo]` y
`Presales corriendo en`, el healthcheck `/salud` superado (Railway lo usa como healthcheck; responde
503 con el catálogo vacío o sin sembrar) y la sonda: `sonda-produccion.yml` escucha el `deployment_status` que Railway
publica en GitHub, corre `/salud`, `/login` y `npm run puerta` contra el dominio real, y abre o
cierra un issue con la etiqueta `despliegue`. Lo que nunca termina lo vigila
`vigilia-despliegue.yml` (cada media hora, `scripts/vigilia-despliegue.js`; como el cron de GitHub solo corría el 10 % de las veces, una tarea programada de Claude la lanza además cada hora en el minuto 12): si la cabeza de `main`
lleva 90 min sin un despliegue en `success`, abre un issue `despliegue-en-espera` con la causa (CI en
rojo o sin terminar, en cola, sin despliegue) y lo cierra al desplegarse; un fallido es de la sonda.

**Agujeros conocidos de la red:**
- Una sesión no puede borrar ramas remotas (el control de permisos lo deniega, también por la API). Las
  cerradas las borra `limpiar-ramas.yml` (PR #206), lanzado a mano por una persona: sin `aplicar` solo
  lista, y con él borra solo las `claude/*` que `main` contiene entera y sin PR abierto
  (`scripts/limpiar-ramas.js`, `test/limpiar-ramas.test.js`).
- Un push de bot (`GITHUB_TOKEN`) no dispara workflows: los workflows que escriben llevan su
  resultado a una rama (`scripts/empujar-rama.js`, con la lease que espera la cabeza actual) y una
  persona abre el PR. GitHub no deja que Actions cree PR en este repositorio.
- El catálogo vive en memoria y se siembra desde `legacyData/` en cada arranque (ADR-3, PR #183;
  hasta el 2026-11-11, una SQLite efímera): un cambio de catálogo no necesita migración, ningún
  despliegue puede servir el catálogo anterior y la sincronización no escribe en ninguna parte
  (`apply` responde 503 y remite a `npm run propuesta`). La variable `DATABASE_PATH` ya no se lee.

**Runtime y cadena de suministro:**
- **Node 24 LTS, declarado una sola vez** en `engines.node` (`"24"`); Railpack y los workflows lo
  leen de ahí. `test/version-node.test.js` se pone en rojo el día que termine su soporte
  (2028-04-30). Este entorno trae Node 22: el `EBADENGINE` es inofensivo.
- **Railpack instala con `npm ci`** (variable de servicio `RAILPACK_INSTALL_CMD`, que ninguna
  prueba ve: su confirmación es el log de construcción). `test/lock-origen.test.js` exige que el
  lock solo descargue de `registry.npmjs.org`, del archivo de su nombre y versión.
- **Ninguna dependencia ejecuta código al instalarse** desde que salió `sqlite3` (ADR-3, PR #183).
  Si vuelve alguna, va aprobada **fijada a su versión** en `allowScripts` (nunca `false`: npm se
  salta el script en silencio); `test/scripts-instalacion.test.js` se pone en rojo hasta que una
  persona la revise.
- **Las acciones de GitHub, fijadas por commit** (`actions/<acción>@<sha> # vX.Y.Z`), solo
  oficiales, con Dependabot vigilándolas (`test/workflows-acciones.test.js`).
- **Un `node -e "..."` de un workflow no lleva comillas invertidas ni `$` sin escapar, ni una
  comilla doble que lo corte**: bash los procesa antes que Node (`test/workflows-node-e.test.js`).
  Un script largo va a un archivo y el workflow solo lo lanza: el del transporte vive en
  `scripts/transporte/` desde el 2026-10-28 (como `node -e` pasó el tope de 128 KiB de un argumento,
  y como heredoc bash seguía leyéndolo antes que Node). `traer({ docs, solo, fetch, dir })` se prueba
  sin red en `test/transporte-traer.test.js`: una regla nueva del transporte entra con su caso ahí.
- **Los solapes con otros temas, en cada PR** (`verificar.yml`, job `solapes`, 2026-11-06, PR #145):
  `scripts/solapes-pr.js` cruza lo que el PR cambia con lo que tienen tomado los traspasos y los PR abiertos
  sin traspaso (la lectura de `npm run reservar`) y lo dice en una anotación. Solo avisa, nunca frena; no
  cuentan los archivos de cierre (`test/solapes-pr.test.js`). Cada corrida deja además **una** línea
  `::notice` con lo que leyó (traspasos en curso, PR sin traspaso, archivos del PR y solapes; PR #151):
  desde una sesión solo se leen las anotaciones, y sin ella un «ninguno» no se veía.
- **Las equivalencias corren en cada PR** (`verificar.yml`, 2026-11-01): `npm run equivalencia -- --todos`
  vuelve a medir cada caso de `scripts/equivalencias/` cuyo `mide` toca el PR, módulo de la base contra el
  del PR; un cambio de comportamiento a propósito se declara en la descripción del PR con
  `equivalencia-acepta: <caso>: <motivo>`. Un corte nuevo deja su caso ahí, con `mide` y su mutación.
- **Lo visible, contra la base, en los PR que tocan `public/`** (`visibles.yml`, 2026-11-03, PR #129):
  `scripts/visibles.js` conduce el mismo recorrido (portal, cuenta, usuarios, guía, cotizador y cada
  pestaña, botón segmentado y casilla de los nueve dimensionadores) contra la base, desde un worktree, y
  contra el PR, y compara los id que se ven en cada paso. Frena lo que deja de verse y lo que la base
  ocultaba y ahora se ve; un id nuevo solo avisa; un panel entero es una línea. Cada paso parte del estado
  de entrada de su página, espera con `asentar()` y la mutación de control es obligatoria. Un cambio a
  propósito: `visibles-acepta: #<id>: <motivo>` en la descripción del PR (`test/visibles.test.js`).
- **`npm run auditar` falla cerrado**: un aviso alto o crítico frena; la salida es una excepción
  declarada con GHSA, motivo y caducidad de 90 días como mucho, nunca apagar el paso.
- Los jobs de navegador corren en `ubuntu-26.04` con **Playwright 1.64.1** (Chromium 156), movidos
  juntos (`test/workflows-imagen.test.js`). La 1.62+ activa RenderDocument y la cobertura del
  contraste solo contaría el último caso: **`opcionesDeLanzamiento()` lo apaga**
  (`--disable-features=RenderDocument`, `test/chromium-lanzamiento.test.js`), y `contraste.js` se
  niega a escribir una cobertura incoherente. **Todo lanzamiento pasa por ella** (2026-11-04, decisión
  del dueño): los dos cargadores de Playwright, `requerirPlaywright()` y `cargarPlaywright()`
  (`test/e2e/ayuda.js`), devuelven `chromium` envuelto por `conLanzamiento`, así que las e2e, `visibles`
  y `limites` corren con el mismo navegador que las medidas; la prueba frena un tercer cargador. No se vuelve a fijar una versión vieja por eso: su
  Chromium deja de recibir parches (la 1.61.1 traía el 149, anterior a los zero-days de V8 de 2026).

**Lo que este entorno no alcanza.** El proxy de egreso deniega `presales.up.railway.app`, los
dominios de HPE, Huawei, Fortinet, Juniper y otros fabricantes: **un 403 del proxy es política de
la organización y se reporta, no se rodea**. Los ejecutores de GitHub Actions sí llegan, y los
documentos se traen con workflows de transporte (`traer-cisco-huawei.yml` —con `solo` y `rama`; su
lista está en `scripts/transporte/documentos.js` y una entrada nueva va ahí, que `npm run verificar`
carga con `test/transporte-documentos.test.js`—,
`traer-fortinet-pendientes.yml`, `candidatas-fuentes.yml`…) a ramas `fuente/*` que se leen y se
descartan, **una por corrida y nunca con `--force` a un nombre fijo** (pisaba la edición anterior); el workflow no da por guardada una pantalla de inicio de sesión (`test/traer-pantalla-login.test.js`),
y cada entrada HTML declara `debeContener` o `exploracion: true`: lo explorado sale EXPL, no OK
(`test/traer-exploracion.test.js`). **Lo traído se compara con `npm run comparar-fuente -- <fuente/…>`**
(2026-11-09, PR #157): cada documento contra su copia anterior en las demás ramas `fuente/*`, IGUAL, BYTES,
TEXTO —siempre con las líneas que cambian—, NUEVO o SIN-TEXTO (que es «no se sabe»); `--buscar=<regex>`
cuenta una expresión antes y ahora. Solo lee (`test/comparar-fuente.test.js`). **Los tres transportes lo
corren solos** (`comparar-fuente.yml`, reutilizable, PR #159 y #160; `traer-cisco-huawei.yml` le pasa además
`buscar`): deja el recuento en un `::notice` y un `::warning` por documento con TEXTO o SIN-TEXTO —y si la rama
no trae ningún documento—, que se leen con `gh api …/check-runs/<id>/annotations`. Job aparte del que empuja,
sin escritura ni token, `npm ci --ignore-scripts`, y nunca falla; un `traer-*.yml` nuevo tiene que llamarlo, y un
workflow local reutilizable se declara en `LOCALES` (`test/workflows-acciones.test.js`). También se lanza a mano
sobre una rama que ya existe.
Huawei (`support.huawei.com`) y HPE (`buy.hpe.com`) niegan además el navegador
automatizado con Akamai, y eso tampoco se rodea; desde el 2026-10-07 Info-Finder pide iniciar
sesión, también bajo `support.huawei.com/enterprise/en/info-finder/`, y las páginas estáticas de
HedEx (`info.support.huawei.com/hedex/api/pages/…`) ya solo sirven el cascarón del portal. PDF4me (conector de claude.ai,
fuera del sandbox) lee una URL pública desde sus servidores,
pero su salida vive en `api.pdf4me.com`, que el proxy deniega: se le pide el texto con
`extract_text_by_expression`, nunca se le manda un documento de canal (la lista del distribuidor).
Se comprueba con `example.com` antes de culpar al fabricante: el 2026-10-07 volvió conectado y
fallaba con cualquier URL. Firecrawl corre dentro del sandbox y su dominio está
denegado. **Los logs y los artefactos de Actions** viven en un dominio que el proxy también
deniega: un fallo del e2e se lee por las anotaciones de la comprobación `pantallas`
(`gh api repos/<dueño>/<repo>/check-runs/<id>/annotations`, título `e2e`), que el workflow publica.

## Arquitectura

Un proceso Express (`server/server.js`) sirve la API (`/api/*`) y el frontend (`public/`). Todo
salvo la página de acceso va tras un muro: la API responde 401 en JSON y la navegación redirige a
`/login` conservando el destino y el querystring.

**El recorrido de un dato:** la verdad está en `server/seed/legacyData/*.js`, con su procedencia
en `fuentes.js` → `seedCatalog.js` la siembra en memoria al arrancar → 
`services/catalogProjection.js` da a cada página la forma exacta que espera → la página la pide a
su ruta. En el navegador, lo común vive en módulos compartidos de `public/js/` (`ficha.js`,
`bom.js`, `estado.js`, `procedencia.js`). Un cambio de catálogo entra por un importador que ancla
contra lo verificado, queda como diff de `legacyData/` y llega a producción con el merge.

- `server/usuarios.js` — usuarios y roles en `AUTH_STATE_DIR/usuarios.json` (volumen persistente,
  no el catálogo). Sin archivo, el primer administrador sale de `AUTH_PASSWORD`. Los permisos
  (`herramientas`, `usuarios`, `sync`) se declaran por rol en `ROLES`. El nombre de usuario se
  compara normalizado (`normalizarUsuario`). Nadie cambia la contraseña de otro; reponer un acceso
  es borrar `usuarios.json` del volumen. El alta (`POST /api/usuarios`) genera una contraseña de 24
  caracteres que se muestra una vez y obliga a cambiarla (`debeCambiar`). **Todo lo que se escribe en
  el volumen pasa por `server/escrituraAtomica.js`** (temporal, `fsync` y `rename`): un
  `usuarios.json` cortado se lee como «no existe» y rehace el administrador.
- `server/auth.js` — sesión `expiración.id.firma` firmada con una clave derivada de la credencial
  de cada usuario (cambiar una contraseña invalida solo sus sesiones); freno a la fuerza bruta por
  IP más retardo global (rotar `X-Forwarded-For` daba cuota nueva).
- **Autorización: `exige('permiso')`** en `server.js`; ocultar un enlace es comodidad, nunca
  control. Usa `req.baseUrl + req.path` (Express recorta el prefijo de montaje).
- `server.js` también: CSP estricta con helmet (`script-src 'self'`), **respuestas comprimidas** (`compression`, brotli o gzip, 2026-11-01: un dimensionador bajaba ~1 MB y ahora ~300 KB; `/login`, `/logout`, `/api/cuenta/*` y `/api/usuarios` fuera por BREACH, `test/compresion.test.js`), sin `cors()`, SheetJS en
  `/vendor/xlsx.js` desde `npm:@e965/xlsx` (el `xlsx` de npm quedó abandonado con un aviso alto),
  `RENOMBRADAS` para páginas renombradas (conserva el querystring), `/salud` público.
- `server/services/catalogoEnMemoria.js` — **el catálogo en memoria** (ADR-3, PR #174 y #183): los diez
  modelos (`Product`, la tabla central, con `specs` JSON por fabricante; `OpticCategory`/`Optic`, `Part`,
  `SupportTier`, `LicenseBundle`, `RoleRecommendation` y las intermedias) con el subconjunto de Sequelize que
  usan la siembra y las proyecciones, que corren tal cual. Cada consulta da objetos nuevos, el orden es el de
  SQLite (BINARY, NULL primero) y un uso que no imita **lanza**: uno nuevo se añade con su caso en
  `test/catalogo-en-memoria.test.js`. Un catálogo por proceso (`catalogo`, sembrado por `listo()`); las
  proyecciones lo esperan solas. Donde el orden importa, va escrito en la consulta, nunca en el plan.
- `server/services/catalogProjection.js` — el único sitio que da forma a las filas para cada página
  (`toIndexPR`, `toCotizadorCatalog`, `toDimensionador*`, `toGuiaRoles`, `toFuentes`).
  `fueraDeVenta()` aplica en portal, cotizador y guía la misma regla que `FICHA.rango()`.
- `server/services/cacheRespuestas.js` — **las respuestas del catálogo, serializadas una vez al día UTC** (2026-11-12, PR #195): `/api/vendors`, `/api/catalog`, `/api/cotizador/catalog`, `/api/guia/roles` y `/api/dimensionador/:vendor` guardan su cuerpo JSON; el día va en la clave porque un `lastOrder` (siempre AAAA-MM-DD) vence a las 00:00 UTC, y `usarModelos()` la vacía. `/api/fuentes` va fuera: lee el volumen (`test/cache-respuestas.test.js`).
- `server/services/cifrasCotizador.js` — casa cada línea del cotizador con su pareja del
  dimensionador; las cifras con pareja no se copian: el texto deja un hueco (`{fwd}`) que la
  siembra rellena (`rellenarSpec`), y lo que difiere sale «en revisión» con las dos cifras.
  También proyecta la guía (`proyectarGuia`) y declara la escala de unidades (`aMbps`).
- `server/routes/` — rutas finas. `fortinet.js` **evalúa** con el mismo `public/js/fortinet-motor.js`
  del navegador; `starlinkSizing.js`, con el mismo motor de Starlink.
- **Sincronización** (`routes/sync.js` + `services/aiSync.js`; documentación en
  `docs/sincronizacion.md`). **Analizar** corre en cualquier entorno; **`apply` no escribe en ninguna
  parte** (503 en todas, desde el ADR-3). El cambio durable se hace así: se descarga la propuesta y
  `aplicar-propuesta.yml` la aplica sobre `legacyData/` con anclaje (`npm run propuesta`: el
  `oldValue` tiene que casar con el catálogo de hoy, URL oficial obligatoria, las altas nunca se
  aplican solas). **Una hoja CSV/XLSX se contrasta primero sin IA** con `public/js/contraste.js` (el
  mismo archivo que el navegador): si reconoce todas las columnas no hay llamada al modelo ni hace
  falta clave; si no, el modelo recibe solo la columna del equipo y las no reconocidas. Un PDF o un
  texto van al modelo, **Claude Opus 5.5 (`claude-opus-5-5`) con `effort: 'high'` explícito** (su
  valor por defecto es `medium`), salida con esquema (`output_config.format`), `fallbacks:
  'default'` ante un rechazo, catálogo e instrucciones cacheados. Sin `ANTHROPIC_API_KEY`, lo que
  necesita el modelo responde 503 (`SinClave`); aquí vivió un simulacro que inventaba propuestas y
  se retiró. El tipo del adjunto lo decide la firma del contenido (`firmaArchivo.js`), no el
  mimetype.
- `server/fuentesSubidas.js` — carga manual de la fuente oficial por fabricante (permiso `sync`) en
  el volumen persistente: **actualiza la procedencia, no reescribe cifras** (subir no es
  contrastar). Una vigente por fabricante; la anterior pasa a un histórico consultable. Solo se
  borra lo cargado: lo de `fuentes.js` se quita con un commit.
- `server/seed/legacyData/fuentes.js` — la procedencia como datos: documento, URL, fecha (`null` si
  no consta, que nunca es «reciente»), `hash`, `estable`, `cubre` y `campos` (qué campos respalda,
  contrastados contra las claves reales de `MODELS`; `campos: null` es «no consta» y exige
  `dominio: 'precio'` o `porQue`) y **`modelos`** (qué equipos respalda: ids, series, códigos de
  ficha o `'*'`; `[]` es «ninguno» y la ausencia, «no declarado»; cada elemento existe en el
  catálogo, el texto de la entrada lo nombra y ningún equipo queda sin fuente:
  `test/fuentes-modelos.test.js`). Un documento que su fabricante ya no publica lleva `retirada: {fecha, motivo}` (solo con el 404 visto en dos corridas): sale sin enlace, «Retirada por el fabricante», y el vigía lo cuenta aparte (`test/fuentes-retiradas.test.js`). La pestaña «Fuentes y Referencias» la pinta con dos columnas
  distintas: **Estado** (antigüedad) y **Vigilancia** (si el documento sigue siendo el mismo).

## Páginas y módulos del navegador (`public/`)

Cada página es un `.html` (marcado y `<style>`) más su script en `public/js/`. **Sin JavaScript en
línea**: la CSP es `script-src 'self'`, así que un `<script>` en línea o un `onclick=` no corren;
los manejadores van por la delegación de clics existente. `style=` en línea sí está permitido.

- `index.html` (portal): catálogos por fabricante, **Comparador** (`comparador.js`: ~30 filas en
  matriz, tres estados por casilla —`dato`, `sinDato`, `noAplica` declarado a mano en `NA` con su
  motivo, nunca deducido—, flecha de «mejor» solo entre cifras de la misma base, recuento de huecos
  por equipo), **Calculadora de Throughput** (`calculadora.js`: se dimensiona con la cifra de la
  capa que pide el perfil; un modelo sin esa cifra **se aparta con su motivo**, nunca se rellena
  con la de otra capa; la inspección TLS es otra ruta, no un peldaño; línea de cobertura por
  perfil) y el panel de sincronización. Ambas herramientas se repintan al cambiar un control.
- `cotizador.html`: BOM multifabricante. Recibe el BOM entero del dimensionador; la identidad de
  una línea (`identidadLinea()`) es el SKU para una referencia y fabricante+modelo para un equipo.
  Los filtros salen de `CATALOG`, no de una lista escrita.
- Dimensionadores: Huawei, Cisco, Fortinet, MikroTik, Aruba, Juniper, Nokia 7750 SR y Nokia 7220
  IXR (fabric leaf-spine, el único que no elige un equipo), más Starlink LEO.
- `guia-diseno-interactiva.html`: topologías; pinta lo que decide `proyectarGuia`. Cada rol lo
  pinta algún nodo y cada nodo tiene recomendaciones (`test/guia-topologias.test.js`). La guía
  **puede citar equipos fuera del catálogo** (decisión del dueño, 2026-10-07): salen marcados
  «Fuera del catálogo: cifras sin contrastar» y a «Consultar».
- `login.html`, `cuenta.html`, `usuarios.html`.

Módulos compartidos:
- `ficha.js` — selección de equipo y ficha completa en los siete dimensionadores de un equipo.
  **Elegido a mano y heredado no son lo mismo**: solo persiste lo que alguien eligió (desplegable,
  enlace, almacenamiento); lo heredado sigue al recomendado, y hay «Volver al recomendado».
  `FICHA.rango()` es la única regla de fin de venta: 0 vigente, 1 línea anterior (`legacy`), 2 fuera
  de venta (`eol` o `eolAnnounced.lastOrder` vencido). **Semáforo de ciclo de vida de cinco
  estados**: el verde solo se pinta si una fuente con `eolAnnounced` en sus `campos` respalda al
  fabricante (hoy Cisco y Juniper); los demás declaran que el catálogo no trae el ciclo de vida.
  Secciones comunes: características, alimentación (cinco estados: `true`, `false`, `'opcional'`,
  `'no-aplica'` y «no consta», nunca `undefined` leído como `false`), puertos (configuraciones
  alternativas, no acumulables; un chasis modular no publica densidad), **criptografía
  post-cuántica** (`seccionPqc`, de `m.pqc` con su fuente: `mlkem` —algoritmo ML-KEM, G2 con IOS XE
  26.1 y FortiGate con FortiOS 7.6.1—, `ppk` —clave precompartida de RFC 8784: SRX de gama alta,
  Catalyst 8000, ISR 1000 y ASR 1002-HX/1006-X con IOS XE 17.11/17.12, EdgeConnect y los 20 MikroTik
  con RouterOS 7.21 (donde su ficha o su manual dice «RouterOS v7», donde el changelog oficial de una
  versión posterior nombra el equipo, y CHR)— y `macsec` —MACsec/ANYsec
  simétrico, Nokia 7750 y SR-1x—, cada uno dicho como lo que es; la PPK de un sistema operativo no
  se extiende a un modelo sin documento de que corre esa versión (el boletín de fin de venta da la
  última de cada ASR: el 1001-X se queda en la 17.9, y lo dice como «no la trae», `pqcNo`); sin
  documento, «no consta»; **cada `pqc`/`pqcNo` cita su documento por la URL de su entrada en
  `fuentes.js` (`urls`)**, la prueba exige que esa entrada respalde el campo y declare al equipo, y
  la ficha («Documento oficial», solo `https`) y «Supuestos» la enlazan; el Comparador del portal lo
  da en una línea; **la PQC de gestión y control** —`pqcGestion`, 2026-10-30: los AR6710-L la dan en SSL,
  SSH y el DTLS del SD-WAN— va en su fila «Gestión y control» y en el Comparador como «Solo en …», nunca
  es `pqc` y «Exigir PQC» no la lee, `test/pqc-gestion.test.js`), licenciamiento, software,
  soporte, referencias de pedido (bajo demanda por modelo) y figuras con su página y rótulo literal
  (frontal, trasera y, opt-in `foto` + `fotoFuente`, una tercera pestaña con la foto de producto a
  color y su propio pie; Juniper y los Cisco que la tienen en su ficha —Catalyst 8500, ISR, ASR, siete
  Meraki MX y seis Secure Router—; las dos viajan también al Excel). Opt-in `inicial`: la cara por
  la que se abre la tarjeta (los Meraki de sobremesa, por la de puertos, que Meraki rotula «Back»);
  `frontNota`, gemelo de `rearNota`, dice por qué falta la frontal (ISR 1116-4P).
  **El ciclo de vida en los desplegables** (`opcionCiclo`, 2026-10-28): fuera de venta y fin de venta
  anunciado salen en rojo fijo y con su texto en el desplegable de la ficha y en el selector de
  modelo de cada página; una sola regla, nunca una marca escrita a mano (`test/ciclo-y-casillas.test.js`).
  El desplegable de la ficha lleva los fuera de venta que cumplen, detrás de los vigentes (Cisco y,
  desde el 2026-10-28, Fortinet: los que el motor solo aparta por `CICLO_VIDA`; elegir uno es un
  override que bloquea la cotización, `test/fortinet-combo-fuera-venta.test.js`).
  Van en su propio grupo al final (`optgroup.optg-fuera`, «Fuera de venta (N) · solo parque instalado»), con el
  contador y una nota que lo dicen; elegido uno, pastilla y barra roja (`test/ficha-combo-fuera.test.js`).
  **Los que no cumplen**, `noCumplen` (Huawei, PR #231; los siete desde el PR #232), van detrás en «No cumplen este
  escenario (N)», con el motivo del motor en la ficha; nunca se recomiendan ni cuentan, y el BOM y el Excel lo avisan
  (`FICHA.noCumple`, `test/ficha-no-cumplen.test.js`, `e2e-no-cumplen.js` abre todos). En Aruba, cuyo selector ya lista el
  catálogo, el motivo va en `motivosNoCumple`; en Fortinet el BOM sigue con el validado y la cotización se bloquea.
  Quien cuente equipos que cumplen en `#verdict-sel` excluye `.optg-nocumple`.
  `escalon` (los siete lo declaran): junto al recomendado, el N+1 (menor métrica estrictamente mayor
  en la cifra del desplegable, nunca fuera de venta; `comparable` lo limita a la misma familia o base
  de medida) y el diferencial de precio solo con precio en los dos; no toca la selección. En la
  tarjeta clavada (`panelFijo`, Aruba) va dentro del detalle: la compacta tiene que caber entera.
- `bom.js` — tabla del BOM, totales con las líneas sin precio contadas («sin cotizar») y Excel.
  `BOM.sincronizar()` repinta siempre (también sin candidato). Referencias añadidas a mano en una
  sola clave para los siete, `fabricante|sku`. Simulador de precio neto, TCO sobre las filas (qué
  es OPEX lo declara la página), perfiles multi-sede de todos los fabricantes en una clave (siete
  páginas, con un solo panel: `BOM.montarPerfiles(opciones)` monta lista, guardar, cargar, consolidar
  y la ventana, y cada página solo declara lo suyo; el marcado también lo pone el módulo
  (`construirPanel`: cada página deja `<section id="panelPerfiles">` con su explicación); los campos que guarda un perfil salen de los del enlace —`CAMPOS_ENLACE` menos `PERFIL_SIN` más `PERFIL_EXTRA`, cada excepción con su motivo, `test/perfil-campos-enlace.test.js`—, y Aruba y Fortinet usan una sola lista, `CAMPOS_ESCENARIO`); no la 7220 IXR ni Starlink; el `vendor` del perfil es la clave de la ruta de catálogo de su
  página —`nokia-sr` en el 7750— y `NOMBRE_FABRICANTE` la traduce al enseñarla), y el
  traspaso al cotizador: el equipo viaja como nombre (su precio lo pone `CATALOG`) y el resto del
  BOM como referencias; falla cerrado si la fila del equipo no casa. El Excel (ExcelJS) lleva
  «BOM» en el índice 0 y detrás **«Supuestos»** (`matrizSupuestos`: fecha, enlace, plataforma,
  resultado que declare `meta.supuestos`, parámetros de `ESTADO.escenario()` y las fuentes que
  **declaran** al equipo en `modelos`, o las que lo nombran si no declaran, con su «Asociación»); el
  consolidado multi-sede no la lleva. Con «Exigir PQC» (`#reqPqc`), «Supuestos» trae además la
  sección de la PQC exigida: si el equipo la cumple, su mecanismo, **la versión mínima de software**
  y la fuente, del `pqc` que cada página pasa en `meta.supuestos`. **El ciclo de vida del equipo** (2026-10-28):
  con `eol`, `eolAnnounced` o `legacy`, «Supuestos» trae su sección (último pedido, sucesor del boletín o
  inferido —dicho como tal—, boletín) y la hoja BOM un aviso en rojo; sin dato no se dice nada
  (`BOM.cicloDe`, `cicloDelEquipo`; `ciclo` en `meta.supuestos` de las siete páginas). El consolidado
  multi-sede, que no lleva «Supuestos», lo dice perfil a perfil en pantalla y en su hoja BOM: cada
  perfil guarda su `ciclo` al crearse, y uno guardado antes dice «sin dato de ciclo»
  (`cicloDePerfiles`, `avisoCicloConsolidado`; `perfiles` en el `meta` del consolidado). Al consolidar,
  `refrescarCiclo` pone al día con el catálogo de la página los perfiles de su fabricante (también los
  guardados sin ciclo), y `refrescarCicloTodos` pide al servidor el catálogo de cada otro fabricante
  presente (`/api/dimensionador/<fabricante>`); si la ruta falla o el modelo ya no está, el perfil
  conserva su foto y lo dice («ciclo a fecha de …», con el motivo). La hoja «Fotos del equipo» (`meta.fotos`: Aruba, Fortinet, Huawei,
  Cisco y Juniper) escribe bajo cada figura su leyenda opt-in (`frontLeyenda`/`rearLeyenda`), como la ficha. Detrás, la foto de
  producto con su pie (`foto`/`fotoFuente`, Cisco y Juniper).
  Llevan leyenda las figuras con números: las de Cisco, las 36 de Juniper y el Aruba 7010 (decidido
  figura a figura en `cisco-leyendas.test.js` y `vistas-leyendas.test.js`); en la tarjeta clavada
  (`panelFijo`) no va el desplegable, solo en la lupa, y el rótulo literal lleva su idioma (`lang`).
- `estado.js` — el escenario en la URL (manda si trae parámetros) y en el almacenamiento local;
  solo se serializa lo que difiere del valor por defecto; lo que va dentro de `[data-inactivo]` no
  viaja; un enlace con parámetros que la pantalla ya no entiende lo dice (`avisoOrigen`), salvo lo
  que la página declara migrar; un `<select>` que el HTML trae vacío y se rellena con el catálogo se
  declara en `opcionesTarde` y se repone cuando llegan sus opciones, o se anuncia si ya estaban
  (MikroTik, `apModel`; Aruba, `pickModel`, que su `change` marca como elegido a mano, y `selTier`);
  `test/opciones-tarde.test.js` frena un desplegable vacío del enlace sin declarar. Y uno de opciones
  escritas en el HTML se declara en `opcionesFijas` (2026-11-12, PR #204; hoy el `accesoVel` del 7220): si
  el enlace pide una que ya no está, `avisoOrigen` dice el campo, lo pedido y lo que quedó
  (`e2e-enlace-opcion-retirada.js`); nunca en uno que rellena el catálogo, que daría un aviso falso.
- `procedencia.js` — la pestaña de fuentes (se pide **al verse**, no al abrir la página: `IntersectionObserver`, y sin él en el acto; 2026-11-01, PR #120, `test/procedencia-perezosa.test.js`; y **solo su fabricante**, `/api/fuentes?vendor=<code>`, como «Supuestos» y el arranque de Fortinet —misma forma, 404 si no existe; sin el parámetro, los siete—, PR #121, `test/fuentes-por-fabricante.test.js`; leer, subir, borrar, contrastar en el acto con
  `contraste.js`: cambios, altas, sin cambio y columnas ignoradas; nunca adivina un mapeo); y
  «↻ Actualizar fuentes», 2026-10-29: `/api/fuentes/:vendor/salud` con `server/vigiaEnVivo.js` vuelve a
  leer cada documento y lo clasifica contra el lock con la regla del vigía —columna «Comprobado
  ahora»—; solo lee, 10 min de caché por fabricante, cuatro descargas a la vez).
- `fuentes-portal.js` — **«Fuentes oficiales» del portal** (2026-11-01, PR #118): «Comprobar los siete» llama a
  la misma ruta de salud para los siete de `NAVFAB.FABRICANTES`, **de uno en uno** (`comprobarEnSerie`: el
  siguiente cuando el anterior respondió; siete a la vez serían veintiocho descargas contra los fabricantes),
  y pinta una fila por fabricante con su enlace a `?tab=src`. Solo lee. `test/fuentes-portal.test.js` fija la
  serie y `e2e-fuentes-portal.js` la mide en la red con la ruta simulada. **«Vigía semanal»** (2026-11-02,
  PR #122): lo que dejó el vigía en el lock, con su fecha, de `/api/fuentes` pedida al abrir la sección y una
  vez (`resumenVigilancia`); lo del lunes y lo de ahora, en columnas distintas. Encima, **la última corrida del
  vigía fusionada en main** (`vigiaRevisado`, el `revisado` del lock, en cada fabricante de `/api/fuentes`;
  PR #124), con aviso pasados 8 días (`DIAS_AVISO`): el vigía deja su lock en la rama `vigia/fuentes`.
- `navegacion.js` — barra de fabricante (anterior/siguiente conservando el paso, `Alt`+flechas).
- `tabla.js` — ordenación por columna; la coma es separador de miles y el punto decimal, y «sin
  dato» va siempre al final.
- `fuentes.js` — las tipografías no bloquean el render (va en `PUBLICO`).
- `public/controles.css` — la hoja común de los ocho dimensionadores con casillas (Starlink no:
  usa interruptores): el rojo del ciclo de vida en los desplegables (`#B42318`, nunca `--red`, que
  es el color de marca de cada página) y la fila de la casilla de función marcada, resaltada con el
  acento de la página al 6 % (AA con el texto gris), sin moverse de sitio. **`[hidden]` gana siempre**
  (2026-11-01, PR #115): `[hidden]{display:none !important}` aquí, en la hoja de Starlink y en el
  `<style>` de las otras seis páginas, en vez de una regla por clase; el `!important` gana también a un
  `#id{display:flex}`, y `test/oculto-visible.test.js` exige que cada página la alcance y frena un
  `display` de autor con `!important` distinto de `none`. **Y es la única forma de ocultar** (2026-11-03,
  PR #127): se pone y se quita `.hidden = true/false`; ni la clase `.hidden`, ni `style.display`, ni un
  `display:none` en línea (que quitar el atributo no deshace), y la misma prueba los frena.
- `funciones-activas.js` — el panel «Funciones activadas» arriba de la columna de resultados de esas
  ocho páginas (2026-10-28): una pastilla por casilla de función marcada, con el mismo resaltado que su
  fila y un clic que lleva a ella. Lee las rejillas `.cols`/`.dim` (parámetros en la primera hija,
  resultados en la segunda), con las mismas exclusiones que la hoja (`test/funciones-activas.test.js`);
  se repinta también cuando la derecha se recalcula. Sin tocar el código de ninguna página. **Lo que trajo la función** (2026-10-29):
  al marcar una casilla, la foto del texto de la derecha (en el `click`) se compara con la de tras el
  recálculo y lo nuevo va `.fa-nuevo` con «Apareció al activar «X»»; el panel lo cuenta y lleva al
  primero; nunca un mapa función→fila. Junto a
  la tarjeta clavada (`.col-fijo`, Aruba y Juniper) va FUERA de ella, como pieza de la rejilla encima:
  dentro la alargaba y se soltaba antes del fondo (`e2e-sticky.js`).
- `actualizar.js` + `public/actualizar.css` — el botón **«Actualizar»** de los nueve dimensionadores
  (2026-10-29, petición del dueño): arriba de la columna de parámetros (en Starlink, bajo la cabecera
  del panel), valida los campos visibles con sus reglas del HTML (`min`, `max`, `step`, `required`),
  recalcula con la función que cada página registra en `window.DIMENSIONADOR_ACTUALIZAR` (devuelve
  `false` si el catálogo no llegó, y el botón lo dice) y lo anuncia en `role="status"`. Una página
  nueva registra su recálculo completo y carga los dos archivos (`test/actualizar.test.js`). **Detector**
  (2026-10-31): si su recálculo cambia el texto de resultados (el mismo que leen las baterías e2e), dice
  «El resultado no estaba al día…» con el último campo tocado y deja `[actualizar]` en la consola con
  página, campo, enlace y hora; junto al aviso, «Copiar informe» lleva ese mismo texto al portapapeles (2026-11-01, PR #107; desaparece al volver a estar al día); nada sale del navegador (`e2e-boton-detector.js`).
- `por-funcion.js` — **«por <función>» en la fila del BOM** (2026-10-29, PR #70; complementa el
  resaltado de `funciones-activas.js`): la fila que existe solo porque se pidió una función lleva
  `por` (id de su casilla), puesto en el mismo `if` que la crea o traducido del `req` del motor con
  una tabla que repite la lectura de la página (`test/por-funcion.test.js`); `bom.js` pinta
  `data-por` y la etiqueta con un botón a la casilla. Falla cerrado; ni el consolidado ni el Excel la
  llevan. Cisco, Fortinet, Huawei, Aruba y MikroTik; se carga sin `defer` antes del `<body>`.
- `pqc.js` — **el requisito «Exigir PQC»** (2026-10-27), una sola regla para los siete
  dimensionadores y para el motor de Fortinet en el servidor: `''` no se exige, `'clave'` basta un
  mecanismo quantum-safe documentado (PPK, MACsec/ANYsec o ML-KEM), `'mlkem'` exige ML-KEM. Sin
  `pqc` documentado el equipo se aparta con «no consta en ningún documento oficial», nunca «no la
  tiene»; con ML-KEM exigido, una PPK o un MACsec no bastan y se dice qué trae. **Un «no» solo con
  documento** (2026-10-28): `pqcNo: {motivo, corto, fuente}` (hoy el ASR 1001-X, que su boletín deja
  en la 17.9) aparta con «no la trae — <motivo>» y la ficha y el Comparador lo dicen; nunca junto a
  `pqc`, y sin `fuente` se lee como «no consta». **Un `pqc` de un solo sistema operativo** (2026-10-28):
  `so`/`soNombre` (los gateways de Aruba, PPK solo con AOS-8); la página pasa el del escenario
  (`PQC.motivo(m, nivel, {so})`, también la hoja «Supuestos» por `meta.supuestos.so`) y, si no es
  ese, aparta con «con AOS 10 no consta»; sin `so` o sin contexto, la regla de siempre. Cada página lo
  ofrece en `#reqPqc` (mismas opciones, `test/pqc-requisito.test.js`) y carga `pqc.js` antes que su
  motor.

## Reglas del catálogo

- **Se dimensiona con la cifra de la capa que se pide; si el catálogo no la trae, el modelo se
  aparta con su motivo.** Nunca se sustituye por la de otra capa: produce propuestas cortas por un
  orden de magnitud (FortiGate 60F, 14,3x; SRX345, 10x). Aplica a la calculadora, al comparador y a
  cada dimensionador.
- **Fuera de venta se muestra, pero no se recomienda.** `eol` oculta el equipo del portal, el
  cotizador y la guía; en un dimensionador sigue visible para el parque instalado. Un fin de venta
  anunciado (`eolAnnounced: {pid, lastOrder, sucesor, url}`) se marca y sigue siendo elegible
  hasta su `lastOrder`, y después cae solo; desde el motor Fortinet 7.5.0 (2026-12-14) avisa
  (`FIN_VENTA_ANUNCIADO`) y no se recomienda mientras un vigente cumpla. Un conjunto de fuera de
  venta que no casa con ningún modelo avisa al arrancar.
- **Precios:** `elp` (texto) con `elpN` (número), sin descuento de canal ni impuestos. Fortinet sale
  de una sola lista firmada (`2026Q4 Mid Price list_AMER_FINAL_EFF 120726.xlsx`, vigente desde el 07-dic-2026): lo que no trae
  queda sin precio, marcado `fueraDeLista`, nunca con otra edición. Aruba tiene List Price del
  distribuidor solo donde el SKU está confirmado. MikroTik, Juniper y Nokia no tienen lista.
- **La lista del distribuidor de Aruba nunca entra al repositorio**: `npm run lista-aruba` extrae
  solo cinco columnas permitidas al CSV del cotizador y sus pruebas usan fixtures sintéticos.
- **Un importador ancla antes de escribir**: una fila se acepta solo si al menos dos columnas casan
  con lo verificado y ninguna lo contradice (`--force` pisa lo que difiere en una fila que sí
  ancla; `--sin-contraste`, para la que no). **El doble anclaje caza una fila desplazada, no una
  edición vieja**: entre dos documentos oficiales manda el más reciente, y si uno remite a otro,
  manda ese otro.
- **Los puertos, las piezas y las ópticas del BOM salen de la «Ordering Information» y de las
  matrices oficiales**, modelo a modelo; un «compatible» no es un «se pide», y lo que depende de
  una elección va en una línea «elegir una».
- **Renombrar una página exige redirigir la anterior** (`RENOMBRADAS`), conservando el querystring.

## Fabricantes: lo que cada uno tiene de propio

**Lo común: cada fabricante tiene un motor** (ADR-1 de la auditoría del 2026-11-10):
`<fabricante>-motor.js` (Aruba, `aruba-reglas.js`; Nokia, uno por dimensionador), que carga igual en
Node que en el navegador. **Una regla nueva va al motor, no a la página**, que lee la pantalla y pinta,
y mover una regla de la página al motor deja su caso en `scripts/equivalencias/`. Cada motor declara
`VERSION_MOTOR`; la página la pasa a `BOM.fijarCatalogo` y «Supuestos» la enseña en «Versión del
motor» (`e2e-trazabilidad-catalogo.js`): un Excel dice con qué reglas se hizo, así que se sube al
cambiar una regla. Donde el motor ordena candidatos, el empate termina en el id natural
(`localeCompare` numérico), nunca en el orden del catálogo.
**Los ocho se llaman con una sola firma** (2026-11-12, PR #194): `server/services/contratoMotores.js`
envuelve cada motor sin tocar la suya —`evaluar(fabricante, escenario, catalogo, opciones)` da
`{ fabricante, version, candidatos, recomendado, apartados, nativo }`— y `test/contrato-motores.test.js`
les exige lo mismo sobre el catálogo de su ruta: el recomendado sale de los candidatos y no está fuera
de venta, nadie es a la vez candidato y apartado, y barajar el catálogo no cambia el recomendado. Una
envoltura no decide; un motor nuevo entra con su envoltura y su batería. El orden y el recomendado
salen siempre del motor, que recibe la regla de FICHA en `opciones` (`rango`, `recomendar`): en Aruba,
`ArubaReglas.evaluar`; en Cisco, `orden` y `recomendado` de `evaluar` (PR #203).

- **Fortinet** (`public/js/fortinet-motor.js`, `fortinet-reglas.js`; historia en
  `docs/rediseno-fortinet.md` y `docs/auditoria-fortinet-2026-09-23/`). **Arquitectura aprobada por
  el dueño el 2026-10-07: veredicto GO.** Una sola verdad: `evaluar(escenario, catálogo)` corre en
  el navegador y en `POST /api/v1/fortinet/evaluations`, que confirma cada salida comercial por
  huella y versión de catálogo (409 si difieren) y la audita. Ejes independientes (`EJES`) con su
  cifra oficial; las funciones fijan un **piso de capa**, no un recargo (`FUNCIONES`,
  `capaEfectiva()`); la inspección TLS es un eje propio; el overlay SD-WAN es un segundo techo
  (`min(capa, IPsec / fracción)` con un 6 % de ESP, supuesto declarado); sesiones y CPS derivados de
  los usuarios (30 s de vida media, supuesto editable); límites de plataforma sin techo de
  utilización. Los vecinos BGP salen de la **Maximum Values Table** de FortiOS 7.6.7, y de la 7.6.8 donde aquella no los da (400G, 3000G y 3500G) (su API,
  traída por Actions), anclada columna a columna con políticas y túneles del Product Matrix al
  cargar; sus filas de vecinos OSPF (los declarados a mano) y de VRF no se usan, y no publica
  rutas aprendidas. El BOM sale solo del modelo validado; la puerta READY/WARNING/DRAFT/BLOCKED bloquea
  Excel, copiar y enviar con un P0, un SKU sin casar o la lista vencida, y el override exige motivo.
  Si el override solo choca con `CICLO_VIDA` (cumple el escenario), su caja ofrece declarar ampliación o
  renovación en un clic (`motivo-ciclo`), que lleva a la justificación sin escribirla.
  **Auditoría del 2026-12-14 (motor 7.5.0):** entre los que cumplen, uno más barato de lista con la misma
  holgura o más gana al del segmento (`porPrecio`, sin chasis ni variantes no pedidas), y cuando el segmento
  sube la elección por encima de uno menor que cumple, lo dice (`porSegmento`). En renovación y co-term el
  modelo del BOM es el de `comercial.serieInstalada` (`modeloInstalado`); un texto que no nombra un modelo
  del catálogo bloquea. Con usuarios se piden las sesiones por usuario o las medidas (bloquea la cotización,
  no el diseño), y Threat Protection con SSL profundo avisa: Fortinet no publica esa combinación. Los
  FortiGate fuera de venta traen de la lista sus servicios a 12 meses: `npm run skus` los ancla por el
  nombre y el código de sus licencias (`test/fortinet-mejoras-auditoria.test.js`). **1200G y 1201G** (motor
  7.6.0, 2026-12-15, pedido del dueño): entran con las cifras OBJETIVO de su folleto FG-1200G-PB-20260813, sin
  SSL, consumo, VDOM ni topes, y marcados `cifrasObjetivo`; toda cotización con ellos lleva el aviso
  `cifras-objetivo`. Cuando Fortinet publique la ficha, sus cifras sustituyen a estas y la marca se quita.
  **El texto «Interfaces» sale de `PUERTOS`** (`textoPuertos`, 2026-12-24, PR #235), también en el cotizador (`{ifaces}`) y el
  portal: escrito a mano no casaba con la ficha en quince series. `PUERTOS` cuenta los de datos, sin gestión ni HA
  (`test/fortinet-interfaces.test.js`). **Cada lunes se contrasta con la «Ordering Information»** (2026-12-25, PR #236):
  `scripts/puertos-fortinet.js` lee la línea de pedido de cada SKU en las fichas que ya baja `contrastar_figuras`, también si
  la edición no cambió, y el issue dice DISTINTO o ERROR; un modelo con puertos va en `MODELOS_DE` o en `SIN_FICHA` con su
  motivo, y lo que la ficha no desglosa o repite, en `DEDICADOS` o `REPETIDAS` (`test/puertos-fortinet.test.js`).
  Un SKU nunca se busca con el marcador `-DD`. Figuras desde la página «Hardware» de cada ficha; los diez FortiWiFi, con su propio dibujo de las fichas FGFWF (`fwf-*.webp`, 2026-11-09, PR #148), nunca el de su FortiGate, y los FortiGate con módem (40F-3G4G, 50G-5G y 51G-5G) con el suyo (PR #188). En una página con dos dibujos casi iguales, la caja se confirma por un detalle que solo tiene uno (rótulo, antenas), no por la correlación: la trasera del FortiWiFi 50G-5G-II y el frontal del FortiWiFi 50G tuvieron la caja del dibujo del FortiGate de su misma página hasta el PR #188. Desde el PR #191, `npm run figuras-fortinet` frena dos cajas de la misma página que se solapan más de la mitad de la menor, salvo las de `SOLAPES_DECLARADOS` con su motivo. Y `--rehacer` compara cada recorte con las demás figuras de su documento solo donde las dos difieren (PR #202): si se parece más a la vecina sale DUDOSA y no se aplica (`--aunque-dudosa` la fuerza); dos figuras sin nada que las distinga se dicen «indistinguibles» (las traseras del 30G). La imagen entera no sirve para eso: el ruido de remuestrear pesa más que el rótulo. **Cada figura está en `scripts/figuras-fortinet.lock.json`** (2026-11-09, PR #149): documento y rama `fuente/*`, página, caja en puntos PDF —medida por correlación con la figura servida, no escrita—, tamaño y huella; `npm run figuras-fortinet` frena una figura sin lock, tocada a mano o de otra página que su pie (`test/figuras-fortinet.test.js`), y `--rehacer` la saca de nuevo de su PDF (Poppler y `cwebp` o Pillow) y dice si la ficha es de otra edición. **El vigía las vigila** (PR #152): cada documento lleva su `url` y `urlDe` (de qué informe de `fuente/*` sale; el vigía solo mide las que tienen entrada en `fuentes.js`), y el job `contrastar_figuras` las baja cada lunes con `--traer`: misma edición, nada; otra, rehace sus figuras y el issue dice IGUAL o DISTINTA; lo que no baja es ERROR. **Cada ficha o guía de hardware que `fuentes.js` cita es una entrada con un solo documento, con URL y estable** (PR #155; once), y entra al lock del vigía con la huella de la copia leída, nunca con la de la primera medición (`test/fuentes-fichas-fortinet.test.js`); y la URL de cada una es la misma en el lock de figuras, por nombre de archivo (PR #158; las coreanas de 100F y 200F, sin figuras, declaradas aparte).
  **HA y FortiGuard** (F3, 2026-10-28): una suscripción por nodo, salvo en activo-pasivo de las
  series que la guía de FortiOS 7.6.6 nombra (`haLicenciaUnica`: 40F, 60F, 70F, 80F, 100F y
  variantes, con su SKU de HA y su heartbeat), que admiten una sola. Con la casilla «Licencia FortiGuard
  única del par» (`comercial.haLicenciaUnica`, solo existe si es `true`: la huella no cambia) el BOM la
  cotiza —2 × SKU de HA con `precioHa` y un bundle, sin el combinado— si todo lo que pide la guía está; si
  no, sigue por nodo con su motivo. Los SKU a la carta no se registran al vSN: siguen por unidad y avisan.
  La página lo dice con `licenciaHa()` y `unicaCotizada()`.
  **Wi-Fi y WAN celular** (2026-11-04, PR #140, encargo del dueño): los FortiWiFi y los FortiGate con módem
  son **variantes** (`fortinetVariantes.js`, `m.variante`) que copian de su base solo la celda común de su
  ficha por serie y ponen lo de su columna (SKU, consumo, radio `wifi`, módem `celular`); PQC, BGP y fin de
  venta no se heredan. La PQC la llevan las doce que nombra «Supported models» de FortiOS 7.6.7, por su
  código (`RN767_SOPORTADOS`, con la misma regla que el 3800G; PR #146; FortiWiFi 50G-SFP y 50G-DSL, de la ficha R17 con sus figuras, PR #181); el FortiWiFi 50G-5G-II, no. **Una variante solo compite si se pide su función o se elige a mano** (`variantePedida`),
  así que nada cambia sin pedirla. `fisico.wifi`, `fisico.celular` (`4g`/`5g`) y `fisico.celularVia`
  (`integrado`/`extender`, obligatorio con celular) solo existen si se piden: la huella de lo guardado no
  cambia. Con `extender`, el FortiGate se elige como siempre y el FortiExtender (`FORTIEXTENDER`, de su ficha)
  por generación y bajada de los enlaces `4G/5G`, uno por enlace y dos como mucho por FortiGate. La tabla lleva el 511G-WiFi (2026-11-10, PR #172: mismo módem y cifras que el 511G, que va antes y gana el empate; su SKU con código regional, `skuRegional`), y el WAN 50G, el 511G y el 511G-WiFi tienen figura de la ficha R57 con leyenda en `fortinet-vistas-equipos.json` y el mismo lock que las de los FortiGate (documento `FortiExtender.pdf`); los 101G, 201F, 202F y 211G, que la ficha no dibuja, la tienen de su QuickStart Guide (PR #185; el 201F y el 202F rotulan sobre el dibujo y no llevan leyenda): el mapa admite los ids de `FORTIEXTENDER`. La página enseña las figuras del FortiExtender elegido, las dos caras con su leyenda (`figuraExtender`), y el Excel las lleva a «Fotos del equipo» detrás del FortiGate (`fotos.acompanan`, `BOM.equiposDeFotos`; PR #187). Desde el PR #190 la tabla lleva los doce de la ficha y la guía de pedido: el 200F (sin módem, nunca sirve un enlace 4G/5G) y los Vehicle 211F, 212F y 511G y el Rugged 511G, de la ficha Rugged FEXR-DAT-R08, que solo compiten al pedir su entorno (`fisico.celularEntorno`: `vehiculo` o `exterior`; solo existe si se elige); todos con figura; el Vehicle 212F, que la ficha no dibuja, de su QuickStart Guide (PR #200). Los FortiWiFi
  llevan el SKU con `[RC]` (código regional, no se elige) y su equipo va «consultar»; sus licencias también
  (`listaSinExtraer`: la lista no se extrajo para ellos, que no es «no la trae»), salvo las de los cinco con
  `lic` declarado (30G, 31G, 51G, 50G-SFP y 50G-DSL, PR #214), que cotizan de su bloque; las variantes celulares
  se cotizan por SKU exacto de la lista (`test/fortinet-wifi-celular.test.js`, `e2e-fortinet-wifi-celular.js`).
  **Versión de FortiOS** (`software.fortiOS`, `FORTIOS.versiones`; por defecto 7.6.3+): decide qué funciones
  existen, no qué cifra aplica. **8.0 (8.0.2)** (2026-11-10, PR #166, encargo del dueño) aplica lo que dicen sus
  Release Notes, leídas: solo compiten los modelos de «Supported models» (`RN802_SOPORTADOS`; el que no está se
  aparta con `FORTIOS_MODELO`, hoy el FortiWiFi 50G-5G-II), el modo túnel SSL-VPN está retirado y los modelos
  de 2 GB no admiten inspección proxy. Los topes que su Maximum Values Table da distintos entran por modelo y solo
  con esa versión (`porVersion`, `conVersion`; PR #190: FortiSwitch de 50G, 200G y 2600F, que hoy es lo único que cambia); el resto y las cifras de rendimiento, los de 7.6.7. Las novedades de su guía «New Features» se listan en la
  ayuda con su título literal y no cambian ningún cálculo (`test/fortinet-fortios-8.test.js`,
  `e2e-fortinet-fortios-8.js`). Una rama nueva es una entrada del catálogo, no código en el motor. La versión del motor
  lleva su nota fechada encima, y la prueba exige que la última nota sea la de `VERSION_MOTOR` (PR #177).
- **Aruba** (`dimensionador-aruba-edgeconnect.js`, `aruba-reglas.js`, `motor-ingenieria.js`). El
  caudal es el **Multi-Underlay Builder** (filas `{tipo, medio, down, up, rol}`; un respaldo ocupa
  puerto pero no suma); `migrarEstadoV1()` traduce los enlaces viejos. **Cada enlace va a un puerto
  real** (`PUERTOS` en `aruba.js`, contado de su `ifaces`; `ArubaReglas.asignarPuertos`, más 2 LAN):
  un RJ-45 solo va a cobre nativo (en una jaula es «SFP 1G» con el transceptor 1000BASE-T), y el
  modelo sin puerto para algún enlace sale con su motivo. **Con el par EdgeHA**
  (`asignarPuertosPar`, 2026-10-27) se audita el par: cada enlace aterriza en un chasis, y cada uno
  reserva sus 2 LAN y el puerto de la interconexión, del mismo tipo en los dos («any LAN or WAN
  port […] match the media type and speed […] not MGMT», página EdgeHA del Orchestrator). La interconexión va
  por ESE puerto en el builder, el asistente de cableado y el BOM (`interconexionEdgeHA`): por cobre,
  un latiguillo y ninguna óptica; por jaula, 2 ópticas de una velocidad que esa jaula admite. El medio no elegido a mano sigue al
  caudal (todo RJ-45 del catálogo es de 1 GbE). Una elección manual que no cabe se respeta hasta
  que cambien los enlaces. Sin selector de segmento: el tamaño de sitio lo fija el arquetipo. EdgeConnect se dimensiona
  contra su rango WAN publicado; los gateways 9000/9100/9200, contra firewall, clientes y APs, con la
  capacidad del 9200 ligada a la licencia. Boost en bloques de 100 Mbps, un pool por fabric, máximo
  entre escenarios de falla; el breakout no descarga más de lo que cabe por Internet (M4). Central
  por serie (`CENTRAL_POR_SERIE`); IDS/IPS con su cifra (`idsMbps`, la de modo en línea: los
  gateways del VSG, los EdgeConnect de su data sheet `a00109847enw` y el EC-XS de su spec sheet;
  DTD solo en EdgeConnect). La línea
  AOS 8 (7000/7200) está **fuera de venta** (por fecha o por `RETIRADOS_SIN_FECHA`), visible para el
  parque instalado; sus **Reman** (SKU `…AR`) se siguen cotizando si la lista versionada los trae.
  **Ópticas de la línea EC-10xxx según el Hardware Reference Rev V** (ago-2026; el VSG remite a
  él): 1G y 10G en 10106/10108/10150, 25G solo en el 10150; el 10106/10108 tiene cuatro jaulas SFP
  (dos SFP+ en wan0/wan1, dos combo de 1G). Un accesorio con compatibilidad oficial y sin fila de
  lista transcrita (R9Y49A) va «consultar» con `sinPrecio`.
- **Huawei** (`huawei-motor.js`; revisión en `docs/revision-huawei-2026-09-29.md`). La plataforma se
  elige antes que el caudal (`#platSeg`: NetEngine AR, A800 E, NE8000). El reenvío (`fwd`) no
  dimensiona SD-WAN (`typ`); las cifras SD-WAN e IPsec de los AR son de los dos sentidos
  (`respaldoBidireccional`). **Un solo tamaño de paquete** (2026-12-16, PR #227): el perfil de tráfico (`TRAFICO`, de 64 a 1.500 B) fija los Mpps y, solo en AR y vCPE, divide el caudal IMIX por `min(1, bytes/340)`; en A800 E y NE8000 la capacidad no se divide (el paquete corto lo mide su límite de Mpps). La antigua trama (`frame`) solo la lee la línea base legada; `traficoDe()` traduce enlaces y perfiles viejos. **Con paquetes más grandes que el IMIX** (motor 1.3.0, PR #228), cada AR se compara con la cifra que su ficha publica al mayor tamaño que no pasa del perfil (`cifraCapa`, `m.porTamano`: 512 o 1.400/1.420 B, leído de `FICHAS` y anclado a la IMIX del catálogo; nunca se interpola); el orden de candidatos sigue a la IMIX (`capImix`). En Huawei **EOS no es fin de venta**: EOM es el último pedido. El BOM
  sale de la «Ordering Information» (el AR8700-8 pide su SPU-700H; el AR6710-H su SRU-700S y una
  fuente PAC300S12-CL o PDC260S12-CL/-DL) y marca `base` lo que hace falta para encender el chasis,
  con su motivo y sin afirmar cuántas fuentes vienen de serie. Cada modelo apartado trae `motivos`
  con cifras (`miss` conserva el texto corto) y `resumenApartados()` los agrupa por cuello; el ×2 lo
  escribe entero `formulaBidireccional()`. Figuras **sin pérdida** (WebP `VP8L`, los píxeles exactos
  del documento) en `public/data/huawei-vistas-equipos.json`; una figura solo se cambia por la de
  otro documento si es el mismo dibujo. Los renders de la Galería de imágenes de Info-Finder solo se
  bajan con la sesión del dueño (desde su Mac); entran con `npm run figuras-huawei`, que exige
  modelo del catálogo, cara, el pie que exige la prueba de figuras (documento o galería, rótulo del
  propio modelo, variante de alimentación), no ser menor que la actual y WebP sin pérdida, y no pisa
  un archivo que comparten dos modelos. **No se edita el JSON a mano**: el importador escribe
  `scripts/figuras-huawei.lock.json` y la prueba frena una figura que encoge o que no está en él. Cada
  figura trae la `captura` de su ficha en la galería, que va a una rama `fuente/figuras-huawei-<fecha>`
  (nunca a `main`) para revisar el pie contra la página. Sin trasera oficial, la pestaña «Trasera» dice por qué
  (`rearNota`). **El ciclo de vida sigue sin respaldo**: pide una cuenta
  Huawei (Info-Finder exige sesión).
- **Cisco** (`cisco-motor.js`; contraste del adjunto del dueño en
  `docs/herramienta-externa-cisco-2026-10-20.md`). La plataforma se elige antes que el caudal
  (`PLATAFORMAS`: IOS XE SD-WAN —Secure Router G2 y Catalyst 8000—, Meraki MX —con los C81x1-G2-MX—,
  ISR 1000, ASR 1000). **Cada cifra lleva su base en `bases`** y la pantalla la enseña: G2 e ISR a
  512 B, reenvío de Catalyst a 1.400 B (el motor avisa), SD-WAN con IQDF, Threat Protection
  (`amenazas`) en EMIX y Meraki sin tamaño de paquete (su `amenazas` es NGFW en detección o
  prevención). En una sede el overlay va contra la capa del perfil y la salida local contra la de su
  seguridad (reenvío, Threat Protection o IPsec hacia un SSE); la utilización es la **suma de las dos
  fracciones** (supuesto declarado). FEC y duplicación son supuestos; duplicar cuenta el flujo
  entero. El descifrado TLS en el router no tiene cifra: sin candidato. Escala publicada que no llega
  y requisito que no consta apartan con su motivo; lo no publicado, avisa. Los túneles se escriben o
  salen de la topología (`tunelesTopologia`: hub y radios o malla, sedes, hubs y transportes; el
  rol lo da el modo), que es aritmética rotulada como supuesto; la cifra escrita manda. **Enlaces WAN a
  puertos reales** (`asignarEnlaces`): cada equipo trae sus `puertos` contados de su ficha (`uso`
  WAN, LAN/WAN —los «Flex L2/L3» y los convertibles— o LAN, que nunca recibe un enlace; `velMin`
  solo donde la ficha o la guía de hardware da el rango —en el MX95/MX105, su página «WAN
  Behavior», y en los mGig WAN de los C8111/C8121-G2-MX, el LED de su guía; en los LAN del C8355-G2-MX es supuesto, `velMinSupuesto`), y cada enlace
  declarado por su entrega (cobre, fibra, DSL o XGS-PON y velocidad de la
  interfaz) va a uno, el más exigente primero; un cobre de 1G puede ir a una jaula con el
  transceptor 1000BASE-T del catálogo, y uno de 10G a una SFP+ con el 10GBASE-T solo donde la guía
  de hardware lo da (`sfp10gt`); la jaula XGSPON/10GBASE-T de las 8100 VAI/VAP y CVAI/CVAP nunca
  recibe una óptica (`sinOptica`) y es la única que admite un XGS-PON (`pon`), con la ONT
  SFP-10G-ONT20-I (`xgspon` en `OPTICS`; la fibra y la distancia a la OLT son del operador); un DSL,
  al puerto `dsl` (ISR 1116-4P y esas cuatro 8100; los NIM DSL están fuera de venta); si no cabe, el
  módulo NIM de la guía de su familia que lleve más enlaces (sin ranura NIM, en el portador
  C-SM-NIM-ADPT(R) de una ranura SM) o se aparta (en el ASR, el motivo cita lo que admite su bahía,
  `BAHIA_ASR`, sin proponer el módulo: chasis fuera de venta); el `maxWan` de Meraki manda, y las `combinaciones` (tabla 5 del
  12X4QC; bahías y 240 GE del C8570-G2, con la bahía 0 caída si la 1 va a 100G según su guía de
  configuración) apartan lo que la ficha no admite a la vez. **Cada fibra
  lleva su óptica por alcance** (`elegirOptica`): con el tipo de fibra (OM1…OM4, monomodo) y el
  tramo en km, la primera de la lista que llega según el `alcance` de la ficha de la óptica (en
  `OPTICS`, columna `reach` de `Optic`), antes la que no pide RS-FEC ni cable de acondicionamiento;
  sin los dos datos, «elegir una»; si ninguna llega, «consultar» y aviso, sin apartar (el catálogo
  no trae todas las ópticas de Cisco). En cobre el tramo se comprueba contra los 100 m del RJ-45
  (`alcanceRJ45`: de su guía de hardware o, si no lo da, la norma 802.3, avisada) o el alcance del
  transceptor. Sin enlaces no se comprueba nada. **Propuestas de conectividad, SD-WAN y seguridad**
  (todas hechas el 2026-10-21; `docs/propuestas-cisco-conectividad-sdwan-seguridad-2026-10-21.md`):
  el enlace celular declara bajada y subida y el PIM sale de su categoría (`CELULAR`, un pico de la
  norma); sede con dos routers (`repartoHa`: cada uno para toda la sede; con TLOC, enlaces
  alternados y una interfaz entre los dos); controladores por equipos del overlay
  (`CONTROLADORES_SDWAN`, recursos 20.18.x); AppQoE con DRE por perfil y conexiones (`appqoe`, sin
  caudal publicado: avisa); Cisco Secure Access en el BOM con sus túneles de 1 Gbps y respaldo
  (`SECURE_ACCESS`); y con «Firewall dedicado», un Cisco Secure Firewall 1200/3100/4200 por la cifra
  de su capa (`SECURE_FIREWALL`, `firewallDedicado`: FW + AVC, con IPS o TLS, nunca otra) y su
  licencia TMC; desde el 2026-10-31 (decisión del dueño, «ficha completa») los 14 están también en el
  portal, generados de `SECURE_FIREWALL` con el hardware de sus fichas y sin `fwd`, y la calculadora los
  lee por IPsec, FW + AVC + IPS y TLS (`test/secure-firewall-catalogo.test.js`); con «Firewall dedicado
  aparte», su ficha va debajo de la del router (`#fichaFw`, `pintarFichaFw`, con FICHA y sus figuras de
  `cisco-vistas-equipos.json`): elegir otro cambia el BOM, y su ciclo de vida se declara sin respaldo
  (`CICLO_FW`), nunca el de los routers (`e2e-secure-firewall-ficha.js`). La cifra de Threat Protection ya incluye URLF y AMP. En SD-WAN un modelo sin
  cifra propia cae a IPsec y la lista lo marca. Licencias G2 por `clase` (S…2XL, guía de pedido) y
  segunda fuente `psu2`; los LIC-SEC no se proponen donde la guía los niega (`secAddon: false`), y en
  autónomo piden Routing Advantage y LIC-R-OP-SWM. **DNA** (`LICENCIAS_DNA`, FAQ de DNA y guía de
  los 8300/8200): el tier sale del tráfico (todo el WAN en SD-WAN, solo el cifrado en autónomo;
  `traficoLicencia`), sin pasar del `dnaTierMax` de la plataforma; plazos 3/5/7, Premier
  discontinuado, 8500 y ASR solo Advantage, Essentials hasta 10 VPN, voz con Advantage; HSEC
  incluida en 8200/8300 y, en el ISR, por encima de VPERF. En Meraki, la licencia por suscripción por clase de equipo (`licClase`:
  LIC-MX-S…XL o LIC-CSR-S/L/XL, -E o -A; la de co-terminación va por modelo y no se publica) y
  SD-WAN+ cita la ampliación `LIC-MX-SDW-<sdwPlus>` solo donde su página nombra el modelo. Los
  Meraki llevan sus ópticas MA-SFP (guía de accesorios SFP), por familia: los G2-MX no admiten la
  SX ni la ZR. Módulos de la guía de pedido de cada familia: G2 (`MODULOS_G2`) y Catalyst 8300/8200
  (`MODULOS_C8K`, con sus límites de ranura). Figuras en `public/data/cisco-vistas-equipos.json`
  (sin pérdida, pie literal, `rearNota` donde no hay trasera; previas a 1.600 px y calidad 90; la
  figura de una familia solo si el documento la rotula para ella, y el pie dice lo que no coincide). **`npm run cisco`** lee las fichas
  HTML traídas (la carpeta de una rama `fuente/*`, o de la red con `--traer`, que es como lo corre
  el vigía cada lunes) y las contrasta con el catálogo celda a celda, en la base que cada modelo
  declara; solo compara y falla cerrado (una ficha de la que no sale ninguna celda, o que no se pudo
  traer, es un 2, no un «todo casa»). También avisa de las referencias de equipo que las cabeceras de
  una ficha nombran y el catálogo no trae (`fueraDeCatalogo`: un aviso, no cambia el código de salida);
  lo que una persona ya miró va a `REVISADAS` con su motivo y no vuelve a avisar.
- **Juniper** (`juniper-motor.js`): SRX y Session Smart Router no se comparan. `fw` (paquetes
  grandes) se muestra y no dimensiona; manda la capa de inspección (`CAPAS`). El SSR se dimensiona
  por capa de cifrado en IMIX (`cap`/`capCif`/`capHmac`, de sus fichas; la de 1.500 B es portada),
  como sucursal o hub, y su inspección va desacoplada en un SRX elegido por capa o en la nube.
  Distribución de Aruba (tarjeta clavada con figuras de la guía de hardware de cada modelo,
  `public/data/juniper-vistas-equipos.json`, sin pérdida, con foto de producto en los 18 y tamaño y
  peso de la tabla física de cada guía). El ciclo de vida respaldado es solo el
  de los SRX: en un SSR la ficha dice que no hay fuente.
- **MikroTik** (`mikrotik-motor.js`, `legacyData/mikrotikPruebas.js` generado por `npm run
  mikrotik`). Se dimensiona con la **celda** de la tabla de pruebas de cada ficha oficial: la fila
  la fijan las funciones (firewall con FastTrack = fast path, que es un techo; sin FastTrack = 25
  reglas de filtro; colas; L3HW solo en CCR2116/2216), la columna el perfil de tráfico (1518/512/64
  B), IPsec 1 túnel en un sitio y 256 en un hub, por cifrado. La prueba es «all port» (suma de
  puertos): la necesidad va ×2 y aparte el caudal por sentido contra `wanMax`. `fwd`/`fw`/`ipsec`/
  precio se **derivan** de la ficha, nunca se escriben a mano. WireGuard no tiene cifra oficial y
  no se estima; la RAM por feed BGP es un supuesto declarado; el PoE cuenta en vatios donde la
  ficha los da (RB5009UPr) y, si la caja trae adaptador, con su tensión × la corriente de la ficha
  (`presupuestoPoe`: el manual dice que la salida va a la tensión de entrada; a 24 V es pasivo, no
  802.3af/at); con «Fuente de 48 V aparte» (`#poeFuente`) mandan los límites de alta tensión de
  la ficha (desde el 2026-10-27 también el L009: 450 mA en su único puerto) y su entrada máxima, el 802.3af/at solo donde el manual lo dice (hEX PoE, PowerBox Pro)
  y la fuente va al BOM sin precio; sin tensión conocida, no se comprueba. La ficha pinta una barra por escenario de falla
  (solo con respaldo) y la del IPsec del respaldo cifrado. Niveles de licencia de la tabla oficial (el 5 no limita OpenVPN; CHR no tiene niveles).
  Figuras de la galería de cada ficha (`public/data/mikrotik-vistas-equipos.json`), sin pérdida y a
  resolución nativa; la galería no rotula la cara: se decide mirándola, y sin trasera no se sirve la
  de un hermano. La tarjeta pinta una previa con pérdida (`frontPrev`/`rearPrev`, opt-in de
  `ficha.js`) y la lupa y el Excel el original. Perfiles multi-sede como Huawei (`BOM.perfiles`).
  **Enlaces WAN** (`#enlacesData`): principal o respaldo, Internet o MPLS, velocidad y entrega; un
  respaldo ocupa puerto y no suma, el caudal es el máximo entre el escenario normal y los de falla,
  y cada enlace va a un puerto del equipo (los puertos salen de la ficha) con el módulo de la
  matriz oficial «wired interface compatibility» (`COMPATIBILIDAD`): lo que marca «-» no se
  recomienda y un equipo que no lista va «a consultar». Cada enlace declara bajada, subida (vacía
  = simétrico; la prueba «all port» suma las dos) y la distancia del tramo: dentro de su velocidad
  va el primer módulo que llega según el «Distance» de su ficha (el cobre, 100 m; el S+RJ10 a 10G,
  30 m; el BiDi avisa de que el otro extremo lleva la longitud de onda complementaria), y un tramo
  al que nada llega aparta el equipo. MPLS principal con respaldo de Internet comprueba además la
  celda IPsec del respaldo. **Caudal, enlaces y sentidos son una sola cadena**: el caudal del
  sitio (sin margen) es la velocidad de cada enlace que no declare la suya (si todos la declaran,
  puede ir vacío); los enlaces dan el peor escenario por sentido; «Sentidos simultáneos» compara
  con la prueba bajada + subida o el sentido mayor (nunca un ×2 que pise la subida declarada); y el
  margen multiplica lo que procesa el equipo (celda de ruteo, IPsec del respaldo, tope de CHR),
  nunca el puerto, que lleva el enlace contratado. Las casillas de los enlaces van en la unidad del
  sitio (el JSON guarda Mbps).
- **Nokia** (`nokia-sr-motor.js`, `nokia-fabric-motor.js`): dos dimensionadores — 7750 SR / 7250 IXR
  (equipo, por plataforma; chasis modulares apartados por densidad) y 7220 IXR (fabric,
  `calcularFabric`). Capacidad en Gbps; `aMbps()` es el único que lo sabe. El acceso del 7220 ofrece solo
  las velocidades que publica algún leaf (`velocidadesAcceso`; la prueba ata el desplegable al catálogo).
- **Starlink LEO**: motor canónico integrado byte a byte (`starlink-leo-dimensionador/` es la línea
  base para verificar su SHA-256). La hoja servida no es la de la línea base: lleva la piel del
  portal y conserva las variables que el motor escribe en línea (`--red`, `--amber`, `--green`,
  `--ink-muted`). Fuera de `navegacion.js` y de `/api/catalog` a propósito.

## Comprobaciones que vigilan el catálogo

- **`npm run catalogo`**: cobertura por campo, ciclo de vida, precios y procedencia; **pantallas**
  (los `campos` de `ESTADO.vincular()` contra los `id=` de su HTML; lo que crea un módulo se declara
  en `TARDIOS` con su ancla); **cotizador y portal frente al dimensionador**, sobre lo que sirve el
  servidor (`scripts/ayuda/pantallas-servidas.js` siembra una base en memoria); lo que va
  «consultar» a propósito (`sinPrecio` en cualquier `legacyData/`, con su motivo, y si el CSV ya trae
  su fila); cobertura del contraste; fuentes que cambiaron sin contrastar.
- **Vigía** (`npm run vigia`, `vigia-fuentes.yml` los lunes en dos jobs: `medir` sin escritura,
  `publicar` sin instalar nada y validando el lock). **Tres estados en el lock**: `hashVerificado`
  (lo que una persona contrastó, no se mueve solo), `visto` y `pendienteDesde`; se limpia con
  `npm run vigia -- --revisado <fabricante> <url>`. Vigila el texto en HTML, los bytes en PDF y,
  en las 20 fichas de MikroTik, **los datos transcritos** (`vigilar: 'ficha-mikrotik'`: la huella de
  lo que `npm run mikrotik` lee, que al transcribir deja el lock verificado); en una ayuda que
  sirve su tema dentro de la navegación entera (Secure Access), solo el `<article>` (`vigilar:
  'articulo'`; sin él, ilegible);
  `--sondeo` mide qué varía entre dos peticiones. Un HTML que, sin scripts, deja menos de
  `TEXTO_MINIMO` (200) caracteres es el cascarón de una aplicación de JavaScript y sale ilegible,
  nunca «sin cambios». Lo que el sondeo midió como no legible sin navegador lleva
  `sinVigilancia: '<lo medido>'` (nunca en una fuente estable): el vigía no lo pide cada lunes y
  el sondeo lo sigue midiendo, en una sola pasada (`--resumen-sondeo` saca el texto del JSON).
  Starlink no está en `vendors.js` pero sí en `FUENTES` (sus ocho `SOURCE_LINKS`, casadas con el
  motor por `test/starlink-fuentes.test.js`); se vigilan sus tres PDF. Cuando el Product
  Matrix de Fortinet queda pendiente, el job **`contrastar`** del vigía corre `npm run matrix` sobre él (sin escritura ni
  token, `npm ci --ignore-scripts`) y el issue dice qué cifras cambiaron; `publicar` valida ese
  informe antes de escribirlo. A demanda, `contrastar_matrix` al lanzarlo a mano; en local,
  `npm run matrix -- <pdf>`. Las fichas de Cisco y Meraki son páginas dinámicas que nunca quedan
  pendientes, así que el job **`contrastar_cisco`** no espera a nada: cada lunes trae las fichas
  que cita el catálogo (solo las que `fuentes.js` declara) y corre `npm run cisco -- --traer`, sin
  escritura ni instalación; `publicar` valida su artefacto y el issue dice qué cifra cambió, qué
  ficha no se pudo leer o qué modelo nombra una ficha y el catálogo no trae. Nada de eso escribe en `legacyData/`: el `--revisado` sigue siendo
  humano. Las figuras de Fortinet tienen su propio job, **`contrastar_figuras`** (ver *Fortinet*), que `publicar` valida contra `scripts/figuras-fortinet.lock.json`. **Un documento inalcanzable no es uno sin
  cambios**, y un 403 no prueba quién bloquea (`npm run candidatas`). Pasadas 4 semanas sin
  contrastar, `verificar` frena (`SEMANAS_TOLERADAS`).
- **Contraste** (`npm run contraste`, dentro del job de `pantallas`): cada caso de
  `scripts/contrastes/` declara su línea base embebida y `medidoEn`; cada fallo sale además en una
  línea `FALLO-CONTRASTE - caso · escenario · detalle` que el workflow publica como anotación
  `contraste` (`test/contraste-anotaciones.test.js`); la cobertura de módulos se
  **mide** en Chromium (funciones ejecutadas; `ejercitado`, `rozado`, `sin conducir`).
- **e2e** (`npm run e2e`, en CI): espera a condiciones con `asentar(page)`, nunca con pausas
  fijas; `resumen()` fija el código de salida. `e2e-campos-en-linea.js` cambia cada campo visible de los nueve dimensionadores y
  compara el recálculo en línea con el del botón «Actualizar» (si difieren, el campo se quedó atrás;
  `EXCEPCIONES`, `PREPARAR`; sus líneas `RESUMEN - ` salen como avisos de la comprobación); recorre
  también los campos que aparecen al marcar otro (`PROFUNDIDAD`, `TOPE`), cada opción de los botones
  segmentados (`.seg`) y los «+ Añadir» con su fila. `e2e-arranque.js` compara el resultado recién abierta
  la página con el del botón, vacía, desde un enlace compartido y recargada; las dos baterías leen los
  resultados con `test/e2e/resultados.js`.
  `e2e-accesibilidad.js` pasa axe (WCAG 2.1 A/AA) y el
  reflujo a 640 px. **Recorrido de límites** (`npm run limites`, miércoles): los hallazgos van a un
  issue; lo correcto se declara en `EXCEPCIONES` con su motivo.

## Documentos de referencia

`IMPORTAR-CATALOGO.md` (procedimiento de importación) · `docs/sincronizacion.md` ·
`docs/decisiones-del-dueno-2026-09-24.md` · `docs/herramienta-externa-cisco-2026-10-20.md` · `docs/propuestas-cisco-conectividad-sdwan-seguridad-2026-10-21.md` (las nueve, hechas o cerradas el 2026-10-21, con su documento) · `docs/ia-en-el-dimensionador-2026-10-27.md` (qué IA cabe en los dimensionadores sin inventar datos; el piloto «del pliego al escenario» se hizo y se retiró el 2026-10-27 por decisión del dueño) · `RELEVO.md` (el informe de relevo de la última entrega: pendientes, mejoras y cómo retomar) · `docs/portabilidad-aruba.md` (tres capas: escenario,
comercial, gobierno del dato) · `docs/revision-huawei-2026-09-29.md` · `docs/manual-usuario/`
(manual a PDF con `npm run manual`; Playwright fuera de `package.json` a propósito) ·
`docs/claude-md-cronica.md` (la historia de cada regla de este archivo).


---

## Protocolo de Integración y Sincronización Gemini <-> Claude Code

Para garantizar que tanto **Gemini** (que lee `GEMINI.md`, el cual importa este archivo) como **Claude Code** (con las skills locales en `.claude/`) operen como un único equipo de ingeniería sobre este repositorio:

1. **Validación Determinista Obligatoria (`node --test`):**
   * Antes de dar por cerrada cualquier tarea o commit, tanto Claude como Gemini dejan `npm run verificar` igual o mejor que en `main`.
2. **Un módulo nuevo entra cargado o no entra** (2026-11-09, PR #162): la propuesta de Gemini de un motor
   unificado (`sizing_engine.js`) y sus rutas (`presales_api_controller.js`) vivió meses en el árbol sin
   que ninguna página ni `server.js` la cargara, y se archivó (`docs/archivo/README.md`, con el commit para
   recuperarla). Una idea de ese tipo va en el motor que la página ya carga, con sus datos en
   `server/seed/legacyData/` y su documento en `fuentes.js`.
3. **Sincronización de Catálogos y SKUs:**
   * Todo SKU nuevo lleva sus cifras y precio **solo con documento oficial**; sin él, `null` («nunca se inventa un dato», que manda sobre este protocolo).
4. **Registro en `CLAUDE.md` y `PENDIENTES.md`:**
   * Cuando Gemini genere nuevos módulos o refactorizaciones, entregará el bloque de actualización correspondiente para `CLAUDE.md` de modo que Claude Code tenga contexto inmediato al abrir el repositorio local.
5. **Grafo de código siempre al día (`graphify`):**
   * Un hook de git (`graphify hook install`, local a cada clon) reconstruye el grafo tras cada commit y cada cambio de rama, lo haga Claude o Gemini. Los `.md` no entran en esa pasada: tras cambiar documentos, `/graphify --update`.
   * Antes de leer varios archivos para ubicarse, preguntar al grafo: `graphify query "<pregunta>"`, `graphify path A B`, `graphify explain X`. Si el grafo falta o está viejo (`graphify update .`), no bloquea: se lee el código.
   * **El grafo orienta, no es fuente**: el dato lo dan `server/seed/legacyData/` y las pruebas; no se cita el grafo como prueba.
