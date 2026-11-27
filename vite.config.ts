import { defineConfig } from "vite";

export default defineConfig({
  // Rutas relativas: el sitio funciona tanto en usuario.github.io como en usuario.github.io/repo
  base: "./",
  build: {
    outDir: "dist",
    assetsInlineLimit: 0,
  },
});
