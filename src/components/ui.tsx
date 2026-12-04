import { useEffect, useRef, useState, type ReactNode } from "react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Card } from "@astryxdesign/core/Card";
import { Center } from "@astryxdesign/core/Center";
import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { Heading } from "@astryxdesign/core/Heading";
import { Section } from "@astryxdesign/core/Section";
import { Text } from "@astryxdesign/core/Text";
import { Token } from "@astryxdesign/core/Token";
import { HStack, VStack } from "@astryxdesign/core/Layout";

// Shared Astryx building blocks so every page uses the same bands, headings and motion.

/** A full-width page band with a centered content column. */
export function Band({ children, muted, label, width = 1040, className }: { children: ReactNode; muted?: boolean; label?: string; width?: number; className?: string }) {
  return (
    <Section variant={muted ? "muted" : "transparent"} padding={0} paddingBlock={10} className={className}>
      <Center axis="horizontal">
        <VStack as="section" aria-label={label} width="100%" maxWidth={width} paddingInline={4} gap={8}>
          {children}
        </VStack>
      </Center>
    </Section>
  );
}

export function Eyebrow({ children }: { children: string }) {
  return (
    <VStack className="mono-label">
      <Text type="inherit">{children}</Text>
    </VStack>
  );
}

export function SectionHead({ eyebrow, title, lead, aside }: { eyebrow?: string; title: string; lead?: string; aside?: ReactNode }) {
  return (
    <HStack gap={4} wrap="wrap" hAlign="between" vAlign="end">
      <VStack gap={2} maxWidth={680}>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading level={2} type="display-3" textWrap="balance">
          {title}
        </Heading>
        {lead && (
          <Text type="large" weight="normal" color="secondary" textWrap="pretty">
            {lead}
          </Text>
        )}
      </VStack>
      {aside}
    </HStack>
  );
}

/** Marks copy or figures still waiting on the clinician's sign-off. */
export function DraftTag({ label = "Draft · pending clinician review" }: { label?: string }) {
  return <Token label={label} size="sm" />;
}

// Fades a block up into place the first time it enters the viewport. IntersectionObserver, never a scroll listener.
export function Reveal({ children, gap = 8 }: { children: ReactNode; gap?: 0 | 4 | 6 | 8 }) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setShown(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      // The huge top margin counts anything already scrolled past as seen, so a jump past a block never leaves it hidden.
      { rootMargin: "100000px 0px -10% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <VStack ref={ref} gap={gap} className="reveal" data-shown={shown}>
      {children}
    </VStack>
  );
}

// Words that light up one at a time as they scroll past a trigger line, flashing the accent purple as they arrive.
// Drop it inside any Heading. Words stay fully visible until this runs, so prerendered pages read fine.
export function LitText({ text }: { text: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const words = [...(ref.current?.children ?? [])] as HTMLElement[];
    const set = (w: HTMLElement, on: boolean) => (w.dataset.on = String(on));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return words.forEach((w) => set(w, true));
    return onScrollFrame(() => {
      const trigger = window.innerHeight * 0.8;
      words.forEach((w) => set(w, w.getBoundingClientRect().top < trigger));
    });
  }, []);
  return (
    <Text ref={ref} type="inherit" display="block" className="lit">
      {text.split(" ").map((w, j) => (
        <Text key={j} type="inherit">
          {w}{" "}
        </Text>
      ))}
    </Text>
  );
}

export function ScrollWords({ lines, type = "display-1" }: { lines: string[]; type?: "display-1" | "display-2" }) {
  return (
    <VStack maxWidth={760}>
      <Heading level={2} type={type} textWrap="balance">
        {lines.map((line) => (
          <LitText key={line} text={line} />
        ))}
      </Heading>
    </VStack>
  );
}

// A curvy line that draws down beside a list as you scroll, like a path through the steps. The items
// sit at staggered indents (see .scroll-line in index.css), and the curve is rebuilt from the real
// layout: it passes through each item's dot and swings out between them, each swing a little
// different. Each dot fills when the line reaches it.
const LINE_X = 24; // where the line starts, px from the left edge
const DOT_X = 32; // dot centre, px left of each item's content edge (matches .scroll-line dot CSS)
const DOT_Y = 41; // dot centre below each item's top, px (matches .scroll-line dot CSS)
const SWINGS = [14, -18, 10, -16, 16, -12]; // kept under the 32px gutter so wobbles stay off the text

