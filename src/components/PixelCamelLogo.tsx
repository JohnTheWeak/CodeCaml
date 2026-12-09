interface PixelCamelLogoProps {
  size?: number;
  className?: string;
}

/**
 * 24x24 pixel-art camel inspired by the reference:
 * Facing left, sunny golden body, chill eye, warm brown snout/chin,
 * vibrant orange hump saddle with cyan stripe & hanging tassels, and tufted tail.
 */
const GRID: string[] = [
  '........................',
  '........................',
  '........................',
  '...YY..YY...............',
  '...YYYYYY....OOOO.......',
  '...YYYYYY...OOOOOO......',
  '..YYYYYYY..OOOOOOOO.....',
  '.YYYYEEYY..CCOOOOOOO....',
  'YYYYYYYYY..CCOOOOOOO....',
  'YBBYYYYYYYOOCCOOOOOOC...',
  'YYBYYYYYYYYOOCOOOOCCCY..',
  '.YYYYBYYYYYYOOCCCCCCOY..',
  '.....BYYYYYYYOOOOOOOYY..',
  '......YYYYYYYOYOYOYO.YY.',
  '......YYYYYYYYYYYYYY..YY',
  '.......YYYYYYYYYYYYY..YY',
  '.........YYYYYYYDD.YY.YY',
  '..........YYYYYYDD.YY.Y.',
  '..........DDYYYYDD.YY...',
  '..........DD.YY.DD.YY...',
  '..........DD.YY....YY...',
  '.............YY.........',
  '.............YY.........',
  '........................',
];

const COLORS: Record<string, string> = {
  Y: '#fcc21b', // sunny golden yellow body
  D: '#e5a400', // slightly deeper gold for far legs
  O: '#ec662c', // vibrant orange saddle & tassels
  C: '#36bce7', // bright cyan saddle stripe
  B: '#b68a6d', // warm taupe-brown nose & chin
  E: '#26292e', // chill dark eye
};

export function PixelCamelLogo({ size = 34, className = '' }: PixelCamelLogoProps) {
  const rects: { x: number; y: number; fill: string }[] = [];
  GRID.forEach((row, y) => {
    for (let x = 0; x < row.length; x++) {
      const fill = COLORS[row[x]];
      if (fill) rects.push({ x, y, fill });
    }
  });

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      shapeRendering="crispEdges"
      aria-label="CodeCaml pixel camel logo"
      className={`shrink-0 ${className}`}
    >
      {rects.map((r) => (
        <rect key={`${r.x}-${r.y}`} x={r.x} y={r.y} width="1" height="1" fill={r.fill} />
      ))}
    </svg>
  );
}
