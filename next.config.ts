import type { NextConfig } from "next"

const isProd = process.env.NODE_ENV === "production"

const nextConfig: NextConfig = {
  // The `eslint` option was removed in Next.js 16 (`next build` no longer runs lint).
  typescript: {
    ignoreBuildErrors: isProd, // Skip TypeScript errors in production builds
  },
}

export default nextConfig
