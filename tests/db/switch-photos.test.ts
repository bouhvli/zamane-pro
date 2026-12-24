import { afterEach, describe, expect, it, vi } from "vitest";
import { createSpace, person } from "../api/helpers.ts";

afterEach(() => vi.unstubAllGlobals());

describe("switching from a space of one's own", () => {
  it("deletes that space's photos from Cloudinary, delivery copies included", async () => {
    const destroyed: { id: string; invalidate: string }[] = [];
    vi.stubGlobal("fetch", async (url: string, init: { body: FormData }) => {
      expect(url).toMatch(/^https:\/\/api\.cloudinary\.com\/.*\/image\/destroy$/);
      destroyed.push({ id: String(init.body.get("public_id")), invalidate: String(init.body.get("invalidate")) });
      return Response.json({ result: "ok" });
    });
    const sara = await person("Sara");
    const { r } = await createSpace(sara.c);
    const youssef = await person("Youssef");
    const own = await createSpace(youssef.c);
    const publicId = `zamane/${own.id}/goal-cover/sofa`;
    const goal = await youssef.c.request("/api/goals", {
      body: {
        id: crypto.randomUUID(),
        kind: "general",
        title: "Sofa",
        cover: { publicId, version: 1, width: 10, height: 10, format: "jpg" },
      },
    });
    expect(goal.status).toBe(201);

    const joined = await youssef.c.request("/api/spaces/join", {
      body: { code: r.json.space.inviteCode, replaceSolo: true },
    });

    expect(joined.status).toBe(200);
    expect(Object.keys(joined.json).sort()).toEqual(["partnerName", "space"]);
    await vi.waitFor(() => expect(destroyed).toEqual([{ id: publicId, invalidate: "true" }]));
  });
});
