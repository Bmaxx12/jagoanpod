import type { NextConfig } from "next";

// Static export untuk shared hosting cPanel. cacheComponents dan
// partialPrefetching bawaan template sengaja dihapus: tidak didukung export.
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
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
