import { VERSION_PATTERN } from "@download/consts/download.consts";
import { readPlatformInput } from "@download/services/platform.service";
import { releaseExists } from "@download/services/release.service";
import type {
  DownloadChoice,
  NavigatorLike,
} from "@download/types/download.types";
import { downloadChoice } from "@download/utils/choice.utils";
import { detectPlatform } from "@download/utils/platform.utils";

/**
 * @export
 * @desc Gathers the version, the release check and the system, then decides what to show.
 *
 * @param search - The query string of the page, such as `?v=1.2.3`.
 * @param navigator - The browser's `navigator`.
 * @param fetcher - The `fetch` function to use.
 *
 * @returns What the page shows.
 */
export async function loadChoice(
  search: string,
  navigator: NavigatorLike,
  fetcher: typeof fetch,
): Promise<DownloadChoice> {
  const requested = new URLSearchParams(search).get("v") ?? "";
  const version = VERSION_PATTERN.exec(requested)?.[1] ?? null;
  // ? The release check can take seconds; reading the browser's hints doesn't wait for it.
  const [input, exists] = await Promise.all([
    readPlatformInput(navigator),
    version !== null ? releaseExists(version, fetcher) : false,
  ]);
  return downloadChoice({
    version,
    releaseExists: exists,
    platform: detectPlatform(input),
  });
}
