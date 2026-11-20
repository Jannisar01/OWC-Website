import { useEffect, useRef, useState, type ReactNode } from "react";
import { Center } from "@astryxdesign/core/Center";
import { Collapsible, CollapsibleGroup } from "@astryxdesign/core/Collapsible";
import { Heading } from "@astryxdesign/core/Heading";
import { Section } from "@astryxdesign/core/Section";
import { Text } from "@astryxdesign/core/Text";
import { Token } from "@astryxdesign/core/Token";
import { HStack, VStack } from "@astryxdesign/core/Layout";

// Shared Astryx building blocks so every page uses the same bands, headings and motion.

/** A full-width page band with a centered content column. */
export function Band({ children, muted, label, width = 1040 }: { children: ReactNode; muted?: boolean; label?: string; width?: number }) {
  return (
    <Section variant={muted ? "muted" : "transparent"} padding={0} paddingBlock={10}>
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
    <Text type="label" color="accent">
      {children}
    </Text>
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
  return <Token label={label} color="orange" size="sm" />;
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

// Large tagline whose words light up one at a time as they scroll past a trigger line.
// One scroll listener, throttled through requestAnimationFrame, writing straight to the DOM.
export function TaglineReveal({ lines }: { lines: string[] }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const words = [...(ref.current?.querySelectorAll<HTMLElement>("h2 span span") ?? [])];
    const set = (w: HTMLElement, on: boolean) => (w.dataset.on = String(on));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return words.forEach((w) => set(w, true));
    let frame = 0;
    const update = () => {
      frame = 0;
      const trigger = window.innerHeight * 0.75;
      words.forEach((w) => set(w, w.getBoundingClientRect().top < trigger));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return (
    <Band>
      <VStack ref={ref} className="tagline" maxWidth={760} paddingBlock={10}>
        <Heading level={2} type="display-1" textWrap="balance">
          {lines.map((line, i) => (
            <Text key={i} type="inherit" display="block">
              {line.split(" ").map((w, j) => (
                <Text key={j} type="inherit">
                  {w}{" "}
                </Text>
              ))}
            </Text>
          ))}
        </Heading>
      </VStack>
    </Band>
  );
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
