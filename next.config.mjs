/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // standard browser protections on every page
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
  // these PDFs are data sheets, not test reports: old links still work
  async redirects() {
    return ["aluminium-foil-tape", "deer-foam-tape-2-mm"].map((x) => ({ source: `/test-reports/selmex-${x}-test-report.pdf`, destination: `/test-reports/selmex-${x}-data-sheet.pdf`, permanent: true }));
  },
  images: {
    // temporary stock photos until Selmex's own photography is added to /public
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
