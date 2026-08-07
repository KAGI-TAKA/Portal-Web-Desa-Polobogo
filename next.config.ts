import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        // Google Drive images
        protocol: "https",
        hostname: "drive.google.com",
      },
      {
        // Unsplash (placeholder sementara)
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        // Lh3 Google user content (Google Photos, Drive thumbnail)
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
    ],
  },
};

export default nextConfig;
