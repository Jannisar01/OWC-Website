import { AspectRatio } from "@astryxdesign/core/AspectRatio";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { Token } from "@astryxdesign/core/Token";
import { ArrowRight } from "@phosphor-icons/react";
import { MASCOT_NAME } from "../config";
import { CountyMap, VisitTimeline } from "./diagrams";
import { Band, DraftTag, Eyebrow, Photo, Reveal, SectionHead, TaglineReveal } from "./ui";

// Visual first, few words (research: hero under 25 words, sections 40 to 60, page 300 to 500).
// Order: hero, audience doors, numbers, how a visit works, where we visit, tagline, final CTA.

const PRIMARY = { href: "/schools", label: "Book a free visit" };
export const img = (name: string) => `/img/${name}.webp`;

const doors = [
  { photo: "toothbrush-cups-classroom-sink", alt: "Six children's toothbrushes in white and teal cups on a classroom sink counter", title: "Schools", body: "Free visits, no teacher prep.", href: "/schools", cta: "Book a visit" },
  { photo: "hands-brushing-at-sink", alt: "Adult hands at a running sink, one holding a teal toothbrush with a pea sized dot of toothpaste", title: "Volunteers", body: "No dental experience needed.", href: "/volunteer", cta: "Volunteer" },
  { photo: "free-dental-kit-flat-lay", alt: "A free dental kit seen from above: a teal toothbrush, a toothpaste tube, floss, a sand timer and a picture card", title: "Families", body: "Simple habits and a two minute timer.", href: "/learn", cta: "Get the tips" },
];

const numbers = [
  ["20", "minutes per visit"],
  ["8", "school communities"],
  ["1", "brush kit per child"],
  ["$0", "cost to schools"],
];

function PrimaryCta() {
  return <Button label={PRIMARY.label} variant="primary" size="lg" href={PRIMARY.href} endContent={<Icon icon={ArrowRight} size="sm" />} />;
}

export default function Home() {
  return (
    <>
      <Band>
        <Grid columns={{ minWidth: 300, max: 2 }} gap={10} align="center">
          <VStack gap={6}>
            <VStack gap={3}>
              <Eyebrow>Green County Smiles · Wisconsin</Eyebrow>
              <Heading level={1} type="display-1" textWrap="balance">
                Free brushing lessons that come to your school.
              </Heading>
              <Text type="large" weight="normal" color="secondary" textWrap="pretty">
                Twenty minute classroom visits for young students, and a brush kit for every child.
              </Text>
            </VStack>
            <HStack>
              <PrimaryCta />
            </HStack>
          </VStack>
          {/* Editorial collage (builder-ui-design direction E). Concept mascot, not final art. */}
          <HStack gap={3} vAlign="stretch">
            <VStack className="side-label" justify="end">
              <Text type="label" color="secondary">
                Green County Smiles · Friday visits
              </Text>
            </VStack>
            <VStack gap={3} width="100%">
              <VStack className="relative" paddingInlineStart={8} paddingBlockEnd={8}>
                <VStack className="absolute bottom-0 left-0 h-5/6 w-5/6">
                  <Card variant="teal" height="100%" />
                </VStack>
                <VStack className="relative">
                  <Card padding={0} elevation="med" width="100%">
                    <AspectRatio ratio={1} fit="cover">
                      <img
                        src={img("mascot")}
                        width={900}
                        height={900}
                        fetchPriority="high"
                        alt={`${MASCOT_NAME}, a smiling superhero tooth holding a toothbrush, with three fuzzy sugar bugs at its side`}
                      />
                    </AspectRatio>
                  </Card>
                </VStack>
              </VStack>
              <HStack>
                <Token label="Concept art · placeholder" size="sm" />
              </HStack>
            </VStack>
          </HStack>
        </Grid>
      </Band>

      <Band muted label="Who this is for">
        <Reveal gap={6}>
          <SectionHead title="Find your way in" />
          <Grid columns={{ minWidth: 240, max: 3 }} gap={4}>
            {doors.map((d) => (
              <Card key={d.title}>
                <VStack gap={3}>
                  <Photo name={d.photo} alt={d.alt} />
                  <Heading level={3}>{d.title}</Heading>
                  <Text color="secondary">{d.body}</Text>
                  <Link href={d.href} isStandalone>
                    {d.cta}
                  </Link>
                </VStack>
              </Card>
            ))}
          </Grid>
        </Reveal>
      </Band>

      <Band label="Program in numbers">
        <Reveal gap={4}>
          <Grid columns={{ minWidth: 150, max: 4 }} gap={4}>
            {numbers.map(([n, l]) => (
              <VStack key={l} gap={1}>
                <Text type="display-2" color="accent">
                  {n}
                </Text>
                <Text color="secondary">{l}</Text>
              </VStack>
            ))}
          </Grid>
          <HStack>
            <DraftTag label="Draft · figures to confirm" />
          </HStack>
        </Reveal>
      </Band>

      <Band muted>
        <Reveal>
          <SectionHead eyebrow="How a visit works" title="Twenty minutes, start to finish" lead="Four volunteers, the teacher in the room, and a kit to take home." />
          <Card>
            <VisitTimeline />
          </Card>
          <Link href="/smiles" isStandalone>
            See inside a visit
          </Link>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <Grid columns={{ minWidth: 280, max: 2 }} gap={8} align="center">
            <VStack gap={6}>
              <SectionHead
                eyebrow="Where we visit"
                title="Rural kids, few dentists"
                lead="In 2022, Green County had 1 dentist taking Medicaid. Neighboring Rock County had 24. So we bring the basics to school."
              />
              <Text type="supporting">Source: Wisconsin Department of Health Services, 2022.</Text>
            </VStack>
            <Card>
              <CountyMap />
            </Card>
          </Grid>
        </Reveal>
      </Band>

      <TaglineReveal lines={["Your oral health doesn't just help you.", "It helps the people around you."]} />

      <Band muted>
        <Reveal gap={6}>
          <VStack gap={6} hAlign="center">
            <Heading level={2} type="display-2" justify="center" textWrap="balance">
              Bring Green County Smiles to your classroom
            </Heading>
            <PrimaryCta />
          </VStack>
        </Reveal>
      </Band>
    </>
  );
}
