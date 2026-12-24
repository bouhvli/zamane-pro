import { describe, expect, it } from "vitest";
import { homeView } from "../../src/client/lib/home-view.ts";

const SARA = { userId: "s", displayName: "Sara", slot: "a" as const };
const OMAR = { userId: "o", displayName: "Omar", slot: "b" as const };
const empty = {
  currency: "MAD",
  total: 0,
  goals: [],
  trips: [],
  shoppingLeft: 0,
  members: [SARA],
  inviteCode: "K7QM4XPA",
};
const goal = { id: "g", kind: "money" as const, title: "Sofa", progress: 1, target: 9, completedAt: null, last: null };
const trip = { id: "t", title: "Fes", destination: null, startDate: "2027-01-02", endDate: "2027-01-03" };

describe("what Home shows", () => {
  it("someone alone with nothing yet: the invite", () => {
    expect(homeView(empty)).toBe("first-run");
  });
  it.each([
    ["a goal", { goals: [goal] }],
    ["a trip", { trips: [trip] }],
    ["something to buy", { shoppingLeft: 2 }],
  ])("someone alone with %s: their data, not only the invite", (_, some) => {
    expect(homeView({ ...empty, ...some })).not.toBe("first-run");
  });
  it("two people: as before", () => {
    const both = { ...empty, members: [SARA, OMAR], inviteCode: null };
    expect(homeView(both)).toBe("joined-empty");
    expect(homeView({ ...both, goals: [goal] })).toBe("ready");
    expect(homeView({ ...both, goals: [{ ...goal, completedAt: "2026-12-01T00:00:00Z" }] })).toBe("all-done");
  });
});
