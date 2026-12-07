import type { NextConfig } from "next";

/**
 * Configuração para deploy em diretório personalizado (subdiretório)
 *
 * Para usar: defina a variável de ambiente BASE_PATH
 * Exemplo: BASE_PATH=/parfymer
 *
 * O site será acessível em: seudominio.com/parfymer/
 */
const basePath = process.env.BASE_PATH || "";
const assetPrefix = process.env.ASSET_PREFIX || "";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*.supabase.co",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
    ],
  },
  // Configuração para deploy em subdiretório
  basePath: basePath,
  assetPrefix: assetPrefix,
  // Garante que o trailingSlash seja consistente
  trailingSlash: true,
};

export default nextConfig;
