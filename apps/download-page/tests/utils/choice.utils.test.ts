import { describe, expect, it } from "vitest";
import { downloadChoice } from "@download/utils/choice.utils";
import type { ChoiceInput, Platform } from "@download/types/download.types";

const BASE = "https://github.com/NekoGryphou/decky-my-rig/releases";
const LATEST = {
  message: null,
  cliHeading: null,
  links: [
    {
      id: "latest",
      label: "Get the latest Host release",
      href: `${BASE}/latest`,
      primary: true,
    },
  ],
};

const input = (
  platform: Platform,
  version: string | null = "1.2.3",
  releaseExists = true,
): ChoiceInput => ({
  version,
  releaseExists,
  platform,
});

const hrefs = (platform: Platform): string[] =>
  downloadChoice(input(platform)).links.map((link) => link.href);

describe("downloadChoice without a usable release", () => {
  it("offers only the latest release without a version", () => {
    expect(
      downloadChoice(input({ os: "windows", arch: "x86_64" }, null)),
    ).toEqual(LATEST);
  });

  it("offers only the latest release when GitHub does not know the version", () => {
    expect(
      downloadChoice(input({ os: "linux", arch: null }, "1.2.3", false)),
    ).toEqual(LATEST);
  });
});

describe("downloadChoice on Windows", () => {
  it("highlights the x64 installer when the architecture is x86_64", () => {
    const choice = downloadChoice(input({ os: "windows", arch: "x86_64" }));
    expect(
      choice.links.map((link) => [link.id, link.href, link.primary]),
    ).toEqual([
      [
        "windows-x86_64",
        `${BASE}/download/v1.2.3/myrig-app-v1.2.3-x86_64-windows.exe`,
        true,
      ],
      [
        "windows-aarch64",
        `${BASE}/download/v1.2.3/myrig-app-v1.2.3-aarch64-windows.exe`,
        false,
      ],
    ]);
    expect(choice.links.map((link) => link.label)).toEqual([
      "Download Host for Intel/AMD (x64)",
      "Download Host for ARM64",
    ]);
  });

  it("highlights the ARM installer when the architecture is aarch64", () => {
    const choice = downloadChoice(input({ os: "windows", arch: "aarch64" }));
    expect(
      choice.links.filter((link) => link.primary).map((link) => link.id),
    ).toEqual(["windows-aarch64"]);
  });

  it("offers both and highlights none when the architecture is unknown", () => {
    const choice = downloadChoice(input({ os: "windows", arch: null }));
    expect(choice.links.map((link) => link.id)).toEqual([
      "windows-x86_64",
      "windows-aarch64",
    ]);
    expect(choice.links.some((link) => link.primary)).toBe(false);
    expect(choice.message).toBeNull();
  });
});

describe("downloadChoice on Linux", () => {
  it("offers the command line for the known architecture only", () => {
    const choice = downloadChoice(input({ os: "linux", arch: "aarch64" }));
    expect(hrefs({ os: "linux", arch: "aarch64" })).toEqual([
      `${BASE}/download/v1.2.3/myrig-cli-v1.2.3-aarch64-linux.tar.gz`,
    ]);
    expect(choice.links[0]?.label).toBe("Get the myrig command line");
    expect(choice.cliHeading).toBeNull();
  });

  it("offers both architectures when unknown", () => {
    expect(hrefs({ os: "linux", arch: null })).toEqual([
      `${BASE}/download/v1.2.3/myrig-cli-v1.2.3-x86_64-linux.tar.gz`,
      `${BASE}/download/v1.2.3/myrig-cli-v1.2.3-aarch64-linux.tar.gz`,
    ]);
  });

  it("names the architecture on each command line link when unknown", () => {
    expect(
      downloadChoice(input({ os: "linux", arch: null })).links.map(
        (link) => link.label,
      ),
    ).toEqual([
      "Get the myrig command line for Intel/AMD (x64)",
      "Get the myrig command line for ARM64",
    ]);
  });
});

describe("downloadChoice elsewhere", () => {
  it("asks for a Windows PC and lists both command lines under a heading", () => {
    const choice = downloadChoice(input({ os: "other", arch: null }));
    expect(choice.message).toBe(
      "Open this page on your Windows PC to install My Rig Host.",
    );
    expect(choice.cliHeading).toBe("On Linux, use the myrig command line");
    expect(choice.links.map((link) => link.id)).toEqual([
      "linux-x86_64",
      "linux-aarch64",
    ]);
  });
});
