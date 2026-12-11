import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // Pin the root so Turbopack never picks up a parent folder's lockfile.
  turbopack: {
    root: path.resolve(__dirname),
  },
  // /edit is the home page with the editor on; keep it out of search.
  async headers() {
    return [{ source: "/edit", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  async redirects() {
    // Common old-site paths, so links people saved still land somewhere.
    return [
      { source: "/giving", destination: "/give", permanent: true },
      { source: "/donate", destination: "/give", permanent: true },
      { source: "/services", destination: "/visit", permanent: true },
      // Their old Weebly paths, in case anyone saved one.
      { source: "/pastor-jerrys-sermons.html", destination: "/sermons", permanent: true },
      { source: "/sermon", destination: "/sermons", permanent: true },
      { source: "/map", destination: "/visit", permanent: true },
    ];
  },
};

export default nextConfig;
