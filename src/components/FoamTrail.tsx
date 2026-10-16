import { useEffect, useRef } from "react";

// Little toothpaste-foam bubbles that follow the mouse and pop. Built with the Web Animations API
// straight on the DOM, so moving the pointer never re-renders React. Mouse only, never on touch.
export default function FoamTrail() {
  const layer = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = layer.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let last = 0;
    let alive = 0;
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - last < 45 || alive > 26) return;
      last = now;

      const r = host.getBoundingClientRect();
      const size = 6 + Math.random() * 16;
      const b = document.createElement("span");
      b.className = "foam";
      b.style.width = b.style.height = `${size}px`;
      b.style.left = `${e.clientX - r.left - size / 2}px`;
      b.style.top = `${e.clientY - r.top - size / 2}px`;
      el.appendChild(b);
      alive++;

      const dx = (Math.random() - 0.5) * 40;
      const rise = 40 + Math.random() * 60;
      const anim = b.animate(
        [
          { transform: "translate3d(0,0,0) scale(0.2)", opacity: 0 },
          { transform: `translate3d(${dx * 0.3}px,${-rise * 0.3}px,0) scale(1)`, opacity: 0.95, offset: 0.25 },
          { transform: `translate3d(${dx}px,${-rise}px,0) scale(1.05)`, opacity: 0.8, offset: 0.85 },
          { transform: `translate3d(${dx}px,${-rise - 6}px,0) scale(1.5)`, opacity: 0 },
        ],
        { duration: 900 + Math.random() * 700, easing: "cubic-bezier(0.32, 0.72, 0, 1)" },
      );
      anim.onfinish = () => {
        b.remove();
        alive--;
      };
    };

    host.addEventListener("pointermove", onMove);
    return () => {
      host.removeEventListener("pointermove", onMove);
      el.replaceChildren();
    };
  }, []);

  return <div ref={layer} aria-hidden className="pointer-events-none absolute inset-0 z-[5] overflow-hidden" />;
}
