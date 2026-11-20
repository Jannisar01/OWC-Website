import { ArrowRight } from "@phosphor-icons/react";
import { MASCOT_NAME } from "../config";
import { DraftTag, topics } from "./Learn";

export default function Hero() {
  return (
    <>
      <section className="mx-auto grid max-w-5xl items-center gap-8 px-5 pt-8 pb-12 md:grid-cols-[1.2fr_1fr] md:gap-12 md:py-20">
        <div>
          <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.15] font-semibold tracking-tight text-ink">
            Hate the dentist?
            <br />
            Here's how you avoid them.
          </h1>
          <p className="mt-5 text-lg font-medium text-ink">Want to save your children from the dentist? Do these things.</p>
          <p className="mt-3 max-w-[44ch] text-lg leading-relaxed text-ink-soft">
            Your oral health doesn't just help you. It helps the people around you too. A healthy smile is achievable, and you're part of a community working on it together.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <a href="#/learn" className="inline-flex min-h-12 items-center rounded-full bg-blue px-7 text-base font-medium text-white">
              Learn the basics
            </a>
            <a href="#/volunteer" className="inline-flex min-h-12 items-center rounded-full border border-blue px-7 text-base font-medium text-blue">
              Join the volunteers
            </a>
          </div>
        </div>

        {/* Concept art generated in ChatGPT, not the final mascot. Swap img/mascot.webp when the client's art is ready. */}
        <figure className="relative mx-auto w-full max-w-xs md:max-w-sm">
          <img
            src={`${import.meta.env.BASE_URL}img/mascot.webp`}
            width={900}
            height={900}
            alt={`${MASCOT_NAME}, a smiling superhero tooth in a teal cape holding a toothbrush, while three small fuzzy sugar bugs creep up its side`}
            className="aspect-square w-full rounded-[2rem] shadow-[0_24px_60px_-30px_rgb(15_107_133/0.45)]"
          />
          <figcaption className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-ink-soft">
            Concept art · placeholder
          </figcaption>
        </figure>
      </section>

      <section aria-labelledby="habits-title" className="border-t border-line bg-sky">
        <div className="mx-auto max-w-5xl px-5 py-12 md:py-16">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="habits-title" className="text-2xl font-semibold tracking-tight text-ink">
              Four habits that keep you out of the chair
            </h2>
            <DraftTag />
          </div>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {topics.map((t) => (
              <li key={t.title} className="rounded-2xl border border-line bg-white p-5">
                <t.icon size={28} weight="duotone" className="text-blue" aria-hidden />
                <h3 className="mt-3 font-semibold text-ink">{t.title}</h3>
                <p className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{t.teaser}</p>
              </li>
            ))}
          </ul>
          <a href="#/learn" className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full py-2 font-medium text-blue underline-offset-4 hover:underline">
            Read the four habits and try the 2-minute challenge
            <ArrowRight size={18} weight="bold" aria-hidden />
          </a>
        </div>
      </section>
    </>
  );
}
