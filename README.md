# Legend & Layer Core

Reusable web mapping and visitor-experience framework for Legend & Layer.

This repository is in Phase 1: foundation. Demonstration content in `examples/` is fictional or illustrative. No geographic coordinates or route geometries are invented.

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

## Checks

```bash
npm run validate
npm run typecheck
npm run lint
npm test
npm run build
```

Invalid configuration fails validation and the production build with a human-readable error.

## Documentation

- `docs/implementation-plan.md`
- `docs/architecture.md`
- `docs/configuration.md`
- `docs/schemas.md`
- `docs/dependencies.md`
- `docs/risks-and-licensing.md`
- `docs/phase-1-definition-of-done.md`
- `docs/known-limitations.md`
- `AGENTS.md`

Phases 2 through 6 are planned and not implemented.
