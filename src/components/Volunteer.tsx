import { useState, type FormEvent } from "react";
import { Clock, MapPin, UsersThree } from "@phosphor-icons/react";
import { CONTACT_EMAIL, FORM_ENDPOINT, MASCOT_NAME, SCHOOLS } from "../config";

// Only facts the form itself backs up; no promises about training or schedules yet.
const what = [
  { icon: Clock, title: "About 25 minutes", body: "Each classroom visit is short." },
  { icon: MapPin, title: "Pick where you help", body: "Choose a school, or no preference." },
  { icon: UsersThree, title: "Bring a friend", body: "Tell us who you'd like to volunteer alongside." },
];

const input = "mt-1.5 block w-full rounded-2xl border border-field bg-white px-4 py-3 text-base text-ink";
const label = "block text-[15px] font-medium text-ink";
const star = (
  <span aria-hidden className="text-blue">
    {" "}
    *
  </span>
);

function YesNo({ name, legend, required }: { name: string; legend: string; required?: boolean }) {
  return (
    <fieldset>
      <legend className={label}>
        {legend}
        {required && star}
      </legend>
      <div className="mt-2 flex gap-6">
        {["Yes", "No"].map((v) => (
          <label key={v} className="flex min-h-11 items-center gap-2 text-base text-ink">
            <input type="radio" name={name} value={v} required={required} className="size-5 accent-blue" />
            {v}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export default function Volunteer() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    setStatus("sending");
    try {
      if (!FORM_ENDPOINT) throw new Error("FORM_ENDPOINT is not set in src/config.ts");
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(`Form endpoint answered ${res.status}`);
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <div className="px-5 py-12 md:py-16">
      <div className="mx-auto max-w-xl">
        <h1 className="text-[clamp(1.9rem,3.6vw,2.75rem)] leading-[1.15] font-semibold tracking-tight text-ink">
          Join the volunteers
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          A classroom visit lasts about 25 minutes, and there are a lot of children to reach. Every extra pair of hands means more kids learn to brush well.
        </p>

        <img
          src={`${import.meta.env.BASE_URL}img/classroom.webp`}
          width={1200}
          height={675}
          alt=""
          className="mt-8 aspect-[16/8] w-full rounded-3xl object-cover"
        />
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {what.map((w) => (
            <li key={w.title} className="rounded-2xl bg-sky p-4">
              <w.icon size={24} weight="duotone" className="text-blue" aria-hidden />
              <p className="mt-2 font-semibold text-ink">{w.title}</p>
              <p className="mt-0.5 text-[15px] leading-snug text-ink-soft">{w.body}</p>
            </li>
          ))}
        </ul>

        {status === "sent" ? (
          <p role="status" className="border border-line bg-white mt-8 rounded-3xl p-6 text-lg text-ink">
            Thank you, {MASCOT_NAME} will be in touch.
          </p>
        ) : (
          <form onSubmit={submit} className="border border-line bg-white mt-8 grid gap-5 rounded-3xl p-6 md:p-8">
            <label className={label}>
              Name{star}
              <input name="name" required autoComplete="name" className={input} />
            </label>
            <label className={label}>
              Email{star}
              <input name="email" type="email" required autoComplete="email" className={input} />
            </label>
            <label className={label}>
              Phone
              <input name="phone" type="tel" autoComplete="tel" className={input} />
            </label>
            <YesNo name="volunteered_before" legend="Have you volunteered with the programme before?" required />
            <label className={label}>
              Preferred location or school
              <select name="location" defaultValue="No preference" className={input}>
                <option>No preference</option>
                {SCHOOLS.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <label className={label}>
              Anyone you'd like to volunteer alongside?
              <input name="volunteer_with" className={input} />
            </label>
            <YesNo name="dental_background" legend="Dental background, and comfortable presenting to a class?" />
            <label className={label}>
              Anything else
              <textarea name="notes" rows={3} className={input} />
            </label>
            {/* Formspree honeypot: bots fill it, people never see it. */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

            {status === "error" && (
              <p role="alert" className="rounded-2xl border border-alert bg-white px-4 py-3 text-[15px] text-alert">
                Sorry, that didn't send. Please try again, or email {CONTACT_EMAIL}.
              </p>
            )}
            <button
              type="submit"
              disabled={status === "sending"}
              className="min-h-12 rounded-full bg-blue px-7 py-3 text-base font-medium text-white disabled:opacity-60"
            >
              {status === "sending" ? "Sending…" : "Sign me up"}
            </button>
            <p className="text-sm text-ink-soft">
              <span aria-hidden>* </span>Name, email and the first question are required.
            </p>
          </form>
        )}

        <p className="mt-8 text-ink-soft">
          Teachers, want a classroom visit? Email{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-medium text-ink underline underline-offset-4">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
