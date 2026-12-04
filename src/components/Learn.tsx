import { useEffect, useState } from "react";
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
import { MouthQuarters, SugarChain, ToothpasteAmount } from "./diagrams";
import { PageIntro } from "./form";
import { Band, DraftTag, LitText, Reveal, ScrollLine } from "./ui";
import ScrollBanner from "./ScrollBanner";

export { DraftTag };

// All education copy is a draft until the clinician signs it off. Remove the tag card by card as she does.
export const topics = [
  {
    title: "Brush with a pattern",
    icon: Path,
    teaser: "Same route every time, covering all three surfaces.",
    body: "Follow the same route every time so no tooth gets skipped, and cover all three surfaces. The scrubbing breaks up the bacteria, and that matters more than which brush you buy.",
  },
  {
    title: "Toothpaste abrasiveness",
    icon: Gauge,
    teaser: "Exposed roots? Choose a gentler, lower abrasion paste.",
    body: "Some toothpastes are grittier than others. If your gums have pulled back and a root is showing, choose a lower abrasion paste: roots are softer than enamel.",
  },
  {
    title: "Reflux and morning sickness",
    icon: Clock,
    teaser: "Rinse with water, then wait about an hour to brush.",
    body: "Stomach acid softens enamel for a while. Rinse with water first, then wait about an hour before brushing, especially with a whitening or gritty paste.",
  },
  {
    title: "Sugar bugs",
    icon: Bug,
    teaser: "How often you have sugar matters. Brush the bugs off.",
    body: "Plaque bacteria feed on sugar and make acid. Every sip or snack feeds them again, so how often you have sugar matters. Brush them off twice a day.",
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
        <VStack width="100%" maxWidth={320}>
          {/* Each quarter of the mouth lights up for its 30 seconds. */}
          <MouthQuarters active={started && !done ? Math.min(3, Math.floor((TOTAL - left) / 30)) : undefined} />
        </VStack>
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
    <>
      <Band>
        <PageIntro
          eyebrow="For families"
          title="Learn the basics"
          lead="Four small habits that keep you out of the dentist's chair. All of them are doable."
          actions={
            <>
              <Button label="Try the timer" variant="primary" size="lg" href="#timer" />
              <Button label="Book a free visit" size="lg" href="/schools" />
            </>
          }
        />
      </Band>

      <ScrollBanner phrases={topics.map((t) => t.title)} />

      {/* The four habits as a path: a line draws down beside them as you read. */}
      <Band width={760}>
        <ScrollLine>
          {topics.map((t) => (
            <Reveal key={t.title} gap={0}>
              <VStack gap={3}>
                <HStack gap={3} hAlign="between" vAlign="center" wrap="wrap">
                  <Icon icon={t.icon} size="lg" color="accent" />
                  <DraftTag />
                </HStack>
                <Heading level={2}>
                  <LitText text={t.title} />
                </Heading>
                <Text color="secondary">{t.body}</Text>
              </VStack>
            </Reveal>
          ))}
        </ScrollLine>
      </Band>
      <Band>
        <Reveal gap={4}>
          <Grid columns={{ minWidth: 260, max: 2 }} gap={4}>
            <Card variant="muted">
              <VStack gap={3}>
                <Heading level={2}>Why sugar matters</Heading>
                <SugarChain />
              </VStack>
            </Card>
            <Card variant="muted">
              <VStack gap={3}>
                <Heading level={2}>How much toothpaste</Heading>
                <ToothpasteAmount />
              </VStack>
            </Card>
          </Grid>
        </Reveal>
      </Band>
      <Band muted width={840}>
        <VStack id="timer">
          <Reveal>
            <BrushTimer />
          </Reveal>
        </VStack>
      </Band>
    </>
  );
}
