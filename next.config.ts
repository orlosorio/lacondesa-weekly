import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/wall-of-love",
        destination: "/spots",
        permanent: true,
      },
      {
        source: "/es/wall-of-love",
        destination: "/es/lugares",
        permanent: true,
      },
      {
        source: "/spots/condesa/cafe-milpa",
        destination: "/lists/best-coffee-shops-condesa",
        permanent: true,
      },
      {
        source: "/spots/condesa/tacos-orilla",
        destination: "/lists/where-to-eat-tacos-condesa-roma",
        permanent: true,
      },
      {
        source: "/spots/condesa/vino-sotano",
        destination: "/lists/best-bars-la-condesa",
        permanent: true,
      },
      {
        source: "/spots/roma-norte/osteria-roma",
        destination: "/spots/roma-norte",
        permanent: true,
      },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default nextConfig;
