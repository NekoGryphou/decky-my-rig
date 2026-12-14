// - Author's GitHub account, which owns the repository.
const OWNER = "NekoGryphou";

// - GitHub repository that hosts the releases.
const REPOSITORY = `${OWNER}/decky-my-rig`;

/**
 * @export
 * @desc The author's GitHub profile.
 */
export const AUTHOR_URL = `https://github.com/${OWNER}`;

/**
 * @export
 * @desc The repository's page.
 */
export const REPOSITORY_URL = `https://github.com/${REPOSITORY}`;

/**
 * @export
 * @desc Page listing every release.
 */
export const RELEASES_URL = `${REPOSITORY_URL}/releases`;

/**
 * @export
 * @desc Page of the newest release.
 */
export const LATEST_RELEASE_URL = `${RELEASES_URL}/latest`;

/**
 * @export
 * @desc Folder prefix of release downloads; the tag and the asset name follow.
 */
export const DOWNLOAD_URL = `${RELEASES_URL}/download`;

/**
 * @export
 * @desc GitHub API prefix that answers whether a release tag exists.
 */
export const RELEASE_TAG_API_URL = `https://api.github.com/repos/${REPOSITORY}/releases/tags`;

/**
 * @export
 * @desc How long the release check may take before the page shows the links anyway.
 */
export const RELEASE_CHECK_TIMEOUT_MS = 4000;

/**
 * @export
 * @desc Accepted shape of the `v` query parameter: the release version `X.Y.Z`, captured, then optionally the
 * suffix the Decky store adds to its builds, a 7-character commit hash or a revision number.
 */
export const VERSION_PATTERN = /^(\d+\.\d+\.\d+)(?:-(?:[0-9a-f]{7}|\d+))?$/;

/**
 * @export
 * @desc Architectures of the release files, in display order.
 */
export const ARCHITECTURES = ["x86_64", "aarch64"] as const;
