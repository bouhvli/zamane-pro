import { useEffect } from "react";
import { say } from "../lib/announce.ts";
import { applyUpdate, useUpdateState } from "../lib/sw.ts";
import { Loader } from "./Loader.tsx";

/** The floating bar on any screen: a new version is ready, then installing. What changed follows the reload. */
export function UpdateNotice() {
  const { ready, installing, stuck } = useUpdateState();
  useEffect(() => {
    if (installing) say("Updating Zamane. The app will reload.");
  }, [installing]);
  if (!ready && !installing) return null;
  return (
    <div className="notice update-card update-bar" id="sw-update" role="status">
      <p>
        {installing
          ? "Updating Zamane…"
          : stuck
            ? "The update didn't finish. Close every Zamane tab and window, then open it again."
            : "New version available"}
      </p>
      {installing ? (
        <Loader />
      ) : (
        <button type="button" className="link-btn" onClick={applyUpdate}>
          {stuck ? "Try again" : "Reload"}
        </button>
      )}
    </div>
  );
}
