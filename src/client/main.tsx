import { QueryClientProvider } from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { StrictMode, useState } from "react";
import { flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import { LaunchMessage } from "./components/LaunchMessage.tsx";
import { UpdateNotice } from "./components/UpdateNotice.tsx";
import { isApiError, isNetworkError, setUnauthenticatedHandler } from "./lib/api.ts";
import { navState } from "./lib/nav.ts";
import { registerHomeMutations } from "./lib/home.ts";
import { registerShoppingMutations } from "./lib/shopping.ts";
import { registerTripMutations } from "./lib/trips.ts";
import { queryClient, restoreQueryCache } from "./lib/query.ts";
import { expireSession, meKey, meQuery } from "./lib/session.ts";
import { registerServiceWorker } from "./lib/sw.ts";
import { routeTree } from "./routeTree.gen.ts";
// Fonts are served from our own origin (D72): no request to Google Fonts, so no visitor IP goes to a third party.
import "@fontsource/figtree/400.css";
import "@fontsource/figtree/600.css";
import "@fontsource/young-serif/400.css";
import "./styles/tokens.css";
import "./styles/base.css";
import "./styles/auth.css";
import "./styles/account.css";
import "./styles/legal.css";
import "./styles/setup.css";
import "./styles/nav.css";
import "./styles/home.css";
import "./styles/goals.css";
import "./styles/goals-detail.css";
import "./styles/goals-composer.css";
import "./styles/goals-form.css";
import "./styles/trips.css";
import "./styles/trips-detail.css";
import "./styles/trips-dialogs.css";
import "./styles/trips-form.css";
import "./styles/shopping.css";
import "./styles/shopping-dialogs.css";
import "./styles/shopping-form.css";
import "./styles/profile.css";
import "./styles/auth-zellige.css";
import "./styles/app.css";

const router = createRouter({
  routeTree,
  context: { queryClient },
  defaultPreload: "intent",
  scrollRestoration: false,
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
  interface HistoryState {
    /** A one-off notice for the screen being opened (never in the URL). */
    notice?: "signed-out" | "account-deleted" | "session-ended" | "reset-done" | "created" | "joined";
    /** Shopping: the item sheet is open (its own history entry, so Back closes it) and for which row. */
    shopSheet?: string;
    /** Shopping: a confirmation is open on top (its own history entry, so Back keeps). */
    shopConfirm?: true;
  }
}

// The focus rule's "first load": any navigation after the first one is an in-app arrival.
router.subscribe("onBeforeNavigate", (e) => {
  if (e.fromLocation && e.fromLocation.href !== e.toLocation.href) navState.first = false;
});

// Any 401 mid-session: the session was revoked (a reset on another device) or expired.
function sessionEnded() {
  void expireSession(queryClient);
  const here = router.state.location;
  if (here.pathname === "/sign-in") return; // several requests can fail at once
  void router.navigate({
    to: "/sign-in",
    search: { redirect: here.href },
    state: { notice: "session-ended" },
    replace: true,
  });
}
setUnauthenticatedHandler(sessionEnded);

// Keyboard up (prototype A8): keep the primary above the on-screen keyboard. --kb feeds scroll-padding-bottom.
if (window.visualViewport) {
  const vv = window.visualViewport;
  const fit = () =>
    document.documentElement.style.setProperty(
      "--kb",
      `${Math.max(0, window.innerHeight - vv.height - vv.offsetTop)}px`,
    );
  vv.addEventListener("resize", fit);
  fit();
}

// Offline-capable mutations get their mutationFn before the persisted cache (and its paused mutations) is restored.
registerHomeMutations(queryClient);
registerTripMutations(queryClient);
registerShoppingMutations(queryClient);

type Boot = "ready" | "offline" | "error";
/** How long the splash waits for the server when this phone has something to show, in ms. */
const CACHED_WAIT = 3000;

/**
 * Decide before the first React paint (the static splash in index.html is on screen meanwhile): restore the
 * persisted cache, then GET /api/me. With a cached session the app opens from the cache when the network fails;
 * without one, the launch screen says what's true (offline, or the server failed). Only a 401 means signed out.
 */
async function boot(): Promise<Boot> {
  const loader = document.getElementById("boot-loader");
  const t = setTimeout(() => {
    if (loader) loader.hidden = false;
  }, 1000);
  try {
    await restoreQueryCache();
    try {
      // "always": offline it must fail (and open from the cache), not wait for a connection.
      const cached = queryClient.getQueryData(meKey);
      const asked = queryClient.fetchQuery({ ...meQuery, staleTime: 0, retry: 0, networkMode: "always" });
      if (!cached) {
        await asked;
        return "ready";
      }
      const me = await Promise.race([asked, new Promise<"slow">((r) => setTimeout(() => r("slow"), CACHED_WAIT))]);
      if (me === null) await expireSession(queryClient);
      else if (me === "slow") void asked.then((late) => late === null && sessionEnded()).catch(() => undefined);
      return "ready";
    } catch (e) {
      if (queryClient.getQueryData(meKey) !== undefined) return "ready"; // open from the cache
      return isNetworkError(e) || !navigator.onLine ? "offline" : isApiError(e) ? "error" : "error";
    }
  } finally {
    clearTimeout(t);
  }
}

function App({ initial }: { initial: Boot }) {
  const [state, setState] = useState<Boot>(initial);
  if (state !== "ready") {
    return (
      <>
        <LaunchMessage
          kind={state}
          retry={async () => {
            const next = await boot();
            setState(next);
            return next === "ready";
          }}
        />
        <UpdateNotice />
      </>
    );
  }
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <UpdateNotice />
    </QueryClientProvider>
  );
}

const initial = await boot();
if (initial === "ready") await router.load();
// React replaces the static splash in the same commit (flushSync), so the screen goes straight from the splash
// to the right route, with no empty frame and no flash of the wrong screen.
const root = createRoot(document.getElementById("root")!);
flushSync(() =>
  root.render(
    <StrictMode>
      <App initial={initial} />
    </StrictMode>,
  ),
);
registerServiceWorker();
