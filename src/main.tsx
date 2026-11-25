import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./index.css";
import App from "./App";
import { routeFromPath } from "./route";

// Old preview links used #/smiles style routes; send them to the real path.
if (location.hash.startsWith("#/")) location.replace("/" + location.hash.slice(2));

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App route={routeFromPath(location.pathname)} />
  </StrictMode>
);
// Prerendered pages arrive with HTML inside #root; the dev server's does not.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
