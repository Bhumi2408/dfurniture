import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    host: "0.0.0.0",
    port: 5173,

    allowedHosts: [".trycloudflare.com"],
  },

  base: "/",

  // React Router v7: load its ESM build during dev SSR (the CJS build hides
  // re-exported names like StaticRouter from Vite).
  ssr: {
    resolve: {
      externalConditions: ["module-sync"],
    },
  },
});