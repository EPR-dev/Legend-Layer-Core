# Legend & Layer Core

Reusable web mapping and visitor-experience framework for Legend & Layer.

This repository is in Phase 2: core visitor experience. Demonstration content in `examples/` is fictional or illustrative. No geographic coordinates or route geometries are invented.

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

The approved examples are unlocated, so the visitor demonstration uses the location list, search, filters, and detail pages. The interactive map stays off until a project supplies verified coordinates.

## Checks

```bash
npm run validate
npm run quality
npm run typecheck
npm run lint
npm test
npm run build
```

Invalid configuration fails validation and the production build with a human-readable error.

## Geographic import

See `docs/geographic-data-import.md` and `templates/locations.csv`.

## Documentation

- `docs/implementation-plan.md`
- `docs/phase-2-note.md`
- `docs/architecture.md`
- `docs/configuration.md`
- `docs/schemas.md`
- `docs/dependencies.md`
- `docs/risks-and-licensing.md`
- `docs/geographic-data-import.md`
- `docs/known-limitations.md`
- `AGENTS.md`

Phases 3 through 6 are planned and not implemented.
