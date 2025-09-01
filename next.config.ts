import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    PORT: "3100",
    NEXT_PUBLIC_API_URL: "http://localhost:3000/v1",
    // NEXT_PUBLIC_API_URL: "https://api.mysubito.net/v1",
    NEXT_PUBLIC_ENV: "production",
  },
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "3000",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "api.mysubito.net",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "mysubito.net",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
    ],
  },

  // Configuration pour gérer les images externes
  // images: {
  //   domains: ['localhost', 'api.mysubito.net'],
  //   remotePatterns: [
  //     {
  //       protocol: 'http',
  //       hostname: 'localhost',
  //       port: '3000',
  //       pathname: '/**',
  //     },
  //     {
  //       protocol: 'https',
  //       hostname: 'api.mysubito.net',
  //       pathname: '/**',
  //     },
  //   ],
  // },

  // Configuration du proxy pour éviter les problèmes CORS
  async rewrites() {
    return [
      {
        source: "/api/proxy/:path*",
        destination: "http://api.mysubito.net/v1/:path*",
        //destination: 'http://localhost:3000/v1/:path*',
        // destination: 'https://api.mysubito.net/v1/:path*',
      },
    ];
  },

  // Headers CORS
  async headers() {
    return [
      {
        source: "/api/:path*",
        headers: [
          { key: "Access-Control-Allow-Credentials", value: "true" },
          { key: "Access-Control-Allow-Origin", value: "*" },
          {
            key: "Access-Control-Allow-Methods",
            value: "GET,DELETE,PATCH,POST,PUT",
          },
          {
            key: "Access-Control-Allow-Headers",
            value:
              "X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
