import { describe, expect, it } from "vitest";
import { newsFor, RELEASES } from "../../src/client/lib/whats-new.ts";

const releases = [
  { id: "2026-03", date: "3 March 2026", notes: ["c"] },
  { id: "2026-02", date: "2 February 2026", notes: ["b"] },
  { id: "2026-01", date: "1 January 2026", notes: ["a"] },
];
const news = (o: { seen: string | null; returning?: boolean; updated?: boolean }) =>
  newsFor(releases, { returning: false, updated: false, ...o });

describe("what's new after an update", () => {
  it("lists every note since the version this device last saw", () => {
    expect(news({ seen: "2026-01", returning: true })).toEqual({ date: "3 March 2026", notes: ["c", "b"] });
  });
  it("shows the latest to someone who used the app before notes existed", () => {
    expect(news({ seen: null, returning: true })).toEqual({ date: "3 March 2026", notes: ["c"] });
  });
  it("shows nothing on a first visit, nor once seen", () => {
    expect(news({ seen: null })).toBeNull();
    expect(news({ seen: "2026-03", returning: true })).toBeNull();
  });
  it("still confirms an update that came without notes", () => {
    expect(news({ seen: "2026-03", returning: true, updated: true })).toEqual({ date: null, notes: [] });
  });
  it("the app's own list is newest first, with something to say in each", () => {
    const ids = RELEASES.map((r) => r.id);
    expect(ids).toEqual([...ids].sort().reverse());
    expect(new Set(ids).size).toBe(ids.length);
    for (const r of RELEASES) expect(r.notes.length).toBeGreaterThan(0);
  });
});
