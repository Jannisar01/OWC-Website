import { useEffect, useRef, useState } from "react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Text } from "@astryxdesign/core/Text";
import { Pause, Play } from "@phosphor-icons/react";

// Hero "film": the three program photos crossfade with a slow push in, like a launch film
// but built in code. It pauses with the button, when scrolled off screen or when the tab is hidden,
// and stays on the first still for people who ask for reduced motion.

const SLIDES = [
  { name: "hands-brushing-at-sink", alt: "Adult hands at a running sink, one holding a teal toothbrush with a pea sized dot of toothpaste" },
  { name: "toothbrush-cups-classroom-sink", alt: "Six children's toothbrushes in white and teal cups on a classroom sink counter" },
  { name: "free-dental-kit-flat-lay", alt: "A free dental kit seen from above: a teal toothbrush, a toothpaste tube, floss, a sand timer and a picture card" },
];
const STEP_MS = 5000;

export default function HeroMotion() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const [reduced, setReduced] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting));
    io.observe(el);
    const onVis = () => setVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible || reduced) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), STEP_MS);
    return () => window.clearInterval(id);
  }, [playing, visible, reduced]);

  const set = (name: string, ext: string) => [640, 1024, 1600].map((w) => `/img/${name}-${w}.${ext} ${w}w`).join(", ");

  return (
    <VStack gap={2}>
      <Card padding={0} width="100%">
        <AspectRatio ratio={16 / 9}>
          <VStack ref={ref} className="hero-motion" aria-roledescription="slideshow" aria-label="Program photos">
            {SLIDES.map((s, i) => (
              <picture key={s.name} data-on={i === index} aria-hidden={i !== index}>
                <source type="image/avif" srcSet={set(s.name, "avif")} sizes="100vw" />
                <img
                  src={`/img/${s.name}-1024.webp`}
                  srcSet={set(s.name, "webp")}
                  sizes="100vw"
                  width={1600}
                  height={900}
                  alt={s.alt}
                  loading={i === 0 ? "eager" : "lazy"}
                  fetchPriority={i === 0 ? "high" : "auto"}
                  decoding="async"
                />
              </picture>
            ))}
          </VStack>
        </AspectRatio>
      </Card>
      <HStack gap={2} hAlign="between" vAlign="center">
        <Text type="supporting">AI generated illustrations</Text>
        {!reduced && (
          <Button
            label={playing ? "Pause slideshow" : "Play slideshow"}
            isIconOnly
            variant="ghost"
            size="sm"
            icon={<Icon icon={playing ? Pause : Play} />}
            onClick={() => setPlaying((p) => !p)}
          />
        )}
      </HStack>
    </VStack>
  );
}
