import { ChevronDown } from "lucide-react";
import { Section, SectionHeading } from "@/components/ui/Section";
import { FAQS } from "@/lib/site";

export function Faq() {
  return (
    <Section id="preguntas" labelledBy="faq-title" className="bg-mist">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading
          id="faq-title"
          title="Preguntas frecuentes"
          intro="Lo que más nos preguntan antes de solicitar una recolección."
        />
        <div className="grid gap-3">
          {FAQS.map(({ q, a }, i) => (
            <details
              key={q}
              name="faq"
              open={i === 0}
              className="group rounded-2xl border border-forest/10 bg-white shadow-soft open:border-forest/25"
            >
              <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-4 font-display text-[1.05rem] font-bold text-ink sm:px-6">
                {q}
                <ChevronDown
                  aria-hidden
                  className="size-5 shrink-0 text-forest transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              <p className="px-5 pb-5 text-[1.02rem] leading-relaxed text-slate-copy sm:px-6">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}
