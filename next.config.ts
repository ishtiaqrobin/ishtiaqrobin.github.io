import "./src/env";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "5mb",
    },
    // Inline the Tailwind CSS bundle into the HTML instead of serving it
    // as a separate render-blocking stylesheet. On Slow 4G the 38 KiB
    // CSS file delayed first paint by ~600 ms (blank white frames in the
    // PageSpeed filmstrip); inlining removes that request entirely.
    inlineCss: true,
    // Tree-shake the big icon/animation packages per import instead of
    // pulling their whole barrel files into the homepage bundle.
    optimizePackageImports: [
      "react-icons",
      "lucide-react",
      "framer-motion",
      "motion",
      "@tabler/icons-react",
    ],
  },
  async rewrites() {
    return [
      {
        // NEXT_PUBLIC_AUTH_URL is already https://...api/auth
        // so destination must be NEXT_PUBLIC_AUTH_URL/:path*
        // NOT NEXT_PUBLIC_AUTH_URL/api/auth/:path* (that doubles the path!)
        source: "/api/auth/:path*",
        destination: `${process.env.NEXT_PUBLIC_AUTH_URL}/:path*`,
      },
    ];

  },
  images: {
    // Serve AVIF/WebP where the browser supports them, and cap the
    // generated widths so project thumbnails are not served at 1463px
    // for a ~615px display slot.
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384, 640],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**",
      },
      {
        protocol: "http",
        hostname: "**",
      },
    ],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error"] } : false,
  },
};

export default nextConfig;
