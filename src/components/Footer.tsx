import { Grid } from "@astryxdesign/core/Grid";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { Tooth } from "@phosphor-icons/react";
import { CONTACT_EMAIL } from "../config";
import { nav } from "../nav";
import { Band } from "./ui";

export default function Footer() {
  return (
    <Band muted label="Site footer">
      <Grid columns={{ minWidth: 260, max: 2 }} gap={8}>
        <VStack gap={2}>
          <HStack gap={2} vAlign="center">
            <Icon icon={Tooth} color="accent" size="md" />
            <Text weight="semibold">Oral Wellness Clinic</Text>
          </HStack>
          <Text type="supporting">Free classroom brushing lessons for Green County, Wisconsin kids.</Text>
          <Link href={`mailto:${CONTACT_EMAIL}`} type="supporting" hasUnderline>
            {CONTACT_EMAIL}
          </Link>
        </VStack>
        <VStack as="nav" aria-label="Footer" gap={2}>
          {[...nav, { label: "Volunteer", href: "/volunteer" }, { label: "Contact", href: "/contact" }, { label: "Privacy and terms", href: "/privacy" }].map((l) => (
            <Link key={l.href} href={l.href} type="supporting" color="secondary">
              {l.label}
            </Link>
          ))}
        </VStack>
      </Grid>
    </Band>
  );
}
