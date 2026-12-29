import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  poweredByHeader: false,
  images: {
    localPatterns: [
      { pathname: "/mail.webp" },
      { pathname: "/flora.webp" },
      { pathname: "/sunflowers.webp" },
    ],
  },
  outputFileTracingIncludes: {
    "/media/*": ["./private-media/**/*"],
    "/": ["./private-media/**/*"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive, nosnippet",
          },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; media-src 'self'; img-src 'self' data: blob:",
          },
        ],
      },
    ];
  },
};
export default config;
