# BIOAGRAS Corporate Bold Redesign — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Reemplazar la identidad visual del Home de BIOAGRAS (plantilla genérica
mint/pixel-art) por una identidad "Corporate Bold" propia, sin perder contenido,
datos reales, SEO ni funcionalidad (WhatsApp, mapa, FAQ, navegación).

**Architecture:** Se mantiene Next.js App Router / React Server Components tal
como está. El cambio es de tokens de diseño (`globals.css`) y de la composición
JSX de cada sección existente; no se tocan rutas, lógica de datos
(`src/lib/site.ts`) ni el mapa Leaflet. Las ilustraciones SVG se reescriben como
componentes nuevos con la misma firma (`className` prop, `<svg>` inline).

**Tech Stack:** Next.js 16, React 19, Tailwind CSS 4 (`@theme` tokens), Vitest,
`next/font/google` (Inter + Manrope).

**Spec:** `docs/superpowers/specs/2026-12-16-corporate-bold-redesign-design.md`

## Global Constraints

- Mantener `src/lib/site.ts` sin inventar datos; solo se permite reordenar
  `NAV_LINKS` si el reordenamiento de secciones lo requiere.
- No añadir dependencias nuevas de npm. Única fuente nueva: Manrope vía
  `next/font/google`.
- `public/images/bioagras-logo.png` se usa tal cual, nunca reconstruido en
  CSS/SVG; `.pixelated` se conserva solo donde renderiza ese logo (Header,
  Footer).
- `public/images/bioagras-personaje.png` deja de usarse en `Hero` y en el
  `image` del JSON-LD de `page.tsx` (se reemplaza por el logo); el archivo no
  se borra de `/public`.
- Tokens a retirar de `globals.css`: `--color-leaf`, `--color-mint`,
  `--color-oil`, `--color-oil-soft`. Tokens a renombrar: `--color-mist` →
  `--color-cream`, `--color-slate-copy` → `--color-muted`. Toda clase Tailwind
  que use los nombres viejos (`bg-mist`, `text-slate-copy`, `bg-mint`,
  `text-forest` sigue existiendo si se mantiene como token, etc.) se actualiza
  en el mismo commit que cambia el token, nunca se deja una clase apuntando a
  un token eliminado.
- Clase `.pixel-corners` se elimina de `globals.css` y de todo uso en JSX;
  los contenedores que la usaban pasan a esquinas rectas o con el radio del
  nuevo sistema (sin recrear el escalón de píxel).
- El test existente `src/lib/site.test.ts` ("guardián de contenido") escanea
  **todo** `.tsx`/`.css` del proyecto buscando patrones prohibidos (hogares,
  colegios, biodiésel, precios por litro, correos, redes sociales, lorem
  ipsum). Ninguna tarea puede introducir texto que matchee esos patrones; se
  corre `npm run test` al final de cada tarea para confirmarlo.
- `npm run build`, `npm run lint`, `npm run typecheck`, `npm run test` deben
  terminar sin error al final de cada tarea que toque código (no solo al
  final del plan).
- Reordenamiento de secciones en `page.tsx` para seguir el orden del brief
  (A–K): Hero → franja de indicadores → Nosotros → Servicios/establecimientos
  → Cómo funciona → Disposición final → Cobertura → FAQ → Contacto → Footer.
  `Benefits` y `KeyFacts` hoy repiten el mismo contenido (20 litros, pagamos,
  cobertura, plantas certificadas) en dos secciones distintas; el brief solo
  describe una franja de indicadores. Se elimina `Benefits` (componente y uso)
  y `KeyFacts` pasa a ocupar esa posición justo después del Hero. Esta
  decisión es mía, documentada aquí, no inventa contenido: reutiliza el texto
  ya existente en `KeyFacts`.

## Review Focus

- Un enlace de WhatsApp o `tel:` roto por un cambio de copy/estructura en
  `Header`, `Hero`, `KeyFacts`, `Contact`, `Footer` o `MobileWhatsAppBar` —
  cada tarea que toque esos archivos verifica que `whatsappUrl()`/`tel:` siga
  presente y apuntando al número real.
