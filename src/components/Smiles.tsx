import type { ReactNode } from "react";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { Token } from "@astryxdesign/core/Token";
import { ArrowRight, Balloon, Bug, Drop, Gift } from "@phosphor-icons/react";
import { BrushAngle, MouthQuarters, ToothSurfaces, VisitTimeline } from "./diagrams";
import { Band, DraftTag, Eyebrow, Faq, LitText, Photo, Reveal, TaglineReveal } from "./ui";
import ScrollBanner from "./ScrollBanner";

// Content from the Green County Smiles notebook, cut to the research word budget and carried by diagrams.
// Kept free of personal names and contact details on purpose.

const PRIMARY = { href: "/schools", label: "Book a free visit" };

const visit = [
  { icon: Drop, title: "Sink coaching", body: "Groups of four or five brush for two full minutes." },
  { icon: Balloon, title: "Flossing game", body: "Classmates use yarn to floss a balloon \"plaque\" out." },
  { icon: Bug, title: "Sugar bugs", body: "Bacteria feed on sugar and make acid. Brushing clears them." },
  { icon: Gift, title: "A kit to take home", body: "Brush, toothpaste, floss and a picture guide." },
];

const stats = [
  { n: "1", label: "dentist taking Medicaid in Green County, 2022" },
  { n: "24", label: "in neighboring Rock County" },
  { n: "8", label: "school communities reached" },
  { n: "~1,000", label: "children reached with kits" },
];

const faq = [
  { q: "What does it cost?", a: "Nothing. Lessons, supplies and every child's kit are free for schools and families." },
  { q: "What does our school provide?", a: "Twenty minutes of class time, sinks in the room or a hallway restroom, and the teacher present." },
  { q: "Which grades?", a: "Kindergarten to second grade, plus early childhood centers and Head Start." },
  { q: "When are the 2027 visits?", a: "Fridays in February: the 5th, 12th, 19th and 26th, mornings or afternoons." },
  { q: "Do volunteers need dental training?", a: "No. Models, supplies and a one minute script are provided." },
  { q: "Is anything in Spanish?", a: "Yes. Brush cards, an adult guide and song verses are translated." },
];

// Home's section heading: eyebrow over a display-2 title, left aligned.
function Head({ eyebrow, title, lead, aside }: { eyebrow: string; title: string; lead?: string; aside?: ReactNode }) {
  return (
    <HStack gap={4} wrap="wrap" hAlign="between" vAlign="end">
      <VStack gap={3} maxWidth={680}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading level={2} type="display-2" textWrap="balance">
          <LitText text={title} />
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

function PrimaryCta({ inverse }: { inverse?: boolean }) {
  return <Button label={PRIMARY.label} variant={inverse ? "secondary" : "primary"} size="lg" href={PRIMARY.href} endContent={<Icon icon={ArrowRight} size="sm" />} />;
}

export default function Smiles() {
  return (
    <>
      <Band>
        <VStack gap={10}>
          <VStack gap={6} hAlign="center">
            <VStack gap={3} hAlign="center" maxWidth={720}>
              <Eyebrow>Our flagship program</Eyebrow>
              <Heading level={1} type="display-1" justify="center" textWrap="balance">
                <LitText text="Brushing at school, as normal as handwashing." />
              </Heading>
              <Text type="large" weight="normal" color="secondary" justify="center" textWrap="pretty">
                Green County Smiles brings free, twenty minute brushing lessons to young students across Green County, Wisconsin.
              </Text>
            </VStack>
            <HStack gap={3} wrap="wrap" hAlign="center">
              <PrimaryCta />
              <Button label="Join the volunteers" size="lg" href="/volunteer" />
            </HStack>
          </VStack>
          <Photo name="toothbrush-cups-classroom-sink" alt="Six children's toothbrushes in white and teal cups on a classroom sink counter" ratio={16 / 9} priority />
        </VStack>
      </Band>

      <ScrollBanner phrases={["Twenty minutes a classroom", "A free brush kit for every child", "Fridays in February", "Kindergarten to second grade"]} />

      <Band muted>
        <Reveal>
          <Head eyebrow="Inside a visit" title="Twenty minutes, four parts" />
          <Card>
            <VisitTimeline />
          </Card>
          <Grid columns={{ minWidth: 220, max: 4 }} gap={4}>
            {visit.map((v) => (
              <VStack key={v.title} gap={2}>
                <Icon icon={v.icon} size="lg" color="accent" />
                <Heading level={3}>{v.title}</Heading>
                <Text color="secondary">{v.body}</Text>
              </VStack>
            ))}
          </Grid>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <Head eyebrow="What we teach" title="The brush, in three pictures" aside={<DraftTag />} />
          <Grid columns={{ minWidth: 240, max: 3 }} gap={4}>
            {[
              { title: "Two minutes, four quarters", D: MouthQuarters },
              { title: "Every surface", D: ToothSurfaces },
              { title: "Angle toward the gums", D: BrushAngle },
            ].map(({ title, D }) => (
              <Card key={title}>
                <VStack gap={3}>
                  <D />
                  <Heading level={3}>{title}</Heading>
                </VStack>
              </Card>
            ))}
          </Grid>
          <Text color="secondary">Then spit, don't rinse, so the fluoride keeps working.</Text>
        </Reveal>
      </Band>

      <TaglineReveal lines={["Kids learn it at school.", "Then they teach it at home."]} />

      <Band muted>
        <Reveal>
          <Head eyebrow="Why it matters here" title="Few dentists, so we start at school" aside={<DraftTag label="Draft · figures to confirm" />} />
          <Grid columns={{ minWidth: 150, max: 4 }} gap={4}>
            {stats.map((s) => (
              <VStack key={s.label} gap={1}>
                <Text type="display-2" color="accent">
                  {s.n}
                </Text>
                <Text color="secondary">{s.label}</Text>
              </VStack>
            ))}
          </Grid>
          <Text type="supporting">Dentist figures: Wisconsin Department of Health Services, 2022.</Text>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <Grid columns={{ minWidth: 280, max: 2 }} gap={8} align="center">
            <Photo name="free-dental-kit-flat-lay" alt="A free dental kit seen from above: a teal toothbrush, a toothpaste tube, floss, a sand timer and a picture card" />
            <VStack gap={4}>
              <Head eyebrow="Who it's for" title="Kindergarten to second grade" lead="Plus early childhood centers and Head Start, across Green County." />
              <HStack gap={2} wrap="wrap">
                {["Juda", "New Glarus", "Albany", "Monticello", "Black Hawk", "Argyle", "Brodhead", "Pecatonica", "Monroe"].map((s) => (
                  <Token key={s} label={s} />
                ))}
              </HStack>
            </VStack>
          </Grid>
        </Reveal>
      </Band>

      <Band width={760} muted>
        <Reveal gap={6}>
          <Head eyebrow="Questions" title="Quick answers" />
          <Faq items={faq} />
        </Reveal>
      </Band>

      <Band>
        <Reveal gap={6}>
          <VStack gap={6} hAlign="center">
            <Heading level={2} type="display-2" justify="center" textWrap="balance">
              Book a February 2027 Friday
            </Heading>
            <PrimaryCta />
            <Link href="/volunteer" isStandalone>
              Or volunteer with us
            </Link>
          </VStack>
        </Reveal>
      </Band>
    </>
  );
}
