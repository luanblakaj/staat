import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: {
    formats: ['image/avif', 'image/webp'],
    // Preserve uploaded originals. Runtime image transformation depends on
    // CPU-specific native binaries that are intentionally not required here.
    unoptimized: true,
  },
}

export default withPayload(nextConfig)
