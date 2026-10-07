import { BedDouble, Building2, Coffee, Store, UtensilsCrossed } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";

const CLIENTS = [
  { icon: UtensilsCrossed, name: "Restaurantes", text: "Aceite de freidoras y cocina diaria." },
  { icon: Coffee, name: "Cafeterías", text: "Fritos, comidas rápidas y desayunos." },
  { icon: BedDouble, name: "Hoteles", text: "Cocinas y servicios de alimentación." },
  { icon: Building2, name: "Empresas", text: "Casinos y cocinas corporativas." },
  { icon: Store, name: "Otros establecimientos", text: "Negocios que generen aceite usado." },
] as const;

export function Clients() {
  return (
    <Section id="recoleccion" labelledBy="clients-title" className="bg-mist">
      <SectionHeading
        id="clients-title"
        title="¿Quién puede entregarnos su aceite?"
        intro="Trabajamos con establecimientos y negocios que generan aceite de cocina usado y necesitan entregarlo de forma responsable."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {CLIENTS.map(({ icon: Icon, name, text }) => (
          <li key={name} className="rounded-2xl border border-forest/10 bg-white p-6 shadow-soft">
            <Icon aria-hidden className="size-8 text-forest" strokeWidth={1.7} />
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{name}</h3>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-slate-copy">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
