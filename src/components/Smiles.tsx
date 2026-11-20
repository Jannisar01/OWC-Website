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
import { ArrowRight, Balloon, Bug, Drop, Gift, MusicNotes, Tooth } from "@phosphor-icons/react";
import { SCHOOLS } from "../config";
import { img } from "./Home";
import { Band, DraftTag, Eyebrow, Faq, Reveal, SectionHead, TaglineReveal } from "./ui";

// Content drawn from the Green County Smiles notebook (project summaries, lesson plans, brochures, intake forms).
// Kept free of personal names and contact details on purpose. Built from Astryx's centered-hero template
// in the landing-page-design order, with Astryx's divided accordion for the FAQ.

const PRIMARY = { href: "#/schools", label: "Register your school" };

const stats = [
  { n: "1", label: "dentist enrolled in Medicaid service in Green County in 2022", note: "Wisconsin Department of Health Services, 2022" },
  { n: "24", label: "in neighboring Rock County over the same period", note: "Wisconsin Department of Health Services, 2022" },
  { n: "8", label: "Green County school communities reached so far" },
  { n: "~1,000", label: "children reached with lessons and care kits" },
];

const steps = [
  { title: "Register your school", body: "Tell us your classrooms, student count and sink setup. It takes about five minutes." },
  { title: "Pick your Fridays", body: "Choose one kickoff visit or all four February Fridays, mornings or afternoons. We confirm the details with you." },
  { title: "We visit", body: "Four trained volunteers run a 20 minute lesson with your teacher in the room, and every child goes home with a kit." },
];

const visit = [
  { icon: Tooth, title: "A one minute lesson", body: "A volunteer uses a giant tooth model and toothbrush to show the spots that are hard to reach." },
  { icon: Drop, title: "Coaching at the sink", body: "Groups of four or five students brush for a full two minutes, 30 seconds per quarter of the mouth, with gentle circles along the gumline." },
  { icon: Balloon, title: "The flossing game", body: "Students in fabric tooth costumes hold a balloon \"plaque\" between them, and classmates use yarn to floss it out." },
  { icon: Bug, title: "Meet the sugar bugs", body: "Kids learn that mouth bacteria feed on sugar and make acid that causes cavities, then sort toy bugs onto sugary foods and foods that are kind to teeth." },
  { icon: MusicNotes, title: "Brushing songs", body: "Familiar tunes broken into 10 second verses help kids keep brushing for the full two minutes." },
  { icon: Gift, title: "A kit to take home", body: "Every child gets a new toothbrush, toothpaste, floss and an illustrated brushing guide to share with family." },
];

const brushSteps = [
  "Split the mouth into four quarters and brush each for 30 seconds: two minutes in all.",
  "Hold the bristles at a 45 degree angle and use gentle circles.",
  "Clean every surface: outside, chewing and inside.",
  "Finish with your gums and tongue.",
];

const materials = [
  { title: "Brush cards", body: "Step by step picture cards for the four step technique." },
  { title: "Spanish materials", body: "Translated brush cards, an adult guide and song verses." },
  { title: "Activity booklet", body: "\"My Healthy Teeth\", a cut and color book on routines, flossing, snacks and checkups." },
  { title: "Six lesson plans", body: "Modular plans that fit different class schedules and grade levels." },
];

const faq = [
  { q: "How much does it cost our school?", a: "Nothing. Lesson plans, tools, sink supplies and every child's kit are free for schools, teachers and districts." },
  { q: "How long is a visit?", a: "About 20 minutes of classroom time, run by four volunteers with the classroom teacher in the room." },
  { q: "Which grades is it for?", a: "Mainly kindergarten and first grade, and also second grade, early childhood centers and Head Start programs." },
  { q: "What does our school need to provide?", a: "Twenty minutes of class time, student access to sinks in the classroom or a hallway restroom, and the teacher present." },
  { q: "When are the 2027 visits?", a: "On the Fridays of Dental Health Month: February 5, 12, 19 and 26. Choose mornings or afternoons, and one kickoff visit or all four." },
  { q: "Do volunteers need dental experience?", a: "No. Tooth models, supplies and a one minute script are provided, and volunteers work alongside the classroom teacher." },
  { q: "Are materials available in Spanish?", a: "Yes. Brush cards, an adult brushing guide and song verses are translated. Note any language needs on the registration form." },
  { q: "Can older students help?", a: "Yes. If your school would like, 4th and 5th graders or high school leaders can be paired with younger students at the sinks." },
  { q: "What do children take home?", a: "A new toothbrush, toothpaste, floss and an illustrated brushing guide, so the habit continues with their family." },
];

function PrimaryCta() {
  return <Button label={PRIMARY.label} variant="primary" size="lg" href={PRIMARY.href} endContent={<Icon icon={ArrowRight} size="sm" />} />;
}

function NumberDot({ n }: { n: number }) {
  return <Token label={String(n)} color="teal" size="sm" />;
}