export function ScrollLine({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [shape, setShape] = useState({ d: "", h: 0, w: 0 });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const items = [...el.children].filter((c) => c.tagName !== "svg") as HTMLElement[];
    const build = () => {
      // Beside each item the line only wobbles in its own gutter; it moves sideways to the next
      // item's indent in the gap between items, so it never crosses any text.
      let [px, py] = [LINE_X, 0];
      let d = `M ${px} ${py}`;
      const to = (x: number, y: number, swing = 0) => {
        const third = (y - py) / 3;
        d += ` C ${px + swing} ${py + third}, ${x + swing} ${y - third}, ${x} ${y}`;
        [px, py] = [x, y];
      };
      items.forEach((s, i) => {
        const x = s.offsetLeft - DOT_X;
        to(x, s.offsetTop + DOT_Y);
        to(x, s.offsetTop + s.offsetHeight - parseFloat(getComputedStyle(s).paddingBottom), SWINGS[i % SWINGS.length]);
      });
      to(px, el.offsetHeight);
      setShape({ d, h: el.offsetHeight, w: el.offsetWidth });
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);
    const off = onScrollFrame(() => {
      const r = el.getBoundingClientRect();
      const reach = window.innerHeight * 0.6 - r.top; // how far down the line has drawn, in px
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, reach / r.height))));
      items.forEach((s) => (s.dataset.passed = String(reach > s.offsetTop + DOT_Y)));
    });
    return () => {
      ro.disconnect();
      off();
    };
  }, []);
  return (
    <VStack ref={ref} gap={0} className="scroll-line">
      <svg className="scroll-line-svg" width={shape.w} height={shape.h} aria-hidden="true">
        <path d={shape.d} className="scroll-line-track" />
        <path d={shape.d} className="scroll-line-fill" pathLength={1} />
      </svg>
      {children}
    </VStack>
  );
}

export function TaglineReveal({ lines }: { lines: string[] }) {
  return (
    <Band>
      <VStack paddingBlock={10}>
        <ScrollWords lines={lines} />
      </VStack>
    </Band>
  );
}

/** Runs fn now and on every scroll or resize, at most once a frame. Returns the cleanup. */
export function onScrollFrame(fn: () => void) {
  let frame = 0;
  const run = () => {
    frame = 0;
    fn();
  };
  const onScroll = () => {
    if (!frame) frame = requestAnimationFrame(run);
  };
  run();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <CollapsibleGroup type="single" hasDividers>
      {items.map((f) => (
        <Collapsible
          key={f.q}
          value={f.q}
          trigger={
            <Text type="body" weight="semibold">
              {f.q}
            </Text>
          }
        >
          <Text type="body" color="secondary" as="p">
            {f.a}
          </Text>
        </Collapsible>
      ))}
    </CollapsibleGroup>
  );
}

// A generated photo in three widths, AVIF first with WebP fallback, sized to avoid layout shift.
// Every one carries a visible label: these are illustrative AI images, not photos of the program.
export function Photo({ name, alt, ratio = 3 / 2, priority }: { name: string; alt: string; ratio?: number; priority?: boolean }) {
  const set = (ext: string) => [640, 1024, 1600].map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(", ");
  const sizes = "(min-width: 1040px) 520px, 100vw";
  return (
    <VStack gap={2}>
      <Card padding={0} width="100%" className="photo-hover">
        <AspectRatio ratio={ratio} fit="cover">
          <picture>
            <source type="image/avif" srcSet={set("avif")} sizes={sizes} />
            <img
              src={`/img/${name}-1024.webp`}
              srcSet={set("webp")}
              sizes={sizes}
              width={1024}
              height={Math.round(1024 / ratio)}
              alt={alt}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : "auto"}
              decoding="async"
            />
          </picture>
        </AspectRatio>
      </Card>
      <Text type="supporting">AI generated illustration</Text>
    </VStack>
  );
}
