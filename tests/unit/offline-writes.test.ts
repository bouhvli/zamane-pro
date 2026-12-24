import { dehydrate, hydrate, onlineManager, QueryClient } from "@tanstack/react-query";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const GOAL = "g-wedding";
const add = { goalId: GOAL, id: "e-1", amount: 50_000, actorId: "u-sara", at: "2026-12-24T09:00:00.000Z" };
const home = {
  currency: "EUR",
  total: 0,
  goals: [{ id: GOAL, kind: "money", title: "Wedding fund", progress: 0, target: 1e6, completedAt: null, last: null }],
  trips: [],
  shoppingLeft: 0,
  members: [],
  inviteCode: null,
};

/** What the server answers, in order; the last one repeats. "down" is a dropped connection. */
let answers: (number | "down")[] = [];
let sent: { method: string; path: string; body: { id?: string } | null }[] = [];

/** The app's modules as a page load gives them: fresh memory, the same localStorage. */
async function load() {
  vi.resetModules();
  const writes = await import("../../src/client/lib/offline-writes.ts");
  const { registerHomeMutations, addEntryKey, removeEntryKey, homeKey } = await import("../../src/client/lib/home.ts");
  const qc = new QueryClient({ mutationCache: writes.writesCache() });
  registerHomeMutations(qc);
  qc.setQueryData(homeKey, home);
  const run = (mutationKey: readonly string[], vars: object) =>
    void qc
      .getMutationCache()
      .build(qc, qc.defaultMutationOptions({ mutationKey }))
      .execute(vars as never)
      .catch(() => undefined);
  return { ...writes, qc, addEntryKey, removeEntryKey, run };
}

beforeEach(() => {
  vi.useFakeTimers();
  const store = new Map<string, string>();
  vi.stubGlobal("localStorage", {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, v),
    removeItem: (k: string) => void store.delete(k),
  });
  answers = [201];
  sent = [];
  vi.stubGlobal("fetch", async (path: string, init: RequestInit) => {
    sent.push({ method: init.method!, path, body: init.body ? JSON.parse(String(init.body)) : null });
    const a = answers.length > 1 ? answers.shift()! : answers[0]!;
    if (a === "down") throw new TypeError("Failed to fetch");
    return a === 204 ? new Response(null, { status: 204 }) : Response.json({}, { status: a });
  });
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  onlineManager.setOnline(true);
});
const settle = () => vi.advanceTimersByTimeAsync(60_000);

describe("a write that doesn't get through", () => {
  it("is sent again after a dropped connection and a server error", async () => {
    const app = await load();
    answers = ["down", 500, 201];
    app.run(app.addEntryKey, add);
    await settle();
    expect(sent.map((s) => s.body?.id)).toEqual(["e-1", "e-1", "e-1"]);
    expect(app.failedWrites.list()).toEqual([]);
  });

  it("is kept and named once the retries run out, across a reload", async () => {
    answers = [500];
    const app = await load();
    app.run(app.addEntryKey, add);
    await settle();
    const reloaded = await load();
    expect(reloaded.failedWrites.list()).toEqual([
      expect.objectContaining({ vars: add, label: expect.stringMatching(/500.* for Wedding fund/) }),
    ]);
  });

  it("isn't repeated when the server refuses it, but is kept", async () => {
    answers = [404];
    const app = await load();
    app.run(app.addEntryKey, add);
    await settle();
    expect(sent).toHaveLength(1);
    expect(app.failedWrites.list()).toHaveLength(1);
  });

  it("goes out again with the same id on Try again, and is then forgotten", async () => {
    answers = [500];
    const app = await load();
    app.run(app.addEntryKey, add);
    await settle();
    answers = [201];
    sent = [];
    app.retryFailedWrites(app.qc, app.failedWrites.list());
    await settle();
    expect(sent.map((s) => s.body?.id)).toEqual(["e-1"]);
    expect(app.failedWrites.list()).toEqual([]);
  });

  it("is forgotten when the person undoes it", async () => {
    answers = [500];
    const app = await load();
    app.run(app.addEntryKey, add);
    await settle();
    answers = [204];
    app.run(app.removeEntryKey, { goalId: GOAL, id: "e-1" });
    await settle();
    expect(app.failedWrites.list()).toEqual([]);
  });
});

describe("the queue", () => {
  it("survives a reload while a write is between two tries", async () => {
    answers = [500];
    const app = await load();
    app.run(app.addEntryKey, add);
    await vi.advanceTimersByTimeAsync(100);
    const saved = JSON.parse(JSON.stringify(dehydrate(app.qc, { shouldDehydrateMutation: app.isQueuedWrite })));
    app.dropAllWrites(app.qc);
    sent = [];
    answers = [201];

    const reloaded = await load();
    hydrate(reloaded.qc, saved);
    void reloaded.resumeWrites(reloaded.qc);
    await settle();

    expect(sent.map((s) => s.body?.id)).toEqual(["e-1"]);
    expect(reloaded.failedWrites.list()).toEqual([]);
  });

  it("waits when the phone is offline, even if the app was opened offline", async () => {
    const app = await load();
    vi.stubGlobal("navigator", { onLine: false });
    app.run(app.addEntryKey, add);
    await settle();
    expect(sent).toEqual([]);

    vi.stubGlobal("navigator", { onLine: true });
    app.qc.mount();
    onlineManager.setOnline(true);
    await settle();
    app.qc.unmount();
    expect(sent.map((s) => s.body?.id)).toEqual(["e-1"]);
  });

  it("doesn't send a write that was taken out between two tries", async () => {
    answers = [500];
    const app = await load();
    app.run(app.addEntryKey, add);
    await vi.advanceTimersByTimeAsync(100);
    const neverSent = app.dropWrite(app.qc, app.addEntryKey, "e-1");
    await settle();
    expect(neverSent).toBe(false); // it may have reached the server
    expect(sent).toHaveLength(1);
    expect(app.failedWrites.list()).toEqual([]);
  });
});

describe("whose writes they are", () => {
  it("keeps them for the same person signing in again, and drops them for someone else", async () => {
    answers = [401];
    const app = await load();
    app.failedWrites.claim("u-sara");
    app.run(app.addEntryKey, add);
    await settle();
    app.failedWrites.claim("u-sara");
    expect(app.failedWrites.list()).toHaveLength(1);
    app.failedWrites.claim("u-other");
    expect(app.failedWrites.list()).toEqual([]);
  });

  it("keeps what was still queued when a session is replaced", async () => {
    answers = [500];
    const app = await load();
    app.run(app.addEntryKey, add);
    await vi.advanceTimersByTimeAsync(100);
    app.stashWrites(app.qc);
    app.qc.clear();
    await settle();
    expect(sent).toHaveLength(1);
    expect(app.failedWrites.list()).toHaveLength(1);
  });
});
