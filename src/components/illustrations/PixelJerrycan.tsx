/**
 * Pimpina de 20 litros dibujada en pixel-art (SVG), a juego con el personaje.
 * Cada carácter de la matriz es un píxel; "." es transparente.
 */
const PALETTE: Record<string, string> = {
  o: "#0f3d22", // contorno
  g: "#166a34", // tapa
  c: "#f4f8f4", // plástico vacío
  s: "#d5e3d9", // sombra del plástico
  h: "#f6c453", // superficie del aceite
  a: "#e0a526", // aceite
  d: "#b7791f", // aceite en sombra
  w: "#ffffff", // etiqueta
  l: "#22c55e", // franja de la etiqueta
};

const ROWS = [
  "...oooo...........",
  "...oggo...ooooooo.",
  "...oggo..oo.....oo",
  "..oooooooooooooooo",
  "..occcccccccccccso",
  "..occcccccccccccso",
  "..occcccccccccccso",
  "..ohhhhhhhhhhhhhho",
  "..oaaaaaaaaaaaaddo",
  "..oawwwwwwwwwwaddo",
  "..oalllllllllladdo",
  "..oawwwwwwwwwwaddo",
  "..oaaaaaaaaaaaaddo",
  "..oaaaaaaaaaaaaddo",
  "..oaaaaaaaaaaaaddo",
  "..oddddddddddddddo",
  "..oooooooooooooooo",
];

export function PixelJerrycan({ className = "" }: { className?: string }) {
  const width = ROWS[0].length;
  const height = ROWS.length;
  const pixels: React.ReactNode[] = [];

  ROWS.forEach((row, y) => {
    [...row].forEach((ch, x) => {
      const fill = PALETTE[ch];
      if (fill) pixels.push(<rect key={`${x}-${y}`} x={x} y={y} width={1.02} height={1.02} fill={fill} />);
    });
  });

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pimpina de 20 litros con aceite de cocina usado"
    >
      {pixels}
    </svg>
  );
}
