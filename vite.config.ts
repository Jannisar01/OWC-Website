import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  base: "/", // real paths like /smiles need absolute asset URLs
  plugins: [react(), tailwindcss()],
  server: { port: 5180 },
});
