import { Button } from "@astryxdesign/core/Button";
import { Divider } from "@astryxdesign/core/Divider";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { TextInput } from "@astryxdesign/core/TextInput";
import { CONTACT_EMAIL } from "../config";
import { useForm } from "./form";
import { HappyTooth, Sparkles } from "./Illustrations";
import { Band } from "./ui";

// Purple footer in three rows: newsletter sign up and a contact call, then the links grouped by what
// people come for, then the small print. The newsletter posts through the same endpoint as the other
// forms, tagged "newsletter".

const groups = [
  { title: "The program", links: [{ label: "Smiles program", href: "/smiles" }, { label: "For schools", href: "/schools" }, { label: "Learn", href: "/learn" }] },
  { title: "Get involved", links: [{ label: "Volunteer", href: "/volunteer" }, { label: "Register a school", href: "/schools" }, { label: "Contact us", href: "/contact" }] },
  { title: "The clinic", links: [{ label: "Privacy and terms", href: "/privacy" }, { label: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` }] },
];

function Newsletter() {
  const f = useForm("newsletter", { email: { rules: ["required", "email"], label: "your email" } });
  if (f.status === "sent") return <Text weight="medium">Thanks, you're on the list. We'll write before each February program.</Text>;
  return (
    <form noValidate onSubmit={f.submit} className="footer-signup">
      <HStack gap={3} vAlign="end" wrap="wrap">
        <VStack className="footer-email">
          <TextInput label="Email address" type="email" autoComplete="email" value={f.str("email")} onChange={f.set("email")} status={f.err("email")} />
        </VStack>
        <VStack className="btn-white">
          <Button label="Sign up" type="submit" variant="secondary" size="lg" isLoading={f.status === "sending"} />
        </VStack>
      </HStack>
      {f.status === "error" && <Text type="supporting">That didn't send. Try again, or email {CONTACT_EMAIL}.</Text>}
    </form>
  );
}

export default function Footer() {
  return (
    <Band width={1200} className="band-accent site-footer" label="Site footer">
      <Grid columns={{ minWidth: 300, max: 2 }} gap={10} align="center">
        <VStack gap={4} hAlign="start">
          <Sparkles className="footer-sparkles" />
          <Heading level={2} type="display-2" className="bubble-title">
            Get program news
          </Heading>
          <Text textWrap="pretty">A short note before each February program, with volunteer shifts and brushing tips. No spam.</Text>
          <Newsletter />
        </VStack>
        <HStack gap={6} vAlign="center" hAlign="end" wrap="wrap" className="footer-contact">
          <HappyTooth className="footer-tooth" />
          <VStack gap={3} hAlign="start">
            <Heading level={2} type="display-3" className="bubble-title">
              Questions?
            </Heading>
            <Text>We are happy to help schools, families and volunteers.</Text>
            <VStack className="btn-white">
              <Button label="Contact us" variant="secondary" size="lg" href="/contact" />
            </VStack>
          </VStack>
        </HStack>
      </Grid>

      <Divider />

      <Grid columns={{ minWidth: 180, max: 4 }} gap={8}>
        <VStack gap={2}>
          <Heading level={2} type="display-3" className="bubble-title">
            Oral Wellness Clinic
          </Heading>
          <Text type="supporting">Free classroom brushing lessons for Green County, Wisconsin kids.</Text>
        </VStack>
        {groups.map((g) => (
          <VStack key={g.title} as="nav" aria-label={g.title} gap={2}>
            <Text weight="semibold">{g.title}</Text>
            {g.links.map((l) => (
              <Link key={l.label} href={l.href} type="supporting">
                {l.label}
              </Link>
            ))}
          </VStack>
        ))}
      </Grid>
    </Band>
  );
}
