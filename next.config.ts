import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  async rewrites() {
    return [
      "/experience",
      "/projects",
      "/tech-stack",
      "/about",
      "/contact",
      "/coursework",
      "/cricket",
      "/residence-leadership",
      "/leadership",
      "/city",
      "/city/:room",
      "/city/:room/:station",
      "/projects/:project",
      "/work/:role",
      "/gallery/:project",
      "/recruiter/:track",
      "/recruiter/:track/:chapter",
    ].map((source) => ({ source, destination: "/" }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "no-referrer" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Content-Security-Policy",
            value:
              "frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'none'",
          },
        ],
      },
    ];
  },
};
export default config;
