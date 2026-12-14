import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// noinspection TypeScriptUnresolvedReference
vi.mock(
  "@decky/api",
  async () => (await import("../shared/decky.fixtures")).deckyApi,
);
// noinspection TypeScriptUnresolvedReference
vi.mock(
  "@decky/ui",
  async () => (await import("../shared/decky.fixtures")).deckyUi,
);

import manifest from "../../package.json";
import { CreditsView } from "./credits.view";
import { mocks, resetDeckyMocks } from "../shared/decky.fixtures";

beforeEach(() => resetDeckyMocks());

describe("CreditsView", () => {
  it("names the version, the author and the licence", () => {
    const { container } = render(<CreditsView />);
    expect(container).toHaveTextContent(`Version${manifest.version}`);
    expect(container).toHaveTextContent("Made byNekoGryphou");
    expect(container).toHaveTextContent("LicenseMIT");
  });

  it("opens the source code in the browser", () => {
    render(<CreditsView />);
    fireEvent.click(screen.getByText("GitHub"));
    expect(mocks.openWeb).toHaveBeenCalledWith(
      "https://github.com/NekoGryphou/decky-my-rig",
    );
  });
});