- Una clase Tailwind que referencia un token de color retirado (`bg-mint`,
  `text-slate-copy`, `bg-oil`, etc.) y queda sin estilo visible — se verifica
  con `grep` tras cada tarea que toque `globals.css` o un componente.
- El mapa de cobertura (`CoverageMap`/`CoverageExplorer`, Leaflet) deja de
  renderizar o pierde sus estilos `.bioagras-map` al renombrar tokens — se
  verifica manualmente en el navegador tras la Tarea de Cobertura.
- El menú móvil del Header deja de abrir/cerrar o el foco no es accesible
  tras el rediseño — se verifica manualmente (teclado + clic) en la Tarea de
  Header.
- El test "guardián de contenido" falla por una palabra nueva introducida sin
  querer (p. ej. una ilustración con un `aria-label` que mencione un dato no
  confirmado) — se corre `npm run test` al final de cada tarea.

---

## File Structure

- Modify: `src/app/globals.css` — tokens nuevos, Manrope, retiro de
  `pixel-corners`, estilos del mapa con tokens renombrados.
- Modify: `src/app/layout.tsx` — carga de Manrope.
- Modify: `src/app/page.tsx` — reordenar secciones, quitar `Benefits`, cambiar
  `image` del JSON-LD al logo.
- Modify: `src/components/Header.tsx` — navbar Corporate Bold.
- Modify: `src/components/Footer.tsx` — footer Corporate Bold.
- Modify: `src/components/MobileWhatsAppBar.tsx` — ajuste de color/tipografía.
- Modify: `src/components/ui/Section.tsx` — tokens renombrados en
  `SectionHeading`.
- Modify: `src/components/ui/WhatsAppButton.tsx` — tokens renombrados en
  variantes.
- Modify: `src/components/sections/Hero.tsx` — composición editorial nueva,
  sin personaje ni `PixelJerrycan`.
- Modify: `src/components/sections/KeyFacts.tsx` — franja de indicadores,
  reposicionada tras el Hero.
- Delete: `src/components/sections/Benefits.tsx` (contenido duplicado de
  `KeyFacts`).
- Modify: `src/components/sections/About.tsx` — dos columnas editoriales.
- Modify: `src/components/sections/Clients.tsx` — composición editorial, sin
  cinco tarjetas idénticas.
- Modify: `src/components/sections/HowItWorks.tsx` — línea de proceso
  refrescada.
- Modify: `src/components/sections/FinalDisposal.tsx` — bloque editorial con
  nueva ilustración.
- Modify: `src/components/sections/Coverage.tsx` — estilos alrededor del
  mapa, sin tocar `CoverageExplorer`/`CoverageMap`.
- Modify: `src/components/sections/Faq.tsx` — tipografía/espaciado.
- Modify: `src/components/sections/Contact.tsx` — cierre comercial
  refrescado.
- Modify: `src/components/illustrations/CollectionFlow.tsx` — reescrita,
  misma firma de exportación.
- Modify: `src/components/illustrations/PlantIllustration.tsx` — reescrita,
  misma firma de exportación.
- Delete: `src/components/illustrations/PixelJerrycan.tsx` (sin uso tras
  rediseño del Hero).

---

### Task 1: Tokens de diseño y tipografía base

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

**Interfaces:**
- Produces: tokens Tailwind `--color-forest`, `--color-deep`, `--color-ember`,
  `--color-cream`, `--color-ink`, `--color-muted` (usados como `bg-forest`,
  `text-ember`, etc. por todas las tareas siguientes); `--font-display` ahora
  resuelve a Manrope; variable CSS `--font-manrope` expuesta por
  `next/font/google` en `layout.tsx`.

- [ ] **Step 1: Añadir la fuente Manrope en `layout.tsx`**

Importar `Manrope` de `next/font/google` junto a `Inter` (se retira
`Inter_Tight`), configurarla como variable `--font-manrope` con pesos
`["700", "800"]`, y añadir su clase al `className` del `<html>` junto a
`inter.variable`.

- [ ] **Step 2: Actualizar `@theme` en `globals.css`**

