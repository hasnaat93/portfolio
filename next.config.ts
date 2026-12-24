import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // The dark renders band visibly at the default quality of 75.
    qualities: [75, 85],
  },
  cacheComponents: true,
  partialPrefetching: true,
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
