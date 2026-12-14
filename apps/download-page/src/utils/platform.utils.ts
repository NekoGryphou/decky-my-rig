import type {
  ClientHints,
  Os,
  Platform,
  PlatformInput,
} from "@download/types/download.types";

/**
 * @private
 * @desc Maps the client hint platform name to an operating system.
 *
 * @param platform - Value of the platform hint.
 *
 * @returns The operating system.
 */
function osFromHints(platform: string): Os {
  if (platform === "Windows") return "windows";
  if (platform === "Linux") return "linux";
  return "other";
}

/**
 * @private
 * @desc Reads the operating system from the user agent string.
 *
 * @param userAgent - The user agent string.
 *
 * @returns The operating system.
 */
function osFromUserAgent(userAgent: string): Os {
  // ! Android and ChromeOS user agents also say "Linux", so they are excluded first.
  if (/Android|iPhone|iPad|iPod|CrOS/.test(userAgent)) return "other";
  if (userAgent.includes("Windows")) return "windows";
  if (/Macintosh|Mac OS X/.test(userAgent)) return "other";
  if (/Linux|X11/.test(userAgent)) return "linux";
  return "other";
}

/**
 * @private
 * @desc Reads the architecture from client hints.
 *
 * @param hints - The client hints.
 *
 * @returns The architecture, `"unsupported"` for one without release files, `null` when the hints name none.
 */
function archFromHints({
  architecture,
  bitness,
}: ClientHints): Platform["arch"] {
  if (architecture === "") return null;
  if (architecture === "arm" && bitness === "64") return "aarch64";
  if (architecture === "x86" && bitness === "64") return "x86_64";
  return "unsupported";
}

/**
 * @private
 * @desc Reads the architecture from the user agent string.
 *
 * @param userAgent - The user agent string.
 *
 * @returns The architecture, `"unsupported"` for a 32-bit one, `null` when the string names none.
 */
function archFromUserAgent(userAgent: string): Platform["arch"] {
  // ? Windows user agents say "x64" on ARM too, so only an explicit ARM64 marker counts there.
  if (/aarch64|arm64/i.test(userAgent)) return "aarch64";
  if (/x86_64|x86-64|amd64/i.test(userAgent)) return "x86_64";
  if (/armv[67]|i[3-6]86/i.test(userAgent)) return "unsupported";
  return null;
}

/**
 * @export
 * @desc Works out the operating system and architecture, preferring client hints over the user agent.
 *
 * @param input - What the browser tells about the system.
 *
 * @returns The visitor's system.
 */
export function detectPlatform({ userAgent, hints }: PlatformInput): Platform {
  const hinted = hints !== null && hints.platform !== "";
  const os = hinted ? osFromHints(hints.platform) : osFromUserAgent(userAgent);
  const arch =
    (hinted ? archFromHints(hints) : null) ?? archFromUserAgent(userAgent);
  return { os, arch };
}
