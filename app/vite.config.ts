import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import { inspectAttr } from 'kimi-plugin-inspect-react'
import { lessonExperienceAssets } from './scripts/lesson-experience-assets'

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  base: "./",
  plugins: [lessonExperienceAssets(), command === "serve" && inspectAttr(), react()],
  server: {
    port: 3000,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
