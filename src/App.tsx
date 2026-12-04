import "@fontsource/fredoka/600.css";
import { useEffect, useState } from "react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Theme } from "@astryxdesign/core/theme";
import { Icon } from "@astryxdesign/core/Icon";
import { TopNav, TopNavItem } from "@astryxdesign/core/TopNav";
import { Divider } from "@astryxdesign/core/Divider";
import { SegmentedControl, SegmentedControlItem } from "@astryxdesign/core/SegmentedControl";
import { Button } from "@astryxdesign/core/Button";
import { HStack } from "@astryxdesign/core/Layout";
import { Moon, Sun } from "@phosphor-icons/react";
import { themes, defaultThemeSlug } from "./astryx-themes";
import { nav } from "./nav";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Home from "./components/Home";
import Learn from "./components/Learn";
import Schools from "./components/Schools";
import Smiles from "./components/Smiles";
import { NotFound, Privacy } from "./components/Simple";
import Volunteer from "./components/Volunteer";

// Real paths (/smiles, /schools) so search engines see every page. Each one is prerendered to its own
// HTML file at build time (scripts/prerender.mjs), and links are plain anchors that load that file.
type Page = { title: string; description: string; Page: () => React.JSX.Element; index?: boolean };
export const pages: Record<string, Page> = {
  "": {
    title: "Oral Wellness Clinic · Free school brushing program in Green County, WI",
    description: "Free tooth brushing lessons in Green County, Wisconsin schools. Register your school, volunteer, or get simple tips for families.",
    Page: Home,
    index: true,
  },
  smiles: {
    title: "Green County Smiles · Free school toothbrushing program",
    description: "A free 20 minute brushing visit for kindergarten to second grade classrooms in Green County, WI, with a brush kit for every child.",
    Page: Smiles,
    index: true,
  },
  schools: {
    title: "Register your school · Green County Smiles",
    description: "Book a free Green County Smiles visit for February 2027. No cost and no teacher prep, for schools in Monroe and across Green County, WI.",
    Page: Schools,
    index: true,
  },
  volunteer: {
    title: "Volunteer in Green County, WI · Green County Smiles",
    description: "Help kids learn to brush on 20 minute Friday visits in Monroe and Green County schools. No dental experience needed.",
    Page: Volunteer,
    index: true,
  },
  learn: {
    title: "Brushing tips for families · Oral Wellness Clinic",
    description: "Simple brushing habits for kids and families, with a two minute brushing timer you can use tonight.",
    Page: Learn,
    index: true,
  },
  contact: {
    title: "Contact us · Oral Wellness Clinic",
    description: "Get in touch with Oral Wellness Clinic in Green County, Wisconsin about school visits, volunteering or any question.",
    Page: Contact,
    index: true,
  },
  privacy: { title: "Privacy and terms · Oral Wellness Clinic", description: "How Oral Wellness Clinic uses the details you send through its forms.", Page: Privacy },
  // Dormant: the first "Hate the dentist?" homepage. Kept for later, linked from nowhere, not in the sitemap.
  classic: { title: "Hate the dentist? · Oral Wellness Clinic", description: "An earlier homepage draft.", Page: Hero },
};
export const notFound: Page = { title: "Page not found · Oral Wellness Clinic", description: "This page could not be found.", Page: NotFound };

// Light or dark, remembered on this device. Storage can throw in private mode, so fall back to the system setting.
const THEME_KEY = "owc-theme";
const savedMode = (): "light" | "dark" => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};

export default function App({ route }: { route: string }) {
  const page = pages[route] ?? notFound;
  // Prerendered HTML is always light; the saved choice applies right after hydration.
  const [mode, setMode] = useState<"light" | "dark">("light");
  useEffect(() => setMode(savedMode()), []);
  const setTheme = (next: "light" | "dark") => {
    setMode(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* ignore */
    }
  };

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <AppShell
        height="auto"
        variant="surface"
        topNav={
          <TopNav
            label="Main"
            centerContent={
              <HStack gap={1} vAlign="center" className="nav-links">
                {[{ label: "Home", href: "/" }, ...nav, { label: "Contact", href: "/contact" }].map((l, i) => (
                  <HStack key={l.href} gap={1} vAlign="center">
                    {i > 0 && <Divider orientation="vertical" />}
                    <TopNavItem label={l.label} href={l.href} isSelected={l.href === `/${route}`} />
                  </HStack>
                ))}
              </HStack>
            }
            endContent={
              <HStack gap={3} vAlign="center">
                {/* A labelled two way switch reads as "change the theme" at a glance, unlike a lone icon. */}
                <SegmentedControl label="Colour theme" size="sm" value={mode} onChange={(v) => setTheme(v as "light" | "dark")}>
                  <SegmentedControlItem value="light" label="Light" icon={<Icon icon={Sun} size="sm" />} />
                  <SegmentedControlItem value="dark" label="Dark" icon={<Icon icon={Moon} size="sm" />} />
                </SegmentedControl>
                <Button label="Register as a volunteer" variant="primary" size="sm" href="/volunteer" />
              </HStack>
            }
          />
        }
      >
        <page.Page />
        <Footer />
      </AppShell>
    </Theme>
  );
}
