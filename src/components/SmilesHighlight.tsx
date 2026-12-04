import { Button } from "@astryxdesign/core/Button";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { HappyTooth } from "./Illustrations";
import { Band, Eyebrow, LitText, Reveal } from "./ui";

// The flagship program on flat purple, with one way in: the full Smiles program page.
// Free clinics and custom programs (Dec 2026, client's description) get one line pointing to contact.

const facts = [
  { big: "K to 2", small: "Kindergarten to second grade classrooms" },
  { big: "Fridays", small: "Every Friday in February 2027" },
  { big: "Free", small: "No cost to schools or families" },
];

export default function SmilesHighlight() {
  return (
    <Band width={1200} className="band-accent">
      <VStack minHeight="calc(100dvh - 9rem)" justify="center">
        <Reveal>
          <Grid columns={{ minWidth: 320, max: 2 }} gap={10} align="center">
            <VStack gap={6} hAlign="start">
              <Eyebrow>Our flagship program</Eyebrow>
              <Heading level={2} type="display-1" className="bubble-title">
                <LitText text="Green County Smiles" />
              </Heading>
              <VStack maxWidth={520}>
                <Text type="large" weight="normal" textWrap="pretty">
                  Free brushing and oral health lessons, right in the classroom. Volunteers bring everything, and every child goes home with a brush kit.
                </Text>
              </VStack>
              <Grid columns={{ minWidth: 140, max: 3 }} gap={5} width="100%">
                {facts.map((f) => (
                  <VStack key={f.big} gap={1}>
                    <Heading level={3} type="display-3" className="bubble-title">
                      {f.big}
                    </Heading>
                    <Text type="supporting">{f.small}</Text>
                  </VStack>
                ))}
              </Grid>
              <HStack gap={5} vAlign="center" wrap="wrap">
                <VStack className="btn-white">
                  <Button label="Explore the Smiles program" variant="secondary" size="lg" href="/smiles" />
                </VStack>
                <Link href="/contact" isStandalone>
                  Free clinic or a program for your group? Talk to us
                </Link>
              </HStack>
            </VStack>
            <HappyTooth className="art-tooth" />
          </Grid>
        </Reveal>
      </VStack>
    </Band>
  );
}
