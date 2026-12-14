import type {
  NavigatorLike,
  PlatformInput,
} from "@download/types/download.types";

/**
 * @export
 * @desc Reads what the browser tells about the system, asking for client hints where it has them.
 *
 * @param navigator - The browser's `navigator`.
 *
 * @returns The user agent and the client hints, `null` when the browser has none or refuses them.
 */
export async function readPlatformInput(
  navigator: NavigatorLike,
): Promise<PlatformInput> {
  const { userAgent, userAgentData } = navigator;
  if (userAgentData === undefined) return { userAgent, hints: null };
  try {
    const values = await userAgentData.getHighEntropyValues([
      "architecture",
      "bitness",
      "platform",
    ]);
    return {
      userAgent,
      hints: {
        platform: values.platform ?? "",
        architecture: values.architecture ?? "",
        bitness: values.bitness ?? "",
      },
    };
  } catch {
    return { userAgent, hints: null };
  }
}
