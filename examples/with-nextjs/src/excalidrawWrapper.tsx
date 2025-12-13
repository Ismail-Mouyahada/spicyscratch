"use client";
import * as spicyscratchLib from "@spicyscratch/spicyscratch";
import { spicyscratch } from "@spicyscratch/spicyscratch";

import "@spicyscratch/spicyscratch/index.css";

import App from "../../with-script-in-browser/components/ExampleApp";

const spicyscratchWrapper: React.FC = () => {
  return (
    <>
      <App
        appTitle={"spicyscratch with Nextjs Example"}
        useCustom={(api: any, args?: any[]) => {}}
        spicyscratchLib={spicyscratchLib}
      >
        <spicyscratch />
      </App>
    </>
  );
};

export default spicyscratchWrapper;
