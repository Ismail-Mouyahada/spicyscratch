import React from "react";

import { spicyscratch, MainMenu } from "../../index";
import { render, queryAllByTestId } from "../../tests/test-utils";

describe("Test internal component fallback rendering", () => {
  it("should render only one menu per spicyscratch instance (custom menu first scenario)", async () => {
    const { container } = await render(
      <div>
        <spicyscratch>
          <MainMenu>test</MainMenu>
        </spicyscratch>
        <spicyscratch />
      </div>,
    );

    expect(queryAllByTestId(container, "main-menu-trigger")?.length).toBe(2);

    const excalContainers = container.querySelectorAll<HTMLDivElement>(
      ".spicyscratch-container",
    );

    expect(
      queryAllByTestId(excalContainers[0], "main-menu-trigger")?.length,
    ).toBe(1);
    expect(
      queryAllByTestId(excalContainers[1], "main-menu-trigger")?.length,
    ).toBe(1);
  });

  it("should render only one menu per spicyscratch instance (default menu first scenario)", async () => {
    const { container } = await render(
      <div>
        <spicyscratch />
        <spicyscratch>
          <MainMenu>test</MainMenu>
        </spicyscratch>
      </div>,
    );

    expect(queryAllByTestId(container, "main-menu-trigger")?.length).toBe(2);

    const excalContainers = container.querySelectorAll<HTMLDivElement>(
      ".spicyscratch-container",
    );

    expect(
      queryAllByTestId(excalContainers[0], "main-menu-trigger")?.length,
    ).toBe(1);
    expect(
      queryAllByTestId(excalContainers[1], "main-menu-trigger")?.length,
    ).toBe(1);
  });

  it("should render only one menu per spicyscratch instance (two custom menus scenario)", async () => {
    const { container } = await render(
      <div>
        <spicyscratch>
          <MainMenu>test</MainMenu>
        </spicyscratch>
        <spicyscratch>
          <MainMenu>test</MainMenu>
        </spicyscratch>
      </div>,
    );

    expect(queryAllByTestId(container, "main-menu-trigger")?.length).toBe(2);

    const excalContainers = container.querySelectorAll<HTMLDivElement>(
      ".spicyscratch-container",
    );

    expect(
      queryAllByTestId(excalContainers[0], "main-menu-trigger")?.length,
    ).toBe(1);
    expect(
      queryAllByTestId(excalContainers[1], "main-menu-trigger")?.length,
    ).toBe(1);
  });

  it("should render only one menu per spicyscratch instance (two default menus scenario)", async () => {
    const { container } = await render(
      <div>
        <spicyscratch />
        <spicyscratch />
      </div>,
    );

    expect(queryAllByTestId(container, "main-menu-trigger")?.length).toBe(2);

    const excalContainers = container.querySelectorAll<HTMLDivElement>(
      ".spicyscratch-container",
    );

    expect(
      queryAllByTestId(excalContainers[0], "main-menu-trigger")?.length,
    ).toBe(1);
    expect(
      queryAllByTestId(excalContainers[1], "main-menu-trigger")?.length,
    ).toBe(1);
  });
});
