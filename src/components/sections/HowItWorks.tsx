import { CalendarCheck, Container, Factory, MessageCircle, Truck } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const STEPS = [
  { icon: Container, title: "Reúnes tu aceite usado", text: "Mínimo 20 litros." },
  { icon: MessageCircle, title: "Nos contactas", text: "Por WhatsApp o teléfono." },
  { icon: CalendarCheck, title: "Coordinamos la recolección", text: "Acordamos contigo cuándo pasar." },
  { icon: Truck, title: "Recogemos el aceite", text: "Te pagamos por el aceite recolectado." },
  {
    icon: Factory,
    title: "Lo enviamos a plantas certificadas",
    text: "Para su disposición final.",
  },
] as const;

export function HowItWorks() {
  return (
    <Section id="como-funciona" labelledBy="how-title">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <SectionHeading
          id="how-title"
          title="¿Cómo funciona?"
          intro="Cinco pasos, desde tu cocina hasta la disposición final."
        />
        <WhatsAppButton variant="outline" className="self-start lg:self-auto">
          Empezar por WhatsApp
        </WhatsAppButton>
      </div>

      <ol className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="relative">
            {i < STEPS.length - 1 ? (
              <span
                aria-hidden
                className="absolute left-14 right-0 top-7 hidden border-t-2 border-dashed border-forest/25 lg:block"
              />
            ) : null}
            <div className="relative flex items-center gap-3">
              <span className="grid size-14 place-items-center rounded-2xl bg-forest text-white shadow-soft">
                <Icon aria-hidden className="size-6" strokeWidth={1.9} />
              </span>
              <span className="rounded-full bg-white px-2 font-display text-sm font-bold text-forest tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
            </div>
            <h3 className="mt-5 font-display text-lg font-bold leading-snug text-ink">{title}</h3>
            <p className="mt-1.5 leading-relaxed text-slate-copy">{text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
