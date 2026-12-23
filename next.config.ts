import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Cache Components (PPR/dynamicIO) is intentionally OFF in this template.
  // It requires every component that reads cookies()/headers() — which
  // includes Auth.js's auth() used throughout src/lib/auth.ts and
  // src/components/auth/* — to sit behind a <Suspense> boundary with a
  // "use cache: private" data-access layer (see Next's "Authentication
  // with Cache Components" guide). That's real value for a mature app,
  // but it adds setup overhead to every new page in a template meant for
  // fast, varied project starts. Turn it on deliberately per project if
  // you want it, and follow that guide when you do.
  cacheComponents: false,
  images: {
    // Google profile pictures
    remotePatterns: [{ protocol: "https", hostname: "lh3.googleusercontent.com" }],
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
