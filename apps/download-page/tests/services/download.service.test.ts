import { describe, expect, it, vi } from "vitest";
import { loadChoice } from "@download/services/download.service";
import {
  FIREFOX_LINUX,
  responding,
} from "@download-tests/fixtures/download.fixtures";

const FIREFOX = { userAgent: FIREFOX_LINUX };

describe("loadChoice", () => {
  it("builds the choice from the query, the browser and GitHub", async () => {
    const choice = await loadChoice("?v=1.2.3", FIREFOX, responding(200));
    expect(choice.links.map((link) => link.id)).toEqual(["linux-x86_64"]);
  });

  it.each(["?v=1.2.3-a1b2c3d", "?v=1.2.3-2"])(
    "reads the release version from the Decky store's build %j",
    async (search) => {
      const fetcher = responding(200);
      const choice = await loadChoice(search, FIREFOX, fetcher);
      expect(choice.links.map((link) => link.href)).toEqual([
        "https://github.com/NekoGryphou/decky-my-rig/releases/download/v1.2.3/myrig-cli-v1.2.3-x86_64-linux.tar.gz",
      ]);
      expect(fetcher).toHaveBeenCalledWith(
        "https://api.github.com/repos/NekoGryphou/decky-my-rig/releases/tags/v1.2.3",
        expect.anything(),
      );
    },
  );

  it.each([
    [
      "a 32-bit ARM Linux",
      { platform: "Linux", architecture: "arm", bitness: "32" },
      "Chrome",
    ],
    [
      "a 32-bit Windows",
      { platform: "Windows", architecture: "x86", bitness: "32" },
      "Chrome",
    ],
  ])(
    "offers %s only the release page, no file it can't run",
    async (_, hints, userAgent) => {
      const navigator = {
        userAgent,
        userAgentData: {
          getHighEntropyValues: vi.fn().mockResolvedValue(hints),
        },
      };
      const choice = await loadChoice("?v=1.2.3", navigator, responding(200));
      expect(choice.links.map((link) => link.id)).toEqual(["latest"]);
    },
  );

  it.each([
    "Mozilla/5.0 (X11; Linux armv7l; rv:130.0) Gecko/20100101 Firefox/130.0",
    "Mozilla/5.0 (X11; Linux i686; rv:130.0) Gecko/20100101 Firefox/130.0",
  ])(
    "offers a 32-bit Linux user agent only the release page",
    async (userAgent) => {
      const choice = await loadChoice(
        "?v=1.2.3",
        { userAgent },
        responding(200),
      );
      expect(choice.links.map((link) => link.id)).toEqual(["latest"]);
    },
  );

  it("offers the latest release when GitHub has no such version", async () => {
    const choice = await loadChoice("?v=9.9.9", FIREFOX, responding(404));
    expect(choice.links.map((link) => link.id)).toEqual(["latest"]);
  });

  it.each([
    "",
    "?v=",
    "?v=1.2",
    "?v=v1.2.3",
    "?v=1.2.3-beta",
    "?v=1.2.3-A1B2C3D",
    "?v=1.2.3-a1b2c3d-1",
    "?v=1.2.3.4",
    "?v=latest",
    "?v=..%2F..%2F1.2.3",
  ])(
    "offers the latest release without asking GitHub for %j",
    async (search) => {
      const fetcher = responding(200);
      const choice = await loadChoice(search, FIREFOX, fetcher);
      expect(choice.links.map((link) => link.id)).toEqual(["latest"]);
      expect(fetcher).not.toHaveBeenCalled();
    },
  );
});
