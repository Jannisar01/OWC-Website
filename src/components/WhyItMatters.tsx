import { useEffect, useRef, useState, type ReactNode } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { Band, Eyebrow, ScrollWords, onScrollFrame } from "./ui";

// Why oral health matters, told like two26.studio's services list: a thick purple line loops down the
// page and draws itself as you scroll, passing through a small badge set between the two halves of
// each big title, with the figure in a tilted pill underneath. Steps zigzag across the width.
// Every figure is sourced and dated (research, Dec 2026). Cautions from that research: school
// toothbrushing alone has weak evidence for preventing decay, so it is framed as habit building; Green
// County is not a federal dental shortage area, so we don't say so.

const DHS = { label: "Wisconsin DHS, Healthy Smiles Survey, 2022 to 23", href: "https://www.dhs.wisconsin.gov/publications/p0/p00589.pdf" };

type Badge = "tooth" | "clock" | "pin" | "shield" | "school";
type Step = { a: string; b: string; badge: Badge; at: string; text: string; source: { label: string; href: string }; loop?: boolean };

// `at` places the step across the width (see .trail-step in index.css). `loop` curls the line after it.
const steps: Step[] = [
  { a: "It starts", b: "early", badge: "tooth", at: "r", text: "6 in 10 Wisconsin third graders have had a cavity.", source: DHS },
  { a: "It goes", b: "untreated", badge: "clock", at: "l", text: "1 in 4 has tooth decay that hasn't been treated.", source: DHS, loop: true },
  {
    a: "Hard to",
    b: "reach",
    badge: "pin",
    at: "m",
    text: "Under 4 in 10 Wisconsin kids on Medicaid saw a dentist in 2022.",
    source: { label: "Wisconsin Primary Health Care Association, via WPR, 2024", href: "https://wpr.org/news/wisconsin-dentist-medicaid-limited-options-patients-care" },
  },
  { a: "Prevention", b: "missing", badge: "shield", at: "r2", text: "1 in 4 in our region has sealants, though 8 in 10 need them.", source: DHS },
];

const INK = "#2a1440";
const glyphs: Record<Badge, ReactNode> = {
  tooth: (
    <>
      <path d="M20 12c-3 0-5 2.4-5 6 0 3 1.2 4.6 1.8 7.4.6 3.6 1.2 7.6 2.8 7.6 1.4 0 1.7-3 2.2-5 .3-1.3.8-2 2.2-2s1.9.7 2.2 2c.5 2 .8 5 2.2 5 1.6 0 2.2-4 2.8-7.6.6-2.8 1.8-4.4 1.8-7.4 0-3.6-2-6-5-6-1.8 0-2.6 1-4 1s-2.2-1-4-1Z" fill="#fff" stroke={INK} strokeWidth="2" />
      <circle cx="27.5" cy="19" r="2.6" fill={INK} />
    </>
  ),
  clock: (
    <>
      <circle cx="24" cy="24" r="12" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <path d="M24 17v7l5 3" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    </>
  ),
  pin: (
    <>
      <path d="M24 10a9 9 0 0 1 9 9c0 7-9 18-9 18s-9-11-9-18a9 9 0 0 1 9-9Z" fill="#fff" stroke={INK} strokeWidth="2.2" />
      <circle cx="24" cy="19" r="3.4" fill={INK} />
    </>
  ),
  shield: (
    <path d="M24 10l11 4.5v8c0 7.5-4.6 12.4-11 15.5-6.4-3.1-11-8-11-15.5v-8Z" fill="#fff" stroke={INK} strokeWidth="2.2" strokeDasharray="4 3" />
  ),
  school: (
    <>
      <path d="M11 22 24 13l13 9v15H11Z" fill="#fff" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M21 37v-7h6v7M24 13V7l6 2-6 2" fill="none" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
    </>
  ),
};

function BadgeArt({ kind }: { kind: Badge }) {
  return (
    <svg className="trail-badge" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="3" y="3" width="42" height="42" rx="12" className="trail-badge-bg" />
      {glyphs[kind]}
    </svg>
  );
}

function StepRow({ a, b, badge, at, loop, children }: { a: string; b: string; badge: Badge; at: string; loop?: boolean; children: ReactNode }) {
  return (
    <HStack gap={3} vAlign="start" className="trail-step" data-at={at} data-loop={loop || undefined}>
      <Heading level={3} className="trail-word">
        {a}
      </Heading>
      <BadgeArt kind={badge} />
      <VStack gap={4} hAlign="start">
        <Text className="trail-word">
          {b}
        </Text>
        {children}
      </VStack>
    </HStack>
  );
}

