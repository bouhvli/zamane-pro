import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

let me: unknown;
let deletedCaches: string[] = [];
let store: Record<string, string>;

async function load() {
  vi.resetModules();
  const session = await import("../../src/client/lib/session.ts");
  const { queryClient } = await import("../../src/client/lib/query.ts");
  return { ...session, qc: queryClient };
}
beforeEach(() => {
  // Object.keys(localStorage) lists the keys, as in a browser.
  store = {};
  const methods = {
    getItem: (k: string) => store[k] ?? null,
    setItem: (k: string, v: string) => void (store[k] = v),
    removeItem: (k: string) => void delete store[k],
    key: (i: number) => Object.keys(store)[i] ?? null,
  };
  vi.stubGlobal(
    "localStorage",
    new Proxy(store, {
      get: (t, p) => (p === "length" ? Object.keys(t).length : (methods[p as keyof typeof methods] ?? t[p as string])),
    }),
  );
  deletedCaches = [];
  vi.stubGlobal("caches", { delete: async (n: string) => (deletedCaches.push(n), true) });
  vi.stubGlobal("fetch", async () => Response.json(me));
});
afterEach(() => vi.unstubAllGlobals());

const person = (id: string) => ({ user: { id, displayName: "x", email: "x@example.com" }, space: null });
const DRAFTS = ["zamane.goals.draft.new", "zamane.trips.draft.new", "zamane.shopping.draft:new"];
const typeDrafts = () => DRAFTS.forEach((k) => (store[k] = "{}"));

describe("what a phone keeps", () => {
  it("signing out removes cached photos", async () => {
    const app = await load();
    await app.endLocalSession(app.qc);
    expect(deletedCaches).toEqual(["cloudinary-images"]);
  });

  it("someone else signing in removes the drafts and photos of the person before", async () => {
    const app = await load();
    me = person("u-sara");
    await app.startSession(app.qc);
    typeDrafts();
    me = person("u-other");
    await app.startSession(app.qc);
    expect(DRAFTS.filter((k) => k in store)).toEqual([]);
    expect(deletedCaches).toEqual(["cloudinary-images"]);
  });

  it("the same person signing in again finds their drafts", async () => {
    const app = await load();
    me = person("u-sara");
    await app.startSession(app.qc);
    typeDrafts();
    await app.startSession(app.qc);
    expect(DRAFTS.filter((k) => k in store)).toEqual(DRAFTS);
  });

  it("an expired session removes the space's data, and keeps the drafts for the next sign-in", async () => {
    const app = await load();
    app.qc.setQueryData(["home"], { total: 1 });
    typeDrafts();
    await app.expireSession(app.qc);
    expect(app.qc.getQueryData(["home"])).toBeUndefined();
    expect(app.qc.getQueryData(app.meKey)).toBeNull();
    expect(DRAFTS.filter((k) => k in store)).toEqual(DRAFTS);
  });
});
