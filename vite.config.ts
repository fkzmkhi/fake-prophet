import { defineConfig } from "vite";

export default defineConfig({
  base: "/fake-prophet/",
  worker: { format: "es" },
  build: { target: "es2022" },
});
