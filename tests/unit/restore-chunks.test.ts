import { describe, expect, it } from "vitest";
import { SHOP_LIMITS } from "../../src/shared/schemas/shopping.ts";
import { restoreChunks } from "../../src/shared/shopping-list.ts";

const row = (n: number, notes = "") => ({ id: `id-${n}`, name: "Milk", notes });
const bytes = (v: unknown) => new TextEncoder().encode(JSON.stringify({ items: v })).length;

describe("restoring a large clear", () => {
  it("splits what one request can't carry, in order and without losing a row", () => {
    const rows = Array.from({ length: 450 }, (_, i) => row(i));
    const chunks = restoreChunks(rows);
    expect(chunks.every((c) => c.length <= SHOP_LIMITS.restoreMax)).toBe(true);
    expect(chunks.flat()).toEqual(rows);
  });

  it("stays under the server's 64 KB body limit with long, accented notes", () => {
    const rows = Array.from({ length: 40 }, (_, i) => row(i, "é".repeat(SHOP_LIMITS.notes)));
    const chunks = restoreChunks(rows);
    expect(chunks.every((c) => bytes(c) < 64 * 1024)).toBe(true);
    expect(chunks.flat()).toEqual(rows);
  });
});
