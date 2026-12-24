'use strict';
/* BUSCAR UN EQUIPO POR SU NOMBRE (2026-12-23, mejora propuesta al cerrar el PR #232).
   Nació del AR611W: el dueño lo buscó, no lo vio y dijo «no está», cuando sí estaba. Había que saber
   el fabricante, abrir su página y escribir un caudal que el equipo cumpliera. La caja de la cabecera
   ya existía, pero buscaba solo en los equipos del portal y llevaba a la vista de su fabricante, que
   se retiró: al segundo carácter la pantalla quedaba en blanco.

   DOS COSAS QUE ESTE MÓDULO NO HACE:
     · No recomienda. La ficha se rotula «Ficha de consulta», sin escenario ni barras de carga: enseña
       lo que el catálogo publica del equipo. Dimensionar es del dimensionador, al que enlaza.
     · No tiene cifras ni reglas propias. Las filas son las del Comparador, y el ciclo de vida, los
       puertos, la alimentación, la PQC, las figuras y las referencias, las de FICHA. */
(function (global) {
  const TOPE = 12;
  const CID = 'equipoFicha';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const plano = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const compacto = (s) => plano(s).replace(/[^a-z0-9]/g, '');

  const fabricante = (id) => ((global.NAVFAB && global.NAVFAB.FABRICANTES) || []).find((f) => f.id === id)
    || { id, nombre: id, acento: '#5C6E85' };

  /* El orden de la lista: el nombre exacto, el que empieza así, el que lo lleva dentro y, al final, los
     que coinciden por fabricante, serie o segmento. «ar 611 w» y «AR611W» son lo mismo. Dentro de cada
     nivel, los fuera de venta detrás, y en empate el nombre, nunca el orden en que llegó la lista. */
  function buscar(lista, texto, esFuera) {
    const q = compacto(texto);
    if (q.length < 2) return [];
    const palabras = plano(texto).split(/[^a-z0-9]+/).filter(Boolean);
    const nivel = (e) => {
      const id = compacto(e.id);
      const conMarca = compacto(fabricante(e.v).nombre) + id;
      if (id === q || conMarca === q) return 0;
      if (id.startsWith(q) || conMarca.startsWith(q)) return 1;
      if (id.includes(q)) return 2;
      const todo = plano([fabricante(e.v).nombre, e.id, e.ser, e.seg].join(' '));
      return palabras.every((p) => todo.includes(p)) ? 3 : null;
    };
    const fuera = (e) => (esFuera && esFuera(e) ? 1 : 0);
    return (lista || []).map((e) => ({ e, n: nivel(e) })).filter((x) => x.n !== null)
      .sort((a, b) => a.n - b.n || fuera(a.e) - fuera(b.e)
        || a.e.id.localeCompare(b.e.id, 'es', { numeric: true }) || (a.e.v < b.e.v ? -1 : 1))
      .map((x) => x.e);
  }

  const enlaceDe = (e) => {
    if (!e.pagina) return null;
    const qs = new URLSearchParams(e.enlace || {}).toString();
    return `/${e.pagina}${qs ? `?${qs}` : ''}`;
  };

  // ── LA FICHA ────────────────────────────────────────────────────────────────────────────────────
  const TRANSPORTE = ['nokia', 'hw_wan'];
  // Estas secciones las pinta FICHA con más detalle: aquí se repetirían.
  const DE_FICHA = ['Alimentación eléctrica'];
  const FILAS_DE_FICHA = ['eol', 'pqc'];
  const mbps = (v) => esc(global.COMPARADOR.mbps(v) || '—');

  // Un Session Smart Router publica por capa de cifrado y en IMIX: las filas de un firewall no le valen.
  const seccionSsr = (m) => ({ titulo: 'Rendimiento', filas: [
    ['Sin cifrar (IMIX)', `${mbps(m.cap)} · ${mbps(m.cap1500)} con 1.500 B`],
    ['Solo cifrado (IMIX)', `${mbps(m.capCif)} · ${mbps(m.capCif1500)} con 1.500 B`],
    ['Cifrado + HMAC (IMIX)', `${mbps(m.capHmac)} · ${mbps(m.capHmac1500)} con 1.500 B`],
  ] });

  // La cifra de portada, con el nombre de lo que mide en ese equipo.
  const portada = (e) => (TRANSPORTE.includes(e.grupo) ? 'Capacidad de conmutación'
    : e.m.fw != null ? 'Firewall (cifra de portada)' : 'Reenvío (cifra de portada)');

  function secciones(e) {
    const C = global.COMPARADOR;
    const F = global.FICHA;
    const dev = { grupo: e.grupo, raw: e.m };
    const huecos = [];
    const comunes = C.SECCIONES.filter((s) => !DE_FICHA.includes(s.titulo)).map((s) => {
      if (e.familia === 'ssr' && s.titulo === 'Rendimiento') return seccionSsr(e.m);
      const filas = [];
      for (const f of s.filas) {
        if (FILAS_DE_FICHA.includes(f.k)) continue;
        // En un AR, `typ` es el SD-WAN típico: ya sale en su fila, y como «tráfico real» se leería mal.
        if (f.k === 'imix' && e.grupo === 'hw_ar') continue;
        const c = C.celda(f, dev);
        if (c.estado === 'dato') filas.push([f.k === 'portada' ? portada(e) : f.n, esc(c.txt), true]);
        else if (c.estado === 'sinDato') huecos.push(f.n);
      }
      return { titulo: s.titulo === 'Ciclo de vida y comercial' ? 'Precio' : s.titulo, filas };
    }).filter((s) => s.filas.length);
    const propias = ((e.m.ficha && e.m.ficha.grupos) || []).filter((g) => g.f && g.f.length).map((g, i) => ({
      titulo: `Ficha técnica · ${g.t}`,
      filas: g.f.map(([k, v]) => [k, esc(v), true]),
      nota: i === 0 ? `Valores copiados de «${esc(e.m.ficha.doc)}»${e.m.ficha.rev ? ` (edición ${esc(e.m.ficha.rev)})` : ''}, columna de este modelo.` : '',
    }));
    return [...comunes, ...propias, F.seccionPuertos(e.m), F.seccionAlimentacion(e.m), F.seccionPqc(e.m),
      huecos.length ? { titulo: 'Lo que esta vista no trae', filas: [],
        nota: `Sin dato aquí: ${huecos.map(esc).join(', ')}. No quiere decir que el equipo no lo tenga.` } : null].filter(Boolean);
  }

  function acciones(e) {
    const url = enlaceDe(e);
    const fab = fabricante(e.vendor).nombre;
    if (!url) return '<p class="hint">Solo figura en el catálogo del portal: ningún dimensionador lo evalúa.</p>';
    if (e.abre) {
      return `<a class="btn" href="${esc(url)}">Dimensionar con este equipo</a>`
        + `<p class="hint">Abre el dimensionador de ${esc(fab)}. Al escribir los datos del sitio dice si este equipo cumple y cuál recomienda.</p>`;
    }
    return `<a class="btn" href="${esc(url)}">Abrir el dimensionador de ${esc(fab)}</a>`
      + `<p class="hint">${e.familia === 'firewall'
        ? 'Allí este firewall sale al elegir «Firewall dedicado aparte» en la seguridad del sitio.'
        : 'Allí este equipo no se elige de una lista: sale del cálculo de la fabric.'}</p>`;
  }

  const vistas = {}; // fabricante -> mapa de figuras (o {} si no tiene)
  const CON_FIGURAS = ['huawei', 'cisco', 'fortinet', 'juniper', 'mikrotik', 'aruba'];
  async function figurasDe(vendor) {
    if (vistas[vendor]) return vistas[vendor];
    if (!CON_FIGURAS.includes(vendor)) return {};
    try {
      const r = await fetch(`/data/${vendor}-vistas-equipos.json`);
      if (r.ok) vistas[vendor] = await r.json();
    } catch { /* sin figuras, la ficha dice que no hay foto */ }
    return vistas[vendor] || {};
  }

  const $ = (id) => document.getElementById(id);
  let turno = 0; // la última ficha pedida: una respuesta lenta no pisa a la siguiente

  async function abrir(vendor, id, opciones) {
    const mio = ++turno;
    const o = opciones || {};
    if (!o.sinHistorial) history.pushState({ equipo: `${vendor}:${id}` }, '', `/?equipo=${encodeURIComponent(`${vendor}:${id}`)}`);
    global.PORTAL_IR('equipo');
    $('equipoNombre').textContent = ` ${id}`;
    $('equipoAcciones').innerHTML = '';
    $(CID).innerHTML = '<p class="hint" role="status">Cargando la ficha…</p>';
    let e = null;
    let mapa = {};
    try {
      const [r, v] = await Promise.all([
        fetch(`/api/equipos/${encodeURIComponent(vendor)}/${encodeURIComponent(id)}`), figurasDe(vendor)]);
      mapa = v;
      if (r.status !== 404 && !r.ok) throw new Error(String(r.status));
      if (r.ok) e = await r.json();
    } catch {
      if (mio === turno) $(CID).innerHTML = '<p class="hint" role="alert">No se pudo cargar la ficha. Vuelve a intentarlo.</p>';
      return;
    }
    if (mio !== turno) return;
    if (!e) {
      $(CID).innerHTML = `<p class="hint" role="alert">«${esc(id)}» no está en el catálogo. Búscalo por su nombre en la cabecera.</p>`;
      return;
    }
    $('equipoAcciones').innerHTML = acciones(e);
    $(CID).style.borderLeftColor = fabricante(vendor).acento;
    global.FICHA.render({
      vendor, contenedor: CID, consulta: 'Ficha de consulta · sin escenario, no es una recomendación',
      candidatos: [e.m], recomendado: null, selector: false,
      vistas: mapa, cicloVida: e.cicloVida,
      titulo: (m) => m.id,
      subtitulo: (m) => [fabricante(vendor).nombre, m.ser, m.seg || m.fam].filter(Boolean).join(' · '),
      secciones: () => secciones(e),
    });
    // Quien usa lector de pantalla o teclado llega a la ficha, no se queda en la caja de búsqueda.
    if (!o.sinFoco) $('equipoTitulo').focus({ preventScroll: true });
  }

  // ── LA CAJA (combobox con lista, patrón de la guía ARIA) ────────────────────────────────────────
  let indice = null;
  let pidiendo = null;
  let resultados = [];
  let activa = -1;

  function pedirIndice() {
    if (indice) return Promise.resolve(indice);
    pidiendo = pidiendo || fetch('/api/equipos').then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.json(); })
      .then((d) => { indice = d; return d; })
      .finally(() => { pidiendo = null; });
    return pidiendo;
  }

  function cerrar() {
    activa = -1;
    $('buscaLista').hidden = true;
    $('globalSearch').setAttribute('aria-expanded', 'false');
    $('globalSearch').removeAttribute('aria-activedescendant');
  }

  function marcar(i) {
    const ops = [...$('buscaLista').querySelectorAll('[role="option"]')];
    if (!ops.length) return;
    activa = (i + ops.length) % ops.length;
    ops.forEach((op, k) => op.setAttribute('aria-selected', String(k === activa)));
    $('globalSearch').setAttribute('aria-activedescendant', ops[activa].id);
    ops[activa].scrollIntoView({ block: 'nearest' });
  }

  function pintarLista(texto) {
    const F = global.FICHA;
    const todos = buscar(indice, texto, (e) => F.rango(e) === 2);
    resultados = todos.slice(0, TOPE);
    activa = -1;
    $('globalSearch').removeAttribute('aria-activedescendant');
    $('buscaLista').innerHTML = resultados.map((e, i) => {
      const c = F.opcionCiclo(e);
      return `<li role="option" id="busca-op-${i}" aria-selected="false" data-i="${i}">`
        + `<i class="busca-punto" style="background:${esc(fabricante(e.v).acento)}"></i>`
        + `<span><b>${esc(e.id)}</b><small>${esc([fabricante(e.v).nombre, e.seg || e.ser].filter(Boolean).join(' · '))}</small>`
        + `${c.ciclo ? `<small class="busca-ciclo">${esc(String(c.sufijo).replace(/^[\s·]+/, ''))}</small>` : ''}</span></li>`;
    }).join('');
    const hay = resultados.length > 0;
    $('buscaLista').hidden = !hay;
    $('globalSearch').setAttribute('aria-expanded', String(hay));
    decir(!hay ? `Ningún equipo del catálogo coincide con «${texto.trim()}».`
      : todos.length > TOPE ? `${todos.length} equipos; se ven los ${TOPE} primeros. Sigue escribiendo para afinar.`
        : `${todos.length} equipo${todos.length === 1 ? '' : 's'}.`);
  }

  function decir(t) { $('buscaEstado').textContent = t; $('buscaEstado').hidden = !t; }

  async function escribir() {
    const caja = $('globalSearch');
    if (compacto(caja.value).length < 2) { cerrar(); decir(''); return; }
    if (!indice) decir('Cargando el catálogo…');
    try { await pedirIndice(); } catch { decir('No se pudo cargar el catálogo. Vuelve a escribir para reintentar.'); return; }
    if (compacto(caja.value).length < 2) { cerrar(); decir(''); return; }
    pintarLista(caja.value);
  }

  function elegir(i) {
    const e = resultados[i];
    if (!e) return;
    cerrar();
    decir('');
    $('globalSearch').value = '';
    abrir(e.v, e.id);
  }

  function montar() {
    const caja = $('globalSearch');
    if (!caja) return;
    caja.addEventListener('focus', () => { pedirIndice().catch(() => {}); });
    caja.addEventListener('input', escribir);
    caja.addEventListener('keydown', (ev) => {
      const abierta = !$('buscaLista').hidden;
      if (ev.key === 'Escape') { if (abierta) ev.preventDefault(); cerrar(); decir(''); return; }
      if (ev.key === 'ArrowDown' && !abierta) { escribir(); return; }
      if (!abierta) return;
      if (ev.key === 'ArrowDown') { ev.preventDefault(); marcar(activa + 1); }
      else if (ev.key === 'ArrowUp') { ev.preventDefault(); marcar(activa < 0 ? -1 : activa - 1); }
      else if (ev.key === 'Enter') { ev.preventDefault(); elegir(activa < 0 ? 0 : activa); }
    });
    // `mousedown` se frena para que la caja no pierda el foco (y cierre la lista) antes del clic.
    $('buscaLista').addEventListener('mousedown', (ev) => ev.preventDefault());
    $('buscaLista').addEventListener('click', (ev) => {
      const op = ev.target.closest('[data-i]');
      if (op) elegir(Number(op.dataset.i));
    });
    $('buscaBoton').addEventListener('click', () => {
      if (!$('buscaLista').hidden) { elegir(activa < 0 ? 0 : activa); return; }
      caja.focus();
      escribir();
    });
    caja.addEventListener('blur', () => { cerrar(); decir(''); });

    // `/?equipo=huawei:AR611W` se puede guardar y compartir, y «atrás» vuelve a donde se estaba.
    const deLaUrl = () => /^([a-z]+):(.+)$/.exec(new URLSearchParams(location.search).get('equipo') || '');
    const inicial = deLaUrl();
    if (inicial) abrir(inicial[1], inicial[2], { sinHistorial: true, sinFoco: true });
    global.addEventListener('popstate', () => {
      const m = deLaUrl();
      if (m) abrir(m[1], m[2], { sinHistorial: true });
      else if ($('page-equipo').classList.contains('active')) { turno += 1; global.PORTAL_IR('dashboard'); }
    });
  }

  global.EQUIPOS = { buscar, enlaceDe, secciones, abrir, montar, TOPE };
}(window));
