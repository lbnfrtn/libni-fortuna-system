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
      // The Power Hour page lives at /power-hour (2026-12-02 — no "ignite" in any
      // client-facing URL). Old links redirect in; slug stays `ignite` internally.
      { source: "/programs/ignite", destination: "/power-hour", permanent: false },
      { source: "/powerhour", destination: "/power-hour", permanent: false },
      // Liberate is off the site between cohorts (Libni, 2026-12-02). Send any
      // visit or old link home. Remove these two lines to bring the page back.
      { source: "/liberate", destination: "/", permanent: false },
      { source: "/liberate/:path*", destination: "/", permanent: false },
      // Alpha Human: Hypnotherapy is part of the 7-day Immersive NLP Practitioner Training now
      // (Libni, 2026-12-15: "It's all one training now" / "Yes, remove it").
      { source: "/alphahumantraining/trainings/hypnotherapy", destination: "/alphahumantraining/trainings/nlp-practitioner", permanent: false },
    ];
  },
};

export default nextConfig;
