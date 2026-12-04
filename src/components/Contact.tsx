import { Grid } from "@astryxdesign/core/Grid";
import { RadioList, RadioListItem } from "@astryxdesign/core/RadioList";
import { TextArea } from "@astryxdesign/core/TextArea";
import { TextInput } from "@astryxdesign/core/TextInput";
import { FormSection, FormShell, PageIntro, useForm } from "./form";
import { Band } from "./ui";

// The homepage's main call to action lands here: one short form for any question.
const TOPICS = ["A general question", "Bringing a visit to a school", "A free dental clinic", "A program or free consultation for our group", "Volunteering", "Something else"];

export default function Contact() {
  const f = useForm("contact", {
    name: { rules: ["required"], label: "your name" },
    email: { rules: ["required", "email"], label: "your email address" },
    message: { rules: ["required"], label: "a message" },
  });

  return (
    <Band width={720}>
      <PageIntro eyebrow="Oral Wellness Clinic" title="Get in touch" lead="Ask us anything about our programs, schools or volunteering. We'll write back." />
      <FormShell form={f} button="Send message" thanks="Thank you. We have your message and will reply by email.">
        <FormSection title="Your details" first>
          <Grid columns={{ minWidth: 220, max: 2 }} gap={4}>
            <TextInput label="Name" isRequired autoComplete="name" value={f.str("name")} onChange={f.set("name")} status={f.err("name")} />
            <TextInput label="Email address" type="email" isRequired autoComplete="email" value={f.str("email")} onChange={f.set("email")} status={f.err("email")} />
          </Grid>
        </FormSection>
        <FormSection title="Your question">
          <RadioList label="What is it about?" value={f.str("topic")} onChange={f.set("topic")}>
            {TOPICS.map((t) => (
              <RadioListItem key={t} label={t} value={t} />
            ))}
          </RadioList>
          <TextArea label="Message" isRequired rows={5} value={f.str("message")} onChange={f.set("message")} status={f.err("message")} />
        </FormSection>
      </FormShell>
    </Band>
  );
}
