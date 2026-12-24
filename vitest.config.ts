import { existsSync } from "node:fs";
import { defineConfig } from "vitest/config";

// API tests talk to the Neon dev branch from .env (never printed). CI provides DATABASE_URL from the PR branch.
if (!process.env.DATABASE_URL && existsSync(".env")) process.loadEnvFile(".env");

const define = { __APP_VERSION__: JSON.stringify("test"), __E2E__: "false" };

export default defineConfig({
  test: {
    projects: [
      {
        define,
        test: {
          name: "unit",
          include: ["tests/unit/**/*.test.ts"],
          environment: "node",
        },
      },
      {
        define,
        test: {
          name: "db",
          include: ["tests/db/**/*.test.ts"],
          setupFiles: ["tests/api/setup.ts", "tests/db/pglite.ts"],
          environment: "node",
          // The server on an in-process Postgres (tests/db/pglite.ts). The URL is only there to satisfy the
          // configuration check; it can't resolve, so nothing here can reach a real database.
          env: {
            APP_ENV: "development",
            APP_URL: "http://localhost:5000",
            DATABASE_URL: "postgresql://none:none@ep-none.invalid/none",
            BETTER_AUTH_SECRET: "test-secret-test-secret-test-secret-0123",
            RESEND_API_KEY: "",
            CLOUDINARY_CLOUD_NAME: "zamane-test",
            CLOUDINARY_API_KEY: "000000000000000",
            CLOUDINARY_API_SECRET: "test-cloudinary-secret",
          },
          testTimeout: 60_000,
          hookTimeout: 60_000,
        },
      },
      {
        define,
        test: {
          name: "api",
          include: ["tests/api/**/*.test.ts"],
          // Refuses to start unless DATABASE_URL is a safe Neon branch (scripts/db-guard.ts).
          globalSetup: ["tests/api/db-guard.ts"],
          setupFiles: ["tests/api/setup.ts"],
          environment: "node",
          // The server reads its configuration from process.env (D56). Fake Cloudinary credentials: signing is
          // checked offline; cleanup calls fail and are only logged.
          env: {
            APP_ENV: "development",
            APP_URL: "http://localhost:5000",
            DATABASE_URL: process.env.DATABASE_URL ?? "",
            BETTER_AUTH_SECRET: process.env.BETTER_AUTH_SECRET || "test-secret-test-secret-test-secret-0123",
            RESEND_API_KEY: "",
            CLOUDINARY_CLOUD_NAME: "zamane-test",
            CLOUDINARY_API_KEY: "000000000000000",
            CLOUDINARY_API_SECRET: "test-cloudinary-secret",
          },
          testTimeout: 60_000,
          hookTimeout: 60_000,
          // Tests share one database: run files one after another.
          fileParallelism: false,
        },
      },
    ],
  },
});
