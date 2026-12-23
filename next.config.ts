import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The old projects list was replaced by the case study pages, which the home page links to.
      // Not permanent, so the address is free if a new projects index is added later.
      { source: "/projects", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
