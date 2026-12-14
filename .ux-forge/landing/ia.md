# IA: Zamane landing (lean, by the Director)

One page, one column on phones, composed on wide screens. Short: a visitor should be able to decide in one scroll on a phone.

## Sections, in order

| # | Section | Job | Action |
|---|---|---|---|
| 0 | **Header**: lockup (left), "Sign in" link-button (right) | brand + the returning user's exit | Sign in → `/sign-in` |
| 1 | **Hero**: headline (what it is, for two), one-line sub, primary CTA "Create your space" (→ `/create-account`), secondary link "I have a code from my partner" (→ `/create-account?code` path), the signature visual (zellige / arch world) | answer "what is this" in 5 s | primary + code link |
| 2 | **One space, two of you**: a product glimpse (Home: "Hi, you two", saved together, next trip) with partner avatars S/Y | show, don't tell | none |
| 3 | **What you keep together**: Goals, Trips, Shopping, each with a small real-looking glimpse and one sentence | the three things it does | none |
| 4 | **How it starts**: 3 steps. 1) One of you creates the space. 2) Share your code `K7QM-4XPA`. 3) The other joins. "A space holds exactly two people." | lower the effort barrier, explain the code | none (or repeat CTA) |
| 5 | **Private by design**: just the two of you, no ads, no one else sees it; install on your home screen; light and dark | trust | none |
| 6 | **Closing CTA**: short line + "Create your space" + "Sign in" | catch the scroller | both |
| 7 | **Footer**: lockup small, Privacy (`/privacy`), Sign in | housekeeping | links |

## Rules
- Primary CTA visible above the fold at 375 × 667 and at 1440 × 900.
- Exactly one primary-styled button per viewport region; "I have a code" is a quiet link, never a second primary.
- Headings in order: one `h1` (hero), `h2` per section.
- Glimpses are decoration with a text alternative (`role="img"` + `aria-label` summary), or real text marked as an example. No fake metrics presented as facts.
- Skip link to main; header stays usable at 320 px (lockup + Sign in fit on one row).
- Motion: one orchestrated entrance at most (e.g., the wall laying itself), all of it off under `prefers-reduced-motion`.
- ≥ 64 rem: use the width (hero split text/visual; feature row of three), max content width ~72 rem. No stretched single column.

## States
- Default (signed out). Dark mode. Reduced motion. That's it: no forms on this page.
