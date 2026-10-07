import Image from "next/image";
import { PlantIllustration } from "@/components/illustrations/PlantIllustration";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PHOTOS } from "@/lib/site";

export function FinalDisposal() {
  return (
    <Section labelledBy="disposal-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <div className="pixel-corners relative order-last aspect-[3/2] overflow-hidden bg-deep lg:order-first">
          {PHOTOS.planta ? (
            <Image
              src={PHOTOS.planta.src}
              alt={PHOTOS.planta.alt}
              fill
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
          ) : (
            <PlantIllustration className="absolute inset-0 size-full" />
          )}
        </div>
        <div>
          <SectionHeading id="disposal-title" title="Disposición final del aceite" />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-copy">
            <p>
              Después de la recolección, el aceite es enviado a plantas certificadas para su
              disposición final.
            </p>
            <p>
              Así evitas que el aceite usado termine en desagües o en la basura, y cuentas con un
              recolector que se encarga de llevarlo al lugar adecuado.
            </p>
          </div>
        </div>
      </div>
    </Section>
  );
}
