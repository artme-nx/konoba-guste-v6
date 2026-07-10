import type { NextConfig } from "next";

// Static export for GitHub Pages (served at /konoba-guste-v6/)
const nextConfig: NextConfig = {
  output: "export",
  basePath: process.env.NODE_ENV === "production" ? "/konoba-guste-v6" : "",
  images: { unoptimized: true },
};

export default nextConfig;
