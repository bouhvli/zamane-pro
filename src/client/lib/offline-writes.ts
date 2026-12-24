import { MutationCache, onlineManager, type MutationOptions, type QueryClient } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { isApiError, isNetworkError } from "./api.ts";

/**
 * The writes that work offline (§9): goal entries, trip ticks and places, shopping adds and ticks. Each registers
 * here through `offlineWrite`, which gives them all the same promise: a write is repeated while the connection or the
 * server is failing (every one is idempotent on the server), and one that still can't be saved is never dropped
 * silently. It is kept on this device, across reloads, until the person tries again, undoes it or discards it.
 */
type Key = readonly string[];
/** What this module reads of a mutation, whatever its types. */
interface AnyMutation {
  options: { mutationKey?: readonly unknown[] };
  state: { status: string; isPaused: boolean; failureCount: number; variables?: unknown };
}
interface Vars {
  id: string;
}
interface WriteInfo {
  /** What it was, for "Couldn't sync …": read from the caches while they still show it. */
  label: (vars: never) => string;
  /** The write this one takes back: once the person undoes an add, the add is no longer waiting. */
  undoes?: Key;
  /** The screen shows a failed one on its own row (shopping adds), so the app-wide notice leaves it out. */
  ownRow?: boolean;
}

const registry = new Map<string, WriteInfo>();
const keyOf = (key: Key) => key.join("/");
const idOf = (key: Key, id: string) => `${keyOf(key)}:${id}`;

const MAX_RETRIES = 3;
const transient = (e: unknown) =>
  isNetworkError(e) || (isApiError(e) && (e.status >= 500 || e.status === 408 || e.status === 429));

/** Writes taken out of the queue: a retry timer that was already running must not send them. */
const dropped = new Set<string>();
class DroppedWrite extends Error {}

export function offlineWrite<V extends Vars>(
  key: Key,
  send: (v: V) => Promise<unknown>,
  info: Omit<WriteInfo, "label"> & { label: (v: V) => string },
) {
  registry.set(keyOf(key), info);
  return {
    mutationFn: async (v: V) => {
      if (dropped.has(idOf(key, v.id))) throw new DroppedWrite();
      return send(v);
    },
    retry: (failures: number, e: unknown) => failures < MAX_RETRIES && transient(e),
    retryDelay: (failures: number, e: unknown) =>
      Math.min(30_000, Math.max(1000 * 2 ** failures, isApiError(e) ? (e.retryAfter ?? 0) * 1000 : 0)),
  };
}

// ---------- the ones that failed ----------

export interface FailedWrite {
  key: Key;
  vars: Vars;
  label: string;
}

const STORE = "zamane.failed-writes";
interface Stored {
  /** Whose they are: another person signing in on this device never sees or sends them. */
  owner: string | null;
  list: FailedWrite[];
}
function read(): Stored {
  try {
    const s = JSON.parse(localStorage.getItem(STORE) ?? "null") as Stored | null;
    if (s && Array.isArray(s.list)) return s;
  } catch {
    /* private window, or not ours */
  }
  return { owner: null, list: [] };
}
let state = read();
const subs = new Set<() => void>();
function write(next: Stored) {
  state = next;
  try {
    localStorage.setItem(STORE, JSON.stringify(next));
  } catch {
    /* kept in memory only */
  }
  subs.forEach((f) => f());
}
const same = (w: FailedWrite, key: Key, id: string) => keyOf(w.key) === keyOf(key) && w.vars.id === id;

export const failedWrites = {
  list: () => state.list,
  record(key: Key, vars: Vars) {
    // `applied` means "the caller patched the caches"; a later try has to patch them itself.
    const { applied: _applied, ...rest } = vars as Vars & { applied?: boolean };
    const label = registry.get(keyOf(key))?.label(vars as never) ?? "a change";
    write({ ...state, list: [...state.list.filter((w) => !same(w, key, vars.id)), { key, vars: rest, label }] });
  },
  clear(key: Key, id: string) {
    if (state.list.some((w) => same(w, key, id)))
      write({ ...state, list: state.list.filter((w) => !same(w, key, id)) });
  },
  clearAll: () => write({ ...state, list: [] }),
  /** The signed-in person, as the server just said. True when this device was someone else's until now. */
  claim(userId: string): boolean {
    if (state.owner === userId) return false;
    const other = state.owner !== null;
    write({ owner: userId, list: other ? [] : state.list });
    return other;
  },
};
export const useFailedWrites = () =>
  useSyncExternalStore(
    (f) => {
      subs.add(f);
      return () => subs.delete(f);
    },
    failedWrites.list,
    failedWrites.list,
  );
