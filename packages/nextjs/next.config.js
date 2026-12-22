// @ts-check
// @ts-ignore
const { withPlausibleProxy } = require("next-plausible");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: process.env.NEXT_PUBLIC_IGNORE_BUILD_ERROR === "true",
  },
  eslint: {
    ignoreDuringBuilds: process.env.NEXT_PUBLIC_IGNORE_BUILD_ERROR === "true",
  },
  async redirects() {
    return [
      {
        source: "/extensions",
        destination: "https://docs.scaffoldeth.io/build-with-ai/skills#skills-vs-extensions",
        statusCode: 301,
      },
      {
        source: "/extensions/:path*",
        destination: "https://docs.scaffoldeth.io/build-with-ai/skills#skills-vs-extensions",
        statusCode: 301,
      },
    ];
  },
};

module.exports = withPlausibleProxy()(nextConfig);
