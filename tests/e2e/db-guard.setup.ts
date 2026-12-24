import { test as setup } from "@playwright/test";
import { assertSafeBranch } from "../../scripts/db-guard.ts";

/** The e2e project depends on this one: it signs people up, so never on main, a default or a protected branch. */
setup("the database is a dev branch", async () => {
  await assertSafeBranch();
});
