import { useId, type ReactNode } from "react";
import { MAP_ORDER } from "../config";

// Every color comes from the owc theme tokens so light and dark mode both work.
const C = {
  accent: "var(--color-accent)",
  accentMuted: "var(--color-accent-muted)",
  onAccent: "var(--color-on-accent)",
  text: "var(--color-text-primary)",
  textSoft: "var(--color-text-secondary)",
  line: "var(--color-border-emphasized)",
  surface: "var(--color-background-surface)",
  muted: "var(--color-background-muted)",
};

const SW = 2.5; // shared stroke width

function Figure({
  title,
  desc,
  viewBox,
  children,
}: {
  title: string;
  desc: string;
  viewBox: string;
  children: (id: string) => ReactNode;
}) {
  const id = useId();
  return (
    <svg
      viewBox={viewBox}
      width="100%"
      role="img"
      aria-labelledby={`${id}t ${id}d`}
      fontFamily="inherit"
      fill={C.text}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title id={`${id}t`}>{title}</title>
      <desc id={`${id}d`}>{desc}</desc>
      <defs>
        <marker
          id={`${id}a`}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M1 1 L9 5 L1 9 Z" fill={C.accent} />
        </marker>
      </defs>
      {children(`url(#${id}a)`)}
    </svg>
  );
}

/* 1. Mouth in four quarters, shown as the child sees it in a mirror. */
const QUARTERS = [
  { name: "Upper right", sx: 1, sy: -1 },
  { name: "Upper left", sx: -1, sy: -1 },
  { name: "Lower left", sx: -1, sy: 1 },
  { name: "Lower right", sx: 1, sy: 1 },
];

export function MouthQuarters({ active }: { active?: number }) {
  const cx = 180, cy = 140, rx = 170, ry = 120;
  const teeth = Array.from({ length: 24 }, (_, i) => {
    const a = ((i + 0.5) / 24) * Math.PI * 2;
    return [cx + Math.cos(a) * 154, cy + Math.sin(a) * 104];
  });
  return (
    <Figure
      viewBox="0 0 360 280"
      title="Brush in four quarters"
      desc="The mouth split into upper right, upper left, lower left and lower right quarters, 30 seconds each, 2 minutes in total."
    >
      {() => (
        <>
          {QUARTERS.map((q, i) => {
            const on = i === active;
            const sweep = q.sx * q.sy < 0 ? 0 : 1;
            return (
              <g key={q.name}>
                <path
                  d={`M${cx} ${cy} L${cx + q.sx * rx} ${cy} A${rx} ${ry} 0 0 ${sweep} ${cx} ${cy + q.sy * ry} Z`}
                  fill={on ? C.accent : C.muted}
                  stroke={C.surface}
                  strokeWidth={6}
                  style={{ transition: "fill 300ms ease" }}
                />
                <text
                  x={cx + q.sx * 80}
                  y={cy + (q.sy < 0 ? -50 : 46)}
                  textAnchor="middle"
                  fontSize={15}
                  fontWeight={600}
                  fill={on ? C.onAccent : C.text}
                  style={{ transition: "fill 300ms ease" }}
                >
                  {q.name}
                </text>
                <text
                  x={cx + q.sx * 80}
                  y={cy + (q.sy < 0 ? -30 : 66)}
                  textAnchor="middle"
                  fontSize={14}
                  fill={on ? C.onAccent : C.textSoft}
                  style={{ transition: "fill 300ms ease" }}
                >
                  30 s
                </text>
              </g>
            );
          })}
          {teeth.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r={7} fill={C.surface} stroke={C.line} strokeWidth={1.5} />
          ))}
          <circle cx={cx} cy={cy} r={44} fill={C.surface} stroke={C.line} strokeWidth={SW} />
          <text x={cx} y={cy + 5} textAnchor="middle" fontSize={15} fontWeight={700}>2 minutes</text>
        </>
      )}
    </Figure>
  );
}

