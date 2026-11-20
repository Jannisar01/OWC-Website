import { CONTACT_EMAIL } from "../config";

export default function Footer() {
  return (
    <footer className="border-t border-line px-5 py-8 text-center text-[15px] text-ink-soft">
      <p>
        <span className="font-semibold text-ink">Oral Wellness</span> ·{" "}
        <a href={`mailto:${CONTACT_EMAIL}`} className="underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
      </p>
    </footer>
  );
}
