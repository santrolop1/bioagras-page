/** Ilustración lineal de una planta industrial (recurso visual genérico). */
export function PlantIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 320"
      className={className}
      role="img"
      aria-label="Ilustración de una planta industrial"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="480" height="320" fill="#065f46" />
      {/* cielo y suelo */}
      <circle cx="388" cy="74" r="30" fill="#22c55e" opacity="0.25" />
      <path d="M0 262h480v58H0z" fill="#0b4d39" />
      {/* tanques */}
      <g stroke="#dcfce7" strokeWidth="3">
        <rect x="44" y="150" width="78" height="112" rx="8" fill="#0b4d39" />
        <path d="M44 176h78M44 236h78" />
        <rect x="134" y="176" width="62" height="86" rx="8" fill="#0b4d39" />
        <path d="M134 200h62" />
        {/* edificio principal */}
        <path d="M214 262V140l52 30v-30l52 30v-30l52 30v92z" fill="#0b4d39" />
        <path d="M236 262v-40h28v40M300 210h22v22h-22zM336 210h22v22h-22z" />
        {/* chimeneas */}
        <path d="M384 262V96h22v166M418 262V122h18v140" fill="#0b4d39" />
        <path d="M384 120h22M418 144h18" />
        {/* tubería */}
        <path d="M122 166h12M196 190h18M83 150v-22h182v12" />
      </g>
      {/* vapor */}
      <g stroke="#dcfce7" strokeWidth="3" opacity="0.6">
        <path d="M395 82c-10-8 8-14-2-24M427 108c-8-8 8-12 0-22" />
      </g>
      {/* gota de aceite entrando */}
      <path d="M83 120c-7 10-11 16-11 21a11 11 0 0 0 22 0c0-5-4-11-11-21z" fill="#e0a526" />
    </svg>
  );
}
