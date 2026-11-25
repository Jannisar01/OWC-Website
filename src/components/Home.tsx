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
import { ArrowRight, BookOpen, Chalkboard, HandHeart, Heart, ShieldCheck, UsersThree } from "@phosphor-icons/react";
import { MASCOT_NAME } from "../config";
import { Band, DraftTag, Eyebrow, Reveal, SectionHead, TaglineReveal } from "./ui";

// Astryx centered-hero template, adapted to a split hero, then filled section by section
// in the landing-page-design order: hero, problem, benefits, tagline, flagship, ways in, final CTA.

const PRIMARY = { href: "#/smiles", label: "See the Smiles program" };
export const img = (name: string) => `${import.meta.env.BASE_URL}img/${name}.webp`;

const pillars = [
  { icon: ShieldCheck, title: "Prevention first", body: "Simple habits, learned early, keep kids out of the dentist's chair." },
  { icon: Heart, title: "Free and welcoming", body: "No cost to schools or families, and no shame. Every smile can get healthier." },
  { icon: UsersThree, title: "Community powered", body: "Local volunteers, teachers and families working on it together." },
];

const ways = [
  { icon: Chalkboard, title: "Schools and teachers", body: "Book a free 20 minute visit or a four week Friday series. No prep on your side.", href: "#/schools", cta: "Register your school" },
  { icon: HandHeart, title: "Volunteers", body: "No dental experience needed. Models, supplies and a one minute script are provided.", href: "#/volunteer", cta: "Join the volunteers" },
  { icon: BookOpen, title: "Families", body: "Four small habits and a two minute brushing challenge to try at home tonight.", href: "#/learn", cta: "Learn the basics" },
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
              <Eyebrow>Oral Wellness Clinic</Eyebrow>
              <Heading level={1} type="display-1" textWrap="balance">
                Healthy smiles start in the classroom.
              </Heading>
              <Text type="large" weight="normal" color="secondary" textWrap="pretty">
                We help Green County kids build brushing habits for life, with free, practical lessons in local schools and a kit for every child to take home.
              </Text>
            </VStack>
            <HStack>
              <PrimaryCta />
            </HStack>
            <HStack gap={4} wrap="wrap">
              <Text type="supporting">
                <Text type="inherit" weight="semibold" color="primary">
                  8
                </Text>{" "}
                Green County school communities so far
              </Text>
              <Text type="supporting">
                <Text type="inherit" weight="semibold" color="primary">
                  $0
                </Text>{" "}
                cost to schools
              </Text>
            </HStack>
          </VStack>
          {/* Editorial collage (builder-ui-design direction E): the art breaks out of a muted teal block,
              with tiny letter spaced side text. Concept art generated in ChatGPT, not the final mascot. */}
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
                      <img src={img("mascot")} alt={`${MASCOT_NAME}, a smiling superhero tooth in a teal cape holding a toothbrush, while three small fuzzy sugar bugs creep up its side`} />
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

      <Band muted>
        <Reveal>
          <Grid columns={{ minWidth: 280, max: 2 }} gap={8} align="center">
            <SectionHead
              eyebrow="Why we do this"
              title="Many kids here can't easily get to a dentist"
              lead="So we bring the basics to them: how to brush well, why sugar bugs matter, and a kit to practice with at home. Good habits learned early mean fewer emergencies later."
            />
            <Card>
              <VStack gap={2}>
                <Heading level={3} type="display-1" color="accent">
                  1
                </Heading>
                <Text type="large" weight="medium">
                  dentist enrolled in Medicaid service in Green County in 2022
                </Text>
                <Text type="supporting">Neighboring Rock County had 24. Source: Wisconsin Department of Health Services, 2022.</Text>
              </VStack>
            </Card>
          </Grid>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <SectionHead eyebrow="What guides us" title="Small habits, shared widely" />
          <Grid columns={{ minWidth: 240, max: 3 }} gap={4}>
            {pillars.map((p) => (
              <Card key={p.title}>
                <VStack gap={3}>
                  <Icon icon={p.icon} size="lg" color="accent" />
                  <Heading level={3}>{p.title}</Heading>
                  <Text color="secondary">{p.body}</Text>
                </VStack>
              </Card>
            ))}
          </Grid>
        </Reveal>
      </Band>

      <TaglineReveal lines={["Your oral health doesn't just help you.", "It helps the people around you."]} />

      <Band>
        <Reveal>
          <Card padding={0}>
            <Grid columns={{ minWidth: 300, max: 2 }} gap={0} align="center">
              <AspectRatio ratio={4 / 3} fit="cover">
                <img src={img("classroom")} alt="" />
              </AspectRatio>
              <VStack gap={4} padding={6}>
                <Eyebrow>Our flagship program</Eyebrow>
                <Heading level={2} type="display-3">
                  Green County Smiles
                </Heading>
                <Text color="secondary">
                  Trained volunteers visit kindergarten to second grade classrooms for 20 minutes of sink coaching, giant tooth models and a yarn flossing game.
                  Every child goes home with a brushing kit.
                </Text>
                <Grid columns={3} gap={2}>
                  {[
                    ["8", "school communities"],
                    ["~1,000", "children reached"],
                    ["$0", "cost to schools"],
                  ].map(([n, l]) => (
                    <Card key={l} variant="muted" padding={3}>
                      <VStack gap={1} hAlign="center">
                        <Text type="large" weight="semibold" color="accent">
                          {n}
                        </Text>
                        <Text type="supporting" justify="center">
                          {l}
                        </Text>
                      </VStack>
                    </Card>
                  ))}
                </Grid>
                <HStack gap={3} wrap="wrap" vAlign="center">
                  <DraftTag label="Draft · figures to confirm" />
                  <Link href="#/smiles" isStandalone>
                    See how the program works
                  </Link>
                </HStack>
              </VStack>
            </Grid>
          </Card>
        </Reveal>
      </Band>

      <Band muted>
        <Reveal>
          <SectionHead eyebrow="Get involved" title="There's a place for you in this" />
          <Grid columns={{ minWidth: 240, max: 3 }} gap={4}>
            {ways.map((w) => (
              <Card key={w.title}>
                <VStack gap={3}>
                  <Icon icon={w.icon} size="lg" color="accent" />
                  <Heading level={3}>{w.title}</Heading>
                  <Text color="secondary">{w.body}</Text>
                  <Link href={w.href} isStandalone>
                    {w.cta}
                  </Link>
                </VStack>
              </Card>
            ))}
          </Grid>
        </Reveal>
      </Band>

      <Band>
        <Reveal gap={6}>
          <VStack gap={6} hAlign="center">
            <Heading level={2} type="display-2" justify="center" textWrap="balance">
              Find out how a 20 minute visit changes a classroom
            </Heading>
            <PrimaryCta />
          </VStack>
        </Reveal>
      </Band>
    </>
  );
}
