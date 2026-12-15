import type { NextConfig } from "next"
import { withCache } from "@mrjasonroy/cache-components-cache-handler"

const nextConfig: NextConfig = withCache({
  partialPrefetching: true,
  cacheComponents: true,
  images: {
    remotePatterns: [{ hostname: "images.unsplash.com" }],
  },
  output: "standalone",
  logging: {
    fetches: {
      fullUrl: true,
    },
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
}, { useCache: "redis" })

export default nextConfig
