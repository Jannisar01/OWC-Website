import { useEffect, useId, useRef } from "react";
import { VStack } from "@astryxdesign/core/Layout";
import "@fontsource/familjen-grotesk/700.css";

// A curved ribbon of program phrases that drifts on its own and runs faster as you scroll.
// The text rides an SVG textPath; one rAF loop moves its startOffset, only while the ribbon is on screen.

const REPEAT = 4;
// Both ribbons are gentle waves: smooth cubic segments (S) that rise and dip as they cross.
const CURVE = "M -60 200 C 180 300, 420 300, 660 180 S 1100 50, 1500 150";
// Homepage hero: a taller box; the wave enters high on the right and rolls down to the lower left.
const HERO_CURVE = "M -60 540 C 160 620, 320 620, 500 520 S 780 360, 980 400 S 1300 250, 1500 100";

export default function ScrollBanner({ phrases, hero = false }: { phrases: string[]; hero?: boolean }) {
  const phrase = phrases.map((p) => `${p}  •  `).join("");
  const id = `ribbon${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const wrap = useRef<HTMLElement>(null);
  const path = useRef<SVGTextPathElement>(null);

  useEffect(() => {
    const el = wrap.current;
    const tp = path.current;
    if (!el || !tp || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const text = tp.parentNode as SVGTextElement;
    const unit = text.getComputedTextLength() / REPEAT || 2400; // one phrase, so the loop is seamless
    const start = performance.now();
    let frame = 0;
    let visible = false;
    const tick = (now: number) => {
      const shift = (now - start) * 0.04 + window.scrollY * 0.6;
      tp.setAttribute("startOffset", String(-(shift % unit)));
      frame = visible ? requestAnimationFrame(tick) : 0;
    };
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !frame) frame = requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <VStack ref={wrap} className={hero ? "scroll-banner scroll-banner-hero" : "scroll-banner"} aria-hidden="true">
      <svg viewBox={hero ? "0 0 1440 680" : "0 0 1440 340"} preserveAspectRatio="xMidYMid slice">
        <path id={id} d={hero ? HERO_CURVE : CURVE} className="scroll-banner-band" />
        <text className="scroll-banner-text" dominantBaseline="central">
          <textPath ref={path} href={`#${id}`}>
            {phrase.repeat(REPEAT)}
          </textPath>
        </text>
      </svg>
    </VStack>
  );
}
