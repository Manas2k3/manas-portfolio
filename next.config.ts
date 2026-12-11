import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/resume.pdf", destination: "/resume", permanent: false },
      { source: "/resume-latest.pdf", destination: "/resume", permanent: false },
    ];
  },
};

export default nextConfig;
