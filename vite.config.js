import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { fileURLToPath, URL } from "node:url";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    rollupOptions: {
      output: {
        // React и роутер меняются редко — отдельный файл дольше живёт в кэше браузера.
        manualChunks: { react: ["react", "react-dom", "react-router-dom"] },
      },
    },
  },
});
