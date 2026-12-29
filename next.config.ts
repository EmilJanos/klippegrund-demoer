import type { NextConfig } from "next";

// Indholdspolitik (Shield-test af Egebyg 29. dec.): browseren må kun hente scripts, billeder, video og skrift fra siden selv.
// 'unsafe-inline' er nødvendig for Next' egne små scripts og stilarter. Gælder alle demoer.
// Tilføjer du en ekstern tjeneste (fx YouTube eller et kort), skal den med her.
const csp = [
  "default-src 'self'",
  // I udvikling (npm run dev) skal React kunne køre eval; i produktion ikke.
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "media-src 'self' blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

// Demoerne er fiktive firmaer og må aldrig ende på Google.
const nextConfig: NextConfig = {
  poweredByHeader: false,
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Content-Security-Policy", value: csp },
        ],
      },
    ];
  },
};

export default nextConfig;
