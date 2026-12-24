import { useSyncExternalStore } from "react";
import { registerSW } from "virtual:pwa-register";
import { installUpdate } from "./install-update.ts";

/**
 * Service worker registration with registerType "prompt" (§9): a waiting worker means a new version was deployed.
 * Two places ask the person: the floating "New version available" bar (components/UpdateNotice.tsx, anywhere in the
 * app), and the Profile page's update row, which can also look for an update on request. Both install it, say so
 * meanwhile, and reload; then WhatsNew says what changed. There is no silent skipWaiting. Production builds only.
 */
export type UpdateState = {
  /** A new version is installed and waiting for the person's go-ahead. */
  ready: boolean;
  /** The person said yes: the new version is taking over and the page is about to reload. */
  installing: boolean;
  /** The page reloaded for an update that still hasn't taken over. */
  stuck: boolean;
  /** "Check for updates" is running. */
  checking: boolean;
  /** What the last manual check found: nothing new, or it couldn't tell (offline). */
  result: "idle" | "latest" | "failed";
  /** False in dev and in browsers without service workers: there is nothing to update. */
  supported: boolean;
};

const supported = !import.meta.env.DEV && typeof navigator !== "undefined" && "serviceWorker" in navigator;
let state: UpdateState = { ready: false, installing: false, stuck: false, checking: false, result: "idle", supported };
const listeners = new Set<() => void>();
let registration: ServiceWorkerRegistration | undefined;

/** Set just before the reload, read once after it. Per tab. */
const UPDATING_KEY = "zamane.updating";
function takeUpdating(): boolean {
  try {
    const was = sessionStorage.getItem(UPDATING_KEY) !== null;
    sessionStorage.removeItem(UPDATING_KEY);
    return was;
  } catch {
    return false;
  }
}

/** How this launch came about, for WhatsNew. A worker already in control means the app was here before. */
export const launch = {
  updated: takeUpdating(),
  returning: supported && !!navigator.serviceWorker.controller,
  dismissed: false,
};

function set(patch: Partial<UpdateState>) {
  state = { ...state, ...patch };
  listeners.forEach((l) => l());
}

export function useUpdateState(): UpdateState {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => state,
    () => state,
  );
}

export function registerServiceWorker() {
  if (!supported) return;
  registerSW({
    onNeedRefresh() {
      set({ ready: true, checking: false, result: "idle" });
    },
    onRegisteredSW(_url, reg) {
      registration = reg;
      if (launch.updated && reg?.waiting) set({ stuck: true });
      // A deploy while the app sits open: look again whenever the person comes back to it.
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "visible" && navigator.onLine) void reg?.update().catch(() => {});
      });
    },
  });
}

/** Install the waiting version and reload into it. */
export function applyUpdate() {
  if (state.installing) return;
  set({ installing: true });
  try {
    sessionStorage.setItem(UPDATING_KEY, "1");
  } catch {
    /* storage blocked: the update goes on, without the word after it */
  }
  installUpdate({ waiting: registration?.waiting ?? null, reload: () => window.location.reload() });
}

/** Looks for a newly deployed version. `ready` turns true (and the bar appears) when there is one. */
export async function checkForUpdate() {
  if (!registration || state.checking) return;
  set({ checking: true, result: "idle" });
  try {
    await registration.update();
    // The new worker installs after the script is fetched; wait for it (or for it to give up).
    const installing = registration.installing;
    if (installing) {
      await new Promise<void>((resolve) => {
        const done = () => resolve();
        installing.addEventListener("statechange", () => {
          if (installing.state === "installed" || installing.state === "redundant") done();
        });
        setTimeout(done, 15000);
      });
    }
    // onNeedRefresh (above) has normally fired by now when a version was waiting; this covers a missed event.
    if (registration.waiting) set({ checking: false, ready: true, result: "idle" });
    else set({ checking: false, result: state.ready ? "idle" : "latest" });
  } catch {
    set({ checking: false, result: "failed" });
  }
}
