import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? "/silicon-atlas/" : "/",
  plugins: [react()],
  server: { port: 5176 },
  build: { outDir: "dist", emptyOutDir: true },
});
