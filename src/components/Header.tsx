import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Tooth } from "@phosphor-icons/react";

// These pages come later; the anchors are placeholders until they exist.
const links = [
  { label: "Playbook", href: "#playbook" },
  { label: "Common problems", href: "#problems" },
  { label: "For families", href: "#families" },
  { label: "About", href: "#about" },
];

const ease = [0.32, 0.72, 0, 1] as const;

export default function Header() {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 md:pt-5">
      <motion.nav
        aria-label="Main"
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, ease }}
        className="glass relative z-10 mx-auto flex h-16 max-w-6xl items-center justify-between rounded-full pl-3 pr-2"
      >
        <a href="#" className="flex items-center gap-2.5 rounded-full pr-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent">
          <span className="bubble relative! grid size-10 place-items-center">
            <Tooth size={20} weight="fill" className="relative z-10 text-accent" />
          </span>
          <span className="font-display text-[15px] leading-tight tracking-tight text-ink [font-stretch:112%]">
            <span className="font-semibold">Oral Wellness</span> <span className="font-light">Clinic</span>
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex" onPointerLeave={() => setHovered(null)}>
          {links.map((l) => (
            <li key={l.href} className="relative">
              {hovered === l.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-white/60 shadow-[inset_0_1px_0_rgb(255_255_255/0.9),0_6px_16px_-8px_rgb(16_78_64/0.3)] dark:bg-white/10"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <a
                href={l.href}
                onPointerEnter={() => setHovered(l.href)}
                onFocus={() => setHovered(l.href)}
                className="relative block rounded-full px-4 py-2 text-[15px] text-ink-soft transition-colors duration-500 ease-fluid hover:text-ink"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="#visit"
            className="group hidden items-center gap-2 rounded-full bg-ink py-2 pl-5 pr-2 text-[15px] font-medium text-[var(--sky-low)] transition-transform duration-500 ease-fluid active:scale-[0.98] sm:flex"
          >
            Book a visit
            <span className="grid size-8 place-items-center rounded-full bg-white/15 transition-transform duration-500 ease-fluid group-hover:-translate-y-px group-hover:translate-x-0.5">
              <ArrowUpRight size={15} weight="bold" />
            </span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="relative grid size-11 place-items-center rounded-full bg-white/40 lg:hidden dark:bg-white/10"
          >
            <span className={`absolute h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-500 ease-fluid ${open ? "rotate-45" : "-translate-y-[4px]"}`} />
            <span className={`absolute h-[1.5px] w-5 rounded-full bg-ink transition-transform duration-500 ease-fluid ${open ? "-rotate-45" : "translate-y-[4px]"}`} />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease }}
            className="fixed inset-0 bg-[var(--sky-low)]/80 px-6 pt-32 backdrop-blur-3xl lg:hidden"
          >
            <ul className="flex flex-col gap-2">
              {[...links, { label: "Book a visit", href: "#visit" }].map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{ duration: 0.7, ease, delay: reduce ? 0 : 0.06 * i + 0.05 }}
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-4xl font-medium tracking-tight text-ink">
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
