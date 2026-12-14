import { describe, expect, it } from "vitest";
import { detectPlatform } from "@download/utils/platform.utils";
import type { ClientHints } from "@download/types/download.types";
import { FIREFOX_LINUX } from "@download-tests/fixtures/download.fixtures";

const hints = (
  platform: string,
  architecture: string,
  bitness: string,
): ClientHints => ({
  platform,
  architecture,
  bitness,
});

const FIREFOX_WINDOWS =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:130.0) Gecko/20100101 Firefox/130.0";
const FIREFOX_LINUX_ARM =
  "Mozilla/5.0 (X11; Linux aarch64; rv:130.0) Gecko/20100101 Firefox/130.0";
const SAFARI_MAC =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 Version/17.0 Safari/605.1.15";
const CHROME_ANDROID =
  "Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 Chrome/130.0 Mobile";
const SAFARI_IOS =
  "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15";
const CHROME_OS =
  "Mozilla/5.0 (X11; CrOS x86_64 14541.0.0) AppleWebKit/537.36 Chrome/130.0";

describe("detectPlatform with client hints", () => {
  it("tells Windows on ARM", () => {
    expect(
      detectPlatform({ userAgent: "", hints: hints("Windows", "arm", "64") }),
    ).toEqual({
      os: "windows",
      arch: "aarch64",
    });
  });

  it("tells Windows on 64-bit Intel/AMD", () => {
    expect(
      detectPlatform({ userAgent: "", hints: hints("Windows", "x86", "64") }),
    ).toEqual({
      os: "windows",
      arch: "x86_64",
    });
  });

  it("does not guess a 32-bit x86 Windows", () => {
    expect(
      detectPlatform({ userAgent: "", hints: hints("Windows", "x86", "32") }),
    ).toEqual({
      os: "windows",
      arch: "unsupported",
    });
  });

  it("does not offer 64-bit ARM files to a 32-bit ARM Linux", () => {
    expect(
      detectPlatform({ userAgent: "", hints: hints("Linux", "arm", "32") }),
    ).toEqual({
      os: "linux",
      arch: "unsupported",
    });
  });

  it("tells Linux and its architecture", () => {
    expect(
      detectPlatform({ userAgent: "", hints: hints("Linux", "arm", "64") }),
    ).toEqual({
      os: "linux",
      arch: "aarch64",
    });
  });

  it.each(["Android", "macOS", "Chrome OS"])(
    "treats %s as other",
    (platform) => {
      expect(
        detectPlatform({ userAgent: "", hints: hints(platform, "x86", "64") })
          .os,
      ).toBe("other");
    },
  );

  it("falls back to the user agent when the hints name no platform", () => {
    expect(
      detectPlatform({ userAgent: FIREFOX_LINUX, hints: hints("", "", "") }),
    ).toEqual({
      os: "linux",
      arch: "x86_64",
    });
  });
});

describe("detectPlatform with the user agent only", () => {
  it("knows Windows but not its architecture", () => {
    expect(detectPlatform({ userAgent: FIREFOX_WINDOWS, hints: null })).toEqual(
      {
        os: "windows",
        arch: null,
      },
    );
  });

  it("reads an ARM64 Windows marker", () => {
    expect(
      detectPlatform({
        userAgent: "Mozilla/5.0 (Windows NT 10.0; ARM64) Edge",
        hints: null,
      }),
    ).toEqual({ os: "windows", arch: "aarch64" });
  });

  it("tells Linux x86_64 and aarch64", () => {
    expect(detectPlatform({ userAgent: FIREFOX_LINUX, hints: null })).toEqual({
      os: "linux",
      arch: "x86_64",
    });
    expect(
      detectPlatform({ userAgent: FIREFOX_LINUX_ARM, hints: null }),
    ).toEqual({
      os: "linux",
      arch: "aarch64",
    });
  });

  it("reads arm64 as aarch64", () => {
    expect(
      detectPlatform({ userAgent: "X11; Linux arm64", hints: null }).arch,
    ).toBe("aarch64");
  });

  it("leaves a Linux without architecture unknown", () => {
    expect(
      detectPlatform({ userAgent: "Mozilla/5.0 (X11; Linux)", hints: null }),
    ).toEqual({
      os: "linux",
      arch: null,
    });
  });

  it.each([SAFARI_MAC, CHROME_ANDROID, SAFARI_IOS, CHROME_OS, ""])(
    "treats %j as other",
    (userAgent) => {
      expect(detectPlatform({ userAgent, hints: null }).os).toBe("other");
    },
  );
});
