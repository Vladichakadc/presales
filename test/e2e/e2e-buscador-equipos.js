'use strict';
/* global document, window, getComputedStyle */
/* Buscar un equipo por su nombre (2026-12-23, mejora propuesta al cerrar el PR #232).
   Lo que se mide es lo que falló: escribir «ar611w» y llegar a su ficha sin saber fabricante ni caudal,
   en el escritorio y en el móvil (donde la caja estaba oculta), y que esa ficha no parezca una
   recomendación. Después, que cada equipo del catálogo abra la suya sin huecos rotos, y que «Dimensionar
   con este equipo» lo deje elegido en su página, cumpla o no. */
const { cargarPlaywright, abrirSesion, BASE, asentar, contador } = require('./ayuda');

(async () => {
  const { chromium } = cargarPlaywright();
  const browser = await chromium.launch();
  const t = contador();
  const errores = [];
  const nueva = async (viewport) => {
    const page = await browser.newPage({ viewport });
    page.on('pageerror', (e) => errores.push(`${page.url()} ${e.message}`));
    await abrirSesion(page);
    return page;
  };
  const texto = (page, sel) => page.$eval(sel, (n) => n.innerText.replace(/\s+/g, ' ').trim());
  const opciones = (page) => page.$$eval('#buscaLista [role=option]', (l) => l.map((o) => o.querySelector('b').textContent));

  // ── Móvil: con el dedo ──
  const movil = await nueva({ width: 390, height: 844 });
  await movil.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await asentar(movil);
  t.ok(await movil.isVisible('#globalSearch'), 'móvil: la caja de búsqueda se ve');
  await movil.fill('#globalSearch', 'ar 611 w');
  await movil.waitForSelector('#buscaLista [role=option]');
  const lista = await opciones(movil);
  t.ok(lista[0] === 'AR611W', `móvil: «ar 611 w» da primero el AR611W (${lista.join(', ')})`);
  t.ok(await movil.isVisible('#page-dashboard'), 'mientras se escribe, la página de debajo sigue ahí');
  await movil.click('#buscaLista [role=option]');
  await movil.waitForSelector('#equipoFicha .model');
  await asentar(movil);
  const ficha = await texto(movil, '#equipoFicha');
  t.ok(/AR611W/i.test(ficha) && /300 Mbps/.test(ficha), 'móvil: la ficha es la del AR611W, con su reenvío de 300 Mbps');
  t.ok(/sin escenario, no es una recomendación/i.test(ficha) && !/equipos que cumplen/i.test(ficha) && !(await movil.$('#equipoFicha .ficha-rec')), 'la ficha se dice de consulta y no recomienda');
  t.ok(await movil.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth), 'móvil: la ficha no desborda a lo ancho');
  t.ok(await movil.evaluate(() => document.activeElement.id === 'equipoTitulo'), 'el foco llega a la ficha');
  t.ok(/\?equipo=huawei%3AAR611W$/.test(movil.url()), 'la dirección se puede compartir');
  await movil.goBack();
  await asentar(movil);
  t.ok(await movil.isVisible('#page-dashboard') && !(await movil.isVisible('#page-equipo')), '«atrás» vuelve al portal');

  // ── Escritorio: con el teclado ──
  const page = await nueva({ width: 1440, height: 900 });
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await asentar(page);
  await page.focus('#globalSearch');
  await page.keyboard.type('srx 345');
  await page.waitForSelector('#buscaLista [role=option]');
  t.ok(await page.getAttribute('#globalSearch', 'aria-expanded') === 'true', 'la caja anuncia que hay lista');
  await page.keyboard.press('ArrowDown');
  t.ok(await page.$eval('#globalSearch', (n) => document.getElementById(n.getAttribute('aria-activedescendant')).getAttribute('aria-selected')) === 'true', 'la flecha marca una opción');
  await page.keyboard.press('Escape');
  t.ok(!(await page.isVisible('#buscaLista')), 'Escape cierra la lista');
  await page.fill('#globalSearch', 'zzz999');
  await asentar(page);
  t.ok(/Ningún equipo del catálogo coincide/.test(await texto(page, '#buscaEstado')), 'sin coincidencias, lo dice');
  await page.fill('#globalSearch', 'huawei');
  await page.waitForSelector('#buscaLista [role=option]');
  t.ok(/se ven los 12 primeros/.test(await texto(page, '#buscaEstado')) && await page.isVisible('#page-dashboard'), 'por fabricante: los 12 primeros y cuántos hay');
  await page.fill('#globalSearch', '7205');
  await page.waitForSelector('#buscaLista .busca-ciclo');
  await page.keyboard.press('Enter');
  await page.waitForSelector('#equipoFicha .model');
  t.ok(/fuera de venta/i.test(await texto(page, '#equipoFicha')), 'un fuera de venta (Aruba 7205) se encuentra y lo dice');
  await page.click('.nav-btn[data-page="comparador"]');
  t.ok(await page.isVisible('#page-comparador') && !/equipo=/.test(page.url()), 'al cambiar de sección, la dirección deja de ser la del equipo');
  await page.goto(`${BASE}/?equipo=huawei%3ANOEXISTE`, { waitUntil: 'domcontentloaded' });
  await page.waitForSelector('#equipoFicha [role=alert]');
  t.ok(/no está en el catálogo/.test(await texto(page, '#equipoFicha')), 'un enlace a un equipo que no existe lo dice');

  // ── Todos los equipos del catálogo ──
  const todos = await page.evaluate(async () => (await fetch('/api/equipos')).json());
  t.ok(todos.length > 300, `la lista trae el catálogo entero (${todos.length})`);
  const malos = [];
  for (const e of todos) {
    const r = await page.evaluate(async ({ v, id }) => {
      await window.EQUIPOS.abrir(v, id, { sinHistorial: true });
      const f = document.getElementById('equipoFicha');
      return { modelo: (f.querySelector('.model') || {}).textContent || '', secs: f.querySelectorAll('.ficha-sec').length, texto: f.textContent };
    }, e);
    if (!r.modelo.startsWith(e.id) || r.secs < 2 || /undefined|NaN|\[object|null/.test(r.texto)) malos.push(`${e.v}:${e.id} (${r.secs} secciones; ${(r.texto.match(/.{20}(undefined|NaN|\[object|null).{10}/) || [''])[0]})`);
  }
  t.ok(!malos.length, `las ${todos.length} fichas se pintan enteras${malos.length ? `: ${malos.slice(0, 8).join(' · ')} (${malos.length})` : ''}`);

  // ── Del portal al dimensionador ── Cada caso: el equipo, y un caudal que se escribe tecla a tecla.
  const casos = [
    ['huawei', 'AR611W', '50'], ['huawei', 'NE8000 F1A', '900'], ['cisco', 'Meraki MX67', '900'], ['juniper', 'SSR130', '9000'],
    ['mikrotik', 'hEX lite RB750r2', '900'], ['nokia', '7750 SR-1', '9000'],
  ].filter(([v, id]) => { const hay = todos.some((e) => e.v === v && e.id === id); if (!hay) t.ok(false, `el caso ${v}:${id} ya no está en el catálogo`); return hay; });
  for (const [v, id, bw] of casos) {
    await page.goto(`${BASE}/?equipo=${encodeURIComponent(`${v}:${id}`)}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#equipoAcciones a');
    await Promise.all([page.waitForEvent('domcontentloaded'), page.click('#equipoAcciones a')]);
    await asentar(page);
    t.ok((await page.$$('.estado-consulta')).length === 1 && !(await page.$('.estado-ignorados')), `${v} · ${id}: la página dice que se viene a mirarlo`);
    await page.focus('#bw');
    await page.keyboard.type(bw);
    await asentar(page);
    const r = await page.evaluate(() => ({ sel: (document.getElementById('verdict-sel') || {}).value, modelo: (document.querySelector('#verdict .model') || {}).textContent }));
    t.ok(r.sel === id, `${v} · ${id}: con ${bw} sigue elegido (${r.sel || r.modelo})`);
    if (r.sel === id && await page.$('#verdict-volver')) {
      await page.click('#verdict-volver');
      await asentar(page);
      await page.keyboard.press('Tab');
      await page.focus('#bw');
      await page.keyboard.press('End');
      await page.keyboard.press('Backspace');
      await asentar(page);
      t.ok(!(await page.$('.ficha-desvio')), `${v} · ${id}: «Volver al recomendado» lo suelta`);
    }
  }
  for (const [v, id] of [['aruba', 'EC-XS'], ['fortinet', 'FortiGate 40F']]) {
    await page.goto(`${BASE}/?equipo=${encodeURIComponent(`${v}:${id}`)}`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('#equipoAcciones a');
    await Promise.all([page.waitForEvent('domcontentloaded'), page.click('#equipoAcciones a')]);
    await asentar(page);
    t.ok(await page.$eval('#pickModel', (n) => n.value) === id, `${v} · ${id}: queda elegido en su desplegable`);
    t.ok((await page.$$('.estado-consulta')).length === 1 && !(await page.$('.estado-ignorados')), `${v} · ${id}: la página dice que se viene a mirarlo`);
  }

  t.ok(!errores.length, `sin errores de JavaScript${errores.length ? `: ${errores.slice(0, 5).join(' | ')}` : ''}`);
  await browser.close();
  process.exit(t.resumen('buscador de equipos'));
})().catch((e) => { console.error(e); process.exit(1); });
