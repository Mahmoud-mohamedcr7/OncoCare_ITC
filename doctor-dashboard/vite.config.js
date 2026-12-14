import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    base: process.env.VERCEL ? "/" : "/doctor/",
    plugins: [react()],
    server: {
        port: 5176,
        strictPort: true
    }
});
