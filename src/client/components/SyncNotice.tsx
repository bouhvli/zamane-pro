import { useQueryClient } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { say } from "../lib/announce.ts";
import { failedWrites, hasOwnRow, retryFailedWrites, useFailedWrites } from "../lib/offline-writes.ts";
import { Icon } from "./Icon.tsx";

/**
 * "Couldn't sync 500 EUR for Wedding fund.": on every screen while a write that was tried several times is still not
 * saved. Failed shopping adds aren't listed: they have their own row, with the same two choices.
 */
export function SyncNotice() {
  const qc = useQueryClient();
  const failed = useFailedWrites().filter((w) => !hasOwnRow(w));
  const what = failed.length === 1 ? failed[0]!.label : `${failed.length} changes`;
  const message = failed.length ? `Couldn't sync ${what}.` : "";
  const announced = useRef("");
  useEffect(() => {
    if (message && message !== announced.current) say(`${message} It's kept on this device.`);
    announced.current = message;
  }, [message]);
  if (!message) return null;
  const leave = () => document.getElementById("main")?.focus({ preventScroll: true });
  return (
    <div className="notice notice-danger sync-notice" id="sync-notice">
      <Icon name="alert" />
      <div>
        <p>{message} Kept on this device.</p>
        {failed.length > 1 && (
          <ul>
            {failed.map((w) => (
              <li key={`${w.key.join("/")}:${w.vars.id}`}>{w.label}</li>
            ))}
          </ul>
        )}
        <div className="sync-notice-actions">
          <button
            type="button"
            className="link-btn"
            onClick={() => {
              retryFailedWrites(qc, failed);
              leave();
            }}
          >
            Try again
          </button>
          <button
            type="button"
            className="link-btn"
            onClick={() => {
              for (const w of failed) failedWrites.clear(w.key, w.vars.id);
              say("Discarded.");
              leave();
            }}
          >
            Discard
          </button>
        </div>
      </div>
    </div>
  );
}