Reemplazar el bloque de colores actual por:
`--color-forest: #0B5C3C; --color-deep: #063D2D; --color-ember: #F28C18;
--color-cream: #F6F4EC; --color-ink: #17231E; --color-muted: #59645D;`
(se retiran `--color-leaf`, `--color-mint`, `--color-oil`, `--color-oil-soft`,
`--color-mist`, `--color-slate-copy`). Cambiar `--font-display` para usar
`var(--font-manrope)` antes de los fallbacks; `--font-sans` sigue usando
`var(--font-inter)`.

- [ ] **Step 3: Retirar `.pixel-corners` y `.pixelated` genérico de `globals.css`**

Eliminar la regla `.pixel-corners`. Mantener `.pixelated` (sigue
necesitándose para el logo en Header/Footer).

- [ ] **Step 4: Actualizar selectores `.bioagras-map` que usaban tokens retirados**

Reemplazar cualquier referencia a `var(--color-mint)`/`var(--color-slate-copy)`
dentro de los bloques `.bioagras-map*` por `var(--color-cream)` /
`var(--color-muted)` respectivamente.

- [ ] **Step 5: Verificar que no queda ninguna clase Tailwind apuntando a un token retirado**

Run: `grep -rnE "bg-(mint|leaf|oil|oil-soft|mist)|text-(mint|leaf|oil|slate-copy)" src`
Expected: sin resultados dentro de `src/app/globals.css` y `src/app/layout.tsx`
(los componentes aún no migrados se corrigen en sus propias tareas; aquí solo
se confirma que los dos archivos de esta tarea quedaron limpios).

- [ ] **Step 6: Build y typecheck**

Run: `npm run typecheck && npm run build`
Expected: build falla aún en los componentes que siguen usando los tokens
viejos (`bg-mint`, etc.) — se documenta como esperado, se resuelve tarea por
tarea a continuación. Si falla por un error de sintaxis en `globals.css` o
`layout.tsx` (no por clases faltantes en otros componentes), corregirlo antes
de continuar.

