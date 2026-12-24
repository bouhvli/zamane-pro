# Copy: Zamane landing page

**Format.** `id` | string | notes. English only for v1. No string is assembled from fragments; `{braces}` are filled values, `<tags>` are rich-text wrappers. Glimpse text is real HTML text (not images), marked as an example.
**Inherited.** Voice and glossary from `auth/copy.md` and `home/copy.md`: sentence case, verbs on buttons, "you two", first names, no exclamation marks. CTA wording matches the app: "Sign in", "Create an account" is used on Sign in, so the landing primary is **"Create your space"** (per IA) and it leads to Create account (heading "Create your account"). See Open item 2.

---

## Voice

| Adjective | This | Not that |
|---|---|---|
| Warm | "A shared place for the two of you." | "The all-in-one platform for modern couples." |
| Plain | "Pick a goal, add what you've put in, see how close you are." | "Streamline your joint financial planning." |
| Honest | "Free. No ads." (see Open item 1) | "Join thousands of happy couples." |

Tone on this page: calm and inviting, never urgent. Short sentences. Talks to one person ("you") and about the pair ("you two"). Names appear only inside the labelled example (Sara, Youssef). No "revolutionary", "seamless", "effortless", "unlock", no exclamation marks, no countdown pressure.

## Glossary (landing additions)

| Term | Meaning | Never call it |
|---|---|---|
| space | the shared place for two | workspace, group, household, couple's account |
| code | the 8-character code, `K7QM-4XPA` | key, token, join code |
| partner | the other person | spouse, user, member |
| Sign in | start a session | log in, login |
| Create your space | landing primary button (leads to account creation) | Sign up, Get started, Try free |

---

## Page title and meta

| id | String | Notes |
|---|---|---|
| `landing.title` | Zamane – A shared space for two | 32 chars. Pattern `Page – Site` doesn't fit a home page; site name leads on purpose. Unique among Zamane titles. |
| `landing.meta.description` | Zamane is a private space for two people to keep savings goals, trips and a shopping list together. Free to use. | 113 chars. "Free to use" is an assumption (Open item 1): cut that sentence if not confirmed. |
| `landing.og.title` | Zamane – A shared space for two | same as title |
| `landing.og.description` | Savings goals, trips and a shopping list, kept together by two people. Private. | 79 chars |

---

## Screen: Landing (`/`, signed out)

### 0. Header

| id | String | Notes |
|---|---|---|
| `a11y.skip` | Skip to main content | skip link, same as the app |
| `landing.brand.alt` | Zamane | lockup `alt` (reuses `auth.brand.alt`); the Arabic wordmark is part of the image, so the alt is the Latin name |
| `landing.header.signIn` | Sign in | link-button to `/sign-in`. Fits at 320 px with the lockup. |

### 1. Hero

**h1 options (pick one)**

| | h1 | Why | Risk |
|---|---|---|---|
| A (recommended) | **A shared space for the two of you** | Says what it is and for whom in 7 words. Uses the app's own word "space" and "two of you". Nothing to prove. | Plain; relies on the sub to say what goes in the space. |
| B | **Goals, trips and shopping, kept together** | Concrete, names the three things. | Doesn't say "two"; a stranger may think teams or families. |
| C | **Your life together, in one place** | Warmest. | Vague: could be a photo album or a messaging app. |

**Recommendation: A.** The sub line then carries the concrete things.

| id | String | Notes |
|---|---|---|
| `landing.hero.h1` | A shared space for the two of you | h1 (option A) |
| `landing.hero.sub` | Save for goals, plan trips and keep one shopping list. Just you two, on your phones. | 83 chars; 2 lines at 320 px |
| `landing.hero.cta` | Create your space | the one primary button; → Create account |
| `landing.hero.code` | I have a code from my partner | quiet link, not a button; → Create account with the code path. Visible text equals the name. |
| `landing.hero.note` | Free, no ads. | tiny line under the CTA. **Assumption, confirm before launch** (Open item 1). Remove the line if not confirmed. |

### 2. One space, two of you (product glimpse of Home)

