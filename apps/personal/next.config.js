/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets the dev server serve /_next/* assets to Amp orb portals.
  allowedDevOrigins: ["*.onamp.dev"],
  reactStrictMode: true,
};

module.exports = nextConfig;
