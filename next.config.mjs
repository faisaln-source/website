import mdx from "@next/mdx";

const withMDX = mdx({
  extension: /\.mdx?$/,
  options: {},
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  pageExtensions: ["ts", "tsx", "md", "mdx"],
  transpilePackages: ["next-mdx-remote"],
  images: {
    // 90 keeps the small text in product screens readable
    qualities: [75, 90],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.google.com",
        pathname: "**",
      },
    ],
  },
  sassOptions: {
    compiler: "modern",
    silenceDeprecations: ["legacy-js-api"],
  },
  async redirects() {
    return [
      // The old Vercel address serves the same site; send visitors and search engines to the real one
      {
        source: "/:path*",
        has: [{ type: "host", value: "makewise.vercel.app" }],
        destination: "https://www.makewise.co.in/:path*",
        permanent: true,
      },
      // /work/* only holds the template's sample projects
      {
        source: "/work/:path*",
        destination: "/services",
        permanent: true,
      },
    ];
  },
};

export default withMDX(nextConfig);
