// Plantillas HTML de todas las páginas.
const e = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const I = {
  flecha: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  persona: '<circle cx="12" cy="7.5" r="4"/><path d="M4 21v-1.5A5.500 5.500 0 0 1 9.500 14h5a5.500 5.500 0 0 1 5.500 5.500V21"/>',
  engranaje: '<circle cx="12" cy="12" r="3.2"/><path d="M10.4 2.5h3.2l.5 2.6 1.7.7 2.2-1.5 2.3 2.3-1.5 2.2.7 1.7 2.6.5v3.200l-2.600.500-.700 1.700 1.500 2.200-2.300 2.300-2.200-1.500-1.700.700-.500 2.600h-3.200l-.500-2.600-1.700-.700-2.200 1.500-2.300-2.300 1.500-2.200-.700-1.700-2.600-.500v-3.200l2.600-.500.700-1.700-1.500-2.200L6 4.300l2.200 1.500 1.700-.7z"/>',
  camion: '<path d="M2 6h12v11H2zM14 10h4.500L22 13.500V17h-8"/><circle cx="6.500" cy="17.500" r="2"/><circle cx="17.500" cy="17.500" r="2"/>',
  pin: '<path d="M12 22s7-6.2 7-12a7 7 0 0 0-14 0c0 5.800 7 12 7 12z"/><circle cx="12" cy="10" r="2.600"/>',
  reloj: '<circle cx="12" cy="12" r="9.500"/><path d="M12 6.500V12l4 2.500"/>',
  telefono: '<path d="M5 3h4l2 5-2.500 1.5a12 12 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  gota: '<path d="M12 3s6.500 7.100 6.500 11.500a6.500 6.500 0 0 1-13 0C5.500 10.100 12 3 12 3z"/>',
  caja: '<path d="M3 7.500 12 3l9 4.500v9L12 21l-9-4.500zM3 7.500l9 4.500 9-4.500M12 12v9"/>',
};
const icono = (n, c = '') => `<svg class="ico ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
const WA = '<svg class="ico-wa" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.2a9.700 9.700 0 0 0-8.3 14.700L2.300 21.800l5-1.300A9.700 9.700 0 1 0 12 2.200zm0 17.700a8 8 0 0 1-4.100-1.100l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.900zm4.4-6c-.2-.1-1.400-.7-1.700-.8s-.4-.1-.5.1l-.8 1c-.1.200-.3.200-.5.1a6.500 6.500 0 0 1-3.300-2.900c-.2-.4.2-.4.7-1.300.1-.2 0-.3 0-.4l-.8-1.900c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.7.3-.2.300-.9.900-.9 2.100s.9 2.500 1 2.600c.1.2 1.800 2.700 4.300 3.800 1.600.7 2.200.7 3 .6.5-.1 1.400-.6 1.600-1.100s.2-1 .1-1.100z"/></svg>';
const REDES = {
  facebook: ['Facebook', '<path d="M14 22v-8h2.800l.5-3.500H14V8.300c0-1 .4-1.800 1.9-1.8h1.600V3.400a20 20 0 0 0-2.5-.2c-2.600 0-4.300 1.600-4.3 4.400v2.9H8V14h2.7v8z"/>'],
  instagram: ['Instagram', '<path d="M7.500 3h9A4.500 4.500 0 0 1 21 7.500v9a4.500 4.500 0 0 1-4.500 4.500h-9A4.500 4.500 0 0 1 3 16.500v-9A4.500 4.500 0 0 1 7.500 3zm0 2A2.500 2.500 0 0 0 5 7.500v9A2.500 2.500 0 0 0 7.500 19h9a2.500 2.500 0 0 0 2.500-2.500v-9A2.500 2.500 0 0 0 16.500 5zM12 7.500a4.500 4.500 0 1 1 0 9 4.500 4.500 0 0 1 0-9zm0 2a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM17 6a1.2 1.2 0 1 1 0 2.400A1.2 1.2 0 0 1 17 6z" fill-rule="evenodd"/>'],
  youtube: ['YouTube', '<path d="M22 8s-.2-1.600-.8-2.300c-.8-.8-1.600-.8-2-.9C16.400 4.600 12 4.600 12 4.600s-4.400 0-7.200.2c-.4.100-1.2.1-2 .9C2.2 6.4 2 8 2 8s-.2 1.9-.2 3.800v1.4C1.800 15.100 2 17 2 17s.2 1.600.8 2.3c.8.800 1.8.8 2.2.9 1.600.2 7 .2 7 .2s4.400 0 7.2-.2c.4-.1 1.200-.1 2-.9.6-.7.8-2.3.8-2.300s.2-1.9.2-3.800v-1.4C22.200 9.900 22 8 22 8zM10 15.2V8.800l5.5 3.200z"/>'],
};

// Horarios: 0 = domingo. Si cambian, editalos acá (se actualizan página, datos para Google y cartel "Abierto ahora").
const CORTADO = [['09:00', '13:00'], ['17:00', '20:30']];
const HORARIOS = { 1: CORTADO, 2: CORTADO, 3: CORTADO, 4: CORTADO, 5: CORTADO, 6: [['09:00', '13:00']], 0: [] };

export function crearPaginas(d) {
  const { sitio: S, mapaGeo, mapa, categorias, trabajos, testimonios, imagen, version } = d;
  const dir = S.direccion;
  const direccion = `${dir.calle}, ${dir.codigoPostal} ${dir.ciudad}, ${dir.provincia}`;
  const nombresProv = mapa.map((m) => mapaGeo.provincias.find((p) => p.id === m.id).nombre);
  const lista = (a) => a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a.at(-1) : a.join('');

  const wa = (msg) => S.whatsapp ? `https://wa.me/${S.whatsapp}?text=${encodeURIComponent(msg)}` : '/#contacto';
  const ext = S.whatsapp ? ' target="_blank" rel="noopener"' : '';
  const btnWa = (texto, msg, clase = 'btn-amarillo') => `<a class="btn ${clase}" href="${e(wa(msg))}"${ext}>${WA}<span>${texto}</span></a>`;
  const btnFlecha = (texto, href, clase = 'btn-amarillo') => `<a class="btn ${clase}" href="${e(href)}"${/^https/.test(href) ? ' target="_blank" rel="noopener"' : ''}><span>${texto}</span>${icono('flecha')}</a>`;
  const titulo = (t, sub = '', tag = 'h2') => `<header class="titulo"><${tag}>${t}</${tag}>${sub ? `<p>${sub}</p>` : ''}</header>`;

  const negocio = {
    '@type': ['Store', 'HomeAndConstructionBusiness'],
    ...(S.dominio && { '@id': S.dominio + '/#negocio', url: S.dominio + '/', logo: S.dominio + '/assets/img/marca/logo.png', image: S.dominio + (imagen('hero') || '/assets/img/marca/logo.png') }),
    name: 'Atlantica Piscinas',
    description: 'Empresa familiar de Villa Carlos Paz: reparación de piletas con liner, reparación de robots Dolphin y venta de productos para piscinas con envío a todo el país.',
    telephone: S.telefonoInternacional,
    address: { '@type': 'PostalAddress', streetAddress: dir.calle, addressLocality: dir.ciudad, addressRegion: dir.provincia, postalCode: dir.codigoPostal, addressCountry: 'AR' },
    hasMap: S.googleMaps,
    areaServed: [{ '@type': 'City', name: dir.ciudad }, { '@type': 'Country', name: 'Argentina' }],
    openingHoursSpecification: [[['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], CORTADO], [['Saturday'], HORARIOS[6]]]
      .flatMap(([dias, f]) => f.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dias, opens, closes }))),
    sameAs: Object.values(S.redes).filter(Boolean),
  };

  const faqHtml = (faq) => `<div class="faq">${faq.map(([p, r]) => `<details><summary>${e(p)}</summary><p>${e(r)}</p></details>`).join('')}</div>`;
  const faqLd = (faq) => ({ '@type': 'FAQPage', mainEntity: faq.map(([name, text]) => ({ '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text } })) });
  const migas = (items) => ({ '@type': 'BreadcrumbList', itemListElement: [['Inicio', '/'], ...items].map(([name, r], i) => ({ '@type': 'ListItem', position: i + 1, name, item: S.dominio + r })) });
  const migasHtml = (items) => `<nav class="migas" aria-label="Ruta de navegación"><a href="/">Inicio</a>${items.map(([n, r], i) => i === items.length - 1 ? `<span aria-current="page">${e(n)}</span>` : `<a href="${r}">${e(n)}</a>`).join('')}</nav>`;

  function pagina({ archivo, ruta, title, desc, activo, body, ld = [], imagenes = [], og, noindex }) {
    const menu = [['Inicio', '/', 'inicio'], ['Servicios', '/#servicios', 'servicios'], ['Robots Dolphin', '/service-robots-dolphin/', 'dolphin'], ['Productos', '/productos/', 'productos'], ['Trabajos', '/trabajos/', 'trabajos'], ...(testimonios.length ? [['Testimonios', '/#testimonios', 'testimonios']] : []), ['Contacto', '/#contacto', 'contacto']];
    const enlaces = menu.map(([n, r, id]) => `<a href="${r}"${id === activo ? ' aria-current="page"' : ''}>${n}</a>`).join('');
    const redes = Object.entries(REDES).filter(([k]) => S.redes[k]).map(([k, [n, p]]) => `<a href="${e(S.redes[k])}" target="_blank" rel="noopener" aria-label="${n}"><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg></a>`).join('');
    const ogImg = og || imagen('hero');
    const grafo = { '@context': 'https://schema.org', '@graph': [negocio, ...ld.filter((x) => S.dominio || x['@type'] !== 'BreadcrumbList')] };
    const html = `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title>
<meta name="description" content="${e(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : ''}${S.dominio && ruta ? `<link rel="canonical" href="${e(S.dominio + ruta)}">\n<meta property="og:url" content="${e(S.dominio + ruta)}">` : ''}
<meta property="og:type" content="website">
<meta property="og:locale" content="es_AR">
<meta property="og:site_name" content="Atlantica Piscinas">
<meta property="og:title" content="${e(title)}">
<meta property="og:description" content="${e(desc)}">
${S.dominio && ogImg ? `<meta property="og:image" content="${e(S.dominio + ogImg)}">\n<meta name="twitter:card" content="summary_large_image">` : ''}
${S.googleSiteVerification ? `<meta name="google-site-verification" content="${e(S.googleSiteVerification)}">` : ''}
<meta name="theme-color" content="#004D9B">
<link rel="icon" href="/assets/img/marca/favicon.png" type="image/png">
<link rel="apple-touch-icon" href="/assets/img/marca/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/montserrat-var.woff" as="font" type="font/woff" crossorigin>
<link rel="preload" href="/assets/fonts/inter-regular.woff" as="font" type="font/woff" crossorigin>
<link rel="stylesheet" href="/estilos.css?v=${version}">
<script type="application/ld+json">${JSON.stringify(grafo).replace(/</g, '\\u003c')}</script>
<script src="/app.js?v=${version}" defer></script>
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera">
  <div class="contenedor barra">
    <a class="logo" href="/" aria-label="Atlantica Piscinas, inicio"><img src="/assets/img/marca/logo.png" width="900" height="160" alt="Atlantica Piscinas"></a>
    <button class="hamburguesa" type="button" aria-expanded="false" aria-controls="menu" aria-label="Abrir menú"><span></span><span></span><span></span></button>
    <nav id="menu" class="menu" aria-label="Principal">${enlaces}${btnWa('Consultá por WhatsApp', 'Hola Atlantica Piscinas, quiero hacer una consulta.', 'btn-azul btn-chico')}</nav>
  </div>
</header>
<main id="contenido">
${body}
</main>
<section class="cierre">
  <svg class="ola" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path class="o1" d="M0 70C240 5 430 20 690 60s520 50 750-35v95H0z"/><path class="o2" d="M0 95C250 35 470 55 720 85s500 30 720-25v60H0z"/></svg>
  <div class="cierre-cuerpo"><h2>Consultanos por tu piscina</h2>${btnWa('Enviar mensaje por WhatsApp', 'Hola Atlantica Piscinas, quiero consultar por mi pileta.')}</div>
</section>
<footer class="pie">
  <div class="contenedor pie-fila">
    <a href="/"><img src="/assets/img/marca/logo-blanco.png" width="900" height="160" alt="Atlantica Piscinas" loading="lazy"></a>
    <nav aria-label="Pie de página">${enlaces}</nav>
    ${redes ? `<div class="redes">${redes}</div>` : ''}
  </div>
  <div class="contenedor pie-datos">
    <p>${e(direccion)} · <a href="tel:${S.telefonoInternacional}">${e(S.telefono)}</a></p>
    <p>© <span data-anio>2026</span> Atlantica Piscinas · Empresa familiar de Villa Carlos Paz. Las marcas mencionadas pertenecen a sus respectivos titulares.</p>
  </div>
</footer>
<a class="flotante" href="${e(wa('Hola Atlantica Piscinas, quiero hacer una consulta.'))}"${ext} aria-label="${S.whatsapp ? 'Escribinos por WhatsApp' : 'Ir a Contacto'}">${WA}</a>
</body>
</html>`;
    return { archivo, ruta: noindex ? '' : ruta, html, imagenes };
  }

  // ---------- Bloques ----------
  const foto = (src, alt, extra = 'loading="lazy"') => src
    ? `<img src="${src}" alt="${e(alt)}" ${extra} decoding="async">`
    : `<span class="sin-foto">${icono('gota')}<small>Fotos próximamente</small></span>`;

  const tarjetaTrabajo = (t) => `<a class="trabajo" href="/trabajos/#${t.slug}">${foto(t.fotos[0]?.url, `Reparación de pileta con liner: ${t.titulo}`)}<span>${e(t.titulo)}</span></a>`;

  const seccionMapa = () => {
    const activos = new Map(mapa.map((m) => [m.id, m]));
    const info = Object.fromEntries(mapaGeo.provincias.map((p) => {
      const obras = trabajos.filter((t) => t.provincia === p.id).map((t) => ({ titulo: t.titulo, url: `/trabajos/#${t.slug}` }));
      return [p.id, { nombre: p.nombre, activo: activos.has(p.id), detalle: activos.get(p.id)?.detalle || '', obras, wa: wa(`Hola Atlantica Piscinas, quiero consultar por una pileta de liner en ${p.nombre}.`) }];
    }));
    return `<section id="mapa" class="seccion seccion-suave">
  <div class="contenedor">
    ${titulo('Dónde hicimos trabajos de liner', 'Tocá una provincia del mapa para ver más.')}
    <div class="mapa">
      <div class="mapa-dibujo">
        <svg viewBox="${mapaGeo.viewBox}" role="group" aria-label="Mapa de Argentina. Provincias con trabajos de liner: ${lista(nombresProv)}">
          ${mapaGeo.provincias.map((p) => `<path d="${p.d}" data-prov="${p.id}"${activos.has(p.id) ? ` class="hecha" tabindex="0" role="button" aria-pressed="false" aria-label="${p.nombre}: con trabajos de liner"` : ''}><title>${p.nombre}</title></path>`).join('')}
        </svg>
        <p class="leyenda"><i class="l1"></i>Con trabajos de liner <i class="l2"></i>Otras provincias</p>
      </div>
      <div class="mapa-lateral">
        <div class="chips" role="group" aria-label="Provincias con trabajos">${mapa.map((m) => `<button type="button" class="chip" data-prov="${m.id}" aria-pressed="false">${info[m.id].nombre}</button>`).join('')}</div>
        <div class="mapa-panel" aria-live="polite">
          <h3>Trabajos de liner en ${mapa.length} provincias</h3>
          <p>Hicimos liners en ${lista(nombresProv)}. Elegí una provincia para ver el detalle.</p>
        </div>
      </div>
    </div>
  </div>
  <script type="application/json" id="datos-mapa">${JSON.stringify(info).replace(/</g, '\\u003c')}</script>
</section>`;
  };

  const seccionContacto = () => `<section id="contacto" class="seccion">
  <div class="contenedor">
    ${titulo('Visitá nuestro local', 'Somos una empresa familiar de Villa Carlos Paz. Te asesoramos en persona, por teléfono o por mensaje.')}
    <div class="contacto">
      <div class="tarjeta datos">
        <div class="dato">${icono('pin')}<div><h3>Dirección</h3><p>${e(direccion)}</p><a href="${e(S.googleMaps)}" target="_blank" rel="noopener">Cómo llegar</a></div></div>
        <div class="dato">${icono('telefono')}<div><h3>Teléfono del local</h3><p><a href="tel:${S.telefonoInternacional}">${e(S.telefono)}</a></p></div></div>
        <div class="dato">${icono('reloj')}<div><h3>Horarios <span class="estado" data-horarios='${JSON.stringify(HORARIOS)}' hidden></span></h3>
          <dl><div><dt>Lunes a viernes</dt><dd>9 a 13 y 17 a 20:30</dd></div><div><dt>Sábado</dt><dd>9 a 13</dd></div><div><dt>Domingo</dt><dd>Cerrado</dd></div></dl></div></div>
        ${S.whatsapp ? btnWa('Escribinos por WhatsApp', 'Hola Atlantica Piscinas, quiero hacer una consulta.') : btnFlecha('Llamar al local', 'tel:' + S.telefonoInternacional)}
      </div>
      <iframe class="gmap" title="Ubicación de Atlantica Piscinas en Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://www.google.com/maps?q=${encodeURIComponent(S.mapaEmbebido)}&amp;z=16&amp;hl=es&amp;output=embed"></iframe>
    </div>
  </div>
</section>`;

  const tarjetaCategoria = (c) => `<article class="categoria tarjeta">
  <div class="categoria-img">${c.productos[0] ? foto(c.productos[0].url, c.nombre) : `<span class="sin-foto">${icono(c.carpeta === 'dolphin' ? 'engranaje' : c.carpeta === 'quimicos' ? 'gota' : 'caja')}</span>`}</div>
  <div><span class="etiqueta">${e(c.nombre)}</span><p>${e(c.resumen)}</p><a class="mas" href="/productos/${c.slug}/">Ver productos<span class="solo-lector"> de ${e(c.nombre)}</span> ${icono('flecha')}</a></div>
</article>`;

  const tarjetaProducto = (p) => `<li class="producto tarjeta" data-cat="${e(p.categoria)}">
  <button type="button" class="ampliar" data-grupo="productos" data-src="${p.url}" data-titulo="${e(p.nombre)}" aria-label="Ampliar foto de ${e(p.nombre)}">${foto(p.url, p.nombre)}</button>
  <div class="producto-info"><span class="etiqueta">${e(p.categoriaNombre)}</span><h3>${e(p.nombre)}</h3>${p.descripcion ? `<p>${e(p.descripcion)}</p>` : ''}
  ${btnWa('Consultar', `Hola Atlantica Piscinas, quiero consultar por ${p.nombre} (envío a domicilio).`, 'btn-borde btn-chico')}</div>
</li>`;

  const envios = () => `<section id="envios" class="seccion envios">
  <div class="contenedor">
    ${titulo('Envío a domicilio de productos para piletas', 'Desde Villa Carlos Paz hacemos envíos a domicilio y a todo el país: robots Dolphin, químicos y productos Vulcano.')}
    <ol class="pasos">
      <li class="tarjeta"><b>1</b><h3>Elegí tus productos</h3><p>Mirá el catálogo o contanos qué necesita tu pileta.</p></li>
      <li class="tarjeta"><b>2</b><h3>Consultanos</h3><p>Pasanos tu localidad y coordinamos disponibilidad, costo y plazo de envío.</p></li>
      <li class="tarjeta"><b>3</b><h3>Recibilo en tu domicilio</h3><p>Estés en Carlos Paz o en otra provincia.</p></li>
    </ol>
    <div class="centrado">${btnWa('Consultar un envío', 'Hola Atlantica Piscinas, quiero consultar por un envío a mi localidad.')}${btnFlecha('Ver catálogo', '/productos/', 'btn-borde')}</div>
  </div>
</section>`;

  // ---------- Inicio ----------
  const faqInicio = [
    ['¿Reparan piletas con liner?', `Sí, es una de nuestras especialidades. Hicimos trabajos de liner en ${lista(nombresProv)}. Contanos tu caso y te asesoramos.`],
    ['¿Reparan robots Dolphin?', 'Sí. Hacemos reparación de robots para piscinas, incluidos los robots Dolphin. Escribinos con el modelo y la falla que notás.'],
    ['¿Hacen envíos a todo el país?', 'Sí. Enviamos productos para piletas a domicilio y a todo el país. El costo y el plazo se coordinan según tu localidad.'],
    ['¿Dónde está el local y cuál es el horario?', `Estamos en ${direccion}. Atendemos de lunes a viernes de 9 a 13 y de 17 a 20:30, y los sábados de 9 a 13.`],
  ];
  const destacadosTrabajos = [...trabajos].sort((a, b) => !!b.fotos.length - !!a.fotos.length).slice(0, 3);
  const destacados = categorias.flatMap((c) => c.productos).filter((p) => p.destacado).slice(0, 8);
  const servicios = [
    ['servicio-liner', 'Reparación de piletas con liner', 'Reparamos el liner de tu pileta para que vuelvas a disfrutarla.', '/#mapa', 'Ver dónde trabajamos'],
    ['servicio-robots', 'Reparación de robots Dolphin', 'Service y reparación de robots limpiafondos para piscinas.', '/service-robots-dolphin/', 'Conocé el service'],
    ['servicio-productos', 'Productos con envío a domicilio', 'Todo para tu pileta, en el local o enviado a cualquier punto del país.', '/productos/', 'Ver catálogo'],
  ];
  const inicio = pagina({
    archivo: 'index.html', ruta: '/', activo: 'inicio',
    title: 'Atlantica Piscinas | Liner y robots Dolphin · Envíos al país',
    desc: 'Reparación de piletas con liner y de robots Dolphin en Villa Carlos Paz, Córdoba. Productos para piscinas con envío a domicilio y a todo el país.',
    ld: [faqLd(faqInicio)],
    body: `<section class="hero">
  <div class="hero-foto" aria-hidden="true"><div>${foto(imagen('hero'), '', 'fetchpriority="high"')}</div></div>
  <div class="contenedor hero-cuerpo"><div class="hero-texto">
    <h1><span class="sobretitulo">Piletas de liner y robots Dolphin · Villa Carlos Paz</span>Tu piscina, siempre lista para disfrutar</h1>
    <p>Especialistas en reparación de piletas con liner y de robots para piscinas. Vendemos productos con envío a domicilio y a todo el país.</p>
    <div class="botones">${btnFlecha('Solicitar asesoramiento', wa('Hola Atlantica Piscinas, quiero solicitar asesoramiento.'))}${btnFlecha('Conocé nuestros servicios', '#servicios', 'btn-borde')}</div>
  </div></div>
  <svg class="ola" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path class="o1" d="M0 20c220 10 380 85 700 75S1180 5 1440 25v95H0z"/><path class="o2" d="M0 65c260 5 430 55 740 45s470-65 700-45v55H0z"/><path class="o3" d="M0 100c300-5 480 15 760 12s450-40 680-30v38H0z"/></svg>
</section>
<ul class="contenedor ventajas">
  <li>${icono('persona')}<span>Atención<br>personalizada</span></li>
  <li>${icono('engranaje')}<span>Servicio técnico<br>especializado</span></li>
  <li>${icono('camion')}<span>Envíos a domicilio<br>y a todo el país</span></li>
</ul>
<section id="servicios" class="seccion">
  <div class="contenedor">${titulo('Nuestros servicios')}
    <div class="grilla g3">${servicios.map(([img, t, p, href, mas]) => `<article class="servicio tarjeta">${foto(imagen(img), t)}<div><h3>${t}</h3><p>${p}</p><a class="mas" href="${href}">${mas} ${icono('flecha')}</a></div></article>`).join('')}</div>
  </div>
</section>
<div class="contenedor"><aside class="banda"><p>Dale nueva vida a tu piscina</p>${btnFlecha('Consultanos ahora', wa('Hola Atlantica Piscinas, quiero renovar mi pileta.'))}</aside></div>
<section id="trabajos" class="seccion">
  <div class="contenedor">${titulo('Trabajos realizados')}
    <div class="trabajos-inicio">${destacadosTrabajos.map(tarjetaTrabajo).join('')}
      <a class="pais" href="#mapa"><svg viewBox="${mapaGeo.viewBox}" aria-hidden="true">${mapaGeo.provincias.map((p) => `<path d="${p.d}"/>`).join('')}</svg><span><strong>Llegamos a todo el país</strong>con nuestros productos. Mirá dónde hicimos liners.</span></a>
    </div>
    <div class="centrado">${btnFlecha('Ver todos los trabajos', '/trabajos/', 'btn-borde')}</div>
  </div>
</section>
${seccionMapa()}
${testimonios.length ? `<section id="testimonios" class="seccion"><div class="contenedor">${titulo('Lo que dicen nuestros clientes')}<div class="grilla g3">${testimonios.map((t) => `<figure class="opinion tarjeta"><blockquote>${e(t.texto)}</blockquote><figcaption>— ${e(t.nombre)}</figcaption></figure>`).join('')}</div></div></section>` : ''}
<section id="productos" class="seccion">
  <div class="contenedor">${titulo('Productos destacados', 'Todo lo que necesitás para tu piscina, con envíos a todo el país.')}
    ${destacados.length ? `<ul class="grilla g4 catalogo">${destacados.map(tarjetaProducto).join('')}</ul>` : ''}
    <div class="grilla g3">${categorias.map(tarjetaCategoria).join('')}</div>
    <div class="centrado">${btnFlecha('Ver todos los productos', '/productos/', 'btn-azul')}</div>
  </div>
</section>
${envios()}
<section class="seccion"><div class="contenedor angosto">${titulo('Preguntas frecuentes')}${faqHtml(faqInicio)}</div></section>
${seccionContacto()}`,
  });

  // ---------- Productos ----------
  const todos = categorias.flatMap((c) => c.productos);
  const paginaProductos = (c) => {
    const items = c ? c.productos : todos;
    const ruta = c ? `/productos/${c.slug}/` : '/productos/';
    const ruta_ = [['Productos', '/productos/'], ...(c ? [[c.nombre, ruta]] : [])];
    return pagina({
      archivo: ruta.slice(1) + 'index.html', ruta, activo: 'productos',
      title: c ? `${c.titulo} | Atlantica Piscinas` : 'Productos para piletas con envío nacional | Atlantica Piscinas',
      desc: c ? c.descripcion : 'Catálogo de robots Dolphin, químicos y productos Vulcano para piscinas. Envío a domicilio y a todo el país desde Villa Carlos Paz.',
      ld: [migas(ruta_)], imagenes: items.map((p) => p.url), og: items[0]?.url,
      body: `<section class="encabezado"><div class="contenedor">${migasHtml(ruta_)}<h1>${c ? e(c.nombre) + ' con envío a todo el país' : 'Productos para tu piscina'}</h1><p>${c ? e(c.resumen) : 'Robots Dolphin, químicos y productos Vulcano, con envío a domicilio y a todo el país.'}</p></div></section>
<section class="seccion"><div class="contenedor">
  <nav class="filtros" aria-label="Categorías"><a class="chip" href="/productos/"${!c ? ' aria-current="page"' : ''}>Todos</a>${categorias.map((x) => `<a class="chip" href="/productos/${x.slug}/"${x === c ? ' aria-current="page"' : ''}>${e(x.nombre)}</a>`).join('')}</nav>
  ${items.length ? `<label class="buscador"><span class="solo-lector">Buscar producto</span><input type="search" id="buscar" placeholder="Buscar producto…" autocomplete="off"></label>
  <ul class="grilla g4 catalogo" id="catalogo">${items.map(tarjetaProducto).join('')}</ul><p id="sin-resultados" class="vacio" hidden>No encontramos productos con ese nombre. Consultanos igual.</p>`
        : `<div class="vacio tarjeta">${icono('caja')}<h2>Estamos cargando el catálogo</h2><p>Escribinos y te contamos qué tenemos disponible.</p>${btnWa('Consultar productos', `Hola Atlantica Piscinas, quiero consultar por ${c ? c.nombre : 'sus productos'}.`)}</div>`}
  ${c?.carpeta === 'dolphin' ? `<div class="centrado">${btnFlecha('¿Tu robot necesita reparación? Mirá el service', '/service-robots-dolphin/', 'btn-azul')}</div>` : ''}
</div></section>
${envios()}`,
    });
  };

  // ---------- Trabajos ----------
  const provConObras = [...new Map(trabajos.filter((t) => t.provinciaNombre).map((t) => [t.provincia, t.provinciaNombre]))];
  const galeria = pagina({
    archivo: 'trabajos/index.html', ruta: '/trabajos/', activo: 'trabajos',
    title: 'Trabajos de reparación de piletas con liner | Atlantica Piscinas',
    desc: 'Galería de fotos de trabajos de liner realizados por Atlantica Piscinas, empresa familiar de Villa Carlos Paz, Córdoba.',
    ld: [migas([['Trabajos', '/trabajos/']])], imagenes: trabajos.flatMap((t) => t.fotos.map((f) => f.url)), og: trabajos.find((t) => t.fotos.length)?.fotos[0].url,
    body: `<section class="encabezado"><div class="contenedor">${migasHtml([['Trabajos', '/trabajos/']])}<h1>Trabajos de liner realizados</h1><p>Recorré las fotos de cada obra.</p></div></section>
<div class="contenedor"><nav class="filtros indice" aria-label="Obras">${trabajos.map((t) => `<a class="chip" href="#${t.slug}">${e(t.titulo)}</a>`).join('')}<a class="chip chip-mapa" href="/#mapa">Ver mapa${provConObras.length ? '' : ' de provincias'}</a></nav></div>
${trabajos.map((t) => `<section class="obra" id="${t.slug}"><div class="contenedor">
  <header><h2>${e(t.titulo)}</h2>${t.localidad || t.provinciaNombre ? `<p class="lugar">${icono('pin')}${e([t.localidad, t.provinciaNombre].filter(Boolean).join(', '))}</p>` : ''}${t.descripcion ? `<p>${e(t.descripcion)}</p>` : ''}</header>
  ${t.fotos.length ? `<div class="galeria">${t.fotos.map((f, i) => {
      const etapa = /(^|[-_ ])antes([-_ .]|$)/i.test(f.archivo) ? 'Antes' : /(^|[-_ ])despu[eé]s([-_ .]|$)/i.test(f.archivo) ? 'Después' : '';
      const alt = `${t.titulo}: trabajo de liner${etapa ? ', ' + etapa.toLowerCase() : ''}, foto ${i + 1}`;
      return `<button type="button" class="ampliar" data-grupo="${t.slug}" data-src="${f.url}" data-titulo="${e(t.titulo)}" aria-label="Ampliar ${e(alt)}">${foto(f.url, alt)}${etapa ? `<em>${etapa}</em>` : ''}</button>`;
    }).join('')}</div>` : `<div class="vacio tarjeta">${icono('gota')}<p>Fotos próximamente.</p></div>`}
</div></section>`).join('\n')}`,
  });

  // ---------- Service Dolphin ----------
  const faqDolphin = [
    ['¿Reparan robots Dolphin?', 'Sí. En Atlantica Piscinas reparamos robots para piscinas, incluidos los robots limpiafondos Dolphin.'],
    ['¿Qué datos conviene enviar para consultar?', 'El modelo del robot, qué falla notás y desde cuándo. Si podés, sumá fotos o un video corto del robot funcionando.'],
    ['No soy de Villa Carlos Paz, ¿puedo consultar?', 'Sí. Escribinos con tu localidad y el modelo del robot para ver cómo coordinar.'],
    ['¿Venden robots Dolphin con envío nacional?', 'Sí, vendemos productos para piscinas con envío a todo el país. Consultanos por modelos y disponibilidad.'],
  ];
  const fallas = [['No enciende', 'El robot, la fuente o el control no responden.'], ['No se desplaza bien', 'Se frena, gira sobre sí mismo o no recorre la pileta.'], ['No aspira o no filtra', 'Quedan residuos después del ciclo de limpieza.'], ['No trepa paredes', 'Limpia solo el fondo cuando antes subía.']];
  const dolphin = pagina({
    archivo: 'service-robots-dolphin/index.html', ruta: '/service-robots-dolphin/', activo: 'dolphin',
    title: 'Service de robots Dolphin: reparación | Atlantica Piscinas',
    desc: 'Dolphin service robots: reparación de robots limpiafondos para piscinas en Villa Carlos Paz, Córdoba. Venta de productos con envío a todo el país.',
    og: imagen('servicio-robots'),
    ld: [migas([['Service robots Dolphin', '/service-robots-dolphin/']]), faqLd(faqDolphin), { '@type': 'Service', name: 'Service y reparación de robots Dolphin', alternateName: 'Dolphin service robots', serviceType: 'Reparación de robots limpiafondos para piscinas', brand: { '@type': 'Brand', name: 'Dolphin' }, provider: S.dominio ? { '@id': S.dominio + '/#negocio' } : { '@type': 'LocalBusiness', name: 'Atlantica Piscinas' } }],
    body: `<section class="encabezado"><div class="contenedor partido"><div>${migasHtml([['Service robots Dolphin', '/service-robots-dolphin/']])}<h1>Service de robots Dolphin</h1><p><span lang="en">Dolphin service robots</span>: reparamos tu robot limpiafondos para que vuelva a trabajar en tu piscina. Estamos en Villa Carlos Paz, Córdoba.</p><div class="botones">${btnWa('Consultar por mi robot', 'Hola Atlantica Piscinas, quiero consultar por la reparación de mi robot Dolphin.\nModelo:\nFalla:\nLocalidad:')}${btnFlecha('Ver robots Dolphin', '/productos/dolphin/', 'btn-blanco')}</div></div>${foto(imagen('servicio-robots'), 'Robot limpiafondos para piscina', '')}</div></section>
<section class="seccion"><div class="contenedor">${titulo('¿Cuándo consultar?', 'Estas son algunas señales de que conviene revisar tu robot.')}<div class="grilla g4">${fallas.map(([t, p]) => `<article class="tarjeta falla">${icono('engranaje')}<h3>${t}</h3><p>${p}</p></article>`).join('')}</div></div></section>
<section class="seccion seccion-suave"><div class="contenedor">${titulo('Cómo consultar')}<ol class="pasos"><li class="tarjeta"><b>1</b><h3>Contanos la falla</h3><p>Mandanos modelo, síntomas y tu localidad.</p></li><li class="tarjeta"><b>2</b><h3>Coordinamos la revisión</h3><p>Te indicamos cómo hacernos llegar el robot.</p></li><li class="tarjeta"><b>3</b><h3>Reparación</h3><p>Te informamos qué necesita tu equipo y cómo seguir.</p></li></ol></div></section>
<section class="seccion"><div class="contenedor angosto">${titulo('Preguntas sobre el service Dolphin')}${faqHtml(faqDolphin)}</div></section>
${seccionContacto()}`,
  });

  const error = pagina({
    archivo: '404.html', ruta: '', noindex: true, title: 'Página no encontrada | Atlantica Piscinas', desc: 'La página que buscás no existe.',
    body: `<section class="seccion"><div class="contenedor vacio">${icono('gota')}<h1>No encontramos esa página</h1><p>Puede que el enlace haya cambiado.</p>${btnFlecha('Volver al inicio', '/')}</div></section>`,
  });

  return [inicio, paginaProductos(null), ...categorias.map(paginaProductos), galeria, dolphin, error];
}
