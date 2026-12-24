/**
 * What changed, in the words of the people who use it. Add an entry at the top with every deploy they would notice:
 * after the update each device shows the notes it hasn't seen yet (components/WhatsNew.tsx).
 */
export interface Release {
  /** Sorts by time and never changes: the date, plus a letter for a second one that day (2026-12-24b). */
  id: string;
  date: string;
  notes: string[];
}

export const RELEASES: Release[] = [
  {
    id: "2026-12-24",
    date: "24 December 2026",
    notes: [
      "Home shows your goals, trips and shopping even when you're the only one in the space.",
      "Changes made on a bad connection are kept and sent again. If one can't be saved, the app tells you.",
      "The app opens from saved data when the connection stalls, instead of waiting on the logo.",
      "After someone leaves a space, a new partner can join it.",
      "Updating now shows its progress, and what changed.",
    ],
  },
];

export interface News {
  /** null: updated, with nothing to tell. */
  date: string | null;
  notes: string[];
}

/** What to show on this launch, or null. `returning`: this device had the app before. `updated`: it just updated. */
export function newsFor(
  releases: readonly Release[],
  o: { seen: string | null; returning: boolean; updated: boolean },
): News | null {
  const { seen } = o;
  const fresh = seen ? releases.filter((r) => r.id > seen) : o.returning || o.updated ? releases.slice(0, 1) : [];
  if (fresh.length) return { date: fresh[0]!.date, notes: fresh.flatMap((r) => r.notes) };
  return o.updated ? { date: null, notes: [] } : null;
}

const SEEN_KEY = "zamane.seen-release";

export function readSeen(): string | null {
  try {
    return localStorage.getItem(SEEN_KEY);
  } catch {
    return null;
  }
}

export function markSeen() {
  try {
    localStorage.setItem(SEEN_KEY, RELEASES[0]!.id);
  } catch {
    /* storage blocked: the notes may show again */
  }
}
