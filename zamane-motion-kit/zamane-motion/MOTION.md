# Zamane motion kit

Animations for the app's components, written for the stack in `ARCHITECTURE.md` (React, Vite, TypeScript strict). No animation library: CSS for state changes, the Web Animations API for list moves, `requestAnimationFrame` for counting numbers. Everything honours `prefers-reduced-motion`.

## Files

Copy `src/client/` into the project at the same paths.

| File | What it does |
|---|---|
| `styles/motion.css` | Motion tokens (`--dur-*`, `--ease-*`, a real spring curve), keyframes, the animated states of the design-system classes (`.zm-btn`, `.zm-prog`, `.zm-item`, `.zm-goal`…), sheet, toasts, zellige skeletons, reduced motion. Import it after `tokens.css` and the components' stylesheet. |
| `lib/motion.ts` | Tokens for JS, `useCountUp`, `useBecameTrue`, `useLagged`, `usePresence`, `useReducedMotion`, `animate`, `haptic`, `starPath`, `cx`. |
| `components/Button.tsx` | Press (scale 0.98, 120 ms). `status="loading"` shows a turning zellige star and keeps the width; `status="success"` draws a check, and a primary button turns zellige. |
| `components/Progress.tsx` | The fill slides to its new width and changes colour smoothly; stars burst from the end of the bar when a goal is reached. Nothing animates on first render. |
| `components/GoalCard.tsx` | The amount counts up, the bar slides, "Done" pops in, a short haptic on Android. With `onOpen` the whole card is one tap target that presses down (and lifts on hover on desktop). |
| `components/ShoppingItem.tsx` | The box pops and fills, the check draws, a line draws through the name. Items already bought on load don't animate. |
| `components/motion/AnimatedList.tsx` | Items fade and rise in, collapse out, and slide to new places. `appear` staggers them on first mount. `isRemote` gives an item from the partner a saffron glow. |
| `components/motion/AnimatedNumber.tsx` | A number that counts to its new value. Screen readers get only the final value. |
| `components/motion/Celebrate.tsx` | Eight small zellige stars that fly out once. |
| `components/motion/Sheet.tsx` | Bottom sheet: springs up, drag the handle down to close, Escape and backdrop close it, focus moves in and back, the page doesn't scroll behind it. |
| `components/motion/Toast.tsx` | `toast(text, { who })` and `<ToastViewport />` (mount once). For realtime notices: "Youssef added Mint". |
| `components/motion/Skeleton.tsx` | Placeholders in unglazed zellige: blocks (covers, images) are a field of eight-point star tiles, text lines a row of small diamond tiles, and a soft band of saffron light crosses the tile lines while data loads. `GoalCardSkeleton` has a tiled arch. Static with reduced motion. |
| `demo/MotionDemo.tsx` | A playground with example data. Mount it on a dev-only route, or delete it. |

`Button`, `Progress`, `GoalCard` and `ShoppingItem` keep the design system's props and class names, so they replace the plain ports of those components. Amounts go through a `formatAmount` prop: pass the app's `formatMoney` from `src/shared/money.ts`.

## Where each animation goes

| In the app | Use |
|---|---|
| Every button | `Button` (press, loading, success). Saving a contribution: `status` loading → success → idle after ~1 s. |
| Home and the goals list | `AnimatedList appear` around the `GoalCard`s; `GoalCardSkeleton` while the query loads. |
| Home totals ("Saved together", "items left") | `AnimatedNumber` with `formatMoney`. |
| Trip countdown | `AnimatedNumber` for the days. |
| A contribution lands (yours or your partner's) | `GoalCard`/`Progress` animate on their own when the query data changes. |
| Trip budget | `Progress mode="budget"`: the bar turns `danger` and says "Over by …". |
| Shopping list | Two `AnimatedList`s (to buy, bought). Group rows by `useLagged(item.bought, 650)`, not `item.bought`, so the tick is seen before the row moves. |
| Plan entries, places, checklist | `AnimatedList` for adds, deletes and reordering. |
| Realtime notice from the partner | Mark the new row as remote for `isRemote` (the notice's `actorId` isn't you) and call `toast(…, { who })`. |
| Add forms ("Add to goal", "Add item") | `Sheet`. |

## Rules the kit follows

- Only components animate. The page (route screens, layouts, the app shell, moving between screens), the nav bar and the app's existing loader have no motion added of any kind and are left exactly as they are. Even the reduced-motion rule in `motion.css` only reaches elements with a `zm-` class.
- Pressed: scale 0.98 for 120 ms. Arrivals ease out, exits ease in, moves ease in and out.
- Nothing animates on first load except `appear` lists: numbers don't count up from zero, bars don't fill, already-bought items don't tick.
- One thing moves at a time; staggers are 45 ms, capped at eight items.
- Nothing blinks or flashes. The saffron glow fades once over 1.6 s.
- Reduced motion: no scaling, no bursts, no light across the skeleton tiles, every move instant, counts jump to the end. Haptics are off too.
- Only `transform` and `opacity` animate where possible, so it stays smooth on mid-range phones. The exceptions: the bar width and a removed row's height.
