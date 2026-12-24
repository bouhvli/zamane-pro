import { spawnSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import playwright from "../../playwright.config.ts";

describe("the tests that write to a real database", () => {
  it("test:api refuses to start when the branch can't be shown to be safe", () => {
    // A host that can't exist: whatever this run does, it can't reach a database.
    const r = spawnSync(process.execPath, ["node_modules/vitest/vitest.mjs", "run", "--project", "api", "scrypt"], {
      encoding: "utf8",
      env: {
        ...process.env,
        APP_ENV: "development",
        DATABASE_URL: "postgresql://u:p@ep-none.invalid/none",
        NEON_API_KEY: "",
        NEON_PROJECT_ID: "",
      },
    });
    expect(r.status).not.toBe(0);
    expect(r.stdout + r.stderr).toMatch(/NEON_API_KEY and NEON_PROJECT_ID are needed/);
    expect(r.stdout).not.toMatch(/Tests\s+\d+ passed/);
  }, 60_000);

  it("the e2e project runs only after the guard project", () => {
    const e2e = playwright.projects?.find((p) => p.name === "e2e");
    expect(e2e?.dependencies).toEqual(["db-guard"]);
    expect(playwright.projects?.some((p) => p.name === "db-guard")).toBe(true);
  });
});
