import React from "react";
import ExecutionEnvironment from "@docusaurus/ExecutionEnvironment";
import initialData from "@site/src/initialData";
import { useColorMode } from "@docusaurus/theme-common";

import "@spicyscratch/spicyscratch/index.css";

let SpicyScratchComp = {};
if (ExecutionEnvironment.canUseDOM) {
  SpicyScratchComp = require("@spicyscratch/spicyscratch");
}
const SpicyScratch = React.forwardRef((props, ref) => {
  if (!window.spicyscratch_ASSET_PATH) {
    window.spicyscratch_ASSET_PATH =
      "https://esm.sh/@spicyscratch/spicyscratch@0.18.0/dist/prod/";
  }

  const { colorMode } = useColorMode();
  return <SpicyScratchComp.SpicyScratch theme={colorMode} {...props} ref={ref} />;
});
// Add react-live imports you need here
const SpicyScratchScope = {
  React,
  ...React,
  SpicyScratch,
  Footer: SpicyScratchComp.Footer,
  useDevice: SpicyScratchComp.useDevice,
  MainMenu: SpicyScratchComp.MainMenu,
  WelcomeScreen: SpicyScratchComp.WelcomeScreen,
  LiveCollaborationTrigger: SpicyScratchComp.LiveCollaborationTrigger,
  Sidebar: SpicyScratchComp.Sidebar,
  exportToCanvas: SpicyScratchComp.exportToCanvas,
  initialData,
  useI18n: SpicyScratchComp.useI18n,
  convertToSpicyScratchElements: SpicyScratchComp.convertToSpicyScratchElements,
  CaptureUpdateAction: SpicyScratchComp.CaptureUpdateAction,
};

export default SpicyScratchScope;
