// Três riscos "de pincel": finos perto do card e mais grossos na ponta.
// São desenhados três quadros quase iguais, alternados em CSS (line boil).
type Point = [number, number];
type Stroke = { from: Point; bend: Point; to: Point; width: number };

// riscos abrindo em leque para cima (viewBox 56x40)
const SHAPES: Record<'fan' | 'symmetric', Stroke[]> = {
  fan: [
    { from: [17, 33], bend: [13, 28], to: [8, 23], width: 3.6 },
    { from: [27, 28], bend: [29, 18], to: [28, 6], width: 4.4 },
    { from: [37, 30], bend: [43, 27], to: [48, 19], width: 4 },
  ],
  symmetric: [
    { from: [18, 32], bend: [14, 24], to: [8, 19], width: 3.8 },
    { from: [28, 27], bend: [28, 18], to: [28, 7], width: 4.4 },
    { from: [38, 32], bend: [42, 24], to: [48, 19], width: 3.8 },
  ],
};

// quanto cada ponto treme em cada quadro (curva, ponta)
const JITTER: [Point, Point][] = [
  [[0, 0], [0, 0]],
  [[0.9, -0.5], [-0.6, -0.9]],
  [[-0.8, 0.6], [0.7, 0.8]],
];

const brush = ({ from, bend, to, width }: Stroke) => {
  const [dx, dy] = [to[0] - bend[0], to[1] - bend[1]];
  const length = Math.hypot(dx, dy);
  const d: Point = [dx / length, dy / length]; // direção
  const n: Point = [-d[1] * (width / 2), d[0] * (width / 2)]; // lado
  const p = (x: number, y: number) => `${x.toFixed(1)} ${y.toFixed(1)}`;
  const cap = width * 0.66;
  return [
    `M${p(...from)}`,
    `Q${p(bend[0] + n[0] * 0.8, bend[1] + n[1] * 0.8)} ${p(to[0] + n[0], to[1] + n[1])}`,
    `C${p(to[0] + n[0] + d[0] * cap, to[1] + n[1] + d[1] * cap)} ${p(to[0] - n[0] + d[0] * cap, to[1] - n[1] + d[1] * cap)} ${p(to[0] - n[0], to[1] - n[1])}`,
    `Q${p(bend[0] - n[0] * 0.8, bend[1] - n[1] * 0.8)} ${p(...from)}Z`,
  ].join('');
};

const move = ([x, y]: Point, [dx, dy]: Point, mirror: number): Point => [x + dx * mirror, y + dy];

const Sparks = ({
  variant = 'fan',
  className = '',
}: {
  variant?: keyof typeof SHAPES;
  className?: string;
}) => (
  <svg
    aria-hidden
    viewBox="0 0 56 40"
    className={`pointer-events-none overflow-visible text-primary ${className}`}
    fill="currentColor">
    <g className="spark-in">
      {JITTER.map(([bend, to], frame) => (
        <g key={frame} className="boil-frame">
          {SHAPES[variant].map((s, i) => {
            // no simétrico, o lado direito treme espelhado e o do meio só na vertical
            const mirror = variant === 'symmetric' ? 1 - i : 1;
            return (
              <path
                key={i}
                d={brush({ ...s, bend: move(s.bend, bend, mirror), to: move(s.to, to, mirror) })}
              />
            );
          })}
        </g>
      ))}
    </g>
  </svg>
);

export default Sparks;
