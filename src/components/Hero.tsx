import { useState, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowRight, Bug, Sparkle } from "@phosphor-icons/react";

const ease = [0.32, 0.72, 0, 1] as const;

type Bubble = { size: number; top: string; left: string; dur: number; delay: number; x: number; y: number; hideOnMobile?: boolean };

// Far bubbles sit behind the fog and are softened; near ones float in front of it.
const far: Bubble[] = [
  { size: 220, top: "14%", left: "70%", dur: 11, delay: -3, x: 8, y: -20 },
  { size: 90, top: "62%", left: "52%", dur: 9, delay: -1, x: -6, y: -14, hideOnMobile: true },
  { size: 140, top: "70%", left: "86%", dur: 13, delay: -6, x: 10, y: -16 },
  { size: 60, top: "22%", left: "48%", dur: 8, delay: -2, x: -4, y: -12, hideOnMobile: true },
];

const near: Bubble[] = [
  { size: 120, top: "56%", left: "70%", dur: 10, delay: -4, x: -8, y: -22, hideOnMobile: true },
  { size: 46, top: "34%", left: "90%", dur: 7, delay: -2, x: 6, y: -14 },
  { size: 28, top: "50%", left: "60%", dur: 6, delay: -1, x: 4, y: -10, hideOnMobile: true },
  { size: 34, top: "80%", left: "62%", dur: 8, delay: -5, x: -5, y: -12 },
];

const sparkles = [
  { top: "20%", left: "64%", size: 18, dur: 5, delay: 0 },
  { top: "46%", left: "94%", size: 14, dur: 4, delay: -1.6 },
  { top: "74%", left: "76%", size: 12, dur: 4.6, delay: -3 },
];

function bobStyle(b: Bubble): CSSProperties {
  return {
    "--bob-dur": `${b.dur}s`,
    "--bob-delay": `${b.delay}s`,
    "--bob-x": `${b.x}px`,
    "--bob-y": `${b.y}px`,
  } as CSSProperties;
}

function BubbleLayer({ items, blur }: { items: Bubble[]; blur?: boolean }) {
  return (
    <>
      {items.map((b, i) => (
        <div
          key={i}
          className={`absolute ${b.hideOnMobile ? "hidden md:block" : ""}`}
          style={{ top: b.top, left: b.left, width: b.size, height: b.size }}
        >
          <div className="bob size-full" style={bobStyle(b)}>
            <div className={`bubble inset-0 ${blur ? "opacity-70 blur-[3px]" : ""}`} />
          </div>
        </div>
      ))}
    </>
  );
}

// The one bubble with a sugar bug caught inside. Tap it to pop; a new one drifts back in.
function BugBubble() {
  const [popped, setPopped] = useState(false);

  const pop = () => {
    if (popped) return;
    setPopped(true);
    window.setTimeout(() => setPopped(false), 2200);
  };

  return (
    <div className="absolute top-[76%] left-[58%] size-[112px] md:top-[33%] md:left-[62%] md:size-[168px]">
      <div className="bob size-full" style={bobStyle({ size: 168, top: "", left: "", dur: 9, delay: -2, x: 6, y: -16 })}>
        <AnimatePresence mode="wait">
          {!popped ? (
            <motion.button
              key="bubble"
              type="button"
              onClick={pop}
              aria-label="Pop the sugar bug"
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.35, opacity: 0, transition: { duration: 0.35, ease } }}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              transition={{ duration: 0.9, ease }}
              className="bubble pointer-events-auto inset-0 grid cursor-pointer place-items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
            >
              <Bug size={52} weight="duotone" className="relative z-10 -rotate-12 text-accent" />
            </motion.button>
          ) : (
            <motion.span
              key="pop"
              aria-live="polite"
              initial={{ opacity: 0, y: 8, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease }}
              className="absolute inset-0 grid place-items-center text-center text-sm font-medium text-accent"
            >
              Got one!
            </motion.span>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();

  // Pointer parallax: far bubbles drift a little, near ones more. Mouse only, never touch.
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 60, damping: 20 });
  const sy = useSpring(py, { stiffness: 60, damping: 20 });
  const farX = useTransform(sx, (v) => v * -10);
  const farY = useTransform(sy, (v) => v * -8);
  const nearX = useTransform(sx, (v) => v * 22);
  const nearY = useTransform(sy, (v) => v * 16);

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width - 0.5);
    py.set((e.clientY - r.top) / r.height - 0.5);
  };

  const rise = (delay: number) => ({
    initial: reduce ? false : { y: 28, opacity: 0, filter: "blur(10px)" },
    animate: { y: 0, opacity: 1, filter: "blur(0px)" },
    transition: { duration: 1, ease, delay },
  });

  return (
    <section
      onPointerMove={onMove}
      className="hero-sky relative isolate flex min-h-[100dvh] items-center overflow-hidden"
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ x: farX, y: farY }}>
        <BubbleLayer items={far} blur />
      </motion.div>

      <div aria-hidden className="fog fog-c" />
      <div aria-hidden className="fog fog-b" />
      <div aria-hidden className="fog fog-a" />
      <div aria-hidden className="fog-floor" />

      <motion.div className="pointer-events-none absolute inset-0 z-10" style={{ x: nearX, y: nearY }}>
        <div aria-hidden>
          <BubbleLayer items={near} />
          {sparkles.map((s, i) => (
            <span
              key={i}
              className="twinkle absolute text-white drop-shadow-[0_0_6px_rgb(125_219_238/0.9)]"
              style={{ top: s.top, left: s.left, "--tw-dur": `${s.dur}s`, "--tw-delay": `${s.delay}s` } as CSSProperties}
            >
              <Sparkle size={s.size} weight="fill" />
            </span>
          ))}
        </div>
        <BugBubble />
      </motion.div>

      <div className="pointer-events-none relative mx-auto w-full max-w-6xl px-6 pt-24 pb-28 md:px-8 md:pb-24">
        <div className="pointer-events-auto max-w-2xl">
          <motion.p
            {...rise(0.15)}
            className="glass mb-7 inline-flex rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
          >
            The Sugar Bug Squad
          </motion.p>

          <motion.h1
            {...rise(0.25)}
            className="pb-1 text-[clamp(3rem,7vw,5.75rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-ink"
          >
            Sugar bugs,
            <br />
            meet the{" "}
            <em className="inline-block pb-1 leading-[1.1] font-medium text-accent">squad.</em>
          </motion.h1>

          <motion.p {...rise(0.4)} className="mt-6 max-w-[34ch] text-lg leading-relaxed text-ink-soft md:text-xl">
            That's you. Every brush, floss and rinse counts. Learn the moves that keep sugar bugs on the run.
          </motion.p>

          <motion.div {...rise(0.55)} className="mt-10">
            <a
              href="#playbook"
              className="group inline-flex items-center gap-3 rounded-full bg-ink py-2.5 pl-7 pr-2.5 text-base font-medium text-[var(--sky-low)] shadow-[0_18px_40px_-16px_rgb(0_94_110/0.55)] transition-transform duration-500 ease-fluid active:scale-[0.98] md:text-lg"
            >
              Explore the playbook
              <span className="grid size-10 place-items-center rounded-full bg-aqua text-ink transition-transform duration-500 ease-fluid group-hover:translate-x-1 group-hover:scale-105">
                <ArrowRight size={18} weight="bold" />
              </span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
