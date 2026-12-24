/** After this the page reloads even if the new worker hasn't taken over, so the button always does something. */
const GIVE_UP_MS = 5000;

/**
 * Lets the waiting service worker take over, then reloads into it. It watches the worker itself, not
 * `controllerchange`: a page that no worker controls (a first visit, a forced refresh) never gets that event, and the
 * button then did nothing. With no worker waiting, another tab has installed it already: reloading is enough.
 */
export function installUpdate(o: { waiting: ServiceWorker | null; reload: () => void }): void {
  const worker = o.waiting;
  if (!worker) return o.reload();
  let done = false;
  const finish = () => {
    if (done) return;
    done = true;
    clearTimeout(timer);
    o.reload();
  };
  const timer = setTimeout(finish, GIVE_UP_MS);
  worker.addEventListener("statechange", () => {
    if (worker.state === "activated" || worker.state === "redundant") finish();
  });
  worker.postMessage({ type: "SKIP_WAITING" });
}
