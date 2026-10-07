"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { MapPin, Plus } from "lucide-react";
import { MUNICIPALITIES, type Municipality } from "@/lib/site";
import type { MapFocus } from "./CoverageMap";

function MapPlaceholder() {
  return (
    <div className="grid size-full place-items-center text-sm font-medium text-deep">
      Cargando mapa…
    </div>
  );
}

// Leaflet usa `window`: el mapa solo se carga en el navegador.
const CoverageMap = dynamic(() => import("./CoverageMap"), {
  ssr: false,
  loading: MapPlaceholder,
});

type Props = {
  heading: React.ReactNode;
  action: React.ReactNode;
};

export function CoverageExplorer({ heading, action }: Props) {
  const [active, setActive] = useState<Municipality | null>(null);
  const [focus, setFocus] = useState<MapFocus>(null);
  const mapBox = useRef<HTMLDivElement>(null);
  const [mapRequested, setMapRequested] = useState(false);

  // Leaflet y las teselas se descargan solo cuando la sección se acerca a la pantalla.
  useEffect(() => {
    const el = mapBox.current;
    if (!el || mapRequested) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setMapRequested(true);
      },
      { rootMargin: "400px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [mapRequested]);

  const focusMunicipality = (name: Municipality) => {
    setMapRequested(true);
    setActive(name);
    setFocus((prev) => ({ name, requestId: (prev?.requestId ?? 0) + 1 }));
  };

  return (
    <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
      <div>
        {heading}
        <ul className="mt-8 grid grid-cols-1 gap-3 min-[400px]:grid-cols-2">
          {MUNICIPALITIES.map((m) => {
            const selected = active === m;
            return (
              <li key={m}>
                <button
                  type="button"
                  onClick={() => focusMunicipality(m)}
                  aria-pressed={selected}
                  aria-controls="coverage-map"
                  className={`flex min-h-14 w-full cursor-pointer items-center gap-3 rounded-xl border px-4 text-left font-semibold shadow-soft transition-colors ${
                    selected
                      ? "border-forest bg-forest text-white"
                      : "border-forest/10 bg-white text-ink hover:border-forest/40 hover:bg-mint"
                  }`}
                >
                  <MapPin aria-hidden className={`size-5 shrink-0 ${selected ? "text-mint" : "text-forest"}`} />
                  {m}
                  <span className="sr-only">: ver en el mapa</span>
                </button>
              </li>
            );
          })}
          <li className="flex min-h-14 items-center gap-3 rounded-xl border-2 border-dashed border-forest/30 px-4 font-semibold text-deep min-[400px]:col-span-2">
            <Plus aria-hidden className="size-5 shrink-0" />
            Otros municipios
          </li>
        </ul>
        {action}
      </div>

      <figure>
        <div
          id="coverage-map"
          ref={mapBox}
          className="isolate aspect-[4/5] max-h-[560px] w-full overflow-hidden rounded-[28px] border border-forest/10 bg-mint shadow-soft min-[480px]:aspect-square"
        >
          {mapRequested ? (
            <CoverageMap focus={focus} onSelect={setActive} />
          ) : (
            <MapPlaceholder />
          )}
        </div>
        <figcaption className="mt-3 text-center text-sm text-slate-copy">
          <span className="font-semibold text-deep">Zona principal de cobertura.</span> Los
          marcadores indican el centro de cada municipio.
        </figcaption>
      </figure>
    </div>
  );
}