- [ ] **Step 7: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: nuevos tokens Corporate Bold y tipografia Manrope"
```

---

### Task 2: `Section` y `WhatsAppButton` (primitivas compartidas)

**Files:**
- Modify: `src/components/ui/Section.tsx`
- Modify: `src/components/ui/WhatsAppButton.tsx`

**Interfaces:**
- Consumes: tokens de Task 1 (`forest`, `deep`, `ember`, `cream`, `ink`,
  `muted`).
- Produces: `SectionHeading({ tone })` y `WhatsAppButton({ variant })` sin
  referencias a `mint`/`slate-copy`; estas firmas no cambian, las usan todas
  las secciones siguientes.

- [ ] **Step 1: Migrar `Section.tsx`**

En `SectionHeading`, cambiar `introColor` del tono `"light"` de `text-mint` a
`text-cream`, y el `text-slate-copy` del tono `"dark"` a `text-muted`.

- [ ] **Step 2: Migrar `WhatsAppButton.tsx`**

En `variants.light`, cambiar `hover:bg-mint` a `hover:bg-cream`; en
`variants.outline`, cambiar `hover:bg-mint` a `hover:bg-cream`.

- [ ] **Step 3: Verificar que no quedan tokens viejos en estos dos archivos**

Run: `grep -nE "mint|slate-copy|leaf|oil" src/components/ui/Section.tsx src/components/ui/WhatsAppButton.tsx`
Expected: sin resultados.

- [ ] **Step 4: Commit**

```bash
git add src/components/ui/Section.tsx src/components/ui/WhatsAppButton.tsx
git commit -m "refactor: migrar primitivas ui a tokens Corporate Bold"
```

---

### Task 3: Header

**Files:**
- Modify: `src/components/Header.tsx`

**Interfaces:**
- Consumes: tokens de Task 1, `NAV_LINKS`/`whatsappUrl` de `src/lib/site.ts`
  (sin cambios de firma).

- [ ] **Step 1: Migrar clases de color**

Reemplazar `border-forest/10`, `hover:bg-mint`, `hover:text-deep`, etc. por
equivalentes con los tokens nuevos (`hover:bg-cream` en vez de
`hover:bg-mint`; el resto de `forest`/`deep`/`ink` se mantiene igual porque
esos tokens siguen existiendo). Mantener la lógica de `scrolled`/`open` tal
cual.

- [ ] **Step 2: Rediseñar la composición visual del navbar**

Reducir el navbar a una franja compacta con separación clara entre logo,
navegación y CTA; dar al CTA principal ("Solicitar recolección") un
tratamiento sólido en `forest` con texto blanco, sin bordes redondeados
excesivos (usar `rounded-md` o `rounded-lg` del nuevo sistema en vez de
`rounded-full`). El logo (`Image` + `.pixelated`) y el menú móvil
(`open`/`setOpen`, `aria-expanded`, `Escape`, resize) se conservan sin
cambios funcionales.

- [ ] **Step 3: Verificación manual del menú móvil**

Con `npm run dev` abierto, en viewport < 1024px: abrir el menú con el botón,
confirmar que `Escape` lo cierra y que el foco es visible
(`:focus-visible`). Confirmar que el botón de WhatsApp sigue apuntando a
`whatsappUrl()`.

- [ ] **Step 4: Build, lint, test**

Run: `npm run lint && npm run typecheck && npm run test`
Expected: sin errores.

- [ ] **Step 5: Commit**

```bash
git add src/components/Header.tsx
git commit -m "feat: rediseñar Header con identidad Corporate Bold"
```

---

### Task 4: Ilustraciones nuevas (`CollectionFlow`, `PlantIllustration`) y retiro de `PixelJerrycan`

**Files:**
- Modify: `src/components/illustrations/CollectionFlow.tsx`
- Modify: `src/components/illustrations/PlantIllustration.tsx`
- Delete: `src/components/illustrations/PixelJerrycan.tsx`

**Interfaces:**
- Produces: `CollectionFlow(): JSX.Element` (sin props, igual que hoy) y
  `PlantIllustration({ className }: { className?: string }): JSX.Element`
  (misma firma que hoy); ambos usados por `About`/`FinalDisposal` en Task 7 y
  Task 9. `PixelJerrycan` deja de exportarse desde el proyecto.

- [ ] **Step 1: Confirmar que `PixelJerrycan` no tiene otros usos**

Run: `grep -rn "PixelJerrycan" src`
Expected: solo el import en `Hero.tsx` (se elimina en Task 5) y la
declaración en su propio archivo.

- [ ] **Step 2: Reescribir `PlantIllustration` como SVG editorial geométrico**

Mantener la firma `({ className = "" }: { className?: string })` y el
`viewBox`/`role="img"`/`aria-label` descriptivo. Sustituir la paleta de
colores por los tokens hex de Task 1 (`#0B5C3C`, `#063D2D`, `#F28C18`,
`#F6F4EC`) y una composición de formas rectas/geométricas simples (sin
viñetas de "vapor" estilo stock ilustrado), coherente con una planta
industrial sobria.

- [ ] **Step 3: Reescribir `CollectionFlow` como composición editorial**

Mantener la firma `CollectionFlow()` (sin props) y los mismos tres pasos de
contenido (`Tu establecimiento` → `Recolección Bioagras` → `Planta
certificada`) y su `figcaption` accesible. Sustituir el contenedor
`pixel-corners`/`bg-mint` por un bloque con esquinas rectas y la paleta
nueva.

- [ ] **Step 4: Borrar `PixelJerrycan.tsx`**

Run: `rm src/components/illustrations/PixelJerrycan.tsx`

- [ ] **Step 5: Typecheck y test**

Run: `npm run typecheck && npm run test`
Expected: sin errores (Hero aún no migrado se corrige en Task 5; si el
typecheck falla solo por el import roto en `Hero.tsx`, es esperado y se
resuelve ahí).

- [ ] **Step 6: Commit**

```bash
git add -A src/components/illustrations
git commit -m "feat: ilustraciones editoriales nuevas, retirar PixelJerrycan"
```

---

### Task 5: Hero

**Files:**
- Modify: `src/components/sections/Hero.tsx`

**Interfaces:**
- Consumes: `WhatsAppButton` (Task 2), tokens de Task 1.
- Produces: `Hero(): JSX.Element` sin import de `PixelJerrycan` ni de
  `bioagras-personaje.png`.

- [ ] **Step 1: Reescribir el copy con los textos del brief**

