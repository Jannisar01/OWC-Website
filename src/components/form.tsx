import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Banner } from "@astryxdesign/core/Banner";
import { Button } from "@astryxdesign/core/Button";
import { Card } from "@astryxdesign/core/Card";
import { Divider } from "@astryxdesign/core/Divider";
import { Heading } from "@astryxdesign/core/Heading";
import { HStack, VStack } from "@astryxdesign/core/Layout";
import { Link } from "@astryxdesign/core/Link";
import { Text } from "@astryxdesign/core/Text";
import { CONTACT_EMAIL, FORM_ENDPOINT } from "../config";
import { Eyebrow, LitText } from "./ui";

// Shared form logic for the volunteer and school forms, on Astryx's controlled inputs
// (the contact-form template's pattern: state per field, errors shown through each field's status prop).

type Value = string | string[] | boolean;
type Rule = "required" | "email";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function check(v: Value | undefined, rules: Rule[], label: string) {
  const empty = v === undefined || v === "" || v === false || (Array.isArray(v) && v.length === 0);
  if (rules.includes("required") && empty) return `Enter ${label} to continue.`;
  if (rules.includes("email") && typeof v === "string" && v && !EMAIL.test(v)) return "That email doesn't look complete. Use a format like name@school.org.";
  return undefined;
}

// Lists become one comma separated line, checkboxes "Yes", so the inbox reads cleanly.
export function toPayload(formName: string, values: Record<string, Value>) {
  const out: Record<string, string> = { form: formName };
  for (const [k, v] of Object.entries(values)) {
    const s = Array.isArray(v) ? v.join(", ") : v === true ? "Yes" : v === false ? "" : v;
    if (s) out[k] = s;
  }
  return out;
}

export function useForm(formName: string, rules: Record<string, { rules: Rule[]; label: string }>) {
  // Drafts survive a refresh or a closed tab (builder-ui-design: never lose a user's work). Storage can throw in private mode.
  const key = `owc-draft-${formName}`;
  const [values, setValues] = useState<Record<string, Value>>(() => {
    try {
      return JSON.parse(localStorage.getItem(key) ?? "{}");
    } catch {
      return {};
    }
  });
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const errors: Record<string, string> = {};
  if (submitted)
    for (const [k, r] of Object.entries(rules)) {
      const msg = check(values[k], r.rules, r.label);
      if (msg) errors[k] = msg;
    }

  useEffect(() => {
    try {
      if (status === "sent") localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(values));
    } catch {
      /* no storage: the form still works, it just won't remember drafts */
    }
  }, [key, values, status]);

  const str = (k: string) => (values[k] as string) ?? "";
  const list = (k: string) => (values[k] as string[]) ?? [];
  const bool = (k: string) => (values[k] as boolean) ?? false;
  const set = (k: string) => (v: Value) => setValues((p) => ({ ...p, [k]: v }));
  const err = (k: string) => (errors[k] ? { type: "error" as const, message: errors[k] } : undefined);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    const invalid = Object.entries(rules).some(([k, r]) => check(values[k], r.rules, r.label));
    if (invalid) {
      // Wait for the error states to render, then take the person to the first one.
      setTimeout(() => document.querySelector<HTMLElement>("form :is(input, textarea)[aria-invalid='true'], form [aria-invalid='true'] :is(input, textarea)")?.focus(), 50);
      return;
    }
    setStatus("sending");
    try {
      if (!FORM_ENDPOINT) throw new Error("FORM_ENDPOINT is not set in src/config.ts");
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(toPayload(formName, values)),
      });
      if (!res.ok) throw new Error(`Form endpoint answered ${res.status}`);
      setStatus("sent");
      window.scrollTo({ top: 0 });
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  const clear = () => {
    setValues({});
    setSubmitted(false);
  };

  return { str, list, bool, set, err, clear, errorCount: Object.keys(errors).length, status, submit };
}

export type Form = ReturnType<typeof useForm>;

export function FormSection({ title, children, first }: { title: string; children: ReactNode; first?: boolean }) {
  return (
    <VStack gap={5}>
      {!first && <Divider />}
      <Heading level={2}>{title}</Heading>
      {children}
    </VStack>
  );
}

export function FormShell({ form, thanks, button, children }: { form: Form; thanks: string; button: string; children: ReactNode }) {
  if (form.status === "sent") return <Banner status="success" title={thanks} collapsible={false} />;
  return (
    <Card>
      <form noValidate onSubmit={form.submit}>
        <VStack gap={8}>
        {children}
        <VStack gap={3}>
          <VStack aria-live="polite" gap={2}>
            {form.errorCount > 0 && (
              <Banner
                status="error"
                collapsible={false}
                title={form.errorCount === 1 ? "One answer needs a fix before this can send." : `${form.errorCount} answers need a fix before this can send.`}
                description="They're marked above."
              />
            )}
            {form.status === "error" && (
              <Banner status="error" collapsible={false} title="This didn't send." description={`Check your connection and try again, or email ${CONTACT_EMAIL}.`} />
            )}
          </VStack>
          <Button label={button} type="submit" variant="primary" size="lg" width="100%" isLoading={form.status === "sending"} />
          <Button label="Clear form" variant="ghost" onClick={form.clear} />
          <Text type="supporting">
            Your answers are saved on this device until you send them. We only use them to plan visits.{" "}
            <Link href="/privacy" type="supporting" hasUnderline>
              Privacy
            </Link>
          </Text>
        </VStack>
        </VStack>
      </form>
    </Card>
  );
}

// Centered page hero, same shape as the homepage hero.
export function PageIntro({ eyebrow, title, lead, actions }: { eyebrow: string; title: string; lead: string; actions?: ReactNode }) {
  return (
    <VStack gap={6} hAlign="center">
      <VStack gap={3} hAlign="center" maxWidth={720}>
        <Eyebrow>{eyebrow}</Eyebrow>
        <Heading level={1} type="display-1" justify="center" textWrap="balance">
          <LitText text={title} />
        </Heading>
        <Text type="large" weight="normal" color="secondary" justify="center" textWrap="pretty">
          {lead}
        </Text>
      </VStack>
      {actions && (
        <HStack gap={3} wrap="wrap" hAlign="center">
          {actions}
        </HStack>
      )}
    </VStack>
  );
}
