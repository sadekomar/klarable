import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Two dev servers sharing .next corrupt it. Each agent session can point
  // its server at its own dist dir with NEXT_DIST_DIR=.next-<name>.
  distDir: process.env.NEXT_DIST_DIR || ".next",
};

export default nextConfig;
