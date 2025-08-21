import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    PORT: "3200",
    // NEXT_PUBLIC_API_URL: "http://localhost:3000/v1",
    NEXT_PUBLIC_API_URL: "https://api.mysubito.net/v1",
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
    ],
  },
};

export default nextConfig;