Etiqueta: "RECOLECCIÓN DE ACEITE USADO · BUCARAMANGA". Titular: "EL ACEITE
USADO TIENE OTRO DESTINO." Subtítulo: "Lo recogemos en tu establecimiento y
te pagamos por él. Una solución práctica para gestionar el aceite de cocina
usado de forma responsable." CTA principal: "Solicitar recolección" (usa
`WhatsAppButton`). CTA secundario: "Conocer nuestro proceso" (ancla a
`#como-funciona`, no a `#nosotros`, para que apunte al contenido real que
describe el proceso).

- [ ] **Step 2: Reemplazar la composición visual**

Quitar el `Image` de `bioagras-personaje.png` y el bloque `PixelJerrycan`.
Construir una composición editorial asimétrica usando únicamente tokens de
color (bloques `forest`/`cream`/`ember` y tipografía), sin imagen de stock
que simule ser fotografía real de BIOAGRAS (cumple la restricción del brief
de no presentar imágenes genéricas como evidencia operativa).

- [ ] **Step 3: Verificar enlaces**

Run: `grep -n "whatsappUrl\|#como-funciona" src/components/sections/Hero.tsx`
Expected: ambas coincidencias presentes.

- [ ] **Step 4: Lint, typecheck, test, build**

Run: `npm run lint && npm run typecheck && npm run test && npm run build`
Expected: sin errores.

- [ ] **Step 5: Commit**

```bash
git add src/components/sections/Hero.tsx
git commit -m "feat: rediseñar Hero con composicion editorial Corporate Bold"
```

---

### Task 6: Franja de indicadores (`KeyFacts`) y retiro de `Benefits`

**Files:**
- Modify: `src/components/sections/KeyFacts.tsx`
- Delete: `src/components/sections/Benefits.tsx`
- Modify: `src/app/page.tsx` (orden de secciones — se completa en Task 11,
  aquí solo se quita el import/uso de `Benefits` para que el build no falle)

**Interfaces:**
- Produces: `KeyFacts(): JSX.Element`, misma firma que hoy, lista para
  colocarse justo tras `Hero` en Task 11.

- [ ] **Step 1: Confirmar que el contenido de `Benefits` está cubierto por `KeyFacts`**

Run: `grep -n "20 litros\|Te pagamos\|certificadas\|Metropolitana" src/components/sections/KeyFacts.tsx`
Expected: las cuatro coincidencias presentes (ya lo están hoy).

- [ ] **Step 2: Borrar `Benefits.tsx` y su import/uso en `page.tsx`**

Run: `rm src/components/sections/Benefits.tsx`
En `page.tsx`, quitar el `import { Benefits } ...` y la línea `<Benefits />`.

- [ ] **Step 3: Rediseñar `KeyFacts` como franja Corporate Bold**

Mantener fondo `bg-deep`, texto blanco, 4 columnas con los mismos
`dt`/`dd` de hoy; migrar `text-mint` a `text-cream`, usar `ember` como acento
puntual únicamente en el número/ícono destacado de una columna (no en las
cuatro), y ajustar tipografía a Manrope ya heredada por `--font-display`.

- [ ] **Step 4: Lint, typecheck, test**

Run: `npm run lint && npm run typecheck && npm run test`
Expected: sin errores (el build completo de `page.tsx` se valida en Task 11
tras el reordenamiento final).

- [ ] **Step 5: Commit**

```bash
git add -A src/components/sections/Benefits.tsx src/components/sections/KeyFacts.tsx src/app/page.tsx
git commit -m "refactor: unificar indicadores en KeyFacts, retirar Benefits duplicado"
```

---

### Task 7: About (Nosotros)

**Files:**
- Modify: `src/components/sections/About.tsx`

**Interfaces:**
- Consumes: `CollectionFlow` (Task 4), `Section`/`SectionHeading` (Task 2).

- [ ] **Step 1: Migrar tokens de color restantes si los hay**

Run: `grep -n "mint\|slate-copy" src/components/sections/About.tsx`
Expected tras editar: sin resultados.

- [ ] **Step 2: Ajustar composición de dos columnas**

