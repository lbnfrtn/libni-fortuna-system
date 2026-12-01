/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Order data is written to disk (local) or Firestore (prod); never statically cached.
  experimental: {},
  // Paid downloads (public/dl/<random>/) must never show up in search results.
  async headers() {
    return [{ source: "/dl/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  // The Becoming lives at the cleaner /thementorship URL (2026-10-09).
  async redirects() {
    return [
      { source: "/programs/the-becoming", destination: "/thementorship", permanent: true },
      { source: "/the-mentorship", destination: "/thementorship", permanent: true },
      { source: "/thebecoming", destination: "/thementorship", permanent: true },
      // Clean, shareable link to the Power Hour booking page (slug stays `ignite` internally).
      { source: "/power-hour", destination: "/programs/ignite", permanent: false },
      { source: "/powerhour", destination: "/programs/ignite", permanent: false },
      // Liberate is off the site between cohorts (Libni, 2026-12-02). Send any
      // visit or old link home. Remove these two lines to bring the page back.
      { source: "/liberate", destination: "/", permanent: false },
      { source: "/liberate/:path*", destination: "/", permanent: false },
    ];
  },
};

export default nextConfig;
