import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/smartapp",
  assetPrefix: "/smartapp",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
