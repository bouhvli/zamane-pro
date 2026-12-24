/**
 * Runs the server on PGlite (Postgres in this process) instead of Neon: no network, no shared data, one fresh
 * database per test file. Only src/worker/db/client.ts, the one file that knows the driver (D2), is replaced.
 */
import { PGlite } from "@electric-sql/pglite";
import { drizzle } from "drizzle-orm/pglite";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { vi } from "vitest";
import * as schema from "../../src/worker/db/schema.ts";

vi.mock("../../src/worker/db/client.ts", async () => {
  const client = new PGlite();
  for (const f of readdirSync("drizzle")
    .filter((x) => x.endsWith(".sql"))
    .sort())
    await client.exec(readFileSync(join("drizzle", f), "utf8"));
  const local = drizzle({ client, schema });
  type Tx = Parameters<Parameters<typeof local.transaction>[0]>[0];
  return {
    db: () => local,
    dbFor: () => local,
    // The queries are already bound to the one connection, so a plain BEGIN … COMMIT around them is a batch.
    atomic: async (_c: object, queries: PromiseLike<unknown>[]) => {
      await client.exec("begin");
      try {
        const out: unknown[] = [];
        for (const q of queries) out.push(await q);
        await client.exec("commit");
        return out;
      } catch (e) {
        await client.exec("rollback");
        throw e;
      }
    },
    withTx: <T>(_c: object, fn: (tx: Tx) => Promise<T>) => local.transaction(fn),
  };
});
