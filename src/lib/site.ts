/**
 * Fuente única de verdad para los datos de BIOAGRAS.
 * Solo contiene información confirmada por el dueño. Si un dato aún no
 * existe (correo, redes, fotos reales), se deja en `null` y la interfaz
 * no lo muestra.
 */

const DEV_FALLBACK_URL = "http://localhost:3000";
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);

/**
 * Valida NEXT_PUBLIC_SITE_URL. Un valor inválido, sin https o copiado tal
 * cual del ejemplo hace fallar el build en lugar de publicar URLs erróneas.
 */
export function resolveSiteUrl(raw: string | undefined): string | null {
  const value = raw?.trim();
  if (!value) return null;
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new Error(`NEXT_PUBLIC_SITE_URL no es una URL válida: "${value}"`);
  }
  if (url.protocol !== "https:" && !LOCAL_HOSTS.has(url.hostname)) {
    throw new Error("NEXT_PUBLIC_SITE_URL debe usar https://");
  }
  if (/tu-dominio/i.test(url.hostname)) {
    throw new Error("NEXT_PUBLIC_SITE_URL sigue con el valor de ejemplo; define el dominio real.");
  }
  return url.origin;
}

const configuredSiteUrl = resolveSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

/**
 * Sin dominio configurado el sitio funciona con un fallback local, pero se
 * marca como no indexable para no publicar canonicals hacia localhost.
 */
export const SITE_URL_CONFIGURED = configuredSiteUrl !== null;
export const SITE_URL = configuredSiteUrl ?? DEV_FALLBACK_URL;

export const WHATSAPP_NUMBER = "573012140219";

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hola, estoy interesado(a) en solicitar una recolección de aceite usado. Tengo aproximadamente ___ litros y estoy ubicado(a) en ___.";

export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export type Phone = { display: string; tel: string };

export const PHONES: Phone[] = [
  { display: "301 214 0219", tel: "+573012140219" },
  { display: "315 771 9550", tel: "+573157719550" },
];

export const WHATSAPP_DISPLAY = "301 214 0219";

export const MIN_LITERS = 20;

export const PRICE_PER_LITER_COP = 3000;

export const PRICE_DISPLAY = "$3.000 por litro";

export const PAYMENT_METHODS_DISPLAY = "en efectivo o por Nequi/transferencia, al momento de la recolección";

export const MUNICIPALITIES = [
  "Bucaramanga",
  "Floridablanca",
  "Girón",
  "Piedecuesta",
] as const;

export type Municipality = (typeof MUNICIPALITIES)[number];

/** Centro (parque principal) de cada municipio, en grados decimales WGS84. */
export const MUNICIPALITY_COORDS: Record<Municipality, [lat: number, lng: number]> = {
  Bucaramanga: [7.1193, -73.1227],
  Floridablanca: [7.0647, -73.0898],
  Girón: [7.0731, -73.1689],
  Piedecuesta: [6.988, -73.0497],
};

export const COVERAGE_LABEL = "Bucaramanga y Área Metropolitana";

/** Pendientes de confirmar: se muestran solo cuando tengan valor. */
export const EMAIL: string | null = null;

/**
 * Fotos reales opcionales. Cuando el dueño las entregue, colocarlas en
 * /public/images y escribir aquí la ruta; la sección reemplazará la
 * ilustración por la fotografía.
 */
export const PHOTOS: {
  hero: { src: string; alt: string } | null;
  recoleccion: { src: string; alt: string } | null;
  planta: { src: string; alt: string } | null;
} = {
  hero: null,
  recoleccion: null,
  planta: null,
};

export const NAV_LINKS = [
  { href: "#inicio", label: "Inicio" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#recoleccion", label: "Recolección" },
  { href: "#como-funciona", label: "Cómo funciona" },
  { href: "#cobertura", label: "Cobertura" },
  { href: "#preguntas", label: "Preguntas" },
  { href: "#contacto", label: "Contacto" },
] as const;

export const FAQS = [
  {
    q: "¿Desde cuánto aceite realizan la recolección?",
    a: "Desde 20 litros, equivalentes a una pimpina.",
  },
  {
    q: "¿Bioagras paga por el aceite?",
    a: "Sí. Pagamos $3.000 por litro, en efectivo o por Nequi/transferencia, al momento de la recolección.",
  },
  {
    q: "¿Dónde realizan las recolecciones?",
    a: "En Bucaramanga, Floridablanca, Girón, Piedecuesta y otros municipios dentro de su área de cobertura.",
  },
  {
    q: "¿Cómo solicito una recolección?",
    a: "Puedes comunicarte por WhatsApp al 301 214 0219.",
  },
  {
    q: "¿Qué ocurre con el aceite después de la recolección?",
    a: "Es enviado a plantas certificadas para su disposición final.",
  },
] as const;
