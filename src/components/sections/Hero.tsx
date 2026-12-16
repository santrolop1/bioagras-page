import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { PHOTOS, PRICE_DISPLAY } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden bg-cream">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-forest/10 px-3.5 py-1.5 text-sm font-semibold text-forest">
            <span aria-hidden className="size-2 rounded-[2px] bg-ember" />
            RECOLECCIÓN DE ACEITE USADO · BUCARAMANGA
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-display text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink text-balance min-[400px]:text-[2.75rem] sm:text-6xl lg:text-[3.75rem]"
          >
            TE COMPRAMOS EL ACEITE USADO A {PRICE_DISPLAY.toUpperCase()}.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted text-pretty">
            Lo recogemos en tu establecimiento y te pagamos en el momento. Una solución práctica
            para gestionar el aceite de cocina usado de forma responsable.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton size="lg" className="w-full sm:w-auto">
              Solicitar recolección
            </WhatsAppButton>
            <a
              href="#como-funciona"
              className="inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-md px-6 text-base font-semibold text-deep transition-colors hover:bg-forest/10"
            >
              Conocer nuestro proceso
              <ArrowDown aria-hidden className="size-4.5" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          {PHOTOS.hero ? (
            <div className="animate-rise relative aspect-square overflow-hidden rounded-3xl bg-forest shadow-lift">
              <Image
                src={PHOTOS.hero.src}
                alt={PHOTOS.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 480px, (min-width: 448px) 448px, 100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="animate-rise relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl bg-forest p-8 shadow-lift sm:p-10">
              <span
                aria-hidden
                className="absolute -right-10 -top-10 size-40 rounded-full bg-ember/20 sm:size-56"
              />
              <span
                aria-hidden
                className="absolute -bottom-16 -left-12 size-48 rounded-full bg-deep sm:size-64"
              />
              <p className="relative font-display text-sm font-bold uppercase tracking-[0.2em] text-cream/70">
                BIOAGRAS
              </p>
            </div>
          )}
          <div className="animate-rise absolute -bottom-6 -right-3 rounded-2xl bg-white p-4 pr-6 shadow-lift [animation-delay:250ms] sm:-bottom-10 sm:-right-10">
            <p className="leading-tight">
              <span className="block font-display text-2xl font-extrabold text-ink sm:text-3xl">20 L</span>
              <span className="block text-sm font-medium text-muted">= 1 pimpina</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
