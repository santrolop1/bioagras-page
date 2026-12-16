# BIOAGRAS — Rediseño Corporate Bold

## Intención y por qué

El sitio actual (lanzado en el commit `0784d3e`) funciona y es correcto en contenido,
pero visualmente se lee como una plantilla genérica: gradientes suaves mint/verde,
recortes "pixel-corners" heredados del personaje pixel-art, tarjetas repetidas de
tamaño idéntico y poco contraste tipográfico. El dueño del proyecto quiere una
identidad digital propia — "Corporate Bold" — que transmita confianza, capacidad
operativa y responsabilidad ambiental, inspirada en empresas industriales,
logística y economía circular, sin caer en estética de IA genérica.

## Objetivo

Rediseñar visualmente el Home manteniendo intacto el framework, el contenido
comercial, los datos reales (`src/lib/site.ts`) y toda la funcionalidad (WhatsApp,
mapa Leaflet, FAQ, navegación). El resultado debe parecer una web empresarial
hecha a medida, no una plantilla SaaS repintada.

## Goals

- Sistema de tokens de diseño nuevo (color, tipografía, sombra, radios) coherente
  con la paleta Corporate Bold (verde/naranja/crema/blanco, uso moderado).
- Composición editorial por sección: cada bloque tiene su propia estructura
  (asimetrías, franjas, líneas de proceso), no una repetición de la misma tarjeta.
- Logotipo PNG original intacto, usado tal cual, sin reconstrucción en CSS/SVG.
- Ilustraciones SVG propias, rediseñadas desde cero, con tono editorial sobrio
  (no pixel-art, no sostenibilidad genérica tipo stock).
- Cero pérdida de funcionalidad: enlaces de WhatsApp, números de teléfono, mapa de
  cobertura, FAQ, formularios de navegación, SEO/JSON-LD.
- Responsive en 360/390/768/1024/1440/1920px, sin scroll horizontal.
- Build, lint, typecheck y tests existentes en verde al terminar.

## Non-goals

- No se reconstruye el backend, no se añade base de datos ni servicios externos.
- No se inventan cifras, años de experiencia, certificaciones o datos de contacto.
- No se sustituye el mapa funcional por una imagen estática.
- No se persiguen fotografías reales de operación: se documentan como pendientes.

## Anti-goals (fallaría aunque "funcione")

- Que el resultado siga leyéndose como plantilla de IA (glassmorphism, exceso de
  tarjetas idénticas, gradientes decorativos, iconos puramente decorativos).
- Que se pierda cualquier dato de contacto, enlace de WhatsApp o el funcionamiento
  del mapa.
- Que el naranja y el verde se usen en igual proporción en todas las secciones
  (el brief pide moderación, no simetría de color).
- Que se afirme que BIOAGRAS "transforma" el aceite, cuando su función es
  entregarlo a plantas certificadas.

## Restricciones

- Next.js 16 / React 19 / Tailwind CSS 4 (`@theme` tokens en `globals.css`), sin
  nuevas dependencias de peso visual.
- Una fuente nueva permitida: Manrope vía `next/font/google`, sumada a Inter
  (cuerpo) ya cargada. Sin fuentes adicionales.
- `src/lib/site.ts` es la fuente de verdad de contenido: no se edita salvo que se
  necesite un campo estructural nuevo (p. ej. reorganizar `NAV_LINKS`), nunca para
  inventar datos.
- El logotipo (`public/images/bioagras-logo.png`) se usa como está; no se
  reconstruye ni deforma.
- `prefers-reduced-motion` debe respetarse (ya hay soporte base en `globals.css`).
- Mantener compatibilidad con Vercel (sin cambios de runtime/config de despliegue).

## Approaches (decididos en la conversación)

1. **Alcance: rediseño completo por sección** (elegido) — tokens nuevos +
   reestructuración del JSX de cada sección para lograr variedad compositiva real,
   frente a un simple retema de colores que dejaría la misma composición de
   tarjetas repetidas (rechazado: no resuelve el problema de fondo que pide el
   brief).
2. **Tipografía de titulares: Manrope** (elegido) sobre mantener Inter Tight
   (rechazado: menos distintivo, el brief pide explícitamente una familia con
   más carácter editorial).
3. **Personaje pixel-art y `pixel-corners`: eliminación completa** (elegido)
   sobre relegarlo a detalle secundario en el footer (rechazado: el usuario
   prefirió retirarlo del todo para no competir con la nueva identidad ni
   mantener referencias visuales a la estética anterior).
