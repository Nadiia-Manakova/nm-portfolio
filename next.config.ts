import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Storybook лежить у public/storybook і потребує адреси зі слешем у кінці.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [{ source: "/storybook/", destination: "/storybook/index.html" }];
  },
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
