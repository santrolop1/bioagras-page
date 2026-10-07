import { BadgeCheck, Container, HandCoins, MapPin } from "lucide-react";

const BENEFITS = [
  { icon: HandCoins, title: "Te pagamos por el aceite", text: "Pagamos por el aceite usado que recolectamos." },
  { icon: Container, title: "Desde 20 litros", text: "Recolección a partir de una pimpina." },
  { icon: MapPin, title: "Bucaramanga y Área Metropolitana", text: "Floridablanca, Girón, Piedecuesta y más." },
  { icon: BadgeCheck, title: "Entrega a plantas certificadas", text: "Para su disposición final." },
] as const;

export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="pt-6">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="benefits-title" className="sr-only">
          Beneficios
        </h2>
        <ul className="grid overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex gap-4 border-forest/10 p-6 not-last:border-b sm:p-7 sm:nth-[odd]:border-r lg:border-b-0 lg:not-last:border-r"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-mint text-forest">
                <Icon aria-hidden className="size-6" strokeWidth={1.9} />
              </span>
              <div>
                <h3 className="font-display text-[1.05rem] font-bold leading-snug text-ink">{title}</h3>
                <p className="mt-1 text-[0.95rem] leading-relaxed text-slate-copy">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
