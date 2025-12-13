import React from "react";

import { resolvablePromise } from "@spicyscratch/common";

import { spicyscratch } from "../index";

import { Pointer } from "./helpers/ui";
import { act, render } from "./test-utils";

import type { spicyscratchImperativeAPI } from "../types";

describe("setActiveTool()", () => {
  const h = window.h;

  let spicyscratchAPI: spicyscratchImperativeAPI;

  const mouse = new Pointer("mouse");

  beforeEach(async () => {
    const spicyscratchAPIPromise = resolvablePromise<spicyscratchImperativeAPI>();
    await render(
      <spicyscratch
        spicyscratchAPI={(api) => spicyscratchAPIPromise.resolve(api as any)}
      />,
    );
    spicyscratchAPI = await spicyscratchAPIPromise;
  });

  it("should expose setActiveTool on package API", () => {
    expect(spicyscratchAPI.setActiveTool).toBeDefined();
    expect(spicyscratchAPI.setActiveTool).toBe(h.app.setActiveTool);
  });

  it("should set the active tool type", async () => {
    expect(h.state.activeTool.type).toBe("selection");
    act(() => {
      spicyscratchAPI.setActiveTool({ type: "rectangle" });
    });
    expect(h.state.activeTool.type).toBe("rectangle");

    mouse.down(10, 10);
    mouse.up(20, 20);

    expect(h.state.activeTool.type).toBe("selection");
  });

  it("should support tool locking", async () => {
    expect(h.state.activeTool.type).toBe("selection");
    act(() => {
      spicyscratchAPI.setActiveTool({ type: "rectangle", locked: true });
    });
    expect(h.state.activeTool.type).toBe("rectangle");

    mouse.down(10, 10);
    mouse.up(20, 20);

    expect(h.state.activeTool.type).toBe("rectangle");
  });

  it("should set custom tool", async () => {
    expect(h.state.activeTool.type).toBe("selection");
    act(() => {
      spicyscratchAPI.setActiveTool({ type: "custom", customType: "comment" });
    });
    expect(h.state.activeTool.type).toBe("custom");
    expect(h.state.activeTool.customType).toBe("comment");
  });
});
