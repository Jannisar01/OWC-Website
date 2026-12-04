import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { CheckboxInput } from "@astryxdesign/core/CheckboxInput";
import { CheckboxList, CheckboxListItem } from "@astryxdesign/core/CheckboxList";
import { Grid } from "@astryxdesign/core/Grid";
import { VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { Text } from "@astryxdesign/core/Text";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { CONTACT_EMAIL, FRIDAYS, MASCOT_NAME, SCHOOLS } from "../config";
import { FormSection, FormShell, PageIntro, useForm } from "./form";
import { AudienceBlock } from "./Schools";
import { Band, Photo, Reveal } from "./ui";
import ScrollBanner from "./ScrollBanner";

// Astryx contact-form template, filled with the Green County Smiles volunteer registration form, v4 (from the notebook).

const roles = [
  { value: "Sink coach", body: "Coach four or five students at the sinks on gentle circles and two minute timing." },
  { value: "Lead presenter", body: "Hold the giant tooth model and lead the one minute lesson." },
  { value: "Station helper", body: "Run the yarn flossing game and coloring sheets, and hand out kits." },
  { value: "Student mentor", body: "A 4th or 5th grader, or a high school student, paired with younger kids." },
];

export default function Volunteer() {
  const f = useForm("volunteer", {
    full_name: { rules: ["required"], label: "your full name" },
    email: { rules: ["required", "email"], label: "your email address" },
    volunteered_before: { rules: ["required"], label: "an answer" },
  });
  const availability = f.list("availability");

  return (
    <>
      <Band>
        <VStack gap={10}>
          <PageIntro
            eyebrow="Green County Smiles"
            title="Join the volunteers"
            lead="Help Green County kids learn to brush, one 20 minute Friday visit at a time."
            actions={
              <>
                <Button label="Sign me up" variant="primary" size="lg" href="#signup" />
                <Button label="Register your school" size="lg" href="/schools" />
              </>
            }
          />
          <Photo name="toothbrush-cups-classroom-sink" alt="Six children's toothbrushes in white and teal cups on a classroom sink counter" ratio={16 / 9} priority />
        </VStack>
      </Band>

      <ScrollBanner phrases={["No dental training needed", "One Friday in February", "We bring the supplies", "Older students welcome as mentors"]} />

      <Band muted>
        <Reveal>
          <AudienceBlock
            eyebrow="Volunteers"
            title="About 20 minutes a classroom"
            lead="Each visit is short, on a school day Friday."
            lists={[
              { title: "What you'll do", items: ["Work alongside the classroom teacher", "Be one of four volunteers per room"] },
              { title: "What you'll get", items: ["Tooth models and supplies", "A one minute script"] },
            ]}
            who="No experience needed. Students in 4th and 5th grade or high school can join as mentors."
            cta={{ label: "Sign me up", href: "#signup" }}
          />
        </Reveal>
      </Band>

      <Band width={760}>
        <VStack id="signup" gap={8}>
          <FormShell form={f} button="Sign me up" thanks={`Thank you for supporting Green County kids. ${MASCOT_NAME} will be in touch about your Fridays.`}>
            <FormSection title="Your contact info" first>
              <TextInput label="Full name" isRequired autoComplete="name" value={f.str("full_name")} onChange={f.set("full_name")} status={f.err("full_name")} />
              <TextInput
                label="Employer or affiliation"
                description="Civic group, or your school if you're a student."
                autoComplete="organization"
                value={f.str("affiliation")}
                onChange={f.set("affiliation")}
              />
              <Grid columns={{ minWidth: 220, max: 2 }} gap={4}>
                <TextInput label="Email address" type="email" isRequired autoComplete="email" value={f.str("email")} onChange={f.set("email")} status={f.err("email")} />
                <TextInput label="Cell phone" type="tel" autoComplete="tel" value={f.str("cell_phone")} onChange={f.set("cell_phone")} />
              </Grid>
              <CheckboxList label="How should we send updates?" value={f.list("updates_preference")} onChange={f.set("updates_preference")}>
                {["Text messages", "Email", "Phone calls"].map((o) => (
                  <CheckboxListItem key={o} label={o} value={o} />
                ))}
              </CheckboxList>
            </FormSection>

            <FormSection title="Volunteer history">
              <RadioList
                label="Have you volunteered with Green County Smiles or school clinics before?"
                isRequired
                orientation="horizontal"
                value={f.str("volunteered_before")}
                onChange={f.set("volunteered_before")}
                status={f.err("volunteered_before")}
              >
                <RadioListItem label="Yes" value="Yes" />
                <RadioListItem label="No" value="No" />
              </RadioList>
              {f.str("volunteered_before") === "Yes" && (
                <TextInput label="Which schools and years?" value={f.str("past_schools_years")} onChange={f.set("past_schools_years")} />
              )}
            </FormSection>

            <FormSection title="Your February 2027 Fridays">
              <Text color="secondary">Check every shift you can make. Mornings run 8:30 to 11:30 AM, afternoons 12:30 to 2:45 PM. Signing up early helps you plan time off.</Text>
              <Grid columns={{ minWidth: 200, max: 2 }} gap={4}>
                {FRIDAYS.map((d) => (
                  <Card key={d} variant="muted" padding={3}>
                    <CheckboxList
                      label={`Friday, ${d}`}
                      density="compact"
                      value={availability.filter((v) => v.startsWith(d))}
                      onChange={(vals) => f.set("availability")([...availability.filter((v) => !v.startsWith(d)), ...vals])}
                    >
                      <CheckboxListItem label="Morning" value={`${d} morning`} />
                      <CheckboxListItem label="Afternoon" value={`${d} afternoon`} />
                    </CheckboxList>
                  </Card>
                ))}
              </Grid>
            </FormSection>

            <FormSection title="Classroom and school placement">
              <CheckboxInput label="I'd like to help in a specific child's classroom" value={f.bool("family_request")} onChange={f.set("family_request")} />
              {f.bool("family_request") && (
                <Grid columns={{ minWidth: 220, max: 2 }} gap={4}>
                  <TextInput label="Student" value={f.str("request_student")} onChange={f.set("request_student")} />
                  <TextInput label="Teacher or school" value={f.str("request_teacher_school")} onChange={f.set("request_teacher_school")} />
                </Grid>
              )}
              <Grid columns={{ minWidth: 220, max: 2 }} gap={4}>
                <CheckboxList label="Monroe schools" description="Check all that apply." value={f.list("monroe_schools")} onChange={f.set("monroe_schools")}>
                  {SCHOOLS.Monroe.map((s) => (
                    <CheckboxListItem key={s} label={s} value={s} />
                  ))}
                </CheckboxList>
                <CheckboxList label="Green County schools" description="Check all that apply." value={f.list("county_schools")} onChange={f.set("county_schools")}>
                  {SCHOOLS.County.map((s) => (
                    <CheckboxListItem key={s} label={s} value={s} />
                  ))}
                </CheckboxList>
              </Grid>
              <CheckboxInput label="Place me wherever help is needed most" value={f.bool("no_preference")} onChange={f.set("no_preference")} />
            </FormSection>

            <FormSection title="Volunteer roles, four per room">
              <CheckboxList label="Which roles would you enjoy?" description="Check any that fit." hasDividers value={f.list("roles")} onChange={f.set("roles")}>
                {roles.map((r) => (
                  <CheckboxListItem key={r.value} label={r.value} description={r.body} value={r.value} />
                ))}
              </CheckboxList>
            </FormSection>

            <FormSection title="Special notes and requests">
              <TextArea label="Comfort levels, teacher pairings or scheduling notes" value={f.str("notes")} onChange={f.set("notes")} />
            </FormSection>
          </FormShell>

          <Text color="secondary">
            Teacher or school?{" "}
            <Link href="/schools" hasUnderline>
              Register your school
            </Link>
            , or email{" "}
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
