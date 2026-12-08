import type { NextConfig } from "next";

// Export 100 % statique : le dossier `out/` se déploie tel quel sur Vercel, Netlify ou un hébergement classique.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
