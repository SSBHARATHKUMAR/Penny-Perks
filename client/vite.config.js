import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "127.0.0.1",
    proxy: {
      // Lets the dev frontend call /api without hardcoding origins.
      "/api": "http://127.0.0.1:5000",
    },
  },
  preview: { host: "127.0.0.1" },
});
