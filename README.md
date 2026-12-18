# Web Atlantica Piscinas

Sitio estático (HTML, CSS y JavaScript) con un generador propio en Node.js 18 o superior. No tiene dependencias: no hace falta `npm install`.

## Comandos

    node build.mjs            # genera la web en dist/
    node build.mjs --serve    # genera y abre la vista previa en http://localhost:8080

La vista previa no se actualiza sola: después de un cambio, cortala con Ctrl+C y volvé a ejecutarla.
No edites `dist/`: se borra y se vuelve a generar en cada compilación.

## Páginas

| Ruta | Contenido |
|---|---|
| `/` | Inicio: servicios, trabajos, mapa de liners, productos, envíos, preguntas y contacto |
| `/productos/` | Catálogo completo con buscador |
| `/productos/dolphin/`, `/quimicos/`, `/vulcano/` | Una página por categoría |
| `/trabajos/` | Galería de fotos por obra |
| `/service-robots-dolphin/` | Página de SEO para el service de robots Dolphin |

## Antes de publicar: `data/sitio.json`

- `whatsapp`: número con código de país, ej. `549351XXXXXXX`. Vacío: los botones llevan a Contacto.
- `dominio`: ej. `https://www.tudominio.com.ar`. Sin esto no se generan `sitemap.xml`, URLs canónicas ni imagen para compartir.
- `redes`: enlaces completos. Los íconos aparecen solo si están cargados.
- `googleSiteVerification`: código de Search Console (opcional).

## Fotos

    assets/img/productos/dolphin|quimicos|vulcano/
    assets/img/trabajos/complejo-ciudad-gama|maipu-tower|mansa-tower|villa-general-belgrano-1|villa-general-belgrano-2/

- Formatos: JPG, PNG, WebP, AVIF o GIF. Las fotos HEIC del iPhone hay que convertirlas.
- Peso ideal: menos de 400 KB; lado mayor de 1600 px (productos: 1000 px). El generador no las comprime, pero avisa si pesan de más.
- Cada foto de producto es un producto y el nombre sale del archivo: `dolphin-e10.jpg` se muestra como "Dolphin E10". Poné una sola foto por producto.
- En trabajos, `portada.jpg` queda primera. Los archivos con `antes` o `despues` en el nombre (`antes-1.jpg`) llevan esa etiqueta.
- Una carpeta nueva dentro de `productos/` o `trabajos/` se agrega sola.
- Después de copiar fotos: `node build.mjs`.

### Nombre, descripción y destacados (`data/productos.json`)

    "productos": {
      "dolphin/dolphin-e10.jpg": { "nombre": "Robot Dolphin E10", "descripcion": "Texto corto.", "destacado": true, "orden": 1 }
    }

Los productos con `destacado: true` (hasta 8) aparecen en el inicio. Las descripciones propias de cada producto también ayudan al SEO.

### Fotos de la portada y servicios (`assets/img/sitio/`)

`hero`, `servicio-liner`, `servicio-robots` y `servicio-productos` son recortes del diseño de referencia, generados con IA. Sirven como provisorias: reemplazalas por fotos reales con el mismo nombre. Medidas sugeridas: hero 1800 × 1100 px; servicios 1000 × 480 px.

## Textos y datos

- **Obras:** `data/trabajos.json` (título, provincia, localidad, descripción y orden).
- **Mapa:** `data/mapa.json`. Para sumar una provincia: `{ "id": "mendoza", "detalle": "" }`. Los ids son el nombre en minúsculas, sin tildes y con guiones (ver `src/argentina.json` y `src/uruguay.json`).
- **Testimonios:** `data/testimonios.json`. La sección aparece cuando hay al menos uno. Cargá solo opiniones reales.
- **Horarios:** constante `HORARIOS` en `src/paginas.mjs`. Además hay que cambiar el texto visible (tabla y preguntas frecuentes) y, para los datos de Google, `openingHoursSpecification`, que asume el mismo horario de lunes a viernes. El cartel "Abierto ahora" no contempla feriados.
- **Teléfono y dirección:** `data/sitio.json`.
- **Resto de los textos:** `src/paginas.mjs`. **Colores y diseño:** `src/estilos.css`.

## Publicar en Cloudflare

### A. Arrastrar y soltar (lo más simple)
1. Ejecutá `node build.mjs` (el ZIP ya trae `dist/` compilada, sin fotos de productos ni de trabajos).
2. En Cloudflare: **Workers & Pages → Create application → Get started → Drag and drop your files**.
3. Poné el nombre del proyecto, arrastrá **la carpeta `dist`** (no el ZIP completo del proyecto) y publicá.

Límites de este método: 1.000 archivos y 25 MiB por archivo. Para actualizar: **Create a new deployment**.
Un proyecto creado así no se puede conectar después a Git.

### B. Wrangler (Workers con archivos estáticos)

    node build.mjs
    npx wrangler deploy

Usa `wrangler.jsonc`. Es la opción que la documentación de Cloudflare recomienda hoy para sitios nuevos publicados por consola.

### C. Git
Si conectás el repositorio a **Pages**: comando de compilación `node build.mjs`, carpeta de salida `dist`.

Guía: https://developers.cloudflare.com/pages/get-started/direct-upload/

## Después de publicar (SEO)
1. Conectá el dominio, completá `dominio` y volvé a publicar.
2. Verificá el sitio en Google Search Console y enviá `/sitemap.xml`.
3. En el Perfil de Empresa de Google, agregá el enlace a la web y los servicios (reparación de liner, reparación de robots Dolphin, envíos).
4. Cargá fotos reales y descripciones propias de los robots Dolphin.

El SEO técnico ayuda a que Google entienda el sitio, pero no garantiza una posición.
La web no presenta al negocio como "service oficial" de Dolphin. Usá esa expresión solo si existe la autorización.
