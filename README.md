# Legend & Layer Core

Reusable web mapping and visitor-experience framework for Legend & Layer.

This repository is in Phase 6: commercial readiness. Demonstration content in `examples/` is fictional or illustrative. No geographic coordinates or route geometries are invented.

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
npm run health
npm run qr
```

Invalid configuration fails validation and the production build with a human-readable error.

## New project

```bash
npm run create-project -- --name "Example Walk" --client "Example Org" --archetype heritage-trail --region "Example Region" --out ./generated-projects/example-walk --hosting vercel
```

## Documentation

- `docs/getting-started.md`
- `docs/implementation-plan.md`
- `docs/phase-6-note.md`
- `docs/architecture.md`
- `docs/configuration.md`
- `docs/module-reference.md`
- `docs/hosting.md`
- `docs/monitoring.md`
- `docs/security-review.md`
- `docs/security-checklist.md`
- `docs/deployment-and-rollback.md`
- `docs/known-limitations.md`
- `AGENTS.md`

Commercial readiness is not formal security, privacy, or accessibility certification.
