import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Allow mobile devices on the same network to access the dev server
  allowedDevOrigins: ["192.168.1.5", "192.168.*"],
};

export default nextConfig;