/* 2. One molar with its three brushing surfaces. */
export function ToothSurfaces() {
  return (
    <Figure
      viewBox="0 0 360 290"
      title="Three surfaces of a back tooth"
      desc="A molar with arrows to the outside, chewing and inside surfaces."
    >
      {(arrow) => (
        <>
          <path
            d="M130 104 C130 84 150 82 158 96 C166 108 194 108 202 96 C210 82 230 84 230 104 L228 164 C226 194 220 254 205 254 C195 254 192 206 180 196 C168 206 165 254 155 254 C140 254 134 194 132 164 Z"
            fill={C.surface}
            stroke={C.text}
            strokeWidth={SW}
          />
          <path
            d="M100 196 Q180 178 260 196 L260 270 L100 270 Z"
            fill={C.muted}
            stroke={C.line}
            strokeWidth={SW}
          />
          <g stroke={C.accent} strokeWidth={SW} fill="none" markerEnd={arrow}>
            <path d="M180 46 L180 92" />
            <path d="M60 134 L122 134" />
            <path d="M300 134 L238 134" />
          </g>
          <g fontSize={16} fontWeight={600} textAnchor="middle">
            <text x={180} y={32}>Chewing</text>
            <text x={44} y={164}>Outside</text>
            <text x={316} y={164}>Inside</text>
          </g>
        </>
      )}
    </Figure>
  );
}

/* 3. Brush held at 45 degrees toward the gumline. */
export function BrushAngle() {
  const ox = 170, oy = 170; // where the bristles meet the gumline
  return (
    <Figure
      viewBox="0 0 360 340"
      title="Brush at a 45 degree angle"
      desc="Side view of a tooth and gum with a toothbrush tilted 45 degrees so the bristles point at the gumline. Bristles toward the gums, gentle small circles."
    >
      {() => (
        <>
          <g transform={`translate(${ox} ${oy}) rotate(45)`}>
            <rect x={-56} y={40} width={12} height={130} rx={6} fill={C.accent} />
            <rect x={-62} y={-32} width={24} height={76} rx={10} fill={C.accent} />
            <g stroke={C.textSoft} strokeWidth={SW}>
              {[-26, -16, -6, 4, 14, 24, 34].map((y) => (
                <path key={y} d={`M-38 ${y} L-4 ${y}`} />
              ))}
            </g>
          </g>
          <path
            d="M170 170 L170 84 C170 58 230 58 230 84 L230 170 Z"
            fill={C.surface}
            stroke={C.text}
            strokeWidth={SW}
          />
          <rect x={150} y={166} width={100} height={110} rx={22} fill={C.muted} stroke={C.line} strokeWidth={SW} />
          <g stroke={C.textSoft} strokeWidth={1.5} strokeDasharray="4 5" fill="none">
            <path d={`M${ox} ${oy} L${ox} ${oy + 62}`} />
            <path d={`M${ox} ${oy} L${ox + 44} ${oy + 44}`} />
          </g>
          <path
            d={`M${ox} ${oy + 44} A44 44 0 0 0 ${ox + 31} ${oy + 31}`}
            fill="none"
            stroke={C.accent}
            strokeWidth={SW}
          />
          <text x={ox + 30} y={oy + 76} fontSize={16} fontWeight={700} fill={C.accent}>45°</text>
          <text x={244} y={116} fontSize={14} fill={C.textSoft}>Tooth</text>
          <text x={258} y={236} fontSize={14} fill={C.textSoft}>Gum</text>
          <text x={180} y={306} textAnchor="middle" fontSize={15} fontWeight={600}>
            Bristles toward the gums,
          </text>
          <text x={180} y={328} textAnchor="middle" fontSize={15} fontWeight={600}>
            gentle small circles
          </text>
        </>
      )}
    </Figure>
  );
}

/* 4. How sugar leads to weak enamel. */
const CHAIN = ["Sugar", "Plaque bacteria feed", "They make acid", "Acid weakens enamel"];

