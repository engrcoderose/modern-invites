import type { NextConfig } from "next";
import { marketingRedirects } from "./lib/marketing-routes";

const nextConfig: NextConfig = {
  webpack(config) {
    config.module.rules.push({
      test: /\.mp3$/i,
      type: "asset/resource",
      generator: { filename: "static/media/[name].[contenthash:8][ext]" },
    });
    return config;
  },
  // Concurrent local previews must not overwrite each other's generated assets.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  async redirects() {
    return [
      ...marketingRedirects,
      {
        source: "/",
        has: [
          {
            type: "host",
            value: "aljayandarlynwedding\\.moderninvites\\.com",
          },
        ],
        destination: "https://aljayanderlynwedding.moderninvites.com",
        permanent: true,
      },
      {
        source: "/aljay-and-erlyn",
        has: [
          {
            type: "host",
            value: "(?:www\\.)?moderninvites\\.com",
          },
        ],
        destination: "https://aljayanderlynwedding.moderninvites.com",
        permanent: true,
      },
      {
        source: "/ryan-and-anne",
        has: [
          {
            type: "host",
            value: "(?:www\\.)?moderninvites\\.com",
          },
        ],
        destination: "https://ryanandannewedding.moderninvites.com",
        permanent: true,
      },
      {
        source: "/anjo-and-jasmin",
        has: [
          {
            type: "host",
            value: "(?:www\\.)?moderninvites\\.com",
          },
        ],
        destination: "https://anjoandjasminwedding.moderninvites.com",
        permanent: true,
      },
      {
        source: "/darelle-and-roselle",
        destination: "/darell-and-roselle",
        permanent: true,
      },
      {
        source: "/leslie-and-john/:path*",
        destination: "/leslie-and-serj/:path*",
        permanent: true,
      },
      {
        source: "/jasmin-and-anjo",
        destination: "/joshua-and-bea-wedding",
        permanent: true,
      },
      {
        source: "/jasmin-and-anjo-wedding",
        destination: "/joshua-and-bea-wedding",
        permanent: true,
      },
      {
        source: "/joshua-and-bea",
        destination: "/joshua-and-bea-wedding",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        {
          source: "/",
          has: [{ type: "host", value: "bernieandglennawedding\\.moderninvites\\.com" }],
          destination: "/bernie-and-glenna",
        },
        {
          source: "/",
          has: [{ type: "host", value: "christinaandrebodenwedding\\.moderninvites\\.com" }],
          destination: "/christina-and-reboden",
        },
        {
          source: "/",
          has: [{ type: "host", value: "mariananddeejaywedding\\.moderninvites\\.com" }],
          destination: "/marian-and-deejay",
        },
        {
          source: "/calendar",
          has: [{ type: "host", value: "mariananddeejaywedding\\.moderninvites\\.com" }],
          destination: "/marian-and-deejay/calendar",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "jaydeeandbeawedding\\.moderninvites\\.com",
            },
          ],
          destination: "/jaydee-and-bea",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "aljayanderlynwedding\\.moderninvites\\.com",
            },
          ],
          destination: "/aljay-and-erlyn",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "edcelandaprealwedding\\.moderninvites\\.com",
            },
          ],
          destination: "/edcel-and-apreal",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "ryanandannewedding\\.moderninvites\\.com",
            },
          ],
          destination: "/ryan-and-anne",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "marioandinahwedding\\.moderninvites\\.com",
            },
          ],
          destination: "/mario-and-inah",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "anjoandjasminwedding\\.moderninvites\\.com",
            },
          ],
          destination: "/anjo-and-jasmin",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "leslieandserjwedding\\.moderninvites\\.com",
            },
          ],
          destination: "/leslie-and-serj",
        },
        {
          source: "/",
          has: [
            {
              type: "host",
              value: "seatfinder\\.anjoandjasminwedding\\.moderninvites\\.com",
            },
          ],
          destination: "/seat-finder/anjo-and-jasmin",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async headers() {
    return [
      {
        source: "/api/rsvp/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store, max-age=0",
          },
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "no-referrer",
          },
        ],
      },
    ];
  },
  images: {
    // Reuse stable invitation images for 31 days. When replacing a public or
    // remote image, change its filename/version URL (and remotePatterns if needed).
    // Static imports already receive content-hashed URLs when their files change.
    minimumCacheTTL: 31 * 24 * 60 * 60,
    // Permit the default and every quality currently used by invitations, while
    // preventing arbitrary optimizer requests from generating extra variants.
    qualities: [40, 75, 78, 82, 85, 88, 90, 92, 94, 95],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/ben-and-aj/images/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/edcel-and-apreal/images/prenup/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/edcel-and-apreal/images/story/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/darell-and-roselle/images/designs/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/mario-and-inah/images/designs/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/mario-and-inah/images/prenups/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/ryan-and-anne/images/prenups/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/jaydee-and-bea/images/designs/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/placeholder-images/prenups/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/aljay-and-erlyn/images/prenups/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/placeholder-images/joshua-and-bea/prenups/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/placeholder-images/joshua-and-bea/designs/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/anjo-and-jasmin/images/designs/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/anjo-and-jasmin/images/prenups/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/leslie-and-serj/prenups/**',
        search: '?v=20260929',
      },
      {
        protocol: 'https',
        hostname: 'assets.moderninvites.com',
        port: '',
        pathname: '/leslie-and-serj/**',
        search: '',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        port: '',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'plus.unsplash.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;

