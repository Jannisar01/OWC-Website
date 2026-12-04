import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/", // real paths like /smiles need absolute asset URLs
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
  // MapLibre loads its worker from a file next to its own module; pre-bundling moves it and breaks that path.
  optimizeDeps: { exclude: ["maplibre-gl"] },
});
