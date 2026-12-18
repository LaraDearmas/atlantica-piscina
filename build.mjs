// Generador estático sin dependencias. Uso: node build.mjs   (o: node build.mjs --serve)
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { crearPaginas } from './src/paginas.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const DIST = path.join(RAIZ, 'dist');
const IMG = /\.(jpe?g|png|webp|avif|gif)$/i;
const avisos = [];
const leer = (p) => {
  try { return JSON.parse(fs.readFileSync(path.join(RAIZ, p), 'utf8')); }
  catch (e) { throw new Error(`Error en ${p}: ${e.message}`); }
};
const carpetas = (dir) => fs.existsSync(path.join(RAIZ, dir))
  ? fs.readdirSync(path.join(RAIZ, dir), { withFileTypes: true }).filter((d) => d.isDirectory()).map((d) => d.name).sort()
  : [];
const url = (rel) => '/' + rel.split('/').map(encodeURIComponent).join('/');
function fotos(dir) {
  const abs = path.join(RAIZ, dir);
  if (!fs.existsSync(abs)) return [];
  return fs.readdirSync(abs).filter((f) => {
    if (/\.(heic|heif|tiff?)$/i.test(f)) avisos.push(`${dir}/${f}: formato no compatible con navegadores, convertilo a JPG o WebP.`);
    return IMG.test(f) && !f.startsWith('.');
  }).sort((a, b) =>
    (/^portada/i.test(b) - /^portada/i.test(a)) || a.localeCompare(b, 'es', { numeric: true }))
    .map((archivo) => {
      const kb = fs.statSync(path.join(abs, archivo)).size / 1024;
      if (kb > 25 * 1024) avisos.push(`${dir}/${archivo}: supera 25 MB y Cloudflare lo va a rechazar.`);
      else if (kb > 600) avisos.push(`${dir}/${archivo}: pesa ${Math.round(kb)} KB (ideal: menos de 400 KB).`);
      return { archivo, url: url(`${dir}/${archivo}`) };
    });
}
const titulo = (s) => s.replace(/\.[^.]+$/, '').replace(/^0\d+[-_ ]+/, '').split(/[-_ ]+/).filter(Boolean)
  .map((w) => /\d/.test(w) ? (/^\d+(kg|g|l|lt|lts|ml|cc|hp|mm|m)$/i.test(w) ? w.toLowerCase() : w.toUpperCase())
    : /^(de|del|para|con|y|x|kg|lt|ml)$/i.test(w) ? w.toLowerCase() : w[0].toUpperCase() + w.slice(1)).join(' ');
const slug = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

function cargarDatos() {
  const sitio = leer('data/sitio.json');
  sitio.dominio = (sitio.dominio || '').replace(/\/+$/, '');
  sitio.whatsapp = (sitio.whatsapp || '').replace(/\D/g, '');
  const mapaGeo = leer('src/argentina.json');
  mapaGeo.zonas = [...mapaGeo.provincias, leer('src/uruguay.json')];
  const ids = new Set(mapaGeo.zonas.map((p) => p.id));
  const mapa = leer('data/mapa.json').provincias.filter((p) => ids.has(p.id) || (avisos.push(`mapa.json: no existe la zona "${p.id}".`), false));

  const cfgP = leer('data/productos.json');
  const dirsP = carpetas('assets/img/productos');
  const nombresCat = [...new Set([...cfgP.categorias.map((c) => c.carpeta), ...dirsP])];
  const usados = new Set();
  const categorias = nombresCat.map((carpeta) => {
    const c = cfgP.categorias.find((x) => x.carpeta === carpeta) || { carpeta };
    const nombre = c.nombre || titulo(carpeta);
    const productos = fotos(`assets/img/productos/${carpeta}`).map((f) => {
      const clave = `${carpeta}/${f.archivo}`;
      const extra = cfgP.productos[clave] || {};
      usados.add(clave);
      return { ...f, nombre: titulo(f.archivo), descripcion: '', destacado: false, orden: 9999, ...extra, categoria: carpeta, categoriaNombre: nombre };
    }).sort((a, b) => a.orden - b.orden);
    return {
      resumen: '', titulo: `${nombre} para piscinas | Envíos a todo el país`,
      descripcion: `${nombre}: productos para piscinas con envío a todo el país desde Villa Carlos Paz.`,
      ...c, nombre, slug: slug(carpeta), productos,
    };
  });
  Object.keys(cfgP.productos).filter((k) => !usados.has(k)).forEach((k) => avisos.push(`productos.json: no encontré la foto "${k}" (revisá mayúsculas y extensión).`));

  const cfgT = leer('data/trabajos.json').trabajos;
  const nombresT = [...new Set([...cfgT.map((t) => t.carpeta), ...carpetas('assets/img/trabajos')])];
  const trabajos = nombresT.map((carpeta) => {
    const t = cfgT.find((x) => x.carpeta === carpeta) || { carpeta };
    const prov = mapaGeo.zonas.find((p) => p.id === t.provincia);
    if (t.provincia && !prov) avisos.push(`trabajos.json: zona desconocida "${t.provincia}" en ${carpeta}.`);
    return { localidad: '', descripcion: '', ...t, titulo: t.titulo || titulo(carpeta), slug: slug(carpeta), provinciaNombre: prov?.nombre || '', fotos: fotos(`assets/img/trabajos/${carpeta}`) };
  });

  const sitioFotos = fotos('assets/img/sitio');
  const imagen = (base) => sitioFotos.find((f) => f.archivo === base + '.jpg')?.url
    || sitioFotos.find((f) => f.archivo.replace(/\.[^.]+$/, '') === base)?.url || '';
  const testimonios = leer('data/testimonios.json').testimonios.filter((t) => t.texto && t.nombre);
  return { sitio, mapaGeo, mapa, categorias, trabajos, testimonios, imagen };
}

