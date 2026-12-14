import { describe, expect, it, vi } from "vitest";
import { RELEASE_CHECK_TIMEOUT_MS } from "@download/consts/download.consts";
import { releaseExists } from "@download/services/release.service";
import { responding } from "@download-tests/fixtures/download.fixtures";

describe("releaseExists", () => {
  it("asks GitHub about the tag of the version", async () => {
    const fetcher = responding(200);
    await releaseExists("1.2.3", fetcher);
    expect(fetcher).toHaveBeenCalledWith(
      "https://api.github.com/repos/NekoGryphou/decky-my-rig/releases/tags/v1.2.3",
      expect.anything(),
    );
  });

  it("gives up on the request after a timeout, so a stalled network can't hold the page", async () => {
    const timeout = new AbortController();
    const timer = vi
      .spyOn(AbortSignal, "timeout")
      .mockReturnValue(timeout.signal);
    const stalled = vi.fn(
      (_url: string, init: RequestInit) =>
        new Promise<Response>((_, reject) => {
          init.signal?.addEventListener("abort", () =>
            reject(new DOMException("timed out", "TimeoutError")),
          );
        }),
    ) as unknown as typeof fetch;
    const answer = releaseExists("1.2.3", stalled);
    expect(timer).toHaveBeenCalledWith(RELEASE_CHECK_TIMEOUT_MS);
    timeout.abort();
    expect(await answer).toBe(true);
  });

  it("is true when the release is there", async () => {
    expect(await releaseExists("1.2.3", responding(200))).toBe(true);
  });

  it("is false when GitHub answers 404", async () => {
    expect(await releaseExists("1.2.3", responding(404))).toBe(false);
  });

  it.each([403, 429, 500])(
    "assumes the release exists on a %i answer",
    async (status) => {
      expect(await releaseExists("1.2.3", responding(status))).toBe(true);
    },
  );

  it("assumes the release exists when the network fails", async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValue(new TypeError("offline")) as unknown as typeof fetch;
    expect(await releaseExists("1.2.3", fetcher)).toBe(true);
  });
});