Mantener el texto exacto de hoy (no inventar historia/cifras). Quitar
`pixel-corners` del contenedor de la ilustración/foto condicional; usar
esquinas rectas. Mantener la rama condicional `PHOTOS.recoleccion` intacta
(sigue siendo el punto de enganche para cuando existan fotos reales).

- [ ] **Step 3: Lint, typecheck, test**

Run: `npm run lint && npm run typecheck && npm run test`

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/About.tsx
git commit -m "feat: rediseñar seccion Nosotros"
```

---

### Task 8: Clients (servicios/establecimientos) y HowItWorks

**Files:**
- Modify: `src/components/sections/Clients.tsx`
- Modify: `src/components/sections/HowItWorks.tsx`

**Interfaces:**
- Sin cambios de firma; mismos arrays `CLIENTS`/`STEPS` con el mismo
  contenido textual.

- [ ] **Step 1: Recomponer `Clients` para evitar cinco tarjetas idénticas**

Mantener los cinco públicos y sus textos exactos. Dar jerarquía visual
distinta al primer elemento (p. ej. ocupa el doble de ancho o lleva un
tratamiento tipográfico mayor) en vez de una grilla uniforme 1-1-1-1-1;
migrar `border-forest/10`/`shadow-soft` a los tokens nuevos donde aplique.

- [ ] **Step 2: Recomponer `HowItWorks` manteniendo los 5 pasos**

Conservar los títulos/textos exactos de los 5 pasos y la numeración
protagonista; reforzar la línea de proceso (conector) con `ember` como
acento puntual en los conectores o en el número, no en todo el bloque.

- [ ] **Step 3: Lint, typecheck, test**

Run: `npm run lint && npm run typecheck && npm run test`

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/Clients.tsx src/components/sections/HowItWorks.tsx
git commit -m "feat: rediseñar Clients y HowItWorks con composicion editorial"
```

---

### Task 9: FinalDisposal

**Files:**
- Modify: `src/components/sections/FinalDisposal.tsx`

**Interfaces:**
- Consumes: `PlantIllustration` (Task 4).

- [ ] **Step 1: Verificar precisión comercial del copy existente**