export function SugarChain() {
  return (
    <Figure
      viewBox="0 0 360 380"
      title="How sugar hurts teeth"
      desc="Sugar, then plaque bacteria feed on it, then they make acid, then the acid weakens enamel."
    >
      {(arrow) => (
        <>
          {CHAIN.map((label, i) => {
            const y = 10 + i * 96;
            return (
              <g key={label}>
                <rect
                  x={40}
                  y={y}
                  width={280}
                  height={56}
                  rx={16}
                  fill={i === CHAIN.length - 1 ? C.accentMuted : C.surface}
                  stroke={C.accent}
                  strokeWidth={SW}
                />
                <circle cx={68} cy={y + 28} r={13} fill={C.accent} />
                <text x={68} y={y + 33} textAnchor="middle" fontSize={14} fontWeight={700} fill={C.onAccent}>
                  {i + 1}
                </text>
                <text x={192} y={y + 34} textAnchor="middle" fontSize={16} fontWeight={600}>
                  {label}
                </text>
                {i < CHAIN.length - 1 && (
                  <path
                    d={`M180 ${y + 62} L180 ${y + 90}`}
                    stroke={C.accent}
                    strokeWidth={SW}
                    markerEnd={arrow}
                  />
                )}
              </g>
            );
          })}
        </>
      )}
    </Figure>
  );
}

/* 5. How much fluoride toothpaste by age. */
function BrushHead({ x, children }: { x: number; children: ReactNode }) {
  return (
    <g transform={`translate(${x} 0)`}>
      <rect x={0} y={108} width={110} height={30} rx={6} fill={C.line} />
      <rect x={-4} y={134} width={118} height={22} rx={10} fill={C.accent} />
      <path d="M114 140 L136 142 L136 148 L114 150 Z" fill={C.accent} />
      {children}
    </g>
  );
}

export function ToothpasteAmount() {
  return (
    <Figure
      viewBox="0 0 360 310"
      title="How much toothpaste"
      desc="Under age 3, a smear the size of a rice grain. Ages 3 to 6, a pea sized amount. Spit, don't rinse."
    >
      {() => (
        <>
          <BrushHead x={24}>
            <ellipse cx={50} cy={105} rx={14} ry={4} fill={C.accentMuted} stroke={C.accent} strokeWidth={1.5} />
          </BrushHead>
          <BrushHead x={204}>
            <circle cx={50} cy={92} r={14} fill={C.accentMuted} stroke={C.accent} strokeWidth={1.5} />
          </BrushHead>
          <g textAnchor="middle" fontSize={15}>
            <text x={84} y={192} fontWeight={600}>Under 3:</text>
            <text x={84} y={212} fill={C.textSoft}>a rice grain smear</text>
            <text x={264} y={192} fontWeight={600}>Ages 3 to 6:</text>
            <text x={264} y={212} fill={C.textSoft}>a pea size</text>
          </g>
          <path d="M40 244 L320 244" stroke={C.line} strokeWidth={1.5} />
          <text x={180} y={282} textAnchor="middle" fontSize={17} fontWeight={700}>
            {"Spit, don't rinse"}
          </text>
        </>
      )}
    </Figure>
  );
}

/* 6. The 20 minute classroom visit. */
const VISIT = [
  { label: "Hello and the one minute lesson", min: 2, op: 1, dark: true },
  { label: "Sink coaching in small groups", min: 12, op: 0.75, dark: true },
  { label: "Flossing game", min: 4, op: 0.45, dark: false },
  { label: "Kits to take home", min: 2, op: 0.25, dark: false },
];

