/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        // Páginas de boletín: el código va en la URL, que no se indexen
        source: "/notas/:code",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Referrer-Policy", value: "no-referrer" },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
