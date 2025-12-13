import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { registerSW } from "virtual:pwa-register";

import "../spicyscratch-app/sentry";

import spicyscratchApp from "./App";

window.__spicyscratch_SHA__ = import.meta.env.VITE_APP_GIT_SHA;
const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);
registerSW();
root.render(
  <StrictMode>
    <spicyscratchApp />
  </StrictMode>,
);
