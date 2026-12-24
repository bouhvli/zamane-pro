import { describe, expect, it } from "vitest";
import { createSpace, person } from "../api/helpers.ts";

async function couple() {
  const sara = await person("Sara");
  const youssef = await person("Youssef");
  const { r } = await createSpace(sara.c);
  await youssef.c.request("/api/spaces/join", { body: { code: r.json.space.inviteCode } });
  return { sara, youssef };
}
type C = Awaited<ReturnType<typeof person>>["c"];
const add = async (c: C, name: string) =>
  (await c.request("/api/shopping", { body: { id: crypto.randomUUID(), name } })).json.item;

describe("undoing a clear after a partner left", () => {
  it("brings back what the former partner added and bought, with their attribution", async () => {
    const { sara, youssef } = await couple();
    const milk = await add(youssef.c, "Milk");
    const bread = await add(sara.c, "Bread");
    await youssef.c.request(`/api/shopping/${milk.id}/bought`, { method: "PUT", body: { bought: true } });
    await sara.c.request(`/api/shopping/${bread.id}/bought`, { method: "PUT", body: { bought: true } });
    await youssef.c.request("/api/spaces/mine/leave", { body: {} });
    const cleared = await sara.c.request("/api/shopping/clear-bought", { method: "POST", body: {} });

    const back = await sara.c.request("/api/shopping/restore", { body: { items: cleared.json.items } });

    expect(back.status).toBe(200);
    const list = (await sara.c.request("/api/shopping")).json.items as { id: string }[];
    expect(list).toHaveLength(2);
    expect(list.find((i) => i.id === milk.id)).toMatchObject({
      createdBy: milk.createdBy,
      boughtBy: milk.createdBy,
    });
  });

  it("refuses an adder who doesn't exist", async () => {
    const { sara } = await couple();
    const item = await add(sara.c, "Milk");

    const bad = await sara.c.request("/api/shopping/restore", {
      body: { items: [{ ...item, id: crypto.randomUUID(), createdBy: crypto.randomUUID() }] },
    });

    expect(bad.status).toBe(400);
  });
});
