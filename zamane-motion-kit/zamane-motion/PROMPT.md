# Apply the Zamane motion kit to the components

The folder `.ux-forge/motion/` holds the motion kit: animated versions of the design-system components, a few motion primitives, and `motion.css`. Read `.ux-forge/motion/MOTION.md` first. Treat the kit as **reference code to merge in**, not files to paste over ours. `ARCHITECTURE.md` stays the contract.

## The scope: read this before anything else

**Motion goes on every component. Nothing goes on the page, the nav bar or the app's existing loader.**

**Gets motion: components.** These are the reusable pieces that sit *on* a page:
- buttons, cards and list rows;
- progress bars, numbers and checkboxes;
- sheets and toasts;
- skeletons;
- form controls;
- badges and avatars;
- every list of those.

**Gets no motion, and stays exactly as it is now:**

1. **The page.** This means:
   - every route screen and layout component;
   - the app shell;
   - the page's container, background, header area and scroll;
   - the move from one screen to another.

   No enter or exit animation, no fade, no View Transition, no scroll effect, no transition on the page's own elements.
2. **The nav bar.** This means:
   - the bottom (or top) navigation, its items, icons, labels and active state;
   - what happens when you switch tabs.

   No sliding indicator, no press scale, no colour transition, no hover effect, no haptic.
3. **The existing loader.** The app already has its own loader (spinner, splash or progress indicator, whatever it is today). Keep it, its files and its animation exactly as they are. Don't replace it, wrap it, restyle it or add the kit's skeletons inside it. The kit has no loader of its own.

For all three, "exactly as it is" means:
- **No changes to the files.** No new class names, imports, wrappers, `style` props or CSS rules that reach them.
- **Nothing else may reach them either.** No global selector, `*` rule or inherited style from the kit may change how they look or behave.
- **Motion that's already there.** If the page or the nav bar has any animation or transition today, **list it and ask me**. The loader's own animation stays as it is: that's expected. Don't remove it or keep it on your own.

A component that sits *on* a page still animates: a card on Home does, Home itself doesn't. When you can't tell whether something is a component, the page or the nav bar, **ask; don't guess**.

## Step 1: confirm the list before changing anything

Read the project and the kit. **Change no file in this step.** Then send me three lists, and wait for my explicit OK before step 2.

**A. Components that will receive motion.** One row per component:

| Component | File | Used on (screens) | Kit source | Motion it gets | Merge or new |
|---|---|---|---|---|---|

- Include every component in the project, not only the ones the kit already covers.
- For a component the kit doesn't cover, propose the motion in the kit's own vocabulary:
  - press 0.98;
  - fade and rise in;
  - collapse out;
  - count-up;
  - colour transition;
  - pop.

  Or write "none" with a reason.
- For each list, say which `AnimatedList` behaviours it gets: appear, add, remove, move, partner glow.

**B. Excluded: page, nav bar and the existing loader.** Every file you've classed as page, nav bar or the loader (name the loader component and where it's used), with one line each on why. For each, say whether it has any motion today, and what it is.

**C. Questions and risks.**
- Anything you couldn't classify.
- Any `zm-` class used on a page, nav or loader element: the kit's CSS targets `zm-` classes, so tell me before it could reach them.
- Any global CSS (`*`, `html`, `body`, `:root` rules) the kit would add or change. `motion.css` should only add custom properties on `:root`; confirm that.
- Any prop or class name that differs between our components and the kit's.

**Don't start step 2 until I reply with an OK to the lists**, edited or as they are.

## Step 2: foundations

- Add `src/client/lib/motion.ts` and `src/client/styles/motion.css`. Import `motion.css` after `tokens.css` and the components' stylesheet.
- **No animation library.**
- If `cx`, `formatMoney`, `PartnerAvatar` or other helpers already exist, use ours instead of the kit's copies.
- Unit tests (Vitest) for `useCountUp`, `useBecameTrue`, `useLagged` and `usePresence`, including the reduced-motion paths: mock `matchMedia`.

## Step 3: components (only those approved in step 1A)

- Merge the motion into our components **without changing their public props**, except for the kit's additions:
  - `Button`: `status`;
  - `GoalCard`: `onOpen`;
  - `ShoppingItem`: `boughtBy`;
  - `formatAmount` on the money components, defaulting to our `formatMoney` with the space's currency.
- Keep the design-system class names (`zm-*`).
- Commit one component, or a small group, at a time.
- Skeletons: build one for each card and row that loads from the API, using `Skeleton`. Keep the zellige tile patterns; don't swap them for a plain shimmer. Skeletons stand in for content whose layout is known; anywhere the app shows its existing loader today stays as it is.

## Step 4: use them where they appear

- Wire the approved components into the screens that render them: `AnimatedList` around lists, skeletons while queries load, `AnimatedNumber` for totals and countdowns.
- Shopping rows are grouped by `useLagged(item.bought, 650)`, so the tick is seen before the row moves.
- When a realtime notice comes from the partner, the new row gets the remote glow, and `toast()` shows something like "Youssef added Mint".
- **Doing this may change a page file only where a component is placed or swapped in:** an import, the component's JSX, its props. It must not change the page's own markup, classes, styles or behaviour.
- Never touch the nav bar's or the loader's files.

## Step 5: prove the exclusions

1. **Diff check.** Show me the diff for every page, nav-bar and loader file from step 1B. Nav-bar and loader files must have **no diff at all**. Page files may only have the component swaps allowed in step 4. Explain each changed line.
2. **Playwright test.** On Home and two other screens, in light and dark mode:
   - read the computed `transition-duration`, `animation-name` and `transform` of the page root, the layout wrapper and every nav-bar element (the nav root, each item, icon and label);
   - check them before and after a tab switch and a route change;
   - assert they're identical to the values recorded on the current `main` branch before this work, and that no `animation-name` other than `none` appears on them;
   - assert that switching tabs and changing routes swaps the screen within one frame: no View Transition (`document.startViewTransition` not called) and no fade.
3. **Component tests (Playwright).**
   - Ticking a shopping item moves it to Bought after the delay.
   - A second browser context (the partner) adds an item; the first sees the glow and a toast.
   - A goal reaching its target shows "Done".
   - With `reducedMotion: 'reduce'`, these flows work and nothing waits on an animation.
4. **Smoothness.** Throttle the CPU 4× in Chrome mobile emulation. Lists and the sheet must stay smooth; report any frame drops.
5. **`pnpm lint`, `typecheck` and `test` all pass.**
6. **Architecture note.** Add a "Motion" section to `ARCHITECTURE.md`:
   - motion applies to components only;
   - the page and nav bar have none, and the Playwright test above guards it;
   - the existing loader is kept as it is;
   - the reduced-motion rule;
   - no animation library.

   Add a decision-log entry for it.

**Throughout:**
- Stop after each step, run its checks, commit, and give me a short report.
- Ask me rather than guess whenever the kit, the HTML screens in `.ux-forge/`, the architecture and this scope disagree.
