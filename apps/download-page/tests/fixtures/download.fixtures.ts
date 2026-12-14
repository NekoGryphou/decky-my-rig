import { vi } from "vitest";

/**
 * @export
 * @desc User agent of Firefox on 64-bit x86 Linux, which sends no client hints.
 */
export const FIREFOX_LINUX =
  "Mozilla/5.0 (X11; Linux x86_64; rv:130.0) Gecko/20100101 Firefox/130.0";

/**
 * @export
 * @desc Builds a `fetch` stub that answers every request with a status.
 *
 * @param status - HTTP status of the answer.
 *
 * @returns The stub.
 */
export function responding(status: number): typeof fetch {
  return vi.fn().mockResolvedValue({ status }) as unknown as typeof fetch;
}
