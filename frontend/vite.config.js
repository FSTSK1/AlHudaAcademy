import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [tailwindcss(), react()],

  server: {
    proxy: {
      // Forwards /api/* from browser → http://localhost:5000/api/*
      // Without this proxy, cookies won't be sent (cross-origin blocked by browser)
      "/api": {
        target:       "http://localhost:5000",
        changeOrigin: true,
        secure:       false,
      },
    },
  },
});
