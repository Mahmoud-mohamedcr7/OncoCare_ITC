import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/caregiver/" : "/",
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      "/doctor/": { target: "http://localhost:5176", changeOrigin: true, ws: true },
      "/patient/": { target: "http://localhost:5175", changeOrigin: true, ws: true },
      "/api": {
        target: "http://127.0.0.1:5000",
        changeOrigin: true,
        timeout: 600000,
        proxyTimeout: 600000
      }
    }
  }
}));
