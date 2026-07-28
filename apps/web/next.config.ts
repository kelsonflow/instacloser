import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typedRoutes: true,
  transpilePackages: ["@instacloser/ui", "@instacloser/shared", "@instacloser/database"]
};

export default nextConfig;
