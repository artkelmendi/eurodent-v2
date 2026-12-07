import type { NextConfig } from "next";

// GitHub Pages serves the site from /eurodent-v2 — the workflow sets GITHUB_PAGES=true.
const isPages = process.env.GITHUB_PAGES === "true";
const base = isPages ? "/eurodent-v2" : "";

const nextConfig: NextConfig = {
  // static export (cacheComponents / partialPrefetching are not supported with it)
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  basePath: base,
  env: { NEXT_PUBLIC_BASE_PATH: base },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
