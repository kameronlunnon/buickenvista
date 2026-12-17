import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { viteSingleFile } from "vite-plugin-singlefile";

const singleFile = process.env.SINGLE_FILE === "1";

export default defineConfig({
  base: "./",
  plugins: [react(), ...(singleFile ? [viteSingleFile()] : [])],
  build: singleFile ? { outDir: "dist-single" } : undefined,
});
