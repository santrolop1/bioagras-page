import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import { SITE_URL, SITE_URL_CONFIGURED } from "@/lib/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["700", "800"],
  display: "swap",
});

const TITLE = "Recolección de aceite de cocina usado en Bucaramanga | BIOAGRAS";
const DESCRIPTION =
  "Recolectamos aceite de cocina usado en Bucaramanga, Floridablanca, Girón y Piedecuesta. Te pagamos por el aceite, desde 20 litros, y lo enviamos a plantas certificadas para su disposición final.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: "BIOAGRAS",
  keywords: [
    "recolección de aceite usado Bucaramanga",
    "compramos aceite usado Bucaramanga",
    "recolección de aceite de cocina usado",
    "aceite usado Bucaramanga",
    "recolección aceite usado Floridablanca",
    "recolección aceite usado Girón",
    "recolección aceite usado Piedecuesta",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_CO",
    url: "/",
    siteName: "BIOAGRAS",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: SITE_URL_CONFIGURED ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#166A34",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es-CO" className={`${inter.variable} ${interTight.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#contenido"
          className="sr-only z-[60] rounded-full bg-forest px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
