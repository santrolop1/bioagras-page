# Despliegue de BIOAGRAS

Guía para publicar la landing de BIOAGRAS. No contiene secretos: el sitio no los necesita.

## 1. Plataforma recomendada: Vercel

| Opción | Valoración |
| --- | --- |
| **Vercel** (recomendada) | Soporte nativo de Next.js 16, incluidas las funciones que usa el proyecto (`cacheComponents`, `partialPrefetching`, optimización de imágenes). Aplica los headers de seguridad de `next.config.ts` sin configuración extra, HTTPS automático y rollback en un clic. El plan gratuito (Hobby) es solo para uso no comercial; para una empresa corresponde el plan Pro. |
| Cloudflare Workers | Posible con el adaptador OpenNext, pero requiere configuración adicional (`wrangler`, adaptador) y verificar compatibilidad con Next 16. Más piezas que mantener. |
| Netlify | Compatible mediante su adaptador de Next.js. Viable, aunque con menos garantías que Vercel para funciones recientes de Next. |

No se usa `output: "export"` (HTML estático puro): los headers de `next.config.ts` y el optimizador de imágenes necesitan el runtime de Next.js.

## 2. Requisitos

- Node.js **20.9 o superior** (declarado en `package.json` → `engines`). Recomendado: Node 22 LTS.
- npm (hay `package-lock.json`; usar `npm ci` en CI).
- Repositorio Git con el proyecto (GitHub, GitLab o Bitbucket) para conectar a Vercel.

## 3. Variables de entorno

| Variable | Obligatoria | Valor |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Sí, en producción | Dominio definitivo con `https://` y sin barra final, por ejemplo `https://dominio-real.com` |

Comportamiento:

- **No definida:** el build funciona, pero el sitio se publica como **no indexable** (`<meta name="robots" content="noindex">` y `robots.txt` con `Disallow: /`). Así un despliegue mal configurado no envía URLs de `localhost` a Google.
- **Valor de ejemplo (`TU-DOMINIO-AQUI`), URL inválida o `http://`:** el build **falla** a propósito.

En Vercel: *Project → Settings → Environment Variables*, definirla para **Production**. Para *Preview* puede dejarse vacía (los previews quedarán como no indexables, que es lo deseable).

## 4. Comandos

| Paso | Comando |
| --- | --- |
| Instalar | `npm ci` |
| Build | `npm run build` |
| Iniciar (servidor propio) | `npm start` (puerto 3000; usar `-p` para otro) |
| Verificar antes de publicar | `npm run lint && npm run typecheck && npm test && npm run build` |

En Vercel, *Framework Preset: Next.js* detecta build y salida automáticamente; no hace falta `vercel.json`.

## 5. Dominio, DNS y HTTPS

1. Comprar o tener el dominio (pendiente de definir por BIOAGRAS).
2. En Vercel: *Settings → Domains → Add* con el dominio raíz y `www`.
3. En el proveedor DNS, crear los registros que indique Vercel (normalmente `A` para el dominio raíz y `CNAME` para `www`).
4. Elegir una versión canónica (con o sin `www`) y redirigir la otra desde Vercel. Debe coincidir con `NEXT_PUBLIC_SITE_URL`.
5. HTTPS: Vercel emite y renueva el certificado automáticamente.
6. El sitio envía `Strict-Transport-Security: max-age=63072000; includeSubDomains`. **Antes de publicar, confirmar que todos los subdominios del dominio funcionan con HTTPS**, porque los navegadores los forzarán a HTTPS durante 2 años. No se usa `preload`.

## 6. Sitemap y robots

Se generan solos a partir de `NEXT_PUBLIC_SITE_URL`:

- `https://DOMINIO/robots.txt`
- `https://DOMINIO/sitemap.xml`

Comprobar tras el despliegue que ambos muestran el dominio real (no `localhost`) y que `robots.txt` dice `Allow: /`.

## 7. Google Search Console

1. Entrar en Search Console con la cuenta de Google de BIOAGRAS.
2. Añadir propiedad de tipo **Dominio** y verificarla con el registro DNS `TXT` que indique Google.
3. *Sitemaps* → enviar `sitemap.xml`.
4. *Inspección de URLs* → inspeccionar la página principal y solicitar indexación.
5. Opcional: crear o actualizar el **Perfil de Empresa de Google** (no forma parte del código).

## 8. Comprobaciones después del despliegue

- [ ] La página carga por `https://` y `http://` redirige a `https://`.
- [ ] Todos los botones de WhatsApp abren `wa.me/573012140219` con el mensaje prellenado.
- [ ] El mapa de cobertura carga las teselas y muestra la atribución de OpenStreetMap.
- [ ] Ver el código fuente: `canonical` y `og:url` usan el dominio real; `robots` dice `index, follow`.
- [ ] Compartir el enlace por WhatsApp y comprobar que aparece la vista previa (imagen Open Graph).
- [ ] Headers (por ejemplo con `curl -I https://DOMINIO`): `Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- [ ] Consola del navegador sin errores ni avisos de CSP.

## 9. Rollback

- **Vercel:** *Deployments* → elegir el último despliegue correcto → *Promote to Production* (o *Instant Rollback*). No requiere rebuild.
- **Servidor propio:** volver al commit anterior (`git checkout <commit>`), `npm ci && npm run build` y reiniciar `npm start`.

## 10. Seguridad en el despliegue

- No hay secretos que configurar. Si en el futuro se añaden (analítica con token, formularios con API), definirlos solo como variables de entorno **sin** prefijo `NEXT_PUBLIC_` y nunca en el repositorio.
- Activar la autenticación en dos pasos en las cuentas de Vercel, del registrador del dominio y del repositorio.
- Limitar quién puede desplegar a producción.
- Cualquier servicio externo nuevo (analítica, otro proveedor de mapas, fuentes externas) requiere ampliar la `Content-Security-Policy` en `next.config.ts`; de lo contrario, el navegador lo bloqueará.
- El mapa usa los servidores de teselas de OpenStreetMap. Su [política de uso](https://operations.osmfoundation.org/policies/tiles/) admite tráfico moderado; si el tráfico crece mucho, valorar un proveedor de teselas dedicado.
- Revisar `npm audit --omit=dev` antes de cada publicación (ver `SECURITY.md`).
