import type { NextConfig } from "next";

// STATIC_EXPORT=1 genera un sitio estático en /out (útil para publicar la demo sin servidor).
const nextConfig: NextConfig = {
  ...(process.env.STATIC_EXPORT === "1" || process.env.npm_lifecycle_event === "build:static" ? { output: "export" as const, trailingSlash: true } : {}),
  poweredByHeader: false,
};

export default nextConfig;
