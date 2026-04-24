import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    experimental: {
        optimizeCss: true,
        optimizePackageImports: ["@tanstack/react-query", "zustand"],
    },
};

export default nextConfig;
