import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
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
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
};

export default nextConfig;
