import { useEffect, useState } from "react";
import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { ProgressBar } from "@astryxdesign/core/ProgressBar";
import { Step, Stepper } from "@astryxdesign/core/Stepper";
import { Text } from "@astryxdesign/core/Text";
import { Bug, Clock, Gauge, Path } from "@phosphor-icons/react";
import { PageIntro } from "./form";
import { img } from "./Home";
import { Band, DraftTag, Reveal } from "./ui";

export { DraftTag };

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
    teaser: "Exposed roots? Choose a gentler, lower abrasion paste.",
    body: "Toothpastes are not all equally gritty. Some are measurably more abrasive than others. If your gums have pulled back and some of the root is showing, that surface is softer than enamel. A lower abrasion toothpaste is the kinder choice there.",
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

const TOTAL = 120;
const prompts = [
  { step: "Pattern", text: "Are you following your pattern?" },
  { step: "Surfaces", text: "Are you covering all three surfaces: outside, inside and chewing?" },
  { step: "Mindful", text: "Are you still brushing mindfully, not on autopilot?" },
];

function BrushTimer() {
  const [left, setLeft] = useState(TOTAL);
  const [running, setRunning] = useState(false);
  const done = left === 0;
  const started = running || left < TOTAL;
  const step = done ? 3 : Math.min(2, Math.floor((TOTAL - left) / 40));

  useEffect(() => {
    if (!running || done) return;
    const id = window.setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => window.clearInterval(id);
  }, [running, done]);

  // Keyboard shortcuts: Space starts or pauses, R resets. Ignored while typing in a field.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof Element && e.target.closest("input, textarea, button, a")) return;
      if (e.key === " " && !done) {
        e.preventDefault();
        setRunning((r) => !r);
      } else if (e.key.toLowerCase() === "r") {
        setRunning(false);
        setLeft(TOTAL);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [done]);

  const prompt = done ? "Two mindful minutes, done. Nice work." : started ? prompts[step].text : "Three questions will pop up as you brush.";

  return (
    <Card>
      <VStack gap={5} hAlign="center">
        <VStack gap={2} hAlign="center">
          <Heading level={2} type="display-3" justify="center">
            Brush mindfully
          </Heading>
          <Text color="secondary" justify="center">
            A two minute challenge. Grab your toothbrush and press start.
          </Text>
        </VStack>
        <Text type="display-1" hasTabularNumbers role="timer">
          {Math.floor(left / 60)}:{String(left % 60).padStart(2, "0")}
        </Text>
        <VStack width="100%" maxWidth={420}>
          <ProgressBar label="Time brushed" isLabelHidden value={TOTAL - left} max={TOTAL} />
        </VStack>
        <Stepper activeStep={started ? step : -1} label="Prompts">
          {prompts.map((p, i) => (
            <Step key={p.step} step={i} label={p.step} />
          ))}
        </Stepper>
        <Text type="large" justify="center" aria-live="polite">
          {prompt}
        </Text>
        <Text type="supporting" justify="center">
          Shortcuts: <Text type="code">Space</Text> start or pause, <Text type="code">R</Text> reset
        </Text>
        <HStack gap={3} wrap="wrap" hAlign="center">
          {!done && <Button label={running ? "Pause" : started ? "Resume" : "Start"} variant="primary" onClick={() => setRunning((r) => !r)} />}
          {started && (
            <Button
              label="Reset"
              onClick={() => {
                setRunning(false);
                setLeft(TOTAL);
              }}
            />
          )}
        </HStack>
      </VStack>
    </Card>
  );
}

export default function Learn() {
  return (
    <Band width={840}>
      <PageIntro eyebrow="For families" title="Learn the basics" lead="Four small habits that keep you out of the dentist's chair. All of them are doable." />
      <Card padding={0}>
        <AspectRatio ratio={16 / 7} fit="cover">
          <img src={img("still-life")} alt="" />
        </AspectRatio>
      </Card>
      <Reveal gap={4}>
        <Grid columns={{ minWidth: 280, max: 2 }} gap={4}>
          {topics.map((t) => (
            <Card key={t.title}>
              <VStack gap={3}>
                <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
                  <Icon icon={t.icon} size="lg" color="accent" />
                  <DraftTag />
                </HStack>
                <Heading level={2}>{t.title}</Heading>
                <Text color="secondary">{t.body}</Text>
              </VStack>
            </Card>
          ))}
        </Grid>
      </Reveal>
      <Reveal>
        <BrushTimer />
      </Reveal>
    </Band>
  );
}
