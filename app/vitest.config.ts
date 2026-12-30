import path from "node:path";
import react from "@vitejs/plugin-react";
import { configDefaults, defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  test: {
    environment: "jsdom",
    include: ["src/**/*.test.{ts,tsx}", "tests/*.test.ts"],
    exclude: [...configDefaults.exclude, "**/._*"],
    setupFiles: ["./src/test/setup.ts"],
    restoreMocks: true,
    coverage: {
      reporter: ["text", "html"],
    },
  },
});
