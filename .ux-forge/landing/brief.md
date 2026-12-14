# Brief: Zamane landing page

**Mode:** studio. Director writes brief + lean IA; Art Director (2 directions) ∥ Writer; Director decides, builds the HTML prototype. Per the user's standing preference, the run stops at the build: no Critic or Accessibility rounds unless asked.

## Request
Design the landing page of the app: the first thing a signed-out visitor sees at `zamane` `/`, before Sign in. Today `/` sends anyone signed out straight to `/sign-in`, so a stranger who opens the link a partner sent learns nothing about what Zamane is.

## Who reads it
1. **The starter** (Sara): heard about Zamane or found the link, wants to know "what is this, is it for us, is it private, what does it cost me". She will create the account and the space.
2. **The joiner** (Youssef): his partner sent him the link (often with a code). He wants the shortest path to "join Sara's space". The page must not stand in his way.
3. **The returning user** on a new device/browser: wants "Sign in" in the top corner, one tap.

## The one success action
**Create an account** (primary). Secondary: **Sign in** (header, always visible) and **"I have a code from my partner"** (goes to create account with the code path; today `/create-account` already handles a carried code and `/join`).

## What Zamane is (true content only, no invented numbers, testimonials or customers)
A private, mobile-first PWA for exactly two people, a couple, sharing one space:
- **Home:** "Hi, you two", the total you've saved together, next trip countdown, the goals closest to done, shopping left.
- **Goals:** shared savings goals with progress; each entry shows who added what (partner colours).
- **Trips:** plan trips together: dates, days, budget, photos; a countdown to leaving.
- **Shopping:** one shared list, both phones, tick as you buy.
- **Profile:** your space, invite code, theme, logo choice.
- **How it starts:** one of you creates the space and gets an 8-character code (`XXXX-XXXX`); the other joins with it. A space holds exactly two people. Nobody else sees it.
- Free, no ads (there is no billing in the product; don't state prices beyond "free" unless clearly true — treat "free" as an assumption to confirm).
- Installable on the phone's home screen (PWA), works offline for reading (cached), light and dark.
- Live sync between phones is **not built yet** (Phase 5): don't promise "real-time".

## Platform and stack
- Same SPA (React 19 + TanStack Router), same origin. The landing page becomes a public route; signed-in visitors still go straight to Home. The installed PWA (standalone display mode) should keep opening at Sign in, not the landing page (decided at port time).
- Deliverable now: a standalone HTML/CSS/JS prototype in `.ux-forge/landing/` (`landing.html`), works over `file://`. It is the spec that will be ported.
- Mobile-first, 320 px and up, light and dark (respect `prefers-color-scheme`, plus the app's `data-theme`).

## Brand constraints (binding)
- `Zamane Design System.html` tokens (`src/client/styles/tokens.css`): surface cream / deep night, majorelle, saffron, terracotta, zellige, partner A = majorelle, partner B = terracotta. Type: Young Serif (display) + Figtree (UI).
- Arch is imagery only. The signed-out screens use a zellige wall of khatam stars around an arch doorway (`src/client/components/AuthTiles.tsx`, `src/client/styles/auth-zellige.css`). The landing page should feel like the room before that doorway: same world, more space to speak.
- Logos: `assets/`, `assets/New logo/`, `src/client/assets/brand/` (read-only). Two lockups: classic calligraphy and tiles.
- Voice: warm, plain, "you two", first names, no hype.

## Assumptions (stated, not asked)
- English only for v1, with the Arabic wordmark زمان as brand.
- No app-store badges, no pricing tiers, no newsletter, no cookie banner (no tracking).
- Product glimpses are drawn in HTML/CSS from the real app's look (cream cards, partner avatars S/Y), with the example couple Sara & Youssef, clearly illustrative.
