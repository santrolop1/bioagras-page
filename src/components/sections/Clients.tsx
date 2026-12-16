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
  const [lead, ...rest] = CLIENTS;

  return (
    <Section id="recoleccion" labelledBy="clients-title" className="bg-cream">
      <SectionHeading
        id="clients-title"
        title="¿Quién puede entregarnos su aceite?"
        intro="Trabajamos con establecimientos y negocios que generan aceite de cocina usado y necesitan entregarlo de forma responsable."
      />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <li className="rounded-2xl border border-forest/10 bg-forest p-8 text-white shadow-soft sm:col-span-2 lg:col-span-2 lg:row-span-2">
          <lead.icon aria-hidden className="size-10 text-white" strokeWidth={1.5} />
          <h3 className="mt-6 font-display text-2xl font-bold sm:text-3xl">{lead.name}</h3>
          <p className="mt-2 max-w-sm text-base leading-relaxed text-white/85">{lead.text}</p>
        </li>
        {rest.map(({ icon: Icon, name, text }) => (
          <li key={name} className="rounded-2xl border border-forest/10 bg-white p-6 shadow-soft">
            <Icon aria-hidden className="size-8 text-forest" strokeWidth={1.7} />
            <h3 className="mt-5 font-display text-lg font-bold text-ink">{name}</h3>
            <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
