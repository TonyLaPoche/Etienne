import type { NextConfig } from "next";

const requiredFirebaseEnv = [
  "NEXT_PUBLIC_FIREBASE_API_KEY",
  "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN",
  "NEXT_PUBLIC_FIREBASE_PROJECT_ID",
  "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET",
  "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID",
  "NEXT_PUBLIC_FIREBASE_APP_ID",
];
const missingFirebaseEnv = requiredFirebaseEnv.filter((name) => !process.env[name]?.trim());
if (missingFirebaseEnv.length > 0) {
  throw new Error(`Configuration Firebase manquante : ${missingFirebaseEnv.join(", ")}. Configurez .env.local ou les secrets GitHub Actions.`);
}

/**
 * GitHub Pages ne sert que des fichiers statiques.
 * Le préfixe est vide en local et défini par la CI (configure-pages).
 */
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
