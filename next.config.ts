import type { NextConfig } from 'next'
import path from 'path'

const nextConfig: NextConfig = {
  turbopack: {
    // Anchor Turbopack to this project's root, not the pnpm workspace root
    root: path.resolve(__dirname),
  },
  images: {
    // Allow unoptimized images in dev when local photos haven't been added yet
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    // Optimise the font loading inlining
    optimizeCss: false,
  },
}

export default nextConfig