| id | String | Notes |
|---|---|---|
| `landing.glimpse.h2` | One space, two of you | h2 |
| `landing.glimpse.intro` | Open Zamane and see where you stand, together. | one line under the h2 |
| `landing.glimpse.greeting` | Hi, you two | same string as Home |
| `landing.glimpse.saved.label` | Saved together | |
| `landing.glimpse.saved.value` | 20,450 MAD | example amount; `dir="ltr"` on the number |
| `landing.glimpse.trip.label` | Next trip | |
| `landing.glimpse.trip.value` | Chefchaouen | |
| `landing.glimpse.trip.when` | in 12 days | |
| `landing.glimpse.shop.label` | Shopping | |
| `landing.glimpse.shop.value` | 7 left to buy | |
| `landing.glimpse.avatars` | S, Y | partner avatars; decorative inside the glimpse (covered by the group's label) |
| `landing.glimpse.example` | Example: Sara and Youssef. The names and amounts are made up. | visible caption under the glimpse, small but ≥ 4.5:1 contrast |

**Text alternative** (`role="img"` on the glimpse, `aria-label`; inner text then `aria-hidden`):

`landing.glimpse.label` | Example of the Zamane home screen for a couple, Sara and Youssef. It says "Hi, you two", that they have saved 20,450 MAD together, that their next trip, Chefchaouen, is in 12 days, and that 7 items are left to buy. The names and amounts are made up.

### 3. What you keep together

| id | String | Notes |
|---|---|---|
| `landing.keep.h2` | What you keep together | h2 |
| `landing.keep.goals.h3` | Goals | h3 |
| `landing.keep.goals.body` | Save toward something, together. Each entry shows who added what. | 66 chars |
| `landing.keep.trips.h3` | Trips | |
| `landing.keep.trips.body` | Plan dates, days, budget and photos, then count down to leaving. | 63 chars |
| `landing.keep.shopping.h3` | Shopping | |
| `landing.keep.shopping.body` | One list for both of you. Tick things off as you buy them. | 58 chars. Deliberately silent on "live"/"instant" sync. |

Small glimpses (each decorative with a label; the h3 and body carry the meaning, so labels are short):

| id | `aria-label` | Visible example text (made up) |
|---|---|---|
| `landing.keep.goals.glimpse.label` | Example goal: Wedding fund, 6,200 of 10,000 MAD, added by Sara and Youssef | Wedding fund · 6,200 / 10,000 MAD · S 4,000 · Y 2,200 |
| `landing.keep.trips.glimpse.label` | Example trip: Chefchaouen, 3 days, leaving in 12 days | Chefchaouen · 3 days · in 12 days |
| `landing.keep.shopping.glimpse.label` | Example shopping list: 7 items left, 2 ticked | Olive oil · Tomatoes · Bread (ticked) |

The goal name and numbers in the goals glimpse are new example data; the Art Director may change them but they must stay labelled as an example (`landing.glimpse.example` covers this section too if placed once below the three cards).

### 4. How it starts

| id | String | Notes |
|---|---|---|
| `landing.steps.h2` | How it starts | h2; ordered list |
| `landing.steps.1.title` | One of you creates the space | |
| `landing.steps.1.body` | Make an account, name your space and choose your currency. | |
| `landing.steps.2.title` | Share your code | |
| `landing.steps.2.body` | You get an 8-character code, like <code>K7QM-4XPA</code>. Send it to your partner. | code is `dir="ltr"`; example value. Spoken form in Accessibility strings. |
| `landing.steps.3.title` | The other joins | |
| `landing.steps.3.body` | Your partner makes an account and enters the code. | |
| `landing.steps.note` | A space holds exactly two people. | plain line after the list |

### 5. Private by design

| id | String | Notes |
|---|---|---|
| `landing.private.h2` | Private, just the two of you | h2 |
| `landing.private.body` | Nobody else can see your space, and there are no ads. | "no ads" part of Open item 1 |
| `landing.private.install` | Add it to your home screen and open it like any app. You can still read what you saved when you're offline. | true per brief (PWA, cached reading). Not "works offline" in general: creating and saving need a connection. |
| `landing.private.theme` | It comes in light and dark. | |
| `landing.private.link` | How we handle your data | link to `/privacy`; same text as in the footer would be a duplicate, so this is the longer form. Needs the Privacy page (Open item 3). |

### 6. Closing CTA

**Closing line options**

| | Line | Why |
|---|---|---|
| A (recommended) | **Ready to start your space?** | A plain question, no pressure, mirrors the button. |
| B | **Start with one account. Add your partner when you're ready.** | Honest about the first step; longer (60 chars). |
| C | **Whatever you're saving for, start here.** | Warm, a little generic. |

**Recommendation: A.** It is short, makes no claim, and pairs with "Create your space" without repeating it word for word.

| id | String | Notes |
|---|---|---|
| `landing.closing.h2` | Ready to start your space? | h2 (option A) |
| `landing.closing.body` | It takes one account to begin. Your partner joins with a code. | optional; drop if the section feels heavy on a phone |
| `landing.closing.cta` | Create your space | primary; the only primary in this region |
| `landing.closing.signIn` | Already have an account? <link>Sign in</link> | text link, not a button; visible link text "Sign in" matches the header's. Same pattern as `auth.create.hasAccount`. |

### 7. Footer

| id | String | Notes |
|---|---|---|
| `landing.footer.brand.alt` | Zamane | small lockup `alt` |
| `landing.footer.privacy` | Privacy | link → `/privacy` |
| `landing.footer.signIn` | Sign in | link → `/sign-in` |
| `landing.footer.copyright` | © {year} Zamane | year filled at build; no legal entity named. Confirm the owner name (Open item 4). |

---

## System messages

The page has no forms, so there are no field errors. Only these states exist:

| Situation | String id | String | Notes |
|---|---|---|---|
| Loading | none | none | static page; no spinner |
| Offline (installed or cached) | none | none | page is static; the links lead to screens with their own offline notices (`auth.signIn.offline`, `auth.create.offline`) |
| Empty / success / confirmation | none | none | none exist here |
| Signed-in visitor | none | none | redirected silently to Home |

## Accessibility strings

| id | String | Where |
|---|---|---|
| `a11y.skip` | Skip to main content | skip link, first focusable element |
| `landing.brand.alt` | Zamane | header lockup image |
| `landing.footer.brand.alt` | Zamane | footer lockup image |
| `landing.glimpse.label` | (see section 2) | `role="img"` on the Home glimpse |
| `landing.keep.*.glimpse.label` | (see section 3) | `role="img"` on each small glimpse |
| `landing.steps.code.spelled` | K 7 Q M, 4 X P A | `aria-label` on the code in step 2 so screen readers spell it; visible text stays `K7QM-4XPA`. Same pattern as `a11y.code.spelled`. |
| Decorative | (empty `alt` / `aria-hidden="true"`) | zellige wall, arch, stars, S/Y avatars inside glimpses, step numbers if drawn as graphics |
| Landmarks | `<header>`, `<main>`, `<footer>`; sections named by their h2 via `aria-labelledby` | no extra strings |
| Links | "Sign in" appears in header, closing and footer: all go to the same place with the same text. "Create your space" appears twice with the same destination. | consistent naming (WCAG 3.2.4) |

Nothing is announced on load beyond the page title.

## Length check (320 px, +40% expansion)

Longest strings: `landing.hero.code` (29), `landing.hero.sub` (83), `landing.private.install` (~105). All wrap; none is a button except "Create your space" (17), which wraps to two lines at worst. No truncation.

## Open items for the Director

1. **"Free, no ads" is an assumption.** Appears in `landing.meta.description` ("Free to use"), `landing.hero.note` and `landing.private.body` ("no ads"). If unconfirmed, remove the hero note and the meta sentence, and say only "Nobody else can see your space."
2. **Primary CTA wording.** "Create your space" (from IA) is friendlier than "Create an account" and matches the setup language, but the next screen is headed "Create your account". If you want a one-to-one match, use "Create an account" here; I'd keep "Create your space" and accept the small step.
3. **Privacy page.** `landing.private.link` and the footer link to `/privacy`, which has no owner or text yet (same open item as `auth/copy.md` #3). Don't ship the links before it exists.
4. **Copyright owner.** `landing.footer.copyright` names only "Zamane". Confirm the legal name or drop the line.
5. **No invented proof.** There are no customer counts, quotes, ratings or "trusted by" lines, and none should be added without `[NEEDS REAL DATA]`.
6. **Goals glimpse data** ("Wedding fund", 6,200 / 10,000 MAD) is new example data I added. Confirm it fits, or swap for a goal already used in `goals/copy.md`.
7. **Sync honesty.** Nothing on the page says "real-time", "instant" or "live". When Phase 5 ships, revisit `landing.keep.shopping.body` and `landing.hero.sub`.
