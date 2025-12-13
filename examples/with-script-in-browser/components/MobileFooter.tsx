import React from "react";

import type * as Tspicyscratch from "@spicyscratch/spicyscratch";
import type { spicyscratchImperativeAPI } from "@spicyscratch/spicyscratch/types";

import CustomFooter from "./CustomFooter";

const MobileFooter = ({
  spicyscratchAPI,
  spicyscratchLib,
}: {
  spicyscratchAPI: spicyscratchImperativeAPI;
  spicyscratchLib: typeof Tspicyscratch;
}) => {
  const { useEditorInterface, Footer } = spicyscratchLib;

  const editorInterface = useEditorInterface();
  if (editorInterface.formFactor === "phone") {
    return (
      <Footer>
        <CustomFooter
          spicyscratchAPI={spicyscratchAPI}
          spicyscratchLib={spicyscratchLib}
        />
      </Footer>
    );
  }
  return null;
};
export default MobileFooter;
