import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone', // Azure App Service 배포 필수 설정
  reactStrictMode: true,
  poweredByHeader: false,
  compress: true,
  experimental: {
    optimizePackageImports: ["lucide-react", "recharts"]
  }
};

export default nextConfig;