// Catmull-Rom through the points, as cubic Béziers, so the line passes exactly through each badge.
function smooth(p: [number, number][]) {
  let d = `M ${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < p.length - 1; i++) {
    const [p0, p1, p2, p3] = [p[i - 1] ?? p[i], p[i], p[i + 1], p[i + 2] ?? p[i + 1]];
    d += ` C ${p1[0] + (p2[0] - p0[0]) / 6} ${p1[1] + (p2[1] - p0[1]) / 6}, ${p2[0] - (p3[0] - p1[0]) / 6} ${p2[1] - (p3[1] - p1[1]) / 6}, ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function Trail({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [shape, setShape] = useState({ d: "", w: 0, h: 0, end: [0, 0] as [number, number], start: [0, 0] as [number, number] });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const build = () => {
      const box = el.getBoundingClientRect();
      const start: [number, number] = [el.offsetWidth - 16, 8];
      const pts: [number, number][] = [start];
      el.querySelectorAll<HTMLElement>(".trail-step").forEach((step) => {
        const r = step.querySelector(".trail-badge")!.getBoundingClientRect();
        const [x, y] = [r.left + r.width / 2 - box.left, r.top + r.height / 2 - box.top];
        // In and out of each badge straight up and down, so the line misses the words beside it.
        pts.push([x, y - 70], [x, y], [x, y + 70]);
        if (step.dataset.loop) {
          const [cx, cy, rr] = [Math.max(46, x - 44), y + 150, 42];
          pts.push([cx + rr, cy], [cx, cy + rr], [cx - rr, cy], [cx, cy - rr], [cx + rr * 1.6, cy + 20]);
        }
      });
      const last = pts[pts.length - 1];
      const end: [number, number] = [last[0], el.offsetHeight - 8];
      pts.push(end);
      setShape({ d: smooth(pts), w: el.offsetWidth, h: el.offsetHeight, start, end });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    document.fonts?.ready.then(build);
    const off = onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, (window.innerHeight * 0.65 - r.top) / r.height))));
    });
    return () => {
      ro.disconnect();
      off();
    };
  }, []);
  return (
    <VStack ref={ref} gap={0} className="trail">
      <svg className="trail-svg" width={shape.w} height={shape.h} aria-hidden="true">
        <path d={shape.d} className="trail-track" />
        <path d={shape.d} className="trail-fill" pathLength={1} />
        <circle cx={shape.start[0]} cy={shape.start[1]} r="9" className="trail-cap" />
        <circle cx={shape.end[0]} cy={shape.end[1]} r="9" className="trail-cap trail-cap-end" />
      </svg>
      {children}
    </VStack>
  );
}

function Pill({ text, source }: { text: string; source: { label: string; href: string } }) {
  return (
    <VStack gap={2} hAlign="start" maxWidth={360}>
      <VStack className="trail-pill">
        <Text weight="medium" textWrap="pretty">
          {text}
        </Text>
      </VStack>
      <Link href={source.href} type="supporting" color="secondary" hasUnderline target="_blank" rel="noopener noreferrer">
        {source.label}
      </Link>
    </VStack>
  );
}

export default function WhyItMatters() {
  return (
    <Band width={1200}>
      <VStack gap={3}>
        <Eyebrow>Why it matters</Eyebrow>
        <ScrollWords type="display-2" lines={["Tooth decay is common.", "It is also preventable."]} />
      </VStack>

      <Trail>
        {steps.map((s) => (
          <StepRow key={s.b} {...s}>
            <Pill text={s.text} source={s.source} />
          </StepRow>
        ))}

        {/* The journey ends at the answer. */}
        <StepRow a="So, to" b="school" badge="school" at="l2">
          <VStack gap={3} hAlign="start" maxWidth={400}>
            <VStack className="trail-pill">
              <Text weight="medium" textWrap="pretty">
                Brushing lessons build the daily habit, and school sealant programs are proven to prevent cavities. Every visit needs four volunteers at the sinks.
              </Text>
            </VStack>
            <Link href="https://www.cdc.gov/oral-health/php/school-dental-sealant-programs" type="supporting" color="secondary" hasUnderline target="_blank" rel="noopener noreferrer">
              CDC, School Sealant Programs
            </Link>
            <Button label="Sign up to volunteer" variant="primary" size="lg" href="/volunteer" />
          </VStack>
        </StepRow>
      </Trail>
    </Band>
  );
}
