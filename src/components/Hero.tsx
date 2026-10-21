import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowClockwise, ArrowRight, Pause, Play } from "@phosphor-icons/react";
import FoamTrail from "./FoamTrail";
import MagneticLink from "./MagneticLink";

const ease = [0.32, 0.72, 0, 1] as const;

// Timeline of public/video/hero.mp4 (9.5s). The foam blast from the source (4.9s to 5.8s)
// was re-encoded at 0.35x, so it runs from 4.9s to about 7.5s. The copy lands inside it.
const beats = { headline: 0.4, body: 4.9, cta: 5.6 };
// If the video is slow to load or can't play, never hold the copy back longer than this.
const fallbackMs = 6500;

type Stage = 0 | 1 | 2 | 3;
type Playback = "playing" | "paused" | "ended";

export default function Hero() {
  const reduce = useReducedMotion();
  const video = useRef<HTMLVideoElement>(null);
  const [stage, setStage] = useState<Stage>(reduce ? 3 : 0);
  const [playback, setPlayback] = useState<Playback>("playing");

  useEffect(() => {
    if (reduce) {
      setStage(3);
      return;
    }
    const v = video.current;
    const reveal = (s: Stage) => setStage((cur) => (s > cur ? s : cur));
    const onTime = () => {
      if (!v) return;
      const t = v.currentTime;
      if (t >= beats.cta) reveal(3);
      else if (t >= beats.body) reveal(2);
      else if (t >= beats.headline) reveal(1);
    };
    v?.addEventListener("timeupdate", onTime);
    const headline = window.setTimeout(() => reveal(1), 900);
    const all = window.setTimeout(() => reveal(3), fallbackMs);
    return () => {
      v?.removeEventListener("timeupdate", onTime);
      window.clearTimeout(headline);
      window.clearTimeout(all);
    };
  }, [reduce]);

  const toggle = () => {
    const v = video.current;
    if (!v) return;
    if (playback === "playing") {
      v.pause();
      setPlayback("paused");
    } else {
      if (playback === "ended") v.currentTime = 0;
      void v.play();
      setPlayback("playing");
    }
  };

  const show = (at: Stage) => ({
    initial: reduce ? false : { y: 28, opacity: 0, filter: "blur(10px)" },
    animate: stage >= at ? { y: 0, opacity: 1, filter: "blur(0px)" } : undefined,
    transition: { duration: 1.1, ease },
  });

  return (
    <section className="hero-sky relative isolate flex min-h-[100dvh] items-center overflow-hidden">
      {reduce ? (
        <img src="/video/hero-poster.jpg" alt="" className="hero-media absolute inset-0 size-full object-cover" />
      ) : (
        <video
          ref={video}
          src="/video/hero.mp4"
          poster="/video/hero-poster.jpg"
          autoPlay
          muted
          playsInline
          preload="auto"
          aria-hidden
          onEnded={() => setPlayback("ended")}
          className="hero-media absolute inset-0 size-full object-cover"
        />
      )}

      <div aria-hidden className="hero-veil" />
      <div aria-hidden className="fog-mask">
        <div className="fog fog-c" />
        <div className="fog fog-b" />
        <div className="fog fog-a" />
      </div>
      <div aria-hidden className="fog-floor" />
      <FoamTrail />

      <div className="hero-copy relative mx-auto w-full max-w-6xl px-6 pt-24 pb-28 md:px-8 md:pb-24">
        <div className="max-w-2xl">
          <motion.p
            {...show(1)}
            className="glass relative mb-7 inline-flex rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.22em] text-accent"
          >
            The Sugar Bug Squad
          </motion.p>

          <motion.h1
            {...show(1)}
            transition={{ duration: 1.1, ease, delay: 0.12 }}
            className="pb-1 font-display text-[clamp(2.2rem,5.6vw,4.75rem)] leading-[1.05] font-extrabold tracking-[-0.02em] text-ink [font-stretch:125%]"
          >
            Sugar bugs,
            <br />
            meet the{" "}
            <span className="rounded-[0.18em] bg-lemon px-[0.12em] text-[#10302b]">squad.</span>
          </motion.h1>

          <motion.p {...show(2)} className="mt-6 max-w-[34ch] text-lg leading-relaxed text-ink-soft md:text-xl">
            That's you. Every brush, floss and rinse counts. Learn the moves that keep sugar bugs on the run.
          </motion.p>

          <motion.div {...show(3)} className="mt-10">
            <MagneticLink
              href="#playbook"
              className="group inline-flex items-center gap-3 whitespace-nowrap rounded-full bg-ink py-2.5 pl-7 pr-2.5 text-base font-medium text-[var(--sky-low)] shadow-[0_18px_40px_-16px_rgb(16_78_64/0.5)] md:text-lg"
            >
              Explore the playbook
              <span className="grid size-10 place-items-center rounded-full bg-lemon text-[#10302b] transition-transform duration-500 ease-fluid group-hover:translate-x-1 group-hover:scale-105">
                <ArrowRight size={18} weight="bold" />
              </span>
            </MagneticLink>
          </motion.div>
        </div>
      </div>

      {!reduce && (
        <button
          type="button"
          onClick={toggle}
          aria-label={playback === "playing" ? "Pause video" : playback === "ended" ? "Watch again" : "Play video"}
          className="glass absolute right-4 bottom-4 z-10 flex h-11 whitespace-nowrap items-center justify-center gap-2 rounded-full min-w-11 px-3 md:px-4 text-sm font-medium text-ink transition-transform duration-500 ease-fluid active:scale-[0.97] md:right-8 md:bottom-8"
        >
          {playback === "playing" ? <Pause size={16} weight="fill" /> : playback === "ended" ? <ArrowClockwise size={16} weight="bold" /> : <Play size={16} weight="fill" />}
          <span className={playback === "ended" ? "" : "sr-only"}>Watch again</span>
        </button>
      )}
    </section>
  );
}
