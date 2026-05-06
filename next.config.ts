// import type { NextConfig } from 'next'

// const nextConfig: NextConfig = {
//   images: {
//     domains: ['images.unsplash.com', 'avatars.githubusercontent.com'],
//     formats: ['image/avif', 'image/webp'],
//     remotePatterns: [
//       {
//         protocol: 'https',
//         hostname: '**',
//       },
//     ],
//   },
//   experimental: {
//     optimizeCss: true,
//     optimizePackageImports: ['framer-motion', '@radix-ui/react-dialog'],
//   },
//   compress: true,
//   poweredByHeader: false,
//   reactStrictMode: true,
//   swcMinify: true,
//   compiler: {
//     removeConsole: process.env.NODE_ENV === 'production',
//   },
//   webpack: (config, { isServer }) => {
//     if (!isServer) {
//       config.resolve.fallback = {
//         fs: false,
//         net: false,
//         tls: false,
//       }
//     }
//     config.module.rules.push({
//       test: /\.worker\.ts$/,
//       loader: 'worker-loader',
//       options: {
//         filename: 'static/[hash].worker.js',
//       },
//     })
//     return config
//   },
// }

// export default nextConfig








import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    domains: ['images.unsplash.com', 'avatars.githubusercontent.com'],
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
  experimental: {
    optimizeCss: true,
    optimizePackageImports: ['framer-motion', '@radix-ui/react-dialog'],
  },
  compress: true,
  poweredByHeader: false,
  reactStrictMode: true,
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production',
  },
  // swcMinify is enabled by default in Next.js 15, no need to specify
}

export default nextConfig