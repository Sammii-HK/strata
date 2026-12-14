# Strata

<p align="center">
  <img src="./docs/media/hero.gif" alt="Strata's Cosmos map zooming from the Solar System out to the observable universe, then into the constellations until each splits into its own line of stars" width="100%" />
</p>

<p align="center"><strong>One engine, many worlds: a zoomable map of parallel lines, where everything sits at its position on a real scale.</strong></p>

<p align="center">
  <a href="https://apps.apple.com/gb/app/strata-scale-of-everything/id6786454233">App Store</a> ·
  <a href="./docs/media/tour.mp4">Video tour (MP4)</a> ·
  <a href="#quick-start">Quick start</a> ·
  <a href="./CONTRIBUTING.md">Contributing</a>
</p>

<p align="center">
  <a href="./LICENSE"><img src="https://img.shields.io/badge/licence-MIT-blue?style=flat-square" alt="MIT licence" /></a>
</p>

---

## Contents

- [What it is](#what-it-is)
- [Features](#features)
- [The maps](#the-maps)
- [Quick start](#quick-start)
- [How it works](#how-it-works)
- [Project structure](#project-structure)
- [Data and credits](#data-and-credits)
- [Contributing](#contributing)
- [Licence](#licence)

## What it is

Strata is an Expo app (iPhone and web) built around one idea: draw a subject as coloured lines on a single axis, like a tube map, and let you zoom from the whole span down to one point. The axis can be distance or time. Cosmos runs on a logarithmic distance scale, from Earth orbit to the edge of the observable universe; History runs on a linear timeline.

It is worth a look if you want to feel how far apart two things are rather than read a number, or if you want to see how a gesture-driven Skia canvas can share one codebase between iOS and the web.

## Features

### Tap two things to measure the gap

Tap a point to see what it is. Tap a second and Strata draws the measuring line and tells you the distance, or the years, between them.

<img src="./docs/media/compare.gif" alt="Tapping the Parker Solar Probe and then the Oort cloud, which opens a card showing the gap between them in light-years" width="100%" />

### Meanwhile: a cross-section through time

Turn on the cross-section from **Options** and drag the map. A line at the centre of the screen picks out the nearest event on each line, so you can see what was happening elsewhere. Lines with nothing close enough show a dash. On Cosmos the same control is called **Distance shell**.

<img src="./docs/media/meanwhile.gif" alt="The History map with the Meanwhile panel open, its events changing as the map is dragged back through time" width="100%" />

### Search and jump

Type a name and the map glides to it.

<img src="./docs/media/search.gif" alt="Searching for Betelgeuse, after which the map glides to the star and shows its distance" width="100%" />

### And the rest

- **Lines that open up.** Zoom into a fannable line and it splits into sub-lines: constellations into their stars, the Solar System into its kinds of object, and similar on Evolution, Lunar Almanac and Glyphs.
- **Show or hide lines.** Hold a line's chip, or use **Options**.
- **A list view.** The list button shows every item on the current map, grouped by line and in axis order, for screen readers and keyboards.
- **Gestures on the UI thread.** Pan, pinch, fling and spring glides run through Reanimated shared values. With Reduce Motion on, views are placed rather than animated.
- **Web input.** Scroll or trackpad pinch zooms about the pointer, and a sideways swipe pans.
- **Haptics** on selection on iOS.
- **An iOS home screen widget** showing a fact of the day ([`targets/widget`](./targets/widget)).

<p align="center">
  <img src="./docs/media/phone.png" alt="Four phone-width screens: the Cosmos map, the map catalogue, the unlock bar on a locked History map and the how-to-use sheet" width="100%" />
</p>

## The maps

| Map | What the lines are | Items | Lines | Access |
| --- | --- | ---: | ---: | --- |
| Cosmos | Scales of space, from the Solar System to large-scale structure | 1,146 | 7 | Free, full depth |
| History | World regions, plus ideas and modern events | 903 | 10 | Pack |
| Evolution | Branches of the tree of life | 111 | 12 | Pack |
| Geode | Kinds of gem and mineral | 23 | 5 | Pack |
| Mythologies | Six mythologies | 42 | 6 | Pack |
| Bestiary | Legendary creatures by region | 56 | 6 | Pack |
| Balladry | Folk ballads and sea songs | 63 | 4 | Pack |
| Blazon | European coats of arms | 15 | 5 | Pack |
| Elements | Elements by category, placed at discovery | 70 | 9 | Web preview |
| Lunar Almanac | Moon missions and eclipses | 24 | 2 | Web preview |
| Calendarium | Calendar systems | 18 | 6 | Web preview |
| Star Stories | One star or constellation, retold by different cultures | 18 | 5 | Web preview |
| Etymos | English words traced to their origins | 81 | 8 | Web preview |
| Glyphs | Writing systems by type | 62 | 6 | Web preview |
| Feast Days | Festivals across one year (2026 dates) | 68 | 8 | Web preview |

**Pack** maps are one-off in-app purchases on iPhone. Without a purchase you can browse the overview and zoom a little; deep zoom, sub-lines, compare and search are locked. This applies to the web build and to local development too. **Web preview** maps behave the same way on the web and show as coming soon in the iPhone app.

<table>
  <tr>
    <td width="50%" valign="top"><img src="./docs/media/evolution.png" alt="The Evolution map, with lines for plants, fungi, fish, reptiles, mammals and others" width="100%" /><br /><strong>Evolution</strong></td>
    <td width="50%" valign="top"><img src="./docs/media/glyphs.png" alt="The Glyphs map, with lines for logographic, syllabic, abjad, abugida, alphabet and mixed scripts" width="100%" /><br /><strong>Glyphs</strong></td>
  </tr>
  <tr>
    <td width="50%" valign="top"><img src="./docs/media/elements.png" alt="The Elements map, with element discoveries grouped by category" width="100%" /><br /><strong>Elements</strong></td>
    <td width="50%" valign="top"><img src="./docs/media/feast-days.png" alt="The Feast Days map, with festivals from several traditions across one year" width="100%" /><br /><strong>Feast Days</strong></td>
  </tr>
</table>

## Quick start

You need Node.js 22.18 or newer in the 22 line, or 24.3 or newer, and npm. The tests rely on Node running TypeScript directly.

```sh
git clone https://github.com/Sammii-HK/strata.git
cd strata
npm ci
npm run web      # Expo dev server, usually http://localhost:8081
```

No keys or `.env` file are needed to run it. The web app loads CanvasKit (Skia compiled to WebAssembly) from jsDelivr, so the first load needs a network connection.

To build and serve the static web app, as [`vercel.json`](./vercel.json) does:

```sh
npx expo export -p web
node scripts/pwa-postexport.mjs     # adds the manifest and service worker
python3 -m http.server --directory dist 8000
```

| Command | What it does |
| --- | --- |
| `npm test` | Icon lint tests, viewport maths and entitlement rules |
| `npm run test:web` | Icon lint and web icon tests |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | Checks that interface icons come from the shared Lucide component |
| `npm run ios` | Native iOS build and run (needs macOS and Xcode) |

In-app purchases use RevenueCat and are only active on iOS when `EXPO_PUBLIC_REVENUECAT_IOS_KEY` is set. Without it, only Cosmos is unlocked.

This project uses Expo SDK 56. Read the [versioned documentation](https://docs.expo.dev/versions/v56.0.0/) before changing native or Expo code.

## How it works

Every map is one [`StrataConfig`](./src/engine/strata.ts): a scale (linear or log), an axis formatter and ticks, a list of lines, a list of items, and a `compare` function. A single canvas, [`StrataCanvas.tsx`](./src/StrataCanvas.tsx), draws whichever config is active, so a new subject is mostly data.

```ts
export interface StrataItem {
  id: string
  label: string
  pos: number          // year, light-years, day of year...
  end?: number         // optional span
  lane: string
  sub?: string         // sub-line revealed on deep zoom
  importance: 1 | 2 | 3 | 4
  domain?: string
  fuzzy?: boolean      // uncertain or legendary
  note?: string
}
```

- **Viewport maths** lives in [`viewport.ts`](./src/engine/viewport.ts) as pure functions: zoom about a focal point, pan clamping, the fan layout and view interpolation. It has its own tests.
- **Two copies of the view.** Gestures drive shared values every frame. React only lays the Skia tree out again when the live view has moved far enough or has settled; in between, a transform carries the drawn frame.
- **Level of detail.** Labels are ranked by importance and placed only where they do not collide with each other or with line titles.
- **Ownership rules** are pure functions in [`entitlements.ts`](./src/entitlements.ts), with tests. [`purchases.ts`](./src/purchases.ts) wraps RevenueCat behind iOS-only guards.
- **Web.** `App.tsx` lazy-loads the canvas after CanvasKit, and uses a bundled Inter font because CanvasKit cannot reach system fonts.

### Adding a map

1. Add the data to `src/data/`.
2. Write a config in `src/maps/`.
3. Add its id to `Lens` and an entry to `ENTRIES` in [`catalogue.ts`](./src/catalogue.ts). Use `preview: true` if it has no store product.
4. Register the config in `CONFIGS` in [`App.tsx`](./App.tsx).

## Project structure

```text
App.tsx              Map registry and app shell
src/
  StrataCanvas.tsx   The canvas, gestures and on-screen controls
  Atlas.tsx          Map catalogue screen
  catalogue.ts       Every map, its status and pack size
  engine/            Config types, scale and viewport maths
  maps/              One config per map
  data/              Hand-written and generated datasets
  entitlements.ts    What is unlocked (pure, tested)
  purchases.ts       RevenueCat wrapper
targets/widget/      iOS widget (Swift)
public/              PWA manifest, service worker and icons
scripts/             Icon lint, web post-export step, fact miner
pipeline/            The author's social video and posting scripts
store/, fastlane/    App Store listing, submission scripts and metadata
docs/                Test logs and the images used here
```

`CosmosCanvas.tsx`, `TimelineCanvas.tsx` and `facts.ts` in `src/` are not imported by the current app.

## Data and credits

The datasets are bundled with the app in [`src/data`](./src/data). They are curated summaries for exploring scale, not reference data: distances and early dates are often estimates, and items marked `fuzzy` are uncertain or legendary. Please check a primary source before citing anything.

How far sourcing is recorded varies by map:

- **Glyphs** lists sources on individual entries.
- **Elements, Calendarium, Lunar Almanac, Feast Days, Etymos and Star Stories** describe their sources in file header comments, including IUPAC, the Royal Society of Chemistry, Mary Elvira Weeks, Britannica, Wikipedia and NASA.
- **Cosmos** says it uses published distance figures, mentioning Gaia and Hipparcos parallax, without per-item citations.
- **The other maps** do not record sources in this repository. Citations are a very welcome contribution.

Third-party software and type:

- [Inter](https://github.com/rsms/inter), SIL Open Font License 1.1 ([`OFL.txt`](./assets/fonts/OFL.txt))
- [Lucide](https://lucide.dev) icons, ISC
- [Skia](https://skia.org) via CanvasKit (BSD-3-Clause) and [React Native Skia](https://github.com/Shopify/react-native-skia) (MIT)
- [Expo](https://expo.dev), MIT

## Contributing

Bug reports, data corrections with sources, and pull requests are welcome. Start with [CONTRIBUTING.md](./CONTRIBUTING.md).

## Licence

MIT. See [LICENSE](./LICENSE). Third-party fonts, libraries and source material keep their own licences.
