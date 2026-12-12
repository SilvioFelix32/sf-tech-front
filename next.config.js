/** @type {import('next').NextConfig} */

const backendOrigin =
  process.env.BACKEND_ORIGIN ?? "https://sf-tech-back.onrender.com";
const salesApiOrigin =
  process.env.SALES_API_ORIGIN ?? "https://sf-tech-sales-api.onrender.com";

const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ['image/webp'],
    qualities: [75, 85],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.imgur.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'imgur.com',
        port: '',
        pathname: '/**',
      },
    ],
  },

  async headers() {
    return [
      {
        //matching all API routes
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          { key: "Access-Control-Allow-Methods", value: "GET,OPTIONS,PATCH,DELETE,POST,PUT" },
          { key: "Access-Control-Allow-Headers", value: "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version" },
        ]
      }
    ]
  },

  async rewrites() {
    return [
      {
        source: "/v1/:path*",
        destination: `${backendOrigin}/v1/:path*`,
      },
      {
        source: "/sales-api/:path*",
        destination: `${salesApiOrigin}/api/:path*`,
      },
    ];
  },

  transpilePackages: [
    'react-responsive-modal',
    '@bedrock-layout/use-forwarded-ref',
    '@bedrock-layout/use-stateful-ref',
  ],
}

module.exports = nextConfig