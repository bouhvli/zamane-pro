import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { installUpdate } from "../../src/client/lib/install-update.ts";

beforeEach(() => void vi.useFakeTimers());
afterEach(() => void vi.useRealTimers());

/** A waiting worker that does what a browser's does on SKIP_WAITING, or nothing when `stuck`. */
function waiting(o: { stuck?: boolean } = {}) {
  const worker = Object.assign(new EventTarget(), {
    state: "installed",
    messages: [] as unknown[],
    postMessage(m: unknown) {
      worker.messages.push(m);
      if (o.stuck) return;
      setTimeout(() => {
        worker.state = "activated";
        worker.dispatchEvent(new Event("statechange"));
      }, 50);
    },
  });
  return worker;
}
const start = (worker: ReturnType<typeof waiting> | null) => {
  const reload = vi.fn();
  installUpdate({ waiting: worker as unknown as ServiceWorker | null, reload });
  return reload;
};

describe("installing an update", () => {
  it("reloads once the new version is active, even on a page no worker controls", async () => {
    const w = waiting();
    const reload = start(w);
    expect(w.messages).toEqual([{ type: "SKIP_WAITING" }]);
    expect(reload).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(60);
    expect(reload).toHaveBeenCalledTimes(1);
    await vi.advanceTimersByTimeAsync(60_000);
    expect(reload).toHaveBeenCalledTimes(1);
  });

  it("reloads straight away when another tab already installed it", () => {
    expect(start(null)).toHaveBeenCalledTimes(1);
  });

  it("reloads anyway when the new version doesn't take over", async () => {
    const reload = start(waiting({ stuck: true }));
    await vi.advanceTimersByTimeAsync(6000);
    expect(reload).toHaveBeenCalledTimes(1);
  });
});