export function VisitTimeline() {
  const x0 = 20, perMin = 16; // 20 min across 320 units
  let start = 0;
  return (
    <Figure
      viewBox="0 0 360 270"
      title="The 20 minute visit"
      desc="Hello and the one minute lesson, 2 minutes. Sink coaching in small groups, 12 minutes. Flossing game, 4 minutes. Kits to take home, 2 minutes."
    >
      {() => (
        <>
          {VISIT.map((s, i) => {
            const x = x0 + start * perMin;
            const w = s.min * perMin;
            start += s.min;
            return (
              <g key={s.label}>
                <rect x={x} y={20} width={w} height={40} fill={C.accent} fillOpacity={s.op} stroke={C.surface} strokeWidth={2} />
                <text x={x + w / 2} y={45} textAnchor="middle" fontSize={14} fontWeight={700} fill={s.dark ? C.onAccent : C.text}>
                  {i + 1}
                </text>
              </g>
            );
          })}
          {[0, 5, 10, 15, 20].map((m) => (
            <g key={m}>
              <path d={`M${x0 + m * perMin} 64 L${x0 + m * perMin} 74`} stroke={C.line} strokeWidth={1.5} />
              <text x={x0 + m * perMin} y={92} textAnchor="middle" fontSize={14} fill={C.textSoft}>
                {m}
              </text>
            </g>
          ))}
          {VISIT.map((s, i) => {
            const y = 124 + i * 38;
            return (
              <g key={s.label} fontSize={15}>
                <rect x={20} y={y - 15} width={20} height={20} rx={5} fill={C.accent} fillOpacity={s.op} />
                <text x={30} y={y} textAnchor="middle" fontSize={14} fontWeight={700} fill={s.dark ? C.onAccent : C.text}>
                  {i + 1}
                </text>
                <text x={50} y={y}>{s.label}</text>
                <text x={340} y={y} textAnchor="end" fill={C.textSoft}>{s.min} min</text>
              </g>
            );
          })}
        </>
      )}
    </Figure>
  );
}

/* 7. Schematic map of school communities. Positions are approximate. */
const TOWNS: { name: string; x: number; y: number; left?: boolean; seat?: boolean }[] = [
  { name: "Pecatonica", x: 54, y: 56 },
  { name: "New Glarus", x: 165, y: 51 },
  { name: "Monticello", x: 195, y: 108 },
  { name: "Argyle", x: 60, y: 116 },
  { name: "Albany", x: 285, y: 139, left: true },
  { name: "Monroe", x: 165, y: 181, seat: true },
  { name: "Black Hawk", x: 54, y: 191 },
  { name: "Brodhead", x: 294, y: 217, left: true },
  { name: "Juda", x: 210, y: 251 },
];

export function CountyMap() {
  return (
    <Figure
      viewBox="0 0 360 350"
      title="Green County school communities"
      desc="A schematic, not to scale, map of Green County school communities: Monroe in the center as county seat, New Glarus north, Monticello north center, Albany northeast, Brodhead southeast, Juda south center, and Pecatonica, Argyle and Black Hawk to the west."
    >
      {() => (
        <>
          <rect x={20} y={20} width={320} height={280} rx={18} fill={C.muted} stroke={C.line} strokeWidth={SW} />
          {TOWNS.map((t) => (
            <g key={t.name}>
              {/* Numbered pin, matching the numbered town list beside the map. */}
              <circle cx={t.x} cy={t.y} r={11} fill={C.accent} />
              <text x={t.x} y={t.y + 4.5} textAnchor="middle" fontSize={12} fontWeight={700} fill={C.onAccent}>
                {MAP_ORDER.indexOf(t.name) + 1}
              </text>
              <text
                x={t.left ? t.x - 16 : t.x + 16}
                y={t.y + 5}
                textAnchor={t.left ? "end" : "start"}
                fontSize={15}
                fontWeight={t.seat ? 700 : 500}
              >
                {t.name}
              </text>
              {t.seat && (
                <text x={t.x + 16} y={t.y + 23} fontSize={14} fill={C.textSoft}>
                  county seat
                </text>
              )}
            </g>
          ))}
          <text x={180} y={332} textAnchor="middle" fontSize={14} fill={C.textSoft}>
            Green County school communities (schematic)
          </text>
        </>
      )}
    </Figure>
  );
}
