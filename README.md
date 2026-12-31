# Wushu Toolkit

Live standings, team projections, scorecards and rules tools for wushu taolu
competitions. Mobile-first, built for the stands.

**Live:** [wushu-toolkit.vercel.app](https://wushu-toolkit.vercel.app)

## What it does

- **Competition pages:** standings, team projections, schedules, scorecards
  and all-around results for USAWKF trials and other events, pulled from the
  organizers' Google Sheets, Docs and Sportdata, with saved snapshots as a
  fallback when a source goes down.
- **Watch lists:** follow your school's athletes and see them highlighted on
  every page.
- **Nandu calculator:** builds a routine's difficulty score from the IWUF 2024
  tables. It matches all 181 completed 2025 scorecards it was checked against.
- **Rules tools:** deduction code lookup, required movements, a score
  calculator and a demo order generator.
- **Exports:** scorecards and standings as PNG or PDF, with no PDF library.

## How it's built

- **Stack:** Next.js 16 (App Router), React 19, TypeScript strict, Tailwind CSS v4, Vercel.
- **Data:** one `DataSource` interface over Google Sheets/Docs, Sportdata,
  JSON APIs and committed snapshots (`lib/data/`).
- **Events:** one config file per competition (`content/events/`).
- **Rules:** versioned rulesets with sources (`lib/rules/`).
- **Accounts:** Firebase Auth, one device per account, per-competition passes.

## Develop

```
npm install
cp .env.example .env.local   # optional: Firebase keys for accounts
npm run dev
npm run check                # typecheck + lint
npm test                     # unit tests
npm run build
```

## Docs

- [Roadmap](docs/ROADMAP.md): what's done and what's next
- [Decisions](docs/DECISIONS.md): architecture decisions (ADRs)
- [Open questions](docs/OPEN_QUESTIONS.md)
- [Adding an event](docs/ADDING_AN_EVENT.md)

## Operations

- Grant a pass: `FIREBASE_SERVICE_ACCOUNT=... npm run grant -- <email> <event-slug>`
  (or the admin panel on `/account` for uids in `ADMIN_UIDS`).
- Snapshot an event: `npm run snapshot -- <slug>`, or run the "Snapshot event
  data" workflow from the Actions tab.
- Old GitHub Pages redirect: `npm run legacy-redirect` writes
  `legacy-redirect/` for the `gh-pages` branch (ADR-007).

The previous Vite + CoreUI app is kept in `legacy/` for reference.

Not affiliated with USAWKF, IWUF or any event organizer.
