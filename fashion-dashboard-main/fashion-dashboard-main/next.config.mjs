/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  env: {
    HOST_API: 'https://api.oliverfactory.com',
  },
  experimental: {
    optimizePackageImports: ['react-icons', 'iconsax-react'],
  },
  images: {
    domains: ['api.oliverfactory.com'],
  },
}

export default nextConfig
