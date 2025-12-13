import React from "react";
import { vi } from "vitest";

import { resolvablePromise } from "@spicyscratch/common";

import { spicyscratch, CaptureUpdateAction } from "../../index";
import { API } from "../helpers/api";
import { Pointer } from "../helpers/ui";
import { render } from "../test-utils";

import type { spicyscratchImperativeAPI } from "../../types";

describe("event callbacks", () => {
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

  it("should trigger onChange on render", async () => {
    const onChange = vi.fn();

    const origBackgroundColor = h.state.viewBackgroundColor;
    spicyscratchAPI.onChange(onChange);
    API.updateScene({
      appState: { viewBackgroundColor: "red" },
      captureUpdate: CaptureUpdateAction.IMMEDIATELY,
    });
    expect(onChange).toHaveBeenCalledWith(
      // elements
      [],
      // appState
      expect.objectContaining({
        viewBackgroundColor: "red",
      }),
      // files
      {},
    );
    expect(onChange.mock?.lastCall?.[1].viewBackgroundColor).not.toBe(
      origBackgroundColor,
    );
  });

  it("should trigger onPointerDown/onPointerUp on canvas pointerDown/pointerUp", async () => {
    const onPointerDown = vi.fn();
    const onPointerUp = vi.fn();

    spicyscratchAPI.onPointerDown(onPointerDown);
    spicyscratchAPI.onPointerUp(onPointerUp);

    mouse.downAt(100);
    expect(onPointerDown).toHaveBeenCalledTimes(1);
    expect(onPointerUp).not.toHaveBeenCalled();
    mouse.up();
    expect(onPointerDown).toHaveBeenCalledTimes(1);
    expect(onPointerUp).toHaveBeenCalledTimes(1);
  });
});
