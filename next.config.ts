import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/index.php", destination: "/", permanent: true },
      { source: "/qui-sommes-nous.php", destination: "/le-groupe", permanent: true },
      { source: "/vision-et-mission.php", destination: "/le-groupe#vision-mission", permanent: true },
      { source: "/expertise-et-services.php", destination: "/domaines-intervention", permanent: true },
      { source: "/principes-et-standards.php", destination: "/publications-et-ressources", permanent: true },
      { source: "/ilsnousfontconfiance.php", destination: "/projets-et-realisations", permanent: true },
      { source: "/contact.php", destination: "/contact", permanent: true },
      {
        source: "/index.php/9-actualites-minieres/33-gisement-dor-de-kiaka--un-nouvel-espoir-pour-le-burkina",
        destination: "/archives/kiaka-2012",
        permanent: true,
      },
      { source: "/fichiers/:slug*", destination: "/documents/:slug*", permanent: true },
    ];
  },
};

export default nextConfig;
