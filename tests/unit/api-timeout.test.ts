import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { api, NetworkError } from "../../src/client/lib/api.ts";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});
const aborted = (signal: AbortSignal) =>
  new Promise<never>((_, reject) =>
    signal.addEventListener("abort", () => reject(new DOMException("aborted", "AbortError"))),
  );
const outcome = (p: Promise<unknown>) => p.then(() => "answered").catch((e: unknown) => e);

describe("a request that gets no answer", () => {
  it("fails as a network error instead of waiting for ever", async () => {
    vi.stubGlobal("fetch", (_: string, init: RequestInit) => aborted(init.signal!));
    const r = outcome(api("/api/home"));
    await vi.advanceTimersByTimeAsync(20_000);
    expect(await Promise.race([r, Promise.resolve("still waiting")])).toBeInstanceOf(NetworkError);
  });

  it("does the same when the answer stops halfway", async () => {
    vi.stubGlobal("fetch", async (_: string, init: RequestInit) => ({
      ok: true,
      status: 200,
      json: () => aborted(init.signal!),
    }));
    const r = outcome(api("/api/home"));
    await vi.advanceTimersByTimeAsync(20_000);
    expect(await Promise.race([r, Promise.resolve("still waiting")])).toBeInstanceOf(NetworkError);
  });

  it("still tells the caller's own cancel apart", async () => {
    vi.stubGlobal("fetch", (_: string, init: RequestInit) => aborted(init.signal!));
    const c = new AbortController();
    const r = outcome(api("/api/home", { signal: c.signal }));
    c.abort();
    expect(await r).toMatchObject({ name: "AbortError" });
  });
});
