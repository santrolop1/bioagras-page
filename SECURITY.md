# Seguridad — sitio web de BIOAGRAS

## Alcance

Aplica al sitio web público de BIOAGRAS (este repositorio): una landing corporativa orientada a que los establecimientos soliciten la recolección de aceite usado por WhatsApp.

## Arquitectura

- Next.js 16 (App Router) + React 19 + TypeScript + Tailwind CSS. Todas las rutas se prerenderizan como contenido estático.
- **Sin backend propio:** no hay API, base de datos, autenticación, usuarios, panel de administración ni formularios.
- **Sin entrada de usuario:** el contenido es estático y está definido en el código (`src/lib/site.ts`). No se renderiza HTML recibido de terceros ni de parámetros de URL.
- **Contacto:** enlaces `https://wa.me/573012140219` con un mensaje prellenado que solo pide litros aproximados y ubicación, y enlaces `tel:`. El sitio no recoge ni envía datos personales.
- **Servicios de terceros cargados en el navegador:** solo las teselas de OpenStreetMap (`https://tile.openstreetmap.org`) del mapa de cobertura, que se descargan cuando el usuario se acerca a esa sección. Las fuentes se sirven desde el propio dominio (`next/font`). No hay analítica ni cookies.

## Secretos

- El sitio **no necesita secretos** para funcionar.
- La única variable es `NEXT_PUBLIC_SITE_URL`, que es **pública** por diseño (se incluye en el HTML y en el JavaScript).
- `.gitignore` excluye `.env*` (salvo `.env.example`) y `*.pem`.
- Si en el futuro se añade un secreto: usar variables de entorno de la plataforma de despliegue, sin prefijo `NEXT_PUBLIC_`, y nunca en el repositorio. Si un secreto llega a publicarse, se debe **rotar de inmediato** en el servicio que lo emitió (borrarlo del repositorio no basta, porque queda en el historial de Git).

## Headers HTTP

Configurados en `next.config.ts` para todas las rutas:

| Header | Valor | Motivo |
| --- | --- | --- |
| `Content-Security-Policy` | ver abajo | Limita los orígenes de scripts, estilos, imágenes y conexiones |
| `Strict-Transport-Security` | `max-age=63072000; includeSubDomains` | Fuerza HTTPS (sin `preload`) |
| `X-Content-Type-Options` | `nosniff` | Evita que el navegador "adivine" el tipo de los archivos |
| `Referrer-Policy` | `strict-origin-when-cross-origin` | Envía solo el origen a terceros; OpenStreetMap exige un Referer válido |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=(), browsing-topics=()` | Desactiva APIs que el sitio no usa |

`X-Powered-By` está desactivado. No se envía `X-Frame-Options` porque `frame-ancestors 'none'` de la CSP lo reemplaza en los navegadores actuales. No hay configuración CORS: no existe API que compartir.

### Content-Security-Policy

```
default-src 'self';
script-src 'self' 'unsafe-inline';
style-src 'self' 'unsafe-inline';
img-src 'self' data: blob: https://tile.openstreetmap.org;
font-src 'self';
connect-src 'self';
object-src 'none';
base-uri 'self';
form-action 'self';
frame-ancestors 'none';
upgrade-insecure-requests
```

Excepciones y por qué:

- **`script-src 'unsafe-inline'`:** Next.js entrega los datos de hidratación en scripts inline. Se comprobó en el navegador que con `script-src 'self'` la página no hidrata (sin mapa, menú ni FAQ). La alternativa con *nonces* obliga a renderizar cada petición en el servidor y es incompatible con el prerender que usa el proyecto. El riesgo es bajo porque el sitio no tiene entrada de usuario ni contenido dinámico.
- **`style-src 'unsafe-inline'`:** Leaflet y `next/image` usan atributos `style`.
- **`img-src https://tile.openstreetmap.org`:** teselas del mapa. `data:` y `blob:` los usa Leaflet internamente.
- **No se usa `'unsafe-eval'`** en producción (solo en `next dev`, que lo necesita para recargar código en caliente).

`frame-ancestors 'none'` impide que otros sitios incrusten la página (clickjacking).

## Dependencias

- Revisar antes de cada publicación: `npm audit --omit=dev` (dependencias de producción) y `npm audit` (todas).
- **No** ejecutar `npm audit fix --force`: puede instalar versiones incompatibles. Actualizar paquete por paquete y verificar con `npm run lint && npm run typecheck && npm test && npm run build`.
- Estado de la última auditoría: 0 vulnerabilidades en dependencias de producción. Hay un aviso conocido (alta) en `braces`, que solo usa ESLint durante el desarrollo, sin corrección publicada todavía. No afecta al sitio en producción.

## Cómo reportar una vulnerabilidad

BIOAGRAS **todavía no tiene un contacto de seguridad definido**. Antes de publicar una política de reporte se debe definir un canal (por ejemplo, un correo exclusivo) y añadirlo aquí y, opcionalmente, en `/.well-known/security.txt`.
