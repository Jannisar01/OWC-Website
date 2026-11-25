import { useEffect, useRef, useState } from "react";
import { AppShell } from "@astryxdesign/core/AppShell";
import { Theme } from "@astryxdesign/core/theme";
import { Icon } from "@astryxdesign/core/Icon";
import { TopNav, TopNavHeading, TopNavItem } from "@astryxdesign/core/TopNav";
import { Button } from "@astryxdesign/core/Button";
import { Moon, Sun, Tooth } from "@phosphor-icons/react";
import { themes, defaultThemeSlug } from "./astryx-themes";
import { nav } from "./nav";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Home from "./components/Home";
import Learn from "./components/Learn";
import Schools from "./components/Schools";
import Smiles from "./components/Smiles";
import { NotFound, Privacy } from "./components/Simple";
import Volunteer from "./components/Volunteer";

// Hash routes (#/learn, #/volunteer) so the site works on GitHub Pages with no server rewrites.
const pages: Record<string, { title: string; Page: () => React.JSX.Element }> = {
  "": { title: "", Page: Home },
  smiles: { title: "Green County Smiles", Page: Smiles },
  learn: { title: "Learn the basics", Page: Learn },
  volunteer: { title: "Join the volunteers", Page: Volunteer },
  schools: { title: "Register your school", Page: Schools },
  privacy: { title: "Privacy and terms", Page: Privacy },
  // Dormant: the first "Hate the dentist?" homepage. Kept for later, linked from nowhere.
  classic: { title: "Hate the dentist?", Page: Hero },
};
const notFound = { title: "Page not found", Page: NotFound };
// Light or dark, remembered on this device. Storage can throw in private mode, so fall back to the system setting.
const THEME_KEY = "owc-theme";
const initialMode = (): "light" | "dark" => {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    /* ignore */
  }
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
};
const readRoute = () => window.location.hash.replace(/^#\/?/, "");

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const page = pages[route] ?? notFound;
  const first = useRef(true);
  const [mode, setMode] = useState(initialMode);
  const toggleMode = () =>
    setMode((m) => {
      const next = m === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    document.title = page.title ? `${page.title} · Oral Wellness Clinic` : "Oral Wellness Clinic";
    if (first.current) {
      first.current = false;
      return;
    }
    // Screen readers get no page-load cue on a hash change, so move focus to the new page heading.
    window.scrollTo(0, 0);
    const h1 = document.querySelector<HTMLElement>("h1");
    if (h1) {
      h1.tabIndex = -1;
      h1.focus({ preventScroll: true });
    }
  }, [page]);

  return (
    <Theme theme={themes[defaultThemeSlug]} mode={mode}>
      <AppShell
        height="auto"
        variant="surface"
        topNav={
          <TopNav
            label="Main"
            heading={<TopNavHeading heading="Oral Wellness Clinic" headingHref="#/" logo={<Icon icon={Tooth} color="accent" size="lg" />} />}
            startContent={[...nav, { label: "Volunteer", href: "#/volunteer" }].map((l) => (
              <TopNavItem key={l.href} label={l.label} href={l.href} isSelected={l.href === `#/${route}`} />
            ))}
            endContent={
              <Button
                label={mode === "dark" ? "Switch to light theme" : "Switch to dark theme"}
                isIconOnly
                variant="ghost"
                size="sm"
                icon={<Icon icon={mode === "dark" ? Sun : Moon} />}
                onClick={toggleMode}
              />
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
