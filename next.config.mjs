/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.artic.edu",
        pathname: "/iiif/2/**",
      },
      {
        protocol: "https",
        hostname: "api.artic.edu",
        pathname: "/iiif/2/**",
      },
    ],
  },
};

export default nextConfig;
