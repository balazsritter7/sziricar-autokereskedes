import type { NextConfig } from "next";

const demoExport = process.env.DEMO_STATIC_EXPORT === "1";

const nextConfig: NextConfig = {
  ...(demoExport ? { output: "export" as const } : {}),
  trailingSlash: demoExport,
  poweredByHeader: false,
  images: {
    unoptimized: demoExport,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
