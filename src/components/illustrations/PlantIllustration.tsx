/** Ilustración editorial geométrica de una planta industrial de disposición final. */
export function PlantIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 480 320"
      className={className}
      role="img"
      aria-label="Ilustración geométrica de una planta certificada de disposición final"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="480" height="320" fill="#063D2D" />
      {/* suelo */}
      <rect x="0" y="262" width="480" height="58" fill="#0B5C3C" />
      {/* tanques */}
      <g stroke="#F6F4EC" strokeWidth="3">
        <rect x="44" y="150" width="78" height="112" fill="#0B5C3C" />
        <path d="M44 176h78M44 236h78" />
        <rect x="134" y="176" width="62" height="86" fill="#0B5C3C" />
        <path d="M134 200h62" />
        {/* edificio principal */}
        <path d="M214 262V140l52 30v-30l52 30v-30l52 30v92z" fill="#0B5C3C" />
        <path d="M236 262v-40h28v40M300 210h22v22h-22zM336 210h22v22h-22z" />
        {/* chimeneas */}
        <path d="M384 262V96h22v166M418 262V122h18v140" fill="#0B5C3C" />
        <path d="M384 120h22M418 144h18" />
        {/* tubería */}
        <path d="M122 166h12M196 190h18M83 150v-22h182v12" />
      </g>
      {/* marcador geométrico de proceso certificado */}
      <rect x="378" y="78" width="20" height="20" fill="#F28C18" />
      {/* bloque de ingreso de aceite */}
      <rect x="72" y="100" width="22" height="20" fill="#F28C18" />
    </svg>
  );
}
