import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { PixelJerrycan } from "@/components/illustrations/PixelJerrycan";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Hero() {
  return (
    <section id="inicio" aria-labelledby="hero-title" className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 -z-10 h-full bg-[linear-gradient(180deg,#f3faf5_0%,#ffffff_85%)]"
      />
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 pb-20 pt-10 sm:px-6 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:px-8 lg:pb-28 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full bg-mint px-3.5 py-1.5 text-sm font-semibold text-deep">
            <span aria-hidden className="size-2 rounded-[2px] bg-leaf" />
            Recolección de aceite de cocina usado en Bucaramanga
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-display text-[2.35rem] font-extrabold leading-[1.02] tracking-[-0.03em] text-ink text-balance min-[400px]:text-[2.75rem] sm:text-6xl lg:text-[3.75rem]"
          >
            ¿Tienes aceite de cocina usado?
            <span className="mt-4 block text-[1.6rem] leading-[1.12] tracking-[-0.02em] text-forest min-[400px]:text-[1.85rem] sm:text-4xl lg:text-[2.5rem]">Nosotros lo recogemos y te pagamos por él.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-copy text-pretty">
            En Bioagras realizamos la recolección de aceite de cocina usado en Bucaramanga y su
            Área Metropolitana, facilitando su manejo responsable y su entrega a plantas
            certificadas para su disposición final.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <WhatsAppButton size="lg" className="w-full sm:w-auto" />
            <a
              href="#nosotros"
              className="inline-flex min-h-14 items-center justify-center gap-2 whitespace-nowrap rounded-full px-6 text-base font-semibold text-deep transition-colors hover:bg-mint"
            >
              Conocer más
              <ArrowDown aria-hidden className="size-4.5" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="pixel-corners animate-rise relative aspect-square overflow-hidden bg-mint shadow-lift">
            <Image
              src="/images/bioagras-personaje.png"
              alt="Personaje de BIOAGRAS con casco de reciclaje sosteniendo un cartel con el nombre de la empresa"
              fill
              priority
              sizes="(min-width: 1024px) 480px, (min-width: 448px) 448px, 100vw"
              className="pixelated object-cover"
            />
          </div>
          <div className="animate-rise absolute -left-3 top-6 flex items-end gap-3 rounded-2xl bg-white p-3 pr-5 shadow-lift [animation-delay:250ms] sm:-left-10 sm:top-10 sm:p-4 sm:pr-6">
            <PixelJerrycan className="h-16 w-auto sm:h-20" />
            <p className="pb-1 leading-tight">
              <span className="block font-display text-2xl font-extrabold text-ink sm:text-3xl">20 L</span>
              <span className="block text-sm font-medium text-slate-copy">= 1 pimpina</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
