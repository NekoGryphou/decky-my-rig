import "@testing-library/jest-dom/vitest";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

// noinspection TypeScriptUnresolvedReference
vi.mock("@decky/api", async () => (await import("./decky.fixtures")).deckyApi);
// noinspection TypeScriptUnresolvedReference
vi.mock("@decky/ui", async () => (await import("./decky.fixtures")).deckyUi);

import { TitleView } from "./title.view";
import {
  SETTINGS_QUICKSTART_ROUTE,
  SETTINGS_RIGS_ROUTE,
} from "./routes.consts";
import { deferred, mocks, resetDeckyMocks } from "./decky.fixtures";

beforeEach(() => resetDeckyMocks());

describe("TitleView", () => {
  it.each([
    [
      "has not saved a PC yet",
      { pcs: [], setup_seen: false },
      SETTINGS_QUICKSTART_ROUTE,
    ],
    ["has saved a PC", { pcs: [], setup_seen: true }, SETTINGS_RIGS_ROUTE],
    ["cannot be read", null, SETTINGS_RIGS_ROUTE],
  ])(
    "opens the settings from the cog when setup %s",
    async (_, reply, route) => {
      if (reply) mocks.settings.mockResolvedValue(reply);
      else mocks.settings.mockRejectedValue(new Error("backend reloading"));
      render(<TitleView />);
      fireEvent.click(
        screen.getByRole("button", { name: "Open Decky My Rig settings" }),
      );
      await waitFor(() => expect(mocks.navigate).toHaveBeenCalledWith(route));
    },
  );

  it("opens the settings once when the cog is tapped twice while they load", async () => {
    const settings = deferred<{ pcs: []; setup_seen: boolean }>();
    mocks.settings.mockReturnValue(settings.promise);
    render(<TitleView />);
    const cog = screen.getByRole("button", {
      name: "Open Decky My Rig settings",
    });
    fireEvent.click(cog);
    fireEvent.click(cog);
    settings.resolve({ pcs: [], setup_seen: true });
    await waitFor(() =>
      expect(mocks.navigate).toHaveBeenCalledWith(SETTINGS_RIGS_ROUTE),
    );
    expect(mocks.navigate).toHaveBeenCalledTimes(1);
  });
});
