import { MessageCircle, Phone } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PHONES, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/site";

export function Contact() {
  return (
    <section id="contacto" aria-labelledby="contact-title" className="py-20 sm:py-24 lg:py-28">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-forest px-6 py-12 text-white shadow-lift sm:px-10 sm:py-14 lg:px-14 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
            <div>
              <h2
                id="contact-title"
                className="font-display text-3xl font-extrabold leading-[1.08] tracking-[-0.02em] text-balance sm:text-4xl lg:text-5xl"
              >
                ¿TIENES ACEITE USADO?
                <br />
                HABLEMOS.
              </h2>
              <p className="mt-4 max-w-xl text-lg leading-relaxed text-cream">
                Cuéntanos cuántos litros tienes y dónde está tu establecimiento. Coordinamos la
                recolección contigo.
              </p>
              <WhatsAppButton variant="light" size="lg" className="mt-8 w-full sm:w-auto" />
            </div>

            <div className="grid gap-4">
              <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-cream">
                  <MessageCircle aria-hidden className="size-4" /> WhatsApp
                </h3>
                <a
                  href={whatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-1 inline-flex min-h-11 items-center font-display text-2xl font-bold hover:underline"
                >
                  {WHATSAPP_DISPLAY}
                </a>
              </div>
              <div className="rounded-2xl bg-white/10 p-5 ring-1 ring-white/15">
                <h3 className="flex items-center gap-2 text-sm font-semibold text-cream">
                  <Phone aria-hidden className="size-4" /> Teléfonos
                </h3>
                <ul className="mt-1">
                  {PHONES.map((p) => (
                    <li key={p.tel}>
                      <a href={`tel:${p.tel}`} className="inline-flex min-h-11 items-center font-display text-2xl font-bold hover:underline">
                        {p.display}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
