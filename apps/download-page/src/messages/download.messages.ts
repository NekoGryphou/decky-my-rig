import type { Arch } from "@download/types/download.types";

// - Text of a command line link.
const CLI_GET = "Get the myrig command line";

// - How the links name each architecture, as the Windows installers do.
const ARCH_NAMES: Record<Arch, string> = {
  x86_64: "Intel/AMD (x64)",
  aarch64: "ARM64",
};

/**
 * @export
 * @desc The texts the script writes; the static ones live in `index.html`.
 */
export const messages = {
  windowsX64: `Download Host for ${ARCH_NAMES.x86_64}`,
  windowsArm: `Download Host for ${ARCH_NAMES.aarch64}`,
  cliGet: CLI_GET,
  cliHeading: "On Linux, use the myrig command line",
  otherPlatform: "Open this page on your Windows PC to install My Rig Host.",
  latest: "Get the latest Host release",
  /** Label of a command line link that names its architecture. */
  cliFor: (arch: Arch): string => `${CLI_GET} for ${ARCH_NAMES[arch]}`,
} as const;
