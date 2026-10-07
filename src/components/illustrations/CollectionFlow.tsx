import { Factory, Store, Truck } from "lucide-react";

const STEPS = [
  { icon: Store, title: "Tu establecimiento", text: "Reúnes el aceite usado" },
  { icon: Truck, title: "Recolección Bioagras", text: "Lo recogemos y te pagamos" },
  { icon: Factory, title: "Planta certificada", text: "Disposición final" },
] as const;

/** Recorrido del aceite, del generador a la planta certificada. */
export function CollectionFlow() {
  return (
    <figure className="pixel-corners relative bg-mint p-6 sm:p-8">
      <ol className="relative grid gap-4">
        {STEPS.map(({ icon: Icon, title, text }, i) => (
          <li key={title} className="relative flex items-center gap-4 rounded-2xl bg-white p-4 shadow-soft">
            <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-forest text-white">
              <Icon aria-hidden className="size-7" strokeWidth={1.8} />
            </span>
            <span>
              <span className="block font-display text-lg font-bold text-ink">{title}</span>
              <span className="block text-slate-copy">{text}</span>
            </span>
            {i < STEPS.length - 1 ? (
              <span
                aria-hidden
                className="absolute -bottom-4 left-11 h-4 w-0 border-l-2 border-dashed border-forest/50"
              />
            ) : null}
          </li>
        ))}
      </ol>
      <figcaption className="sr-only">
        Recorrido del aceite: tu establecimiento, recolección Bioagras y planta certificada.
      </figcaption>
    </figure>
  );
}
