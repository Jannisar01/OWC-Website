import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import App, { notFound, pages } from "./App";

export { notFound, pages };
export const render = (route: string) =>
  renderToString(
    <StrictMode>
      <App route={route} />
    </StrictMode>,
  );
