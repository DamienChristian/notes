import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["@testing-library/react", "@testing-library/user-event"],
  },
};

export default nextConfig;
