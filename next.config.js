/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/assets/CV.pdf",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
          {
            key: "Content-Disposition",
            value: 'inline; filename="Cristopher-Areche-Resume-EN.pdf"',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
