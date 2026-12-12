import type { NextConfig } from "next";

const CANONICAL_ORIGIN = "https://excelbase.fr";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  compress: true,
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "baseexcel.vercel.app",
          },
        ],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        statusCode: 301,
      },
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "www.excelbase.fr",
          },
        ],
        destination: `${CANONICAL_ORIGIN}/:path*`,
        statusCode: 301,
      },
    ];
  },
  async headers() {
    if (process.env.VERCEL_ENV === "preview") {
      return [
        {
          source: "/:path*",
          headers: [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow",
            },
          ],
        },
      ];
    }
    return [];
  },
};

export default nextConfig;
