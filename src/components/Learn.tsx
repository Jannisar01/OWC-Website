import { useEffect, useState } from "react";
import { Bug, Clock, Gauge, Path } from "@phosphor-icons/react";

// All education copy is a draft until the clinician signs it off. Remove the tag card by card as she does.
export const topics = [
  {
    title: "Brush with a pattern",
    icon: Path,
    teaser: "Same route every time, covering all three surfaces.",
    body: "Pick a route around your mouth and follow it every time, so no tooth gets skipped. Each tooth has three surfaces to cover: the outside, the inside and the chewing surface. The scrubbing itself is what does the work. It physically breaks up the bacteria, and that matters more than which toothpaste or brush you buy.",
  },
  {
    title: "Toothpaste abrasiveness",
    icon: Gauge,
    teaser: "Exposed roots? Choose a gentler, lower-abrasion paste.",
    body: "Toothpastes are not all equally gritty. Some are measurably more abrasive than others. If your gums have pulled back and some of the root is showing, that surface is softer than enamel. A lower-abrasion toothpaste is the kinder choice there.",
  },
  {
    title: "Reflux and morning sickness",
    icon: Clock,
    teaser: "Rinse first, then brush a little later.",
    body: "Stomach acid leaves your teeth a little softer for a while. Brushing straight away, especially with a whitening or abrasive toothpaste, scrubs that softened surface. Rinse your mouth first. Then brush a little later.",
  },
  {
    title: "Sugar bugs",
    icon: Bug,
    teaser: "How often you have sugar matters. Brush the bugs off.",
    body: "“Sugar bugs” are the bacteria that live in plaque. Bacteria help break down food, but they feed on sugar too, and the longer they sit on your teeth, the more harm they do. How often you have sugar matters, because every sip or snack feeds them again. Brush them off regularly and they never get the chance to settle in.",
  },
];

export function DraftTag() {
  return (
    <span className="inline-block rounded-full bg-warm px-2.5 py-0.5 text-xs font-medium text-ink">
      Draft · pending clinician review
    </span>
  );
}

const TOTAL = 120;
const prompts = [
  { step: "Pattern", text: "Are you following your pattern?" },
  { step: "Surfaces", text: "Are you covering all three surfaces: outside, inside and chewing?" },
  { step: "Mindful", text: "Are you still brushing mindfully, not on autopilot?" },
];
const R = 88;
const C = 2 * Math.PI * R;

function BrushTimer() {
  const [left, setLeft] = useState(TOTAL);
  const [running, setRunning] = useState(false);
  const done = left === 0;

  useEffect(() => {
    if (!running || done) return;
    const id = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running, done]);

  const started = running || left < TOTAL;
  const step = done ? 3 : Math.min(2, Math.floor((TOTAL - left) / 40));
  const prompt = done ? "Done. Two mindful minutes. Nice work!" : started ? prompts[step].text : "Three questions will pop up as you brush.";
  const btn = "min-h-11 rounded-full px-6 py-2.5 text-base font-medium";

  return (
    <section aria-labelledby="timer-title" className="border border-line bg-white mt-10 rounded-3xl p-6 text-center md:p-8">
      <h2 id="timer-title" className="text-2xl font-semibold text-ink">
        Brush mindfully
      </h2>
      <p className="mt-2 text-ink-soft">A two-minute challenge. Grab your toothbrush and press start.</p>
      <div className="relative mx-auto mt-6 grid size-52 place-items-center">
        <svg viewBox="0 0 200 200" className="absolute inset-0 -rotate-90" aria-hidden>
          <circle cx="100" cy="100" r={R} fill="none" strokeWidth="10" className="stroke-sky" />
          <circle
            cx="100"
            cy="100"
            r={R}
            fill="none"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * (left / TOTAL)}
            className="stroke-blue transition-[stroke-dashoffset] duration-1000 ease-linear motion-reduce:transition-none"
          />
        </svg>
        <p role="timer" className="text-5xl font-semibold tabular-nums text-ink">
          {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
        </p>
      </div>
      <ol className="mt-6 flex justify-center gap-2" aria-label="Prompts">
        {prompts.map((p, i) => {
          const state = !started ? "todo" : i < step ? "done" : i === step ? "now" : "todo";
          return (
            <li
              key={p.step}
              aria-current={state === "now" ? "step" : undefined}
              className={`rounded-full px-3 py-1 text-sm font-medium ${
                state === "now" ? "bg-blue text-white" : state === "done" ? "bg-sky text-blue" : "border border-line text-ink-soft"
              }`}
            >
              {i + 1}. {p.step}
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="mx-auto mt-4 min-h-[3.5rem] max-w-[30ch] text-lg text-ink">
        {prompt}
      </p>
      <div className="mt-4 flex flex-wrap justify-center gap-3">
        {!done && (
          <button type="button" onClick={() => setRunning((r) => !r)} className={`${btn} bg-blue text-white`}>
            {running ? "Pause" : left < TOTAL ? "Resume" : "Start"}
          </button>
        )}
        {left < TOTAL && (
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setLeft(TOTAL);
            }}
            className={`${btn} border border-field text-ink`}
          >
            Reset
          </button>
        )}
      </div>
    </section>
  );
}

export default function Learn() {
  return (
    <div className="px-5 py-12 md:py-16">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.15] font-semibold tracking-tight text-ink">
          Learn the basics
        </h1>
        <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-ink-soft">
          Four small habits that keep you out of the dentist's chair. All of them are doable.
        </p>
        <img
          src={`${import.meta.env.BASE_URL}img/still-life.webp`}
          width={1200}
          height={675}
          alt=""
          className="mt-8 aspect-[16/7] w-full rounded-3xl object-cover object-right"
        />

        <div className="mt-10 grid gap-5 sm:grid-cols-2">
          {topics.map((t) => (
            <article key={t.title} className="border border-line bg-white rounded-3xl p-6">
              <div className="flex items-center justify-between gap-3">
                <t.icon size={28} weight="duotone" className="text-blue" aria-hidden />
                <DraftTag />
              </div>
              <h2 className="mt-3 text-xl font-semibold text-ink">{t.title}</h2>
              <p className="mt-2 leading-relaxed text-ink-soft">{t.body}</p>
            </article>
          ))}
        </div>

        <BrushTimer />
      </div>
    </div>
  );
}
