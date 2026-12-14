import { describe, expect, it, vi } from "vitest";
import { readPlatformInput } from "@download/services/platform.service";

describe("readPlatformInput", () => {
  it("returns the user agent without hints where the browser has none", async () => {
    expect(await readPlatformInput({ userAgent: "Firefox" })).toEqual({
      userAgent: "Firefox",
      hints: null,
    });
  });

  it("asks for platform, architecture and bitness", async () => {
    const getHighEntropyValues = vi.fn().mockResolvedValue({
      platform: "Windows",
      architecture: "arm",
      bitness: "64",
    });
    const input = await readPlatformInput({
      userAgent: "Chrome",
      userAgentData: { getHighEntropyValues },
    });
    expect(getHighEntropyValues).toHaveBeenCalledWith([
      "architecture",
      "bitness",
      "platform",
    ]);
    expect(input.hints).toEqual({
      platform: "Windows",
      architecture: "arm",
      bitness: "64",
    });
  });

  it("falls back to the user agent when the hints are refused", async () => {
    const getHighEntropyValues = vi
      .fn()
      .mockRejectedValue(new Error("blocked"));
    expect(
      await readPlatformInput({
        userAgent: "Chrome",
        userAgentData: { getHighEntropyValues },
      }),
    ).toEqual({ userAgent: "Chrome", hints: null });
  });
});