4. **Placeholders de fotos ausentes: ilustraciones SVG propias rediseñadas desde
   cero** (elegido) sobre fotografía de stock (rechazado: el stock introduce
   riesgo de parecer "evidencia" de operaciones que no son reales, y el brief
   pide evitar ilustraciones genéricas de stock/sostenibilidad; se opta por
   ilustración editorial propia con la nueva paleta).

## Decisiones de "cómo" ya tomadas

- Paleta final (ajustable en tono, no en estructura):
  `--color-forest` (verde principal, ~#0B5C3C), `--color-deep` (verde oscuro,
  ~#063D2D), `--color-ember` (naranja de acento, ~#F28C18), `--color-cream`
  (fondo editorial, ~#F6F4EC), blanco puro para contraste, `--color-ink` para
  texto principal, `--color-muted` para texto secundario. Se retiran `leaf`,
  `mint`, `oil`, `oil-soft` del sistema actual.
- Tipografía: Manrope para `--font-display` (titulares, pesos 700/800), Inter
  se mantiene para `--font-sans` (cuerpo).
- Se retira `.pixel-corners` y toda referencia a `PixelJerrycan`/personaje pixel
  del Home; el archivo de imagen `bioagras-personaje.png` deja de importarse en
  `Hero` y en `page.tsx` (se puede conservar en `/public` sin uso, no se borra
  el asset por si se reutiliza más adelante). La clase `.pixelated` se conserva
  únicamente donde renderiza el logotipo real (`Header`, `Footer`) porque ahí
  corrige el aliasing del PNG oficial; no es parte de la estética pixel-art a
  eliminar y no se toca.
- `src/app/page.tsx` usa hoy `bioagras-personaje.png` como `image` del
  `LocalBusiness` en el JSON-LD (dato que ven buscadores). Al retirar el
  personaje de la identidad visual, ese campo pasa a usar el logotipo
  (`bioagras-logo.png`) para que lo que Google indexa como imagen del negocio
  sea coherente con la nueva identidad.
- Los contenedores que hoy combinan `.pixel-corners` con `bg-mint`/`bg-deep`
  (Hero, About, FinalDisposal, CollectionFlow) pasan a esquinas rectas o con
  radio mínimo del nuevo sistema de tokens (sin escalones de píxel); no se
  recrea el recorte en otra forma geométrica.
- Los tokens `--color-mist` y `--color-slate-copy` (usados hoy en utilidades
  Tailwind y en estilos del mapa Leaflet) se renombran dentro del nuevo
  sistema: `mist` pasa a resolverse con `--color-cream`, `slate-copy` con
  `--color-muted`; todo uso existente (`bg-mist`, `text-slate-copy`, estilos
  `.bioagras-map`) se actualiza a los nombres nuevos, no queda ninguna clase
  apuntando a un token eliminado.
- `CollectionFlow`, `PlantIllustration`, `PixelJerrycan` se reescriben como
  nuevos componentes SVG editoriales (geometría simple, paleta nueva); se
  elimina el uso de `PixelJerrycan` en el Hero.
- Franja de indicadores (`KeyFacts`): se mantiene como franja horizontal
  verde oscuro con 4 columnas, ajustando tipografía/espaciado a Manrope y
  acentos de naranja puntuales (no todo el texto en naranja).
- Mapa de cobertura: se mantiene Leaflet (`CoverageMap`/`CoverageExplorer`)
  funcional; solo se retocan estilos de contenedor/tipografía alrededor, no su
  lógica.
- FAQ: se mantiene el patrón `<details>` accesible actual; solo se ajustan
  tipografía, espaciado e interacción visual (sin convertir cada respuesta en
  tarjeta decorada).

## Qué queda a criterio del implementador

- Composición exacta de cada sección (proporciones de grid, orden de columnas,
  tratamiento tipográfico específico de cada titular) siempre que respete:
  sin tarjetas idénticas repetidas, sin glassmorphism, sin exceso de bordes
  redondeados, iconografía funcional y no decorativa en exceso.
- Microinteracciones concretas (hover, aparición progresiva) dentro de lo
  permitido por el brief (transiciones suaves, sin parallax ni scroll hijacking).
- Nombres y props internas de los nuevos componentes SVG.
- Orden de implementación por sección (de arriba hacia abajo del Home es lo
  razonable, Header y tokens primero).

## Validación al terminar

- `npm run build`, `npm run lint`, `npm run typecheck`, `npm run test`.
- Revisión manual en breakpoints 360/390/768/1024/1440/1920px.
- Verificación de enlaces WhatsApp, funcionamiento del mapa, navegación por
  ancla, consola sin errores.
- Informe final con: auditoría, cambios, archivos nuevos/modificados,
  funcionalidades conservadas, resultados de build/tests, pendientes (fotos
  reales de BIOAGRAS que el dueño debe proporcionar), y estado de preparación
  para producción.
