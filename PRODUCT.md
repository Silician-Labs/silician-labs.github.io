# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Potential clients anywhere in the world (not only Uruguay) who want to hire a software build:
a mobile app, a web application or a website. They work with the studio remotely. They arrive from a referral, a store listing or a search, and decide whether Silician
Labs is credible enough to contact. The job: judge, in a few minutes, whether this studio can
ship what they need, then get in touch.

Secondary: store reviewers and app users who land on the per-app privacy and support pages
(`/apps/<slug>/privacy/`). Those pages must stay plain, readable and stable.

## Product Purpose

The public site of Silician Labs, the developer name under which apps are published on Google
Play and the App Store. It presents the studio's services and shipped work, and turns visitors
into project inquiries (contact form or email). Success means qualified inquiries from people
who already trust the studio after seeing real work.

## Positioning

A small, remote-first studio that designs, builds and publishes apps for clients anywhere and
keeps them running after launch. It is based in Montevideo, Uruguay; that is a fact to state,
not the positioning, and nothing on the page should assume a local or Uruguayan visitor. Commitments already stated on the site:

- Scope in writing: what gets built, by when and for how much, agreed before coding.
- Progress the client can try: every delivery is a version they open on a phone or browser.
- Everything in the client's name: code, domain, App Store and Google Play accounts.
- After launch: bug fixes and updates when iOS, Android or libraries change.

## Operating Context

Visitors compare the studio against freelancers and agencies, often on a phone. They look for
proof (apps they can open, sites they can visit) more than for claims.

## Capabilities and Constraints

- Services: mobile apps (React Native, Expo), web applications (React, Python), websites and
  landing pages (Astro, React).
- Bilingual: English is the default at `/`, Spanish under `/es/`. Every page exists in both.
- Static site on GitHub Pages (public repo), Astro 7, one React island for the contact form
  (Web3Forms). No server.
- Contact: `hello@silicianlabs.com` (site), `support@silicianlabs.com` (store listings and
  privacy pages).
- Per-app legal URLs are registered in the stores and must not move.
- Open: whether Silician is presented as one person or as a studio; not decided.

## Brand Commitments

- Name: Silician Labs. Domain: silicianlabs.com. Based in Montevideo, Uruguay.
- Voice: plain, concrete, no hype; short sentences that state commitments.

## Evidence on Hand

- **Commander Finder** is the only work shown for now: find nearby Magic: The Gathering
  Commander players and organize 3 to 6 player games; Expo plus Supabase, Android and iOS.
  In testing, preparing for Google Play review. Privacy policy live at
  `/apps/commander-finder/privacy/`. No store link yet; app icon at
  `../commander-finder/assets/images/icon.png`.
- Later, after the landing ships (not shown yet): Padel Uy, Padel Scoreboard, Padel web,
  Nivel Health, ManaBinder.

Absent, do not fabricate: client names, testimonials, metrics, prices, team photos,
store links, screenshots (none in the repo yet).

## Product Principles

1. Show, don't claim: real, openable work outranks any adjective.
2. Commitments over buzzwords: every promise on the page is one the studio can be held to.
3. Fast and light: a static page that loads instantly on a phone, as the studio's own proof.
4. Same quality in both languages.
