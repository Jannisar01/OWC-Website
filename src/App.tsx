import { useEffect, useRef, useState } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Learn from "./components/Learn";
import Volunteer from "./components/Volunteer";

// Hash routes (#/learn, #/volunteer) so the site works on GitHub Pages with no server rewrites.
const pages: Record<string, { title: string; Page: () => React.JSX.Element }> = {
  learn: { title: "Learn the basics", Page: Learn },
  volunteer: { title: "Join the volunteers", Page: Volunteer },
};
const readRoute = () => window.location.hash.replace(/^#\/?/, "");

export default function App() {
  const [route, setRoute] = useState(readRoute);
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  useEffect(() => {
    const onHash = () => setRoute(readRoute());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const page = pages[route];

  useEffect(() => {
    document.title = page ? `${page.title} · Oral Wellness` : "Oral Wellness";
    if (first.current) {
      first.current = false;
      return;
    }
    // Screen readers get no page-load cue on a hash change, so move focus to the new page.
    window.scrollTo(0, 0);
    main.current?.focus({ preventScroll: true });
  }, [page]);

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <main ref={main} tabIndex={-1} className="flex-1 outline-none">
        {page ? <page.Page /> : <Hero />}
      </main>
      <Footer />
    </div>
  );
}
