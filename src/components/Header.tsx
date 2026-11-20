import { useEffect, useState } from "react";
import { Tooth } from "@phosphor-icons/react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-transparent shadow-[0_6px_24px_-12px_rgb(16_41_58/0.25)]" : "border-line"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5">
        <a href="#/" className="flex items-center gap-2 rounded-full py-2 pr-2 font-semibold text-ink">
          <Tooth size={24} weight="fill" className="text-blue" aria-hidden />
          Oral Wellness
        </a>
        <div className="flex items-center gap-1 sm:gap-3">
          <a href="#/learn" className="rounded-full px-3 py-2.5 text-[15px] text-ink hover:bg-sky">
            Learn
          </a>
          <a href="#/volunteer" className="rounded-full bg-blue px-4 py-2.5 text-[15px] font-medium text-white">
            Volunteer
          </a>
        </div>
      </nav>
    </header>
  );
}
