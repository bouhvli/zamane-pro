import { describe, expect, it } from "vitest";
import { createGoalSchema } from "../../src/shared/schemas/goals.ts";
import { createTripSchema } from "../../src/shared/schemas/trips.ts";

const id = "0190a000-0000-7000-8000-000000000001";
const goal = (targetDate: string) =>
  createGoalSchema.safeParse({ id, kind: "money", title: "Sofa", target: 100, targetDate }).success;
const trip = (startDate: string) => createTripSchema.safeParse({ id, title: "Fes", startDate }).success;

describe("dates", () => {
  it.each(["2026-02-31", "2026-13-01", "2027-02-29", "0000-01-01"])("refuses %s, which isn't a day", (d) => {
    expect([goal(d), trip(d)]).toEqual([false, false]);
  });
  it.each(["2026-12-24", "2028-02-29"])("takes %s", (d) => {
    expect([goal(d), trip(d)]).toEqual([true, true]);
  });
});
