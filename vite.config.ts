import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "./", // relative paths so the build works under a GitHub Pages project URL
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
});