function copiar(desde, hacia) {
  fs.mkdirSync(hacia, { recursive: true });
  for (const e of fs.readdirSync(desde, { withFileTypes: true })) {
    const a = path.join(desde, e.name), b = path.join(hacia, e.name);
    if (e.isDirectory()) copiar(a, b);
    else if (IMG.test(e.name) || /\.(woff2?|svg|ico|txt)$/i.test(e.name) && e.name !== 'LEEME.txt') fs.copyFileSync(a, b);
  }
}
const escribir = (rel, txt) => {
  const p = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, txt);
};

function construir() {
  const datos = cargarDatos();
  fs.rmSync(DIST, { recursive: true, force: true });
  copiar(path.join(RAIZ, 'assets'), path.join(DIST, 'assets'));
  const css = fs.readFileSync(path.join(RAIZ, 'src/estilos.css'), 'utf8');
  const js = fs.readFileSync(path.join(RAIZ, 'src/app.js'), 'utf8');
  datos.version = crypto.createHash('md5').update(css + js).digest('hex').slice(0, 8);
  escribir('estilos.css', css);
  escribir('app.js', js);

  const paginas = crearPaginas(datos);
  for (const p of paginas) escribir(p.archivo, p.html);

  const { dominio } = datos.sitio;
  if (dominio) {
    const x = (s) => s.replace(/&/g, '&amp;');
    escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n` +
      paginas.filter((p) => p.ruta).map((p) => `<url><loc>${x(dominio + p.ruta)}</loc>${(p.imagenes || []).map((i) => `<image:image><image:loc>${x(dominio + i)}</image:loc></image:image>`).join('')}</url>`).join('\n') + '\n</urlset>\n');
  } else avisos.push('Falta "dominio" en data/sitio.json: no se generan sitemap.xml ni URLs canónicas.');
  if (!datos.sitio.whatsapp) avisos.push('Falta "whatsapp" en data/sitio.json: mientras tanto, los botones llevan a la sección Contacto.');
  escribir('robots.txt', `User-agent: *\nAllow: /\n${dominio ? `\nSitemap: ${dominio}/sitemap.xml\n` : ''}`);
  escribir('_headers', `/*
  X-Content-Type-Options: nosniff
  X-Frame-Options: SAMEORIGIN
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/fonts/*
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=86400
`);

  const total = datos.categorias.reduce((n, c) => n + c.productos.length, 0);
  console.log(`✔ ${paginas.length} páginas · ${total} productos · ${datos.trabajos.reduce((n, t) => n + t.fotos.length, 0)} fotos de trabajos → carpeta dist/`);
  [...new Set(avisos)].forEach((a) => console.log('  ⚠ ' + a));
}

construir();

if (process.argv.includes('--serve')) {
  const tipos = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', avif: 'image/avif', gif: 'image/gif', svg: 'image/svg+xml', woff: 'font/woff', xml: 'application/xml', txt: 'text/plain' };
  http.createServer((req, res) => {
    let ruta;
    try { ruta = decodeURIComponent(req.url.split('?')[0]); } catch { ruta = '/404.html'; }
    let f = path.join(DIST, ruta);
    if (!f.startsWith(DIST)) f = DIST;
    if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
    const ok = fs.existsSync(f);
    if (!ok) f = path.join(DIST, '404.html');
    res.writeHead(ok ? 200 : 404, { 'Content-Type': tipos[path.extname(f).slice(1).toLowerCase()] || 'application/octet-stream' });
    fs.createReadStream(f).pipe(res);
  }).listen(8080, '127.0.0.1', () => console.log('Vista previa: http://localhost:8080  (Ctrl+C para salir)'));
}