export default function Smiles() {
  return (
    <>
      <Band>
        <Grid columns={{ minWidth: 300, max: 2 }} gap={10} align="center">
          <VStack gap={6}>
            <VStack gap={3}>
              <Eyebrow>Green County Smiles · our flagship program</Eyebrow>
              <Heading level={1} type="display-1" textWrap="balance">
                Brushing at school, as normal as handwashing.
              </Heading>
              <Text type="large" weight="normal" color="secondary" textWrap="pretty">
                A free oral health program for Green County, Wisconsin schools. Trained volunteers bring short, practical brushing lessons into classrooms, and
                every child takes a kit home.
              </Text>
            </VStack>
            <HStack>
              <PrimaryCta />
            </HStack>
            <Text type="supporting">Free for every school · No teacher prep · 20 minutes per visit</Text>
          </VStack>
          <Card padding={0} width="100%">
            <AspectRatio ratio={4 / 3} fit="cover">
              <img src={img("classroom")} alt="A tidy classroom corner with a row of children's toothbrushes in cups beside a small sink" />
            </AspectRatio>
          </Card>
        </Grid>
      </Band>

      <Band muted>
        <Reveal>
          <SectionHead
            eyebrow="Why it matters here"
            title="Too few dentists, too many avoidable emergencies"
            lead="Rural southwestern Wisconsin has very few dentists who take Medicaid. Many children can't easily get to a dental office, which means more emergency room visits for problems that daily brushing could have prevented."
            aside={<DraftTag label="Draft · figures to confirm" />}
          />
          <Grid columns={{ minWidth: 200, max: 4 }} gap={4}>
            {stats.map((s) => (
              <Card key={s.label}>
                <VStack gap={2}>
                  <Text type="display-2" color="accent">
                    {s.n}
                  </Text>
                  <Text weight="medium">{s.label}</Text>
                  {s.note && <Text type="supporting">Source: {s.note}</Text>}
                </VStack>
              </Card>
            ))}
          </Grid>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <SectionHead eyebrow="How it works" title="Three steps to a visit" />
          <Grid columns={{ minWidth: 240, max: 3 }} gap={4}>
            {steps.map((s, i) => (
              <Card key={s.title}>
                <VStack gap={3} hAlign="start">
                  <NumberDot n={i + 1} />
                  <Heading level={3}>{s.title}</Heading>
                  <Text color="secondary">{s.body}</Text>
                </VStack>
              </Card>
            ))}
          </Grid>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <SectionHead eyebrow="Inside a visit" title="What 20 minutes looks like" lead="Short, hands on and built for five and six year olds." aside={<DraftTag />} />
          <Grid columns={{ minWidth: 260, max: 3 }} gap={4}>
            {visit.map((v) => (
              <Card key={v.title}>
                <VStack gap={3}>
                  <Icon icon={v.icon} size="lg" color="accent" />
                  <Heading level={3}>{v.title}</Heading>
                  <Text color="secondary">{v.body}</Text>
                </VStack>
              </Card>
            ))}
          </Grid>
        </Reveal>
      </Band>

      <TaglineReveal lines={["Kids learn it at school.", "Then they teach it at home."]} />

      <Band muted>
        <Reveal>
          <Grid columns={{ minWidth: 300, max: 2 }} gap={10}>
            <VStack gap={6}>
              <SectionHead
                eyebrow="Who it's for"
                title="Young students across Green County"
                lead="Kindergarten and first grade classrooms first, then second grade, early childhood centers and Head Start programs."
              />
              <VStack gap={3}>
                <Heading level={3}>Schools we've visited</Heading>
                <HStack gap={2} wrap="wrap">
                  {["Juda", "New Glarus", "Albany", "Monticello", "Black Hawk", "Argyle", "Brodhead", "Pecatonica"].map((s) => (
                    <Token key={s} label={s} />
                  ))}
                </HStack>
                <Text type="supporting">Volunteers can also sign up for Monroe schools: {SCHOOLS.Monroe.join(", ")}.</Text>
              </VStack>
            </VStack>
            <Card>
              <VStack gap={4}>
                <HStack gap={3} wrap="wrap" hAlign="between" vAlign="center">
                  <Heading level={3}>The four step brush we teach</Heading>
                  <DraftTag />
                </HStack>
                {brushSteps.map((s, i) => (
                  <HStack key={s} gap={3} vAlign="start">
                    <NumberDot n={i + 1} />
                    <Text>{s}</Text>
                  </HStack>
                ))}
              </VStack>
            </Card>
          </Grid>
        </Reveal>
      </Band>

      <Band>
        <Reveal>
          <SectionHead eyebrow="Materials" title="Everything a classroom needs, already made" />
          <Card padding={0}>
            <AspectRatio ratio={16 / 6} fit="cover">
              <img src={img("still-life")} alt="" />
            </AspectRatio>
          </Card>
          <Grid columns={{ minWidth: 200, max: 4 }} gap={6}>
            {materials.map((m) => (
              <VStack key={m.title} gap={2}>
                <Heading level={3}>{m.title}</Heading>
                <Text color="secondary">{m.body}</Text>
              </VStack>
            ))}
          </Grid>
          <Card variant="muted">
            <Text>
              <Text type="inherit" weight="semibold">
                Free for every school.
              </Text>{" "}
              Lesson plans, tools, sink supplies and kits cost schools, teachers and districts nothing. The program is made possible by Green County Leaders,
              participating school districts, community grants, private gifts and donated brushes, paste and floss.
            </Text>
          </Card>
        </Reveal>
      </Band>

      <Band width={760}>
        <Reveal gap={6}>
          <SectionHead eyebrow="Questions" title="Common questions from schools and volunteers" />
          <Faq items={faq} />
        </Reveal>
      </Band>

      <Band muted>
        <Reveal gap={6}>
          <VStack gap={6} hAlign="center">
            <Heading level={2} type="display-2" justify="center" textWrap="balance">
              Bring Green County Smiles to your students in February 2027
            </Heading>
            <Text type="large" weight="normal" color="secondary" justify="center">
              Visits run on the Fridays of Dental Health Month: February 5, 12, 19 and 26.
            </Text>
            <PrimaryCta />
            <Link href="#/volunteer" isStandalone>
              Or volunteer with us
            </Link>
          </VStack>
        </Reveal>
      </Band>
    </>
  );
}
