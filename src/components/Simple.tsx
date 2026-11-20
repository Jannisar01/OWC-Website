import { Button } from "@astryxdesign/core/Button";
import { Heading } from "@astryxdesign/core/Heading";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { Tooth } from "@phosphor-icons/react";
import { CONTACT_EMAIL } from "../config";
import { Band, DraftTag } from "./ui";

export function NotFound() {
  return (
    <Band width={560}>
      <VStack gap={6} hAlign="center" paddingBlock={10}>
        <Icon icon={Tooth} size="lg" color="accent" />
        <Heading level={1} type="display-3" justify="center">
          This page brushed off
        </Heading>
        <Text type="large" weight="normal" color="secondary" justify="center">
          We couldn't find that page. It may have moved, or the link may have a typo.
        </Text>
        <HStack gap={3} wrap="wrap" hAlign="center">
          <Button label="Back to the homepage" variant="primary" href="#/" />
          <Button label="See the Smiles program" href="#/smiles" />
        </HStack>
      </VStack>
    </Band>
  );
}

// Draft wording only: the clinic must confirm how it stores and uses form data before launch.
export function Privacy() {
  const block = (title: string, body: string) => (
    <VStack gap={2}>
      <Heading level={2}>{title}</Heading>
      <Text color="secondary" as="p">
        {body}
      </Text>
    </VStack>
  );
  return (
    <Band width={680}>
      <VStack gap={3} hAlign="start">
        <DraftTag label="Draft · needs clinic review before launch" />
        <Heading level={1} type="display-3">
          Privacy and terms
        </Heading>
      </VStack>
      {block("What we collect", "Only what you type into our volunteer and school forms: names, contact details, availability and notes. This site does not use tracking cookies.")}
      {block("How we use it", "To plan classroom visits and to contact you about Green County Smiles. We do not sell or share your details. {{storage and retention details}}")}
      {block("Using this site", "The tips on this site are general education, not personal dental advice. For a specific concern, please see a dentist. {{full terms of use}}")}
      <Text color="secondary">
        Questions or a request to remove your details: email{" "}
        <Link href={`mailto:${CONTACT_EMAIL}`} hasUnderline>
          {CONTACT_EMAIL}
        </Link>
        .
      </Text>
    </Band>
  );
}
