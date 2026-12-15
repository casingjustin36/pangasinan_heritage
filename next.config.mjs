/** @type {import('next').NextConfig} */

// On GitHub Pages a project site lives under https://<user>.github.io/<repo>/.
// The deploy workflow reads that "/<repo>" part from actions/configure-pages and
// passes it in as PAGES_BASE_PATH. Locally it is empty, so `npm run dev` works at "/".
const basePath = process.env.PAGES_BASE_PATH ?? "";

const nextConfig = {
  // Deliverable 2.1: Static Site Generation. `next build` writes plain HTML/CSS/JS
  // for every page into ./out, so no Node.js server is needed.
  output: "export",
  // /stops/hundred-islands/ is exported as stops/hundred-islands/index.html, which GitHub Pages serves directly.
  trailingSlash: true,
  basePath,
  // There is no server to resize images in a static export; photos are pre-sized WebP files.
  images: { unoptimized: true },
  // lib/basePath.ts adds this prefix to files from /public (photos).
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
