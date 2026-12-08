import { createRoot, hydrateRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import type { DehydratedState } from "@tanstack/react-query";
import App from "./App.tsx";
import { isGlpPrerenderPath, readPrerenderState } from "./lib/prerender";
import "./index.css";

const root = document.getElementById("root")!;
const prerendered = root.dataset.prerendered === "glp" && isGlpPrerenderPath(window.location.pathname);
const dehydratedState = prerendered ? readPrerenderState(document) as DehydratedState : undefined;
const app = <HelmetProvider><App dehydratedState={dehydratedState} /></HelmetProvider>;

if (prerendered) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
