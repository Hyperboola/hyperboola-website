/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      // Old URLs, kept working for links already shared (App Store, Instagram bio).
      { source: '/products', destination: '/oorbit', permanent: true },
      { source: '/data', destination: '/aperidata', permanent: true },
    ]
  },
}

module.exports = nextConfig
