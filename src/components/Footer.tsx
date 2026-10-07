import Image from "next/image";
import { COVERAGE_LABEL, NAV_LINKS, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-forest/10 bg-mist pb-28 pt-14 sm:pb-14">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-[1.2fr_2fr] lg:px-8">
        <div>
          <a href="#inicio" className="inline-flex items-center gap-3 rounded-lg" aria-label="BIOAGRAS, volver al inicio">
            <Image
              src="/images/bioagras-logo.png"
              alt=""
              width={48}
              height={48}
              className="pixelated size-12 rounded-xl"
            />
            <span className="font-display text-2xl font-extrabold tracking-tight text-deep">BIOAGRAS</span>
          </a>
          <p className="mt-4 text-slate-copy">Recolección de aceite de cocina usado.</p>
          <p className="text-slate-copy">{COVERAGE_LABEL}</p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-11 items-center font-semibold text-forest underline decoration-leaf decoration-2 underline-offset-4 hover:text-deep"
          >
            WhatsApp {WHATSAPP_DISPLAY}
          </a>
        </div>
        <nav aria-label="Pie de página">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-1 sm:grid-cols-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center text-slate-copy hover:text-forest"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="border-t border-forest/10 pt-6 text-sm text-slate-copy">
          © BIOAGRAS. Recolección de aceite de cocina usado en Bucaramanga, Floridablanca, Girón y Piedecuesta.
        </p>
      </div>
    </footer>
  );
}
