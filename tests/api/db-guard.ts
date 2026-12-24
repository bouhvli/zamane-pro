import { assertSafeBranch } from "../../scripts/db-guard.ts";

/** Runs once before the API tests: they create people and spaces, so never on main, a default or a protected branch. */
export default async function setup() {
  console.log(`db guard: OK, branch "${await assertSafeBranch()}".`);
}
