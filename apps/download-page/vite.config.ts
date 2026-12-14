import { defineConfig } from "vitest/config";
import {
  AUTHOR_URL,
  RELEASES_URL,
  REPOSITORY_URL,
} from "./src/consts/download.consts";

// - The page's static links come from the same constants as the script's.
const PAGE_LINKS: Record<string, string> = {
  "%AUTHOR_URL%": AUTHOR_URL,
  "%RELEASES_URL%": RELEASES_URL,
  "%REPOSITORY_URL%": REPOSITORY_URL,
};

const src = new URL("./src", import.meta.url).pathname;
const tests = new URL("./tests", import.meta.url).pathname;

export default defineConfig({
  root: src,
  base: "./",
  plugins: [
    {
      name: "page-links",
      transformIndexHtml: (html: string): string =>
        Object.entries(PAGE_LINKS).reduce(
          (page, [key, url]) => page.replaceAll(key, url),
          html,
        ),
    },
  ],
  resolve: { alias: { "@download": src, "@download-tests": tests } },
  build: {
    outDir: new URL("../../out/download-page", import.meta.url).pathname,
    emptyOutDir: true,
    target: "es2022",
  },
  test: {
    name: "download-page",
    environment: "node",
    include: [`${tests}/**/*.test.ts`],
    restoreMocks: true,
    clearMocks: true,
  },
});
