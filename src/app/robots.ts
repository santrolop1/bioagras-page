import type { MetadataRoute } from "next";
import { SITE_URL, SITE_URL_CONFIGURED } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  // Sin dominio definitivo no se permite indexar (evita URLs de localhost en buscadores).
  if (!SITE_URL_CONFIGURED) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
