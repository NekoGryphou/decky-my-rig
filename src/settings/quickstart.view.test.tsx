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
import { QuickstartView } from "./quickstart.view";
import { QUICKSTART_PROBLEMS } from "./quickstart.messages";
import { EditorNavigation } from "../shared/navigation.service";
import { SETTINGS_EDITOR_ROUTE } from "../shared/routes.consts";
import { mocks, resetDeckyMocks } from "../shared/decky.fixtures";

beforeEach(() => {
  EditorNavigation.reset();
  resetDeckyMocks();
});

describe("QuickstartView", () => {
  it("shows the install address with the plugin version", () => {
    render(<QuickstartView />);
    expect(
      screen.getByText(
        `nekogryphou.github.io/decky-my-rig/?v=${manifest.version}`,
      ),
    ).toBeInTheDocument();
  });

  it("walks through setup in numbered steps", () => {
    render(<QuickstartView />);
    const steps = screen.getAllByRole("listitem").slice(0, 3);
    expect(steps.map((step) => step.textContent)).toEqual([
      expect.stringMatching(/^1.*My Rig Host installer/),
      expect.stringMatching(/^2Open My Rig Host on the rig\./),
      expect.stringMatching(/^3Choose Add Rig/),
    ]);
  });

  it("gives waking and troubleshooting their own sections", () => {
    render(<QuickstartView />);
    for (const heading of ["Set up", "Waking the rig", "Troubleshooting"])
      expect(screen.getByText(heading)).toBeInTheDocument();
  });

  it("follows each problem with its fixes", () => {
    const { container } = render(<QuickstartView />);
    const text = container.textContent ?? "";
    for (const { problem, fixes } of QUICKSTART_PROBLEMS) {
      const at = text.indexOf(problem);
      expect(at).toBeGreaterThanOrEqual(0);
      for (const fix of fixes)
        expect(text.indexOf(fix.replace(/\*\*/g, ""), at)).toBeGreaterThan(at);
    }
  });

  it("opens the editor from the Quickstart", () => {
    render(<QuickstartView />);
    fireEvent.click(screen.getByRole("button", { name: "Add Rig" }));
    expect(mocks.navigate).toHaveBeenCalledWith(SETTINGS_EDITOR_ROUTE);
  });
});
