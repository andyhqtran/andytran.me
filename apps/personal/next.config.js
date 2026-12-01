/** @type {import('next').NextConfig} */
const nextConfig = {
  // Lets the dev server serve /_next/* assets to Amp orb portals.
  allowedDevOrigins: ["*.onamp.dev"],
  reactStrictMode: true,
  transpilePackages: [
    "@several/hooks",
    "@several/components",
    "@several/primitives",
  ],
};

module.exports = nextConfig;
