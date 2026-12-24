import { useEffect, useState } from "react";
import { say } from "../lib/announce.ts";
import { launch, useUpdateState } from "../lib/sw.ts";
import { markSeen, newsFor, readSeen, RELEASES } from "../lib/whats-new.ts";

/** After an update: what changed, until "Got it". It floats over the page without blocking it. */
export function WhatsNew() {
  const { ready, installing, stuck } = useUpdateState();
  const [news, setNews] = useState(() =>
    launch.dismissed ? null : newsFor(RELEASES, { seen: readSeen(), ...launch }),
  );
  // A first visit has nothing to catch up on: the next release is its first news.
  useEffect(() => {
    if (!news) markSeen();
  }, [news]);
  const shown = !!news && !ready && !installing && !stuck;
  useEffect(() => {
    if (shown) say("Zamane was updated.");
  }, [shown]);
  if (!news || !shown) return null;
  return (
    <section className="notice update-card whats-new" id="whats-new" aria-labelledby="whats-new-h">
      <h2 id="whats-new-h">Zamane was updated</h2>
      {news.notes.length ? (
        <>
          <p>What&apos;s new, {news.date}:</p>
          <ul>
            {news.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </>
      ) : (
        <p>You&apos;re on the latest version.</p>
      )}
      <button
        type="button"
        className="btn-sec btn-sm"
        onClick={() => {
          launch.dismissed = true;
          setNews(null);
          document.getElementById("main")?.focus({ preventScroll: true });
        }}
      >
        Got it
      </button>
    </section>
  );
}
