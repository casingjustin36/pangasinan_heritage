/**
 * Prefix for files in /public. Empty when running locally; set to "/<repo-name>"
 * when the site is exported for GitHub Pages (see next.config.mjs).
 */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const asset = (path: string) => `${basePath}${path}`;

/** Every photo is exported at 480, 768 and 960 px wide (name-480.webp, name-768.webp, name.webp). */
export const photoSrcSet = (path: string) => {
  const base = asset(path).replace(/\.webp$/, "");
  return `${base}-480.webp 480w, ${base}-768.webp 768w, ${base}.webp 960w`;
};