Run: `grep -n "transforma\|convertimos\|procesamos" src/components/sections/FinalDisposal.tsx`
Expected: sin resultados (el texto actual ya solo dice "enviado a plantas
certificadas", correcto; si se reescribe el copy, mantener esa precisión).

- [ ] **Step 2: Rediseñar el bloque editorial**

Quitar `pixel-corners` del contenedor de imagen; usar un bloque con acento
`forest` o `ember` con moderación (uno de los dos, no ambos a la vez) como
pide el brief. Mantener la rama condicional `PHOTOS.planta`.

- [ ] **Step 3: Lint, typecheck, test**

Run: `npm run lint && npm run typecheck && npm run test`

- [ ] **Step 4: Commit**

```bash
git add src/components/sections/FinalDisposal.tsx
git commit -m "feat: rediseñar seccion Disposicion final"
```

---

### Task 10: Coverage, Faq, Contact, Footer, MobileWhatsAppBar

**Files:**
- Modify: `src/components/sections/Coverage.tsx`
- Modify: `src/components/sections/Faq.tsx`
- Modify: `src/components/sections/Contact.tsx`
- Modify: `src/components/Footer.tsx`
- Modify: `src/components/MobileWhatsAppBar.tsx`

**Interfaces:**
- No se modifica `CoverageExplorer`/`CoverageMap` (Leaflet); solo clases de
  contenedor alrededor.

- [ ] **Step 1: Migrar `Coverage.tsx`**

Cambiar `bg-mist` por `bg-cream`. No tocar `CoverageExplorer`.

- [ ] **Step 2: Migrar `Faq.tsx`**

Cambiar `bg-mist`, `border-forest/10`, `text-slate-copy` a los tokens
nuevos. Mantener el patrón `<details name="faq">` intacto.

- [ ] **Step 3: Migrar `Contact.tsx` con el nuevo titular**

Cambiar titular a "¿TIENES ACEITE USADO? HABLEMOS." (dos líneas, como pide
el brief). Mantener `WHATSAPP_DISPLAY`, `PHONES`, `whatsappUrl()` intactos.
Migrar `text-mint` a `text-cream`.

- [ ] **Step 4: Migrar `Footer.tsx`**

Cambiar `bg-mist`, `text-slate-copy`, `decoration-leaf` a tokens nuevos.
Mantener logo + `.pixelated`, `NAV_LINKS`, `whatsappUrl()`, `COVERAGE_LABEL`
intactos.

- [ ] **Step 5: Migrar `MobileWhatsAppBar.tsx`**

Ajustar solo clases de color si referencian tokens retirados; la lógica y el
`WhatsAppButton` interno no cambian.

- [ ] **Step 6: Verificar que el mapa de cobertura sigue renderizando**

Con `npm run dev`, abrir `#cobertura` en el navegador y confirmar
visualmente que el mapa Leaflet carga con los pines y el popup
`.bioagras-popup__title`/`.bioagras-popup__text` legibles.

- [ ] **Step 7: Lint, typecheck, test**

Run: `npm run lint && npm run typecheck && npm run test`

- [ ] **Step 8: Commit**

```bash
git add src/components/sections/Coverage.tsx src/components/sections/Faq.tsx src/components/sections/Contact.tsx src/components/Footer.tsx src/components/MobileWhatsAppBar.tsx
git commit -m "feat: rediseñar Coverage, Faq, Contact, Footer y barra movil"
```

---

### Task 11: Reordenar `page.tsx` y JSON-LD

**Files:**
- Modify: `src/app/page.tsx`

**Interfaces:**
- Produces: orden final de `<main>`: `Hero`, `KeyFacts`, `About`, `Clients`,
  `HowItWorks`, `FinalDisposal`, `Coverage`, `Faq`, `Contact`.

- [ ] **Step 1: Reordenar imports y JSX en `page.tsx`**

Ordenar `<main>` como: `<Hero /> <KeyFacts /> <About /> <Clients />
<HowItWorks /> <FinalDisposal /> <Coverage /> <Faq /> <Contact />`.

- [ ] **Step 2: Cambiar la imagen del JSON-LD al logo**

Cambiar `image: \`${SITE_URL}/images/bioagras-personaje.png\`` por
`image: \`${SITE_URL}/images/bioagras-logo.png\``.

- [ ] **Step 3: Verificar que no queda ninguna referencia a `bioagras-personaje`**

Run: `grep -rn "bioagras-personaje" src`
Expected: sin resultados.

- [ ] **Step 4: Build completo**

Run: `npm run build`
Expected: build exitoso sin errores ni warnings nuevos.

- [ ] **Step 5: Lint, typecheck, test**

Run: `npm run lint && npm run typecheck && npm run test`
Expected: todo en verde.

- [ ] **Step 6: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: reordenar secciones del Home y actualizar imagen JSON-LD"
```

---

### Task 12: Verificación final cross-cutting

**Files:** ninguno (solo verificación; sin cambios de código salvo fixes que
surjan de esta verificación).

- [ ] **Step 1: Barrido global de tokens retirados**

Run: `grep -rnE "bg-(mint|leaf|oil|oil-soft|mist)|text-(mint|leaf|oil|slate-copy)|pixel-corners" src`
Expected: sin resultados en todo `src`.

- [ ] **Step 2: Build, lint, typecheck, test**

Run: `npm run build && npm run lint && npm run typecheck && npm run test`
Expected: los cuatro en verde.

- [ ] **Step 3: Verificación manual responsive**

Con `npm run dev`, revisar en DevTools los anchos 360, 390, 768, 1024, 1440,
1920px: Header, Hero, franja de indicadores, Nosotros, Clients, HowItWorks,
FinalDisposal, mapa de Coverage, Faq, Contact, Footer — sin scroll horizontal
y sin texto cortado.

- [ ] **Step 4: Verificación manual de enlaces y consola**

Confirmar en el navegador: todos los botones "Solicitar recolección" abren
`wa.me/573012140219` con el mensaje prellenado; los `tel:` de Contact abren
marcador; no hay errores en la consola del navegador.

- [ ] **Step 5: Commit final (si hubo fixes)**

```bash
git add -A
git commit -m "fix: ajustes finales de verificacion cross-cutting"
```

(Si no hubo cambios, omitir este commit.)
