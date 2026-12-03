/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages serves the app at https://<user>.github.io/konicek/;
  // the dev server stays at the root.
  base: command === "build" ? "/konicek/" : "/",
  plugins: [react(), tailwindcss()],
  test: {
    environment: "jsdom",
  },
}));
