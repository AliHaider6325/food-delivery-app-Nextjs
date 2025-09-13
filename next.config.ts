import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* other config options here */
  eslint: {
    // Allow builds to succeed even if there are ESLint errors/warnings
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;
