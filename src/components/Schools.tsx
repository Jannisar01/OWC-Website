import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { CheckboxList, CheckboxListItem } from "@astryxdesign/core/CheckboxList";
import { Grid } from "@astryxdesign/core/Grid";
import { Heading } from "@astryxdesign/core/Heading";
import { Icon } from "@astryxdesign/core/Icon";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { Check } from "@phosphor-icons/react";
import { CONTACT_EMAIL, FRIDAYS } from "../config";
import { FormSection, FormShell, PageIntro, useForm, type Form } from "./form";
import { VisitTimeline } from "./diagrams";
import { Band, Eyebrow, LitText, Reveal } from "./ui";
import ScrollBanner from "./ScrollBanner";

// Astryx contact-form template, filled with the Green County Smiles 2027 school intake form, v4 (from the notebook).

const weProvide = [
  "A structured 20 minute visit led by trained volunteers",
  "A toothbrush and two minute timer for every student",
  "Giant teeth models, slides and the yarn flossing game",
  "Sink coaching with four students to each volunteer",
];
const youProvide = [
  "20 minutes of classroom time",
  "Student sink access, in the classroom or hallway",
  "The classroom teacher present",
  "Your choice of one kickoff visit or a four week Friday series",
];

// Homepage's two-column block: pitch on the left, do / get lists, who and a button on the right. Volunteer uses it too.
export function AudienceBlock(a: { eyebrow: string; title: string; lead: string; lists: { title: string; items: string[] }[]; who: string; cta: { label: string; href: string } }) {
  return (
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
            <VStack key={l.title} gap={3}>
              <Heading level={3}>{l.title}</Heading>
              {l.items.map((i) => (
                <HStack key={i} gap={2} vAlign="start">
                  <Icon icon={Check} size="sm" color="accent" />
                  <Text color="secondary">{i}</Text>
                </HStack>
              ))}
            </VStack>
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
  );
}

function Radios({ f, name, label, options }: { f: Form; name: string; label: string; options: string[] }) {
  return (
    <RadioList label={label} value={f.str(name)} onChange={f.set(name)}>
      {options.map((o) => (
        <RadioListItem key={o} label={o} value={o} />
      ))}
    </RadioList>
  );
}

export default function Schools() {
  const f = useForm("school", {
    school_building: { rules: ["required"], label: "your school building" },
    contact_name: { rules: ["required"], label: "a contact name" },
    email: { rules: ["required", "email"], label: "an email address" },
  });

  return (
    <>
      <Band>
        <PageIntro
          eyebrow="For principals, school nurses and educators"
          title="Bring Green County Smiles to your school"
          lead="Free for your students. No cost and no teacher prep."
          actions={
            <>
              <Button label="Register our school" variant="primary" size="lg" href="#register" />
              <Button label="Join the volunteers" size="lg" href="/volunteer" />
            </>
          }
        />
      </Band>

      <ScrollBanner phrases={["No cost", "No teacher prep", "Four volunteers at your sinks", "Spanish materials on request"]} />

      <Band muted>
        <Reveal>
          <AudienceBlock
            eyebrow="The visit"
            title="Every brush, timer and model provided"
            lead="Twenty minutes at your sinks."
            lists={[
              { title: "What we provide", items: weProvide },
              { title: "What your school provides", items: youProvide },
            ]}
            who="Kindergarten to second grade, early childhood centers and Head Start."
            cta={{ label: "Register our school", href: "#register" }}
          />
          <Card>
            <VisitTimeline />
          </Card>
        </Reveal>
      </Band>

      <Band width={760}>
        <VStack id="register" gap={8}>
          <FormShell form={f} button="Register our school" thanks="Thank you. We have your school's details and will be in touch to confirm your Fridays.">
            <FormSection title="School and district" first>
              <Grid columns={{ minWidth: 220, max: 2 }} gap={4}>
                <TextInput label="School building" isRequired value={f.str("school_building")} onChange={f.set("school_building")} status={f.err("school_building")} />
                <TextInput label="School district" value={f.str("school_district")} onChange={f.set("school_district")} />
              </Grid>
            </FormSection>

            <FormSection title="Primary contact">
              <Grid columns={{ minWidth: 220, max: 2 }} gap={4}>
                <TextInput label="Contact name" isRequired autoComplete="name" value={f.str("contact_name")} onChange={f.set("contact_name")} status={f.err("contact_name")} />
                <TextInput label="Title" placeholder="Nurse, principal, teacher" autoComplete="organization-title" value={f.str("contact_title")} onChange={f.set("contact_title")} />
                <TextInput label="Email address" type="email" isRequired autoComplete="email" value={f.str("email")} onChange={f.set("email")} status={f.err("email")} />
                <TextInput label="Phone or cell" type="tel" autoComplete="tel" value={f.str("phone")} onChange={f.set("phone")} />
              </Grid>
              <Radios f={f} name="communication_preference" label="Communication preference" options={["Text message OK", "Email or call only"]} />
            </FormSection>

            <FormSection title="Classrooms and student counts">
              <CheckboxList label="Grade levels" value={f.list("grade_levels")} onChange={f.set("grade_levels")}>
                <CheckboxListItem label="1st grade" value="1st grade" />
                <CheckboxListItem label="Other" value="Other" />
              </CheckboxList>
              {f.list("grade_levels").includes("Other") && <TextInput label="Other grade levels" value={f.str("grade_levels_other")} onChange={f.set("grade_levels_other")} />}
              <Grid columns={{ minWidth: 220, max: 2 }} gap={4}>
                <TextInput label="Number of classrooms" inputMode="numeric" value={f.str("classrooms")} onChange={f.set("classrooms")} />
                <TextInput label="Total estimated students" inputMode="numeric" value={f.str("students")} onChange={f.set("students")} />
              </Grid>
              <TextArea label="Participating teachers and rooms" value={f.str("teachers_rooms")} onChange={f.set("teachers_rooms")} />
            </FormSection>

            <FormSection title="Program format and February 2027 Fridays">
              <Radios f={f} name="program_model" label="Program model" options={["One kickoff visit", "Four week series, every Friday in February"]} />
              <CheckboxList label="Preferred Fridays" value={f.list("target_fridays")} onChange={f.set("target_fridays")}>
                {FRIDAYS.map((d) => (
                  <CheckboxListItem key={d} label={d.replace(", 2027", "")} value={d} />
                ))}
              </CheckboxList>
              <Radios f={f} name="time_window" label="Time window" options={["Morning, 8:30 to 11:00 AM", "Afternoon, 12:30 to 2:30 PM"]} />
            </FormSection>

            <FormSection title="Sink setup and student mentors">
              <Radios f={f} name="sink_configuration" label="Sink configuration" options={["Sinks inside the classroom", "Shared hallway restroom sinks"]} />
              <Radios
                f={f}
                name="older_student_mentors"
                label="Pair with older student mentors at the sinks?"
                options={["Yes, 4th and 5th graders", "Yes, high school leaders", "No, adults only"]}
              />
            </FormSection>

            <FormSection title="Classroom needs and notes">
              <TextArea label="Classroom needs, bell schedule limits or language requests, such as Spanish" value={f.str("notes")} onChange={f.set("notes")} />
            </FormSection>
          </FormShell>

          <Text color="secondary">
            Questions first? Email{" "}
            <Link href={`mailto:${CONTACT_EMAIL}`} hasUnderline>
              {CONTACT_EMAIL}
            </Link>
            .
          </Text>
        </VStack>
      </Band>
    </>
  );
}
