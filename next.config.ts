import type { NextConfig } from "next";

const hostingerExport = process.env.HOSTINGER_STATIC_EXPORT === "true";

const config: NextConfig = hostingerExport
  ? {
      output: "export",
      trailingSlash: false,
      images: { unoptimized: true },
    }
  : {
      async headers() {
        return [{
          source: "/:path*",
          headers: [
            { key: "X-Content-Type-Options", value: "nosniff" },
            { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
            { key: "X-Frame-Options", value: "DENY" },
            { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
            ...(process.env.VERCEL_ENV === "preview" ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
          ],
        }];
      },
    };

export default config;
