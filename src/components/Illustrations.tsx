import type { ReactNode } from "react";

// Flat SVG illustrations: a happy tooth with a toothbrush, and sparkles. Drawn in a few flat colours
// so they sit on the purple or on white. Decorative only, so hidden from screen readers.

const INK = "#2a1440"; // the deep purple of the face lines
const LILAC = "#e7d8f3";

// A four point sparkle centred on x, y.
const sparkle = (x: number, y: number, r: number) =>
  `M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`;

function Art({ className, viewBox, children }: { className?: string; viewBox: string; children: ReactNode }) {
  return (
    <svg className={className} viewBox={viewBox} aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function HappyTooth({ className, glow = "rgb(255 255 255 / 0.14)" }: { className?: string; glow?: string }) {
  return (
    <Art className={className} viewBox="0 0 320 320">
      <circle cx="160" cy="168" r="132" fill={glow} />
      {/* tooth, with a soft shade down its right side */}
      <path d="M100 112C100 70 130 58 160 74C190 58 220 70 220 112C220 152 208 172 204 206C200 242 192 264 180 264C166 264 166 228 160 228C154 228 154 264 140 264C128 264 120 242 116 206C112 172 100 152 100 112Z" fill="#fff" />
      <path d="M196 72C212 80 220 94 220 112C220 152 208 172 204 206C200 242 192 264 180 264C188 240 192 206 196 176C200 146 206 112 196 72Z" fill={LILAC} />
      <circle cx="141" cy="132" r="7" fill={INK} />
      <circle cx="179" cy="132" r="7" fill={INK} />
      <ellipse cx="127" cy="150" rx="9" ry="5" fill="#f2a7cc" opacity="0.8" />
      <ellipse cx="193" cy="150" rx="9" ry="5" fill="#f2a7cc" opacity="0.8" />
      <path d="M144 154Q160 172 176 154" fill="none" stroke={INK} strokeWidth="5" strokeLinecap="round" />
      {/* toothbrush leaning in from the right */}
      <g transform="rotate(32 262 196)">
        <rect x="252" y="160" width="20" height="132" rx="10" fill="#fff" />
        <rect x="248" y="112" width="28" height="44" rx="7" fill={LILAC} />
        {[256, 264, 272].map((x) => (
          <rect key={x} x={x - 2} y="96" width="4" height="20" rx="2" fill="#fff" />
        ))}
      </g>
      <path d={sparkle(66, 84, 16)} fill="#fff" />
      <path d={sparkle(262, 64, 11)} fill="#fff" />
      <path d={sparkle(72, 236, 9)} fill="#fff" />
    </Art>
  );
}

export function Sparkles({ className }: { className?: string }) {
  return (
    <Art className={className} viewBox="0 0 120 60">
      <path d={sparkle(20, 34, 14)} fill="currentColor" />
      <path d={sparkle(58, 18, 9)} fill="currentColor" />
      <path d={sparkle(96, 38, 12)} fill="currentColor" />
    </Art>
  );
}
