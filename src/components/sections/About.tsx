import Image from "next/image";
import { CollectionFlow } from "@/components/illustrations/CollectionFlow";
import { Section, SectionHeading } from "@/components/ui/Section";
import { PHOTOS } from "@/lib/site";

export function About() {
  return (
    <Section id="nosotros" labelledBy="about-title">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <SectionHeading id="about-title" title="¿Qué hacemos?" />
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-slate-copy">
            <p>
              Recolectamos aceite de cocina usado generado por restaurantes, cafeterías, hoteles,
              empresas y otros establecimientos que requieran una solución para su manejo.
            </p>
            <p>
              Coordinamos la recolección directamente contigo, pagamos por el aceite recolectado y
              lo enviamos a plantas certificadas para su disposición final.
            </p>
          </div>
        </div>
        {PHOTOS.recoleccion ? (
          <div className="pixel-corners relative aspect-[4/3] overflow-hidden bg-mint">
            <Image
              src={PHOTOS.recoleccion.src}
              alt={PHOTOS.recoleccion.alt}
              fill
              sizes="(min-width: 1024px) 540px, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <CollectionFlow />
        )}
      </div>
    </Section>
  );
}
