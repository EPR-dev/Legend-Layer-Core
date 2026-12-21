# Legend & Layer Core

Reusable web mapping and visitor-experience framework for Legend & Layer.

This repository is in Phase 5: analytics and discoverability. Demonstration content in `examples/` is fictional or illustrative. No geographic coordinates or route geometries are invented.

## Requirements

- Node.js 22.13 or later
- npm

## Setup

```bash
npm ci
npm run validate
npm run dev
```

The default configuration is `examples/regional-tourism-destination/project.config.json`. Override it with `LL_PROJECT_CONFIG`.

The approved examples are unlocated, so the visitor demonstration uses lists, search, filters, trails, events, passport stamps, and favourites. The interactive map stays off until a project supplies verified coordinates. Trail pages list stops and do not draw a route.

## Checks

```bash
npm run validate
npm run quality
npm run typecheck
npm run lint
npm test
npm run build
npm run qr
```

Invalid configuration fails validation and the production build with a human-readable error.

`npm run qr` writes PNG and SVG files to `qr-output/` by default. Those files are generated artefacts and are not committed.

## Geographic import

See `docs/geographic-data-import.md` and `templates/locations.csv`.

## Documentation

- `docs/implementation-plan.md`
- `docs/phase-3-note.md`
- `docs/phase-4-note.md`
- `docs/phase-5-note.md`
- `docs/architecture.md`
- `docs/configuration.md`
- `docs/schemas.md`
- `docs/dependencies.md`
- `docs/risks-and-licensing.md`
- `docs/geographic-data-import.md`
- `docs/known-limitations.md`
- `AGENTS.md`

Phase 6 is planned and not implemented.
