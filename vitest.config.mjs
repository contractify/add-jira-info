import path from "node:path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@actions/http-client/lib/auth": path.resolve(
        import.meta.dirname,
        "__mocks__/@actions/http-client/auth.ts",
      ),
    },
  },
  test: {
    environment: "node",
    globals: true,
    clearMocks: true,
    include: ["**/*.test.ts"],
    setupFiles: ["vitest.mocks.mjs"],
  },
});
