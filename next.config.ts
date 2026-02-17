import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "cdn.dribbble.com", // Common portfolio image source
      },
      {
        protocol: "https",
        hostname: "images.unsplash.com", // Common placeholder source
      },
      {
        protocol: "https",
        hostname: "source.unsplash.com", // Unsplash random images
      },
      {
        protocol: "https",
        hostname: "ui-avatars.com",
      },
    ],
  },
};

export default nextConfig;
