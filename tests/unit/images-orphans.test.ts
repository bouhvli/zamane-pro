import { describe, expect, it } from "vitest";
import { sortOrphans } from "../../scripts/images-orphans.ts";

const now = new Date("2026-12-24T12:00:00Z");
const photo = (publicId: string, createdAt = "2026-10-01T00:00:00Z") => ({ publicId, createdAt });
const sort = (photos: ReturnType<typeof photo>[], used: string[] = []) =>
  sortOrphans(photos, new Set(used), new Set(["s1"]), now);

describe("photos nothing uses", () => {
  it("are found in a space that exists, and photos in use are not", () => {
    const r = sort(
      [photo("zamane/s1/goal-cover/old"), photo("zamane/s1/goal-cover/used")],
      ["zamane/s1/goal-cover/used"],
    );
    expect(r).toEqual({ orphans: ["zamane/s1/goal-cover/old"], unknownSpace: [] });
  });
  it("are left alone while recent: a draft may still hold them", () => {
    expect(sort([photo("zamane/s1/note-image/new", "2026-12-20T00:00:00Z")]).orphans).toEqual([]);
  });
  it("are kept apart when their space isn't in this database, which may be the wrong one", () => {
    expect(sort([photo("zamane/s2/goal-cover/x")])).toEqual({ orphans: [], unknownSpace: ["zamane/s2/goal-cover/x"] });
  });
  it("never include what isn't the app's", () => {
    expect(sort([photo("holiday/s1/a"), photo("zamane/loose")])).toEqual({ orphans: [], unknownSpace: [] });
  });
});
