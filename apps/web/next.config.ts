import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    typedRoutes: true
  },
  transpilePackages: ["@instacloser/ui", "@instacloser/shared", "@instacloser/database"]
};

export default nextConfig;
