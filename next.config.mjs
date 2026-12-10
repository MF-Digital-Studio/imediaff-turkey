/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
    qualities: [75, 90],
  },
  async redirects() {
    return [
      // One canonical host. /api is excluded so form submissions are never redirected.
      {
        source: '/:path((?!api/).*)',
        has: [{ type: 'host', value: 'www.imediaff.com' }],
        destination: 'https://imediaff.com/:path',
        permanent: true,
      },
      {
        source: '/case-studies',
        destination: '/events',
        permanent: false,
      },
      {
        source: '/case-studies/:path*',
        destination: '/events',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
