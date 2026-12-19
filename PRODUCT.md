# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

Responsive mobile-first web app, installable as a PWA. No native apps in the MVP.

## Users

- **Primary: the guest decider.** Someone in Hyderabad, often opening a link shared on WhatsApp, who wants to settle what to eat, where, how far away it is and whether it's open, in under 30 seconds and without signing up. Future work is prioritised for this person first.
- **Member foodie.** Eats out weekly, rates dishes, saves places, asks and answers questions. Signs up only at the moment they want to engage.
- **Founding contributor.** A local food creator or serious foodie seeded before launch who writes lists, battles and high-quality posts. Carries a public badge.
- **Moderator / ops.** Internal team and trusted locality moderators who keep data and content clean.

## Product Purpose

FDN (Food Discovery Network) helps people in Hyderabad decide **what dish to order, and where**, using honest, trust-weighted verdicts from locals. Guests get the full value without an account; signed-up members add ratings, posts, comments, votes, lists and battles.

Success is measured by **Weekly Food Decisions**: distinct (user or guest device, branch) pairs per week with a strong intent action (directions, call, save, or an "I ate here" rating). Supporting targets: guest → member conversion ≥ 8%, member W4 retention ≥ 25%, search success ≥ 60% (`docs/spec/MVP-SPEC.md` §1.4).

## Positioning

The wedge is three things held together, none of which a delivery or listing app can truthfully claim as a set:

1. **Dish-first.** The core entity is a dish at a specific branch. Restaurant pages lead with "what to order here"; dish pages rank every branch in the city that serves it.
2. **Honest verdicts.** Loved / Good / Okay / Skip instead of star averages, weighted by member trust level, with disclosure tags and "posted on-site" marks. Disclosed ratings never count in scores.
3. **Trust is never for sale.** No paid ranking, no ads, nothing paid changes organic rank, dish scores, battles or leaderboards.

## Operating Context

- Used on mid-range Android phones over 4G, often mid-conversation in WhatsApp, often while hungry and nearby. Every public page must load in under 2 s on that profile.
- Shared links and their preview cards are the growth engine; every dish, list, battle and post has a designed WhatsApp/OG preview.
- Launch geography: three dense Hyderabad localities, then city-wide. Density beats coverage.
- Facts (price, timings, open status) carry a source and a "last confirmed" time and can be checked with a one-tap "still true?". Opinions carry an author.

## Capabilities and Constraints

- In MVP: guest browsing and search; restaurant, dish, post, list and battle pages; dish ratings and restaurant aspect ratings; posts with photos; threaded comments and up/down votes; communities (city, locality, topic); saves and lists, including up to 20 guest saves on device; Dish Battles and leaderboards; fact confirmations and corrections; web push and email notifications; moderation and admin console.
- Not in MVP: native apps, native video upload (YouTube/Instagram embeds only), owner accounts, DMs, ordering or payments, ads or paid placement, follower feeds, gamified points, recommendation ML, multi-city.
- Sign-in at the moment of intent only (toast/sheet), never a sign-up wall. Email + password today; Google sign-in shown disabled; no SMS/OTP; no LLM features yet (so snap-to-post AI suggestion is deferred). Accounts are 18+.
- Trust levels T0 / T1 / T2 / Founding set rating weight and limits (`docs/spec/MVP-SPEC.md` §2.2).
- Diet is first-class: veg / egg / non-veg on every dish, with a persistent "Veg only" toggle.
- Money in rupees (stored as paise); times shown in Asia/Kolkata.
- English UI, with every string behind i18n keys so Telugu and Hindi can follow.
- Data is our own seed plus community corrections. No scraped competitor data, no third-party trackers or analytics SaaS.
- Never auto-apply "permanently closed"; never show battle vote shares before a member votes.

## Brand Commitments

- Name: FDN — Food Discovery Network.
- Voice: a well-fed local friend. Warm, specific, short. Hyderabadi references welcome (Irani chai, haleem, Charminar), never forced slang. Sentence case throughout.
- Ratings are always words (Loved / Good / Okay / Skip), never stars or a "4.2".
- An established design system already exists: `docs/DESIGN-SYSTEM.md`, with `docs/reference/fdn-landing-full.html` as its visual reference and tokens in `app/globals.css`. It is binding.

## Evidence on Hand

- **Real seeded catalogue:** real Hyderabad branches, dishes and prices in `db/seed`. These may be shown as fact, with their "last confirmed" context.
- **Real food photography:** licensed or own photos are available or coming for image slots.
- **Absent, must not be fabricated:** real member counts, ratings volume, testimonials or quotes, named founding contributors, press, and usage statistics. Landing demo data (`features/landing/lib`) is illustrative and must read as an example, not as a claim.

## Product Principles

1. **Useful with zero friends.** A guest gets the full answer; social features add to it, never gate it.
2. **Answer first.** Open now, distance, price and top dishes come before opinion or decoration.
3. **Facts are separate from opinions.** Facts show source and freshness; opinions show an author.
4. **Trust is never for sale.** Nothing paid touches rank, scores, battles or leaderboards.
5. **Decisions over doomscrolling.** Optimise for a confident food choice, fast on a cheap phone, not time spent.

## Accessibility & Inclusion

- No serious or critical axe violations; full keyboard path; visible focus; `prefers-reduced-motion` respected.
- Rating and diet states never rely on colour alone.
- No horizontal scroll at 390 px; first-class on small Android screens.
- Copy ready for Telugu and Hindi via i18n.
