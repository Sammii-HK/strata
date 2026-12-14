# Contributing to Strata

Thank you for helping. Bug reports, data corrections and code are all welcome.

## Set up

Follow the [quick start](./README.md#quick-start). The web build is the quickest way to work on the canvas; no keys are needed.

Strata uses Expo SDK 56. Read the [versioned documentation](https://docs.expo.dev/versions/v56.0.0/) before writing Expo or native code, as APIs differ between versions.

## Reporting a bug

Open an issue with the map, the platform (iPhone model and iOS version, or browser), what you did, what you expected and what happened. A screenshot or recording helps a lot for layout and gesture problems.

## Before you open a pull request

```sh
npm test
npm run test:web
npm run typecheck
npm run lint
```

- Keep each pull request to one change.
- For canvas or gesture changes, say what you tried it on. The tests cover the maths, not the feel.
- Use the shared `UiIcon` component (Lucide) for interface icons. `npm run lint` checks this.
- Put pure logic in `src/engine/` or a module with no React Native imports, so it can be tested with `node --test`.
- Use UK English in copy.

## Data changes

- Give a source for every new or corrected fact, in the pull request and ideally in the data file.
- Write notes in your own words. Do not paste text from encyclopaedias, books or websites.
- Only add third-party data or imagery whose licence allows reuse under this project's terms, and say what that licence is.
- Mark uncertain or legendary dates with `fuzzy: true`.
- Take care with living religious and cultural traditions, and say whose record a date comes from.

To add a whole new map, see [adding a map](./README.md#adding-a-map).

## Licence

By contributing you agree that your contribution is released under the project's [licence](./LICENSE).
