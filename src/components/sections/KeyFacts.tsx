import { PRICE_DISPLAY, WHATSAPP_DISPLAY, whatsappUrl } from "@/lib/site";

export function KeyFacts() {
  return (
    <section aria-labelledby="facts-title" className="bg-deep py-16 text-white sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <h2 id="facts-title" className="sr-only">
          Información destacada
        </h2>
        <dl className="grid gap-px overflow-hidden rounded-3xl bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col-reverse justify-end gap-2 bg-deep p-7">
            <dt className="text-cream">Cantidad mínima de recolección</dt>
            <dd className="font-display text-[1.85rem] font-extrabold leading-[1.1] tracking-tight text-ember sm:text-3xl">
              20 litros
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-end gap-2 bg-deep p-7">
            <dt className="text-cream">Por el aceite recolectado</dt>
            <dd className="font-display text-[1.85rem] font-extrabold leading-[1.1] tracking-tight sm:text-3xl">{PRICE_DISPLAY}</dd>
          </div>
          <div className="flex flex-col-reverse justify-end gap-2 bg-deep p-7">
            <dt className="text-cream">WhatsApp</dt>
            <dd className="font-display text-[1.85rem] font-extrabold leading-[1.1] tracking-tight sm:text-3xl">
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center underline decoration-ember decoration-2 underline-offset-8 hover:text-ember"
              >
                {WHATSAPP_DISPLAY}
              </a>
            </dd>
          </div>
          <div className="flex flex-col-reverse justify-end gap-2 bg-deep p-7">
            <dt className="text-cream">Cobertura</dt>
            <dd className="font-display text-[1.85rem] font-extrabold leading-[1.1] tracking-tight sm:text-3xl">
              Bucaramanga + Área Metropolitana
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
