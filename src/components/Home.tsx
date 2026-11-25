import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { MAP_ORDER, SCHOOLS } from "../config";
import { CountyMap, VisitTimeline } from "./diagrams";
import HeroMotion from "./HeroMotion";
import { Band, DraftTag, Eyebrow, Reveal, TaglineReveal } from "./ui";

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
      <Band>
        <VStack gap={10}>
          <VStack gap={6} hAlign="center">
            <VStack gap={3} hAlign="center" maxWidth={720}>
              <Eyebrow>Green County Smiles</Eyebrow>
              <Heading level={1} type="display-1" justify="center" textWrap="balance">
                Free brushing lessons that come to your school
              </Heading>
              <Text type="large" weight="normal" color="secondary" justify="center" textWrap="pretty">
                We bring short, hands on brushing lessons to young students across Green County, Wisconsin, and a brush kit for every child.
              </Text>
            </VStack>
            <HStack gap={3} wrap="wrap" hAlign="center">
              <Button label="Register your school" variant="primary" size="lg" href="/schools" />
              <Button label="Join the volunteers" size="lg" href="/volunteer" />
            </HStack>
          </VStack>
          <HeroMotion />
        </VStack>
      </Band>

      <Band>
        <Reveal>
          <Grid columns={{ minWidth: 300, max: 2 }} gap={10} align="start">
            <VStack gap={4}>
              <Heading level={2} type="display-2" textWrap="balance">
                Help us reach every classroom in Green County
              </Heading>
              <Text type="large" weight="normal" color="secondary">
                In 2022, Green County had one dentist taking Medicaid. So we take the basics to school, where every child can learn them.
              </Text>
              <Text type="supporting">Source: Wisconsin Department of Health Services, 2022.</Text>
              <HStack>
                <Link href="/volunteer" isStandalone>
                  Volunteer near you
                </Link>
              </HStack>
            </VStack>
            <Card variant="muted">
              <VStack gap={6}>
                <CountyMap />
                <Grid columns={{ minWidth: 140, max: 2 }} gap={6}>
                  <VStack gap={2}>
                    <Eyebrow>Monroe</Eyebrow>
                    <HStack gap={3}>
                      <Text type="supporting" hasTabularNumbers>
                        1
                      </Text>
                      <Text>{SCHOOLS.Monroe.join(", ")}</Text>
                    </HStack>
                  </VStack>
                  <VStack gap={2}>
                    <Eyebrow>Green County</Eyebrow>
                    {SCHOOLS.County.map((s) => (
                      <HStack key={s} gap={3}>
                        <Text type="supporting" hasTabularNumbers>
                          {MAP_ORDER.indexOf(s) + 1}
                        </Text>
                        <Text>{s}</Text>
                      </HStack>
                    ))}
                  </VStack>
                </Grid>
              </VStack>
            </Card>
          </Grid>
        </Reveal>
      </Band>

      {audiences.map((a) => (
        <Band key={a.title} muted>
          <Reveal>
            <Grid columns={{ minWidth: 300, max: 2 }} gap={10}>
              <VStack gap={3}>
                <Eyebrow>{a.eyebrow}</Eyebrow>
                <Heading level={2} type="display-2" textWrap="balance">
                  {a.title}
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
              Twenty minutes, start to finish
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
