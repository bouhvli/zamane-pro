import { describe, expect, it } from "vitest";
import { createSpace, PASSWORD, person } from "../api/helpers.ts";

async function couple() {
  const creator = await person("Sara");
  const joiner = await person("Youssef");
  const { r } = await createSpace(creator.c);
  const j = await joiner.c.request("/api/spaces/join", { body: { code: r.json.space.inviteCode } });
  expect(j.status).toBe(200);
  return { creator, joiner };
}
const codeOf = async (c: Awaited<ReturnType<typeof person>>["c"]) =>
  (await c.request("/api/spaces/mine")).json.space.inviteCode as string;

describe("a new partner after the creator is gone", () => {
  it("can join once the creator has left the space", async () => {
    const { creator, joiner } = await couple();
    await creator.c.request("/api/spaces/mine/leave", { body: {} });
    const nora = await person("Nora");

    const joined = await nora.c.request("/api/spaces/join", { body: { code: await codeOf(joiner.c) } });

    expect(joined.status).toBe(200);
    expect(joined.json.partnerName).toBe("Youssef");
    expect((await nora.c.me()).json.space).toMatchObject({ slot: "a", memberCount: 2 });
  });

  it("can join once the creator has deleted their account", async () => {
    const { creator, joiner } = await couple();
    const del = await creator.c.request("/api/me", { method: "DELETE", body: { password: PASSWORD } });
    expect(del.status).toBeLessThan(300);
    const nora = await person("Nora");

    const joined = await nora.c.request("/api/spaces/join", { body: { code: await codeOf(joiner.c) } });

    expect(joined.status).toBe(200);
  });

  it("can switch from a space of their own", async () => {
    const { creator, joiner } = await couple();
    await creator.c.request("/api/spaces/mine/leave", { body: {} });
    const nora = await person("Nora");
    await createSpace(nora.c, "Nora's own");

    const joined = await nora.c.request("/api/spaces/join", {
      body: { code: await codeOf(joiner.c), replaceSolo: true },
    });

    expect(joined.status).toBe(200);
    expect((await nora.c.me()).json.space).toMatchObject({ slot: "a", memberCount: 2 });
  });

  it("still never lets a third person in", async () => {
    const { creator, joiner } = await couple();
    await creator.c.request("/api/spaces/mine/leave", { body: {} });
    const code = await codeOf(joiner.c);
    const nora = await person("Nora");
    await nora.c.request("/api/spaces/join", { body: { code } });
    const third = await person("Amal");

    const refused = await third.c.request("/api/spaces/join", { body: { code } });

    expect(refused.status).toBe(404);
    expect(refused.json.error.code).toBe("invite_invalid");
  });
});
