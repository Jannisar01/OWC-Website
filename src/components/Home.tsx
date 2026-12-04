import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { VisitTimeline } from "./diagrams";
import ScrollBanner from "./ScrollBanner";
import CountyMap from "./CountyMap";
import SmilesHighlight from "./SmilesHighlight";
import WhyItMatters from "./WhyItMatters";
import { Band, DraftTag, Eyebrow, LitText, Reveal, TaglineReveal } from "./ui";

// Layout follows the OpenWorks page the client pointed to: centered hero over one wide image,
// "reach every community" with a numbered map, then one block per audience (do / get / who),
// built from Astryx's centered-hero template. No invented stories: the notebook has none yet.

export const img = (name: string) => `/img/${name}.webp`;

const audiences = [
  {
    eyebrow: "Volunteers",
    title: "Help kids learn to brush",
    lead: "Give a Friday morning or afternoon in February. We bring everything, you bring the energy.",
    lists: [
      { title: "What you'll do", items: ["Coach four or five students at the sink", "Lead the one minute lesson with a giant tooth", "Run the flossing game and hand out kits"] },
      { title: "What you'll get", items: ["Tooth models, supplies and a short script", "A classroom teacher beside you", "Your pick of schools and shifts"] },
    ],
    who: "Anyone free on a weekday. No dental background needed, and older students can join as mentors.",
    cta: { label: "Join the volunteers", href: "/volunteer" },
  },
  {
    eyebrow: "Schools",
    title: "Bring a visit to your classroom",
    lead: "A free 20 minute lesson for young students. No cost and no teacher prep.",
    lists: [
      { title: "What happens", items: ["Pick one kickoff visit or all four Fridays", "Four volunteers run the lesson at your sinks", "Every child goes home with a brush kit"] },
      { title: "What your school gets", items: ["Lesson plans and supplies at no cost", "Four students to each volunteer at the sink", "Spanish materials on request"] },
    ],
    who: "Kindergarten to second grade, early childhood centers and Head Start programs in Green County.",
    cta: { label: "Register your school", href: "/schools" },
  },
];

function Checklist({ title, items }: { title: string; items: string[] }) {
  return (
    <VStack gap={3}>
      <Heading level={3}>{title}</Heading>
      {items.map((i) => (
        <Text key={i} color="secondary">
          {i}
        </Text>
      ))}
    </VStack>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero: two halves, the words and actions on the left so the main action sits high on the
          screen, Dr. Alison large on the right. On phones the words come first. */}
      <VStack className="hero-band">
      <Band width={1200}>
        <Grid columns={{ minWidth: 340, max: 2 }} gap={8} align="center" minHeight="calc(100dvh - 8rem)">
          <VStack gap={5} hAlign="start">
            <Heading level={1} type="display-1" textWrap="balance" className="hero-title">
              Oral Wellness Clinic
            </Heading>
            <VStack maxWidth={460}>
              <Text type="large" weight="normal" color="secondary" textWrap="pretty">
                Helping Green County kids and families build healthy smiles, through school programs, volunteers and simple everyday habits.
              </Text>
            </VStack>
            <HStack gap={5} vAlign="center" wrap="wrap">
              <Button label="Request a session" variant="primary" size="lg" href="/schools" />
              <Link href="/volunteer" isStandalone>
                Or sign up to volunteer
              </Link>
            </HStack>
          </VStack>
          {/* Transparent background, so she sits on any page colour, in front of the ribbon. */}
          <picture className="hero-art">
            <img
              src="/img/alison-cape-900.webp"
              srcSet="/img/alison-cape-500.webp 500w, /img/alison-cape-900.webp 900w"
              sizes="(min-width: 900px) 520px, 80vw"
              width={900}
              height={1350}
              alt="Cartoon of Dr. Alison seen from behind, in a white coat, purple scrubs and a purple cape with a tooth logo, hands on her hips"
              fetchPriority="high"
            />
          </picture>
        </Grid>
      </Band>
      {/* The ribbon comes in from the right, behind Dr. Alison, and falls away to the left below the hero (see .hero-band in index.css). */}
      <ScrollBanner hero phrases={["Healthy smiles start at school", "Brush twice a day", "Spit, don't rinse", "Free for every classroom"]} />
      </VStack>

      <WhyItMatters />

      <SmilesHighlight />

      {/* Where we visit: headline on top, the real county map in the middle, subtitle and actions under it. */}
      <Band>
        <Reveal>
          <VStack gap={8} hAlign="center">
            <VStack gap={3} hAlign="center" maxWidth={720}>
              <Eyebrow>Where we visit</Eyebrow>
              <Heading level={2} type="display-2" justify="center" textWrap="balance">
                <LitText text="Help us reach every classroom in Green County" />
              </Heading>
            </VStack>
            <CountyMap />
            <VStack gap={2} hAlign="center" maxWidth={640}>
              <Text type="large" weight="normal" color="secondary" justify="center" textWrap="pretty">
                In 2022, Green County had one dentist taking Medicaid. So we take the basics to school, where every child can learn them.
              </Text>
              <Text type="supporting" justify="center">
                Source: Wisconsin Department of Health Services, 2022.
              </Text>
            </VStack>
            <HStack gap={3} wrap="wrap" hAlign="center">
              <Button label="Register your class" variant="primary" size="lg" href="/schools" />
              <Button label="Sign up to volunteer" size="lg" href="/volunteer" />
            </HStack>
          </VStack>
        </Reveal>
      </Band>

      {audiences.map((a) => (
        <Band key={a.title} muted>
          <Reveal>
            <Grid columns={{ minWidth: 300, max: 2 }} gap={10}>
              <VStack gap={3}>
                <Eyebrow>{a.eyebrow}</Eyebrow>
                <Heading level={2} type="display-2" textWrap="balance">
                  <LitText text={a.title} />
                </Heading>
                <Text type="large" weight="normal" color="secondary">
                  {a.lead}
                </Text>
              </VStack>
              <VStack gap={6}>
                <Grid columns={{ minWidth: 200, max: 2 }} gap={6}>
                  {a.lists.map((l) => (
                    <Checklist key={l.title} {...l} />
                  ))}
                </Grid>
                <Divider />
                <VStack gap={2}>
                  <Heading level={3}>Who can join</Heading>
                  <Text color="secondary">{a.who}</Text>
                </VStack>
                <HStack>
                  <Button label={a.cta.label} variant="primary" href={a.cta.href} />
                </HStack>
              </VStack>
            </Grid>
          </Reveal>
        </Band>
      ))}

      <Band>
        <Reveal>
          <VStack gap={3} maxWidth={680}>
            <Eyebrow>Inside a visit</Eyebrow>
            <Heading level={2} type="display-2">
              <LitText text="Twenty minutes, start to finish" />
            </Heading>
          </VStack>
          <Card variant="muted">
            <VisitTimeline />
          </Card>
          <HStack gap={3} wrap="wrap" vAlign="center">
            <Link href="/smiles" isStandalone>
              See the whole program
            </Link>
            <DraftTag />
          </HStack>
        </Reveal>
      </Band>

      <TaglineReveal lines={["Your oral health doesn't just help you.", "It helps the people around you."]} />
    </>
  );
}
