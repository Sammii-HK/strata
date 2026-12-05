# Strata pack phases (plan, 5 Dec 2026)

Why phases: 10 first-time downloads in 30 days and USD 3.99 ever earned. Seven paid packs plus History and Evolution are already in 1.1.x and unsold; more supply is not the constraint. Each phase ships one or two packs as an update, so each update is a reason to post and to come back.

## Ranking (new packs, most likely to sell first)

Scored on: one-line promise, content strength, fit with the Strata scale/timeline idea, cost to ship, and how checkable the facts are.

| # | Pack | Items | Why | Risk |
|---|------|-------|-----|------|
| 1 | Elements | 70 | "Every element, placed at the year it was discovered": one line, universal, drawn from standard history of chemistry, easy to check (62 dated rows spot-checked, all standard accepted years) | Aluminium is dated to Oersted 1825 (Wohler 1827 is the usual alternative); ancient elements use fuzzy dates |
| 2 | Glyphs | 62 | "Writing systems, read and unread": strongest hook on the scale idea (Linear B and Maya unread for centuries), 94 KB of content from academic sources | Decipherment claims need a sample check before sale |
| 3 | Etymos | 81 | Big, clear ("where English words come from"), but etymology chains are the easiest place for a wrong claim | Needs a fact pass on 81 chains |
| 4 | Star Stories | 18 | Lovely promise (one star, many cultures) but only 18 items | Small; folklore claims need sources |
| 5 | Feast Days | 68 | Big and useful, but a year axis rather than history, so it fits the app less | Movable feasts must be right for 2026 |
| 6 | Calendarium | 18 | Niche; Julian Day is entered twice | Small, duplicate entry |
| 7 | Lunar Almanac | 24 | Blurb overclaims "every landmark Moon mission" (there are 15); March 2015 solar eclipse is mislabelled partial (it was total over the Faroes and Svalbard) | Fix before sale |

## Phase 1 (this branch, release/strata-phase1-20261206): Elements + Glyphs

Code: `preview: true` removed for both in src/catalogue.ts, so they join PAID_MAP_IDS and become buyable on iPhone; StoreKit file, ASC script and checklist gained the two products; the codex unlock fix is merged so an Unlock button only appears when that pack's own offer has loaded; test src/phase1.test.ts pins which packs are sellable.

Sammii-only steps: create `app.lunary.strata.elements` and `.glyphs` (GBP 1.99 each) in App Store Connect; in RevenueCat create entitlements `elements`, `glyphs` (the existing `elementstories_premium` and `glyphs_premium` belong to other apps), attach the products, add `$rc_custom_elements` and `$rc_custom_glyphs` packages to `strata_default`; build on the MacBook; choose the version number.

Side effect to decide: the Complete fallback price formula gives GBP 11.99 with nine paid maps (it was 9.99 at seven). The real price is whatever App Store Connect says; either keep Complete at 9.99 there or accept 11.99.

## Schedule and triggers

With traffic this low, "after N customers" would never fire, so each trigger is a date floor plus a readiness check. A real sale only speeds things up.

| Phase | Pack | Release when | Needs before release |
|-------|------|--------------|----------------------|
| 2 | Etymos | 14 days after Phase 1 is live, or sooner after the first non-test purchase | fact pass on all 81 chains; ASC product + RC entitlement |
| 3 | Star Stories | 14 days after Phase 2 | sources checked for each of the 18 tellings |
| 4 | Feast Days | 14 days after Phase 3 | 2026 dates for movable feasts verified |
| 5 | Calendarium | 14 days after Phase 4 | remove the duplicate Julian Day entry; check Egyptian civil and Ethiopian dates |
| 6 | Lunar Almanac | 14 days after Phase 5 | fix the 2015 eclipse entry and the blurb; decide whether to add more missions |

If Phase 1 shows no purchase after 30 days, pause the schedule and fix the first-minute paywall story instead of shipping more packs.

## State of every other branch (all untouched)

- pack-balladry, bestiary, blazon, geode, mythline, star-stories: source JSON, already in main as TypeScript, nothing to merge.
- pack-calendarium, element-stories, lunar-almanac: older drafts, superseded by main's versions (add/add conflicts).
- pack-etymos, feast-days, glyphs, content-packs, packs-wire-in, accessibility-theming, v1.1-freemium-packs: ancestors of main.
- claude/strata-pwa-depth, codex/strata-web-icon-enforcement, fix/legacy-buyers, fix/zoom-navigation-ux: already in main.
- codex/strata-unlock-20261030: merged here.
- codex/strata-store-copy-20261018 (a history-bank script only): not in this branch; merged in release/strata-packs-20261206.
- feat/strata-revenuecat-key: holds a committed .env that main removed on purpose; not merged.
- release/strata-1.1.1: version bump, notes, screenshots; not merged, Apple versions are Sammii's.
- release/strata-packs-20261206: the all-in-one branch from the first request; keep as reference, do not ship.

Never compiled or run on iOS or in a simulator. Checked only by node tests (59 pass) and tsc.
