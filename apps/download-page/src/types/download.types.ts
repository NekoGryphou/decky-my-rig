import type { ARCHITECTURES } from "@download/consts/download.consts";

/**
 * @export
 * @desc CPU architectures of the release files.
 */
export type Arch = (typeof ARCHITECTURES)[number];

/**
 * @export
 * @desc Operating systems the page tells apart.
 */
export type Os = "windows" | "linux" | "other";

// - Identifiers of the links the page can show.
type LinkId = `${"windows" | "linux"}-${Arch}` | "latest";

/**
 * @export
 * @desc The visitor's system.
 *
 * @property os - Operating system.
 * @property arch - Architecture, `"unsupported"` for one without release files, `null` when it can't be told.
 */
export interface Platform {
  /** Operating system. */
  os: Os;
  /** Architecture, `"unsupported"` for one without release files, `null` when it can't be told. */
  arch: Arch | "unsupported" | null;
}

/**
 * @export
 * @desc The values of `navigator.userAgentData.getHighEntropyValues`.
 *
 * @property platform - Operating system name.
 * @property architecture - CPU family, such as `x86` or `arm`.
 * @property bitness - Word size, such as `64`.
 */
export interface ClientHints {
  /** Operating system name. */
  platform: string;
  /** CPU family, such as `x86` or `arm`. */
  architecture: string;
  /** Word size, such as `64`. */
  bitness: string;
}

/**
 * @export
 * @desc What the browser tells about the system.
 *
 * @property userAgent - The `navigator.userAgent` string.
 * @property hints - Client hints, `null` where the browser has none.
 */
export interface PlatformInput {
  /** The `navigator.userAgent` string. */
  userAgent: string;
  /** Client hints, `null` where the browser has none. */
  hints: ClientHints | null;
}

/**
 * @export
 * @desc The part of `Navigator` the page reads.
 *
 * @property userAgent - The user agent string.
 * @property userAgentData - Client hints API, Chromium only.
 */
export interface NavigatorLike {
  /** The user agent string. */
  userAgent: string;
  /** Client hints API, Chromium only. */
  userAgentData?: {
    getHighEntropyValues: (hints: string[]) => Promise<Partial<ClientHints>>;
  };
}

/**
 * @export
 * @desc One link the page shows.
 *
 * @property id - Which link of the shell it fills.
 * @property label - Link text.
 * @property href - Link target.
 * @property primary - Whether it is the recommended choice.
 */
export interface DownloadLink {
  /** Which link of the shell it fills. */
  id: LinkId;
  /** Link text. */
  label: string;
  /** Link target. */
  href: string;
  /** Whether it is the recommended choice. */
  primary: boolean;
}

/**
 * @export
 * @desc What the page shows.
 *
 * @property message - Sentence above the links, `null` for none.
 * @property cliHeading - Heading above the command line links, `null` for none.
 * @property links - Links to show, in order.
 */
export interface DownloadChoice {
  /** Sentence above the links, `null` for none. */
  message: string | null;
  /** Heading above the command line links, `null` for none. */
  cliHeading: string | null;
  /** Links to show, in order. */
  links: DownloadLink[];
}

/**
 * @export
 * @desc Everything {@link downloadChoice} decides on.
 *
 * @property version - The `v` parameter as `X.Y.Z`, `null` when missing or malformed.
 * @property releaseExists - Whether GitHub has the release.
 * @property platform - The visitor's system.
 */
export interface ChoiceInput {
  /** The `v` parameter as `X.Y.Z`, `null` when missing or malformed. */
  version: string | null;
  /** Whether GitHub has the release. */
  releaseExists: boolean;
  /** The visitor's system. */
  platform: Platform;
}
