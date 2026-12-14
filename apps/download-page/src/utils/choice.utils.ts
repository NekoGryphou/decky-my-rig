import {
  ARCHITECTURES,
  DOWNLOAD_URL,
  LATEST_RELEASE_URL,
} from "@download/consts/download.consts";
import { messages } from "@download/messages/download.messages";
import type {
  Arch,
  ChoiceInput,
  DownloadChoice,
  DownloadLink,
} from "@download/types/download.types";

/**
 * @private
 * @desc Builds the download address of a release file.
 *
 * @param version - Version as `X.Y.Z`.
 * @param asset - File name of the release asset.
 *
 * @returns The full download URL.
 */
function assetUrl(version: string, asset: string): string {
  return `${DOWNLOAD_URL}/v${version}/${asset}`;
}

/**
 * @private
 * @desc Builds the installer link for an architecture.
 *
 * @param version - Version as `X.Y.Z`.
 * @param arch - Installer architecture.
 * @param primary - Whether it is the recommended choice.
 *
 * @returns The link.
 */
function windowsLink(
  version: string,
  arch: Arch,
  primary: boolean,
): DownloadLink {
  return {
    id: `windows-${arch}`,
    label: arch === "x86_64" ? messages.windowsX64 : messages.windowsArm,
    href: assetUrl(version, `myrig-app-v${version}-${arch}-windows.exe`),
    primary,
  };
}

/**
 * @private
 * @desc Builds the command line archive link for an architecture.
 *
 * @param version - Version as `X.Y.Z`.
 * @param arch - Archive architecture.
 * @param label - Link text.
 *
 * @returns The link.
 */
function cliLink(version: string, arch: Arch, label: string): DownloadLink {
  return {
    id: `linux-${arch}`,
    label,
    href: assetUrl(version, `myrig-cli-v${version}-${arch}-linux.tar.gz`),
    primary: false,
  };
}

/**
 * @private
 * @desc Lists the command line links for the known architecture, or both when unknown.
 *
 * @param version - Version as `X.Y.Z`.
 * @param arch - The visitor's architecture, `null` when unknown.
 *
 * @returns The links.
 */
function cliLinks(version: string, arch: Arch | null): DownloadLink[] {
  if (arch !== null) return [cliLink(version, arch, messages.cliGet)];
  return ARCHITECTURES.map((each) =>
    cliLink(version, each, messages.cliFor(each)),
  );
}

/**
 * @export
 * @desc Decides which links the page shows and which one is highlighted.
 *
 * @param input - The version, whether its release exists and the visitor's system.
 *
 * @returns The message and links for the page.
 */
export function downloadChoice({
  version,
  releaseExists,
  platform,
}: ChoiceInput): DownloadChoice {
  // ? A system the release has no file for gets the release page, never a file it can't run.
  if (version === null || !releaseExists || platform.arch === "unsupported") {
    const latest: DownloadLink = {
      id: "latest",
      label: messages.latest,
      href: LATEST_RELEASE_URL,
      primary: true,
    };
    return {
      message: null,
      cliHeading: null,
      links: [latest],
    };
  }
  if (platform.os === "windows") {
    const links = ARCHITECTURES.map((arch) =>
      windowsLink(version, arch, arch === platform.arch),
    );
    return {
      message: null,
      cliHeading: null,
      links,
    };
  }
  if (platform.os === "linux") {
    return {
      message: null,
      cliHeading: null,
      links: cliLinks(version, platform.arch),
    };
  }
  return {
    message: messages.otherPlatform,
    cliHeading: messages.cliHeading,
    links: cliLinks(version, null),
  };
}
