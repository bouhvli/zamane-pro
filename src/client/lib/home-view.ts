import type { HomeResponse } from "../../shared/schemas/home.ts";
import { goalDone } from "./home.ts";

/** What Home shows once its data is there (.ux-forge/home). */
export type HomeView = "first-run" | "joined-empty" | "all-done" | "ready";

/** The invite takes the whole page only while there is nothing else to show; later it is one card among the rest. */
export function homeView(data: HomeResponse): HomeView {
  const nothing = data.goals.length === 0 && data.trips.length === 0 && data.shoppingLeft === 0;
  if (data.members.length === 1 && nothing) return "first-run";
  if (data.goals.length === 0) return "joined-empty";
  return data.goals.every((g) => goalDone(g)) ? "all-done" : "ready";
}
