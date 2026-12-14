import {
  RELEASE_CHECK_TIMEOUT_MS,
  RELEASE_TAG_API_URL,
} from "@download/consts/download.consts";

/**
 * @export
 * @desc Asks GitHub whether the release of a version exists.
 *
 * @param version - Version as `X.Y.Z`.
 * @param fetcher - The `fetch` function to use.
 *
 * @returns `false` only when GitHub answers 404; a network error, a timeout or a rate limit counts as `true`, because the links still work.
 */
export async function releaseExists(
  version: string,
  fetcher: typeof fetch,
): Promise<boolean> {
  try {
    const response = await fetcher(`${RELEASE_TAG_API_URL}/v${version}`, {
      signal: AbortSignal.timeout(RELEASE_CHECK_TIMEOUT_MS),
    });
    return response.status !== 404;
  } catch {
    return true;
  }
}