export const hasOwnRow = (w: FailedWrite) => !!registry.get(keyOf(w.key))?.ownRow;

/** Try again: back into the queue with the same ids, so nothing is ever saved twice. */
export function retryFailedWrites(qc: QueryClient, writes: readonly FailedWrite[]) {
  for (const w of writes)
    void qc
      .getMutationCache()
      .build(qc, qc.defaultMutationOptions<MutationOptions<unknown, Error, Vars>>({ mutationKey: w.key }))
      .execute(w.vars)
      .catch(() => undefined); // recorded again by writesCache
}

// ---------- the queue ----------

/** An offline boot starts TanStack "online" (it only listens for changes): say so before a write tries to leave. */
function noticeOffline() {
  if (navigator.onLine === false) onlineManager.setOnline(false);
}

function offlineKey(m: AnyMutation): Key | null {
  const key = m.options.mutationKey as Key | undefined;
  return key && registry.has(keyOf(key)) ? key : null;
}
/** Not saved yet: waiting for a connection, on its way, or between two tries. All of them survive a reload. */
export const isQueuedWrite = (m: AnyMutation) => m.state.status === "pending" && !!offlineKey(m);
/** Still waiting for its first try, so the server can't have it. */
export const neverSent = (m: AnyMutation) =>
  m.state.status === "pending" && m.state.isPaused && m.state.failureCount === 0;

/** The app's mutation cache: keeps `failedWrites` in step with every offline-capable write. */
export function writesCache(): MutationCache {
  const settled = (key: Key, id: string) => {
    failedWrites.clear(key, id);
    const undoes = registry.get(keyOf(key))?.undoes;
    if (undoes) failedWrites.clear(undoes, id);
  };
  return new MutationCache({
    onMutate(vars, m) {
      const key = offlineKey(m);
      if (!key) return;
      noticeOffline();
      dropped.delete(idOf(key, (vars as Vars).id));
      settled(key, (vars as Vars).id);
    },
    onSuccess(_d, vars, _c, m) {
      const key = offlineKey(m);
      if (key) settled(key, (vars as Vars).id);
    },
    onError(_e, vars, _c, m) {
      const key = offlineKey(m);
      if (!key || dropped.has(idOf(key, (vars as Vars).id))) return;
      settled(key, (vars as Vars).id);
      failedWrites.record(key, vars as Vars);
    },
  });
}

const queued = (qc: QueryClient) => qc.getMutationCache().getAll().filter(isQueuedWrite);

/** After a reload: every write that wasn't saved goes on, in order. */
export function resumeWrites(qc: QueryClient): Promise<unknown> {
  noticeOffline();
  return Promise.all(queued(qc).map((m) => m.continue().catch(() => undefined)));
}

/** Takes one write out of the queue. True when the server can't have it; otherwise it may need deleting there. */
export function dropWrite(qc: QueryClient, key: Key, id: string): boolean {
  let unsent = true;
  for (const m of queued(qc)) {
    if (keyOf(offlineKey(m)!) !== keyOf(key) || (m.state.variables as Vars).id !== id) continue;
    unsent &&= neverSent(m);
    dropped.add(idOf(key, id));
    qc.getMutationCache().remove(m);
  }
  return unsent;
}

/** The session was replaced: what was still queued is kept for the same person, and stops being sent. */
export function stashWrites(qc: QueryClient) {
  for (const m of queued(qc)) {
    const key = offlineKey(m)!;
    const vars = m.state.variables as Vars;
    dropped.add(idOf(key, vars.id));
    failedWrites.record(key, vars);
  }
}

/** Signed out, or left the space: nothing typed for it is kept or sent. */
export function dropAllWrites(qc: QueryClient) {
  for (const m of queued(qc)) dropped.add(idOf(offlineKey(m)!, (m.state.variables as Vars).id));
  failedWrites.clearAll();
}
