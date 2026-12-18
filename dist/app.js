const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

// Menú móvil
const boton = $('.hamburguesa'), menu = $('#menu');
const abrirMenu = (si) => { menu.classList.toggle('abierto', si); boton.setAttribute('aria-expanded', si); boton.setAttribute('aria-label', si ? 'Cerrar menú' : 'Abrir menú'); };
boton.addEventListener('click', () => abrirMenu(!menu.classList.contains('abierto')));
menu.addEventListener('click', (ev) => ev.target.closest('a') && abrirMenu(false));
document.addEventListener('keydown', (ev) => ev.key === 'Escape' && abrirMenu(false));

$$('[data-anio]').forEach((el) => (el.textContent = new Date().getFullYear()));

// Mapa interactivo
const datosMapa = $('#datos-mapa');
if (datosMapa) {
  const info = JSON.parse(datosMapa.textContent), panel = $('.mapa-panel');
  const crear = (tag, texto, attrs = {}) => { const el = document.createElement(tag); el.textContent = texto; Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v)); return el; };
  const elegir = (id) => {
    const p = info[id];
    $$('#mapa [data-prov]').forEach((el) => {
      const si = el.dataset.prov === id;
      el.classList.toggle('elegida', si);
      if (el.hasAttribute('aria-pressed')) el.setAttribute('aria-pressed', si);
    });
    panel.replaceChildren(crear('h3', p.nombre));
    panel.append(crear('p', p.activo ? `Hicimos trabajos de liner en ${p.nombre}.` : `¿Tenés una pileta en ${p.nombre}? Consultanos por tu liner o por envío de productos.`));
    if (p.detalle) panel.append(crear('p', p.detalle));
    if (p.obras.length) {
      const ul = document.createElement('ul');
      p.obras.forEach((o) => { const li = document.createElement('li'); li.append(crear('a', `Ver fotos: ${o.titulo}`, { href: o.url })); ul.append(li); });
      panel.append(ul);
    }
    if (id === 'uruguay') return;
    const externo = p.wa.startsWith('https') ? { target: '_blank', rel: 'noopener' } : {};
    panel.append(crear('a', `Consultar desde ${p.nombre}`, { class: 'btn btn-amarillo', href: p.wa, ...externo }));
  };
  $$('#mapa [data-prov]').forEach((el) => {
    el.addEventListener('click', () => elegir(el.dataset.prov));
    el.addEventListener('keydown', (ev) => { if (el.tagName !== 'BUTTON' && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); elegir(el.dataset.prov); } });
  });
}

// Buscador de productos (ignora tildes y mayúsculas)
const buscar = $('#buscar');
if (buscar) {
  const limpio = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  buscar.addEventListener('input', () => {
    const q = limpio(buscar.value.trim()).split(/\s+/);
    let n = 0;
    $$('#catalogo .producto').forEach((li) => { const t = limpio($('.producto-info', li).textContent); li.hidden = !q.every((w) => t.includes(w)); n += !li.hidden; });
    $('#sin-resultados').hidden = n > 0;
  });
}

// Visor de fotos
if ($('.ampliar')) {
  const visor = document.createElement('dialog');
  visor.className = 'visor';
  visor.setAttribute('aria-label', 'Visor de fotos');
  visor.innerHTML = '<button type="button" class="cerrar" aria-label="Cerrar">×</button><img alt=""><p aria-live="polite"></p><button type="button" class="ant" aria-label="Foto anterior">‹</button><button type="button" class="sig" aria-label="Foto siguiente">›</button>';
  document.body.append(visor);
  let grupo = [], i = 0, x0 = null;
  const mostrar = (n) => {
    i = (n + grupo.length) % grupo.length;
    const b = grupo[i];
    $('img', visor).src = b.dataset.src;
    $('img', visor).alt = b.dataset.titulo;
    $('p', visor).textContent = `${b.dataset.titulo} · ${i + 1} de ${grupo.length}`;
    $$('.ant,.sig', visor).forEach((el) => (el.hidden = grupo.length < 2));
  };
  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('.ampliar');
    if (!b) return;
    grupo = $$(`.ampliar[data-grupo="${b.dataset.grupo}"]`).filter((x) => !x.closest('[hidden]'));
    mostrar(grupo.indexOf(b));
    visor.showModal();
  });
  $('.cerrar', visor).addEventListener('click', () => visor.close());
  $('.ant', visor).addEventListener('click', () => mostrar(i - 1));
  $('.sig', visor).addEventListener('click', () => mostrar(i + 1));
  visor.addEventListener('click', (ev) => ev.target === visor && visor.close());
  visor.addEventListener('keydown', (ev) => { if (ev.key === 'ArrowLeft') mostrar(i - 1); if (ev.key === 'ArrowRight') mostrar(i + 1); });
  visor.addEventListener('touchstart', (ev) => (x0 = ev.touches[0].clientX), { passive: true });
  visor.addEventListener('touchend', (ev) => { const dx = ev.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) mostrar(i + (dx < 0 ? 1 : -1)); });
}

// Cartel "Abierto ahora" según la hora de Argentina (no contempla feriados)
const estado = $('.estado');
if (estado) {
  const horarios = JSON.parse(estado.dataset.horarios);
  const partes = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'America/Argentina/Cordoba', weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).map((p) => [p.type, p.value]));
  const dia = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(partes.weekday), hora = `${partes.hour}:${partes.minute}`;
  const abierto = horarios[dia].some(([a, c]) => hora >= a && hora < c);
  estado.textContent = abierto ? 'Abierto ahora' : 'Cerrado ahora';
  estado.classList.toggle('abierto', abierto);
  estado.hidden = false;
}
