import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "@spicyscratch/spicyscratch/index.css";

import type * as Tspicyscratch from "@spicyscratch/spicyscratch";

import App from "./components/ExampleApp";

declare global {
  interface Window {
    spicyscratchLib: typeof Tspicyscratch;
  }
}

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);
const { spicyscratch } = window.spicyscratchLib;
root.render(
  <StrictMode>
    <App
      appTitle={"spicyscratch Example"}
      useCustom={(api: any, args?: any[]) => {}}
      spicyscratchLib={window.spicyscratchLib}
    >
      <spicyscratch />
    </App>
  </StrictMode>,
);
