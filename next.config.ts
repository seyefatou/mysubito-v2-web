import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  env: {
    PORT: "3100",
    NEXT_PUBLIC_API_URL: "https://api.mysubito.net/v1",
    NEXT_PUBLIC_ENV: "production",
  },
};

export default nextConfig;
