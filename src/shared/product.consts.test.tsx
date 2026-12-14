import { describe, expect, it } from "vitest";
import manifest from "../../package.json";
import { DOWNLOAD_PAGE_URL } from "./product.consts";

describe("Download page URL", () => {
  it("carries the plugin version", () => {
    expect(DOWNLOAD_PAGE_URL).toBe(
      `nekogryphou.github.io/decky-my-rig/?v=${manifest.version}`,
    );
  });
});
