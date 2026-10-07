# Bioagras

Sitio web corporativo de BIOAGRAS: recolección de aceite de cocina usado en Bucaramanga y su Área Metropolitana. Es una landing page orientada a que restaurantes, cafeterías, hoteles, empresas y otros establecimientos soliciten la recolección por WhatsApp.

## Características

- **Recolección de aceite usado:** qué hace BIOAGRAS, quién puede entregar su aceite (desde 20 litros) y cómo funciona en cinco pasos.
- **Cobertura:** Bucaramanga, Floridablanca, Girón, Piedecuesta y otros municipios por confirmar.
- **WhatsApp:** todos los botones principales abren `wa.me/573012140219` con un mensaje prellenado. No hay backend ni formularios.
- **Mapa interactivo:** Leaflet + OpenStreetMap con marcadores por municipio; las tarjetas desplazan el mapa y abren su popup.
- **FAQ:** acordeón accesible con las preguntas frecuentes.
- **SEO:** metadatos, Open Graph, `robots.txt`, `sitemap.xml` y datos estructurados JSON-LD.
- **Seguridad:** headers HTTP y Content-Security-Policy (ver [SECURITY.md](SECURITY.md)).

## Stack

- [Next.js](https://nextjs.org) 16 (App Router, prerender estático)
- React 19
- TypeScript
- Tailwind CSS v4
- Leaflet + React-Leaflet
- OpenStreetMap (teselas del mapa base)
- Vitest (pruebas)

## Desarrollo

Requiere Node.js 20.9 o superior.

```bash
npm install
npm run dev
```

La web queda en http://localhost:3000.

## Verificación

```bash
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # Vitest: enlace de WhatsApp, validación de dominio y reglas de contenido
npm run build      # build de producción
```

`src/lib/site.test.ts` falla si aparecen en el código textos que el negocio no permite (hogares, colegios, biodiésel, precios, correos o redes sociales inventados).

## Producción

```bash
npm ci
NEXT_PUBLIC_SITE_URL=https://dominio-real.com npm run build
npm start          # sirve el build en el puerto 3000 (usar -p para otro)
```

La plataforma recomendada, el dominio, el DNS, HTTPS, Google Search Console y el rollback están documentados en [DEPLOYMENT.md](DEPLOYMENT.md).

## Variables de entorno

| Variable | Descripción |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | URL pública definitiva, con `https://` y sin barra final. Se usa en canonical, Open Graph, `sitemap.xml` y `robots.txt`. |

Copiar `.env.example` a `.env.local` y poner el dominio real. Comportamiento:

- **No definida:** el sitio funciona, pero se genera como **no indexable** (`noindex` y `robots.txt` con `Disallow: /`) para no publicar URLs de `localhost`.
- **Valor de ejemplo, URL inválida o `http://`:** el build falla a propósito.

Es una variable pública (se incluye en el HTML). El proyecto no necesita secretos.

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Teléfonos, WhatsApp, mensaje prellenado, municipios y coordenadas, menú, preguntas frecuentes | `src/lib/site.ts` |
| Fotos reales de recolección o de planta (reemplazan la ilustración) | `PHOTOS` en `src/lib/site.ts` + archivo en `public/images/` |
| Secciones de la página | `src/components/sections/` |
| Mapa de cobertura | `src/components/coverage/` |
| Título, descripción y Open Graph | `src/app/layout.tsx`, `src/app/opengraph-image.jpg` (+ `.alt.txt`) |
| Headers de seguridad y CSP | `next.config.ts` |
| Colores y tipografía | `src/app/globals.css` (`@theme`) |

## Mapa de cobertura

El mapa se carga solo en el navegador (`next/dynamic` con `ssr: false`) y únicamente cuando la sección se acerca a la pantalla. La atribución "© OpenStreetMap contributors" es obligatoria y no debe ocultarse. Para tráfico alto, revisar la [política de uso de teselas de OSM](https://operations.osmfoundation.org/policies/tiles/).

## Pendiente de confirmar

- **Imagen del personaje** (`public/images/bioagras-personaje.png`, usada también en el favicon, el logo y la imagen Open Graph): confirmar que la versión con el texto "ENERGÍA REUTILIZABLE" está aprobada oficialmente.
- **Municipios atendidos:** el mapa muestra los cuatro municipios principales conocidos, sin frontera de cobertura. Añadir otros a `MUNICIPALITIES` y `MUNICIPALITY_COORDS` en `src/lib/site.ts` cuando se confirmen.
- **Dominio definitivo** (`NEXT_PUBLIC_SITE_URL`) y **contacto de seguridad** (ver `SECURITY.md`).
