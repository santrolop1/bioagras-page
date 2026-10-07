"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useMemo, useRef } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { MUNICIPALITIES, MUNICIPALITY_COORDS, type Municipality } from "@/lib/site";

const FOCUS_ZOOM = 14;

const pinIcon = L.divIcon({
  className: "bioagras-pin",
  html: '<span class="bioagras-pin__dot"></span>',
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  popupAnchor: [0, -14],
});

export type MapFocus = { name: Municipality; requestId: number } | null;

type Props = {
  focus: MapFocus;
  onSelect: (name: Municipality) => void;
};

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Desplaza el mapa al municipio pedido desde las tarjetas y abre su popup. */
function FocusController({
  focus,
  markers,
}: {
  focus: MapFocus;
  markers: React.RefObject<Partial<Record<Municipality, L.Marker | null>>>;
}) {
  const map = useMap();

  useEffect(() => {
    if (!focus) return;
    const target = MUNICIPALITY_COORDS[focus.name];
    const openPopup = () => markers.current[focus.name]?.openPopup();

    if (prefersReducedMotion()) {
      map.setView(target, FOCUS_ZOOM, { animate: false });
      openPopup();
      return;
    }
    map.once("moveend", openPopup);
    map.flyTo(target, FOCUS_ZOOM, { duration: 0.9 });
    return () => {
      map.off("moveend", openPopup);
    };
  }, [focus, map, markers]);

  return null;
}

export default function CoverageMap({ focus, onSelect }: Props) {
  const markers = useRef<Partial<Record<Municipality, L.Marker | null>>>({});
  const bounds = useMemo(
    () => L.latLngBounds(MUNICIPALITIES.map((m) => MUNICIPALITY_COORDS[m])).pad(0.18),
    [],
  );

  return (
    <MapContainer
      bounds={bounds}
      scrollWheelZoom={false}
      zoomControl
      className="bioagras-map size-full"
      aria-label="Mapa interactivo de la zona principal de cobertura de BIOAGRAS"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        maxZoom={19}
      />
      {MUNICIPALITIES.map((name) => (
        <Marker
          key={name}
          position={MUNICIPALITY_COORDS[name]}
          icon={pinIcon}
          title={name}
          alt={`Marcador de ${name}`}
          ref={(marker) => {
            markers.current[name] = marker;
          }}
          eventHandlers={{ click: () => onSelect(name) }}
        >
          <Popup>
            <strong className="bioagras-popup__title">{name}</strong>
            <span className="bioagras-popup__text">Zona de recolección BIOAGRAS</span>
          </Popup>
        </Marker>
      ))}
      <FocusController focus={focus} markers={markers} />
    </MapContainer>
  );
}
