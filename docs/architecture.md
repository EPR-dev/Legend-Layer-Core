# Repository architecture

Legend & Layer Core separates framework logic, project configuration, client content, geographic data, visual branding, and external integrations. A client deployment should change configuration, content, data, and branding without rewriting core modules.

## Layers

1. **Shared framework logic** — `src/core`, `src/modules`, `src/hooks`, `src/services`, `src/utils`, `src/types`.
2. **Project configuration** — `src/config` schemas and loaders; the active file is selected by `LL_PROJECT_CONFIG`.
3. **Client-specific content** — `examples/<project>/content` and, later, a deployment's own content files.
4. **Geographic data** — `public/data` and `examples/<project>/data`. Coordinates and geometries come from supplied datasets only.
5. **Visual branding** — design tokens in `src/styles`, overridden by configuration colour, type, and radius values.
6. **External integrations** — isolated behind `src/services` and module adapters. Map providers, analytics, and booking links stay configurable.

## Directory map

```
src/core                 Application bootstrap, module registry, validation errors
src/components           Shared presentational components
src/modules/map          Mapping engine adapters (Phase 2)
src/modules/places       Location directory and details (Phase 2)
src/modules/trails       Walking and driving trails (Phase 3)
src/modules/passport     Digital passport (Phase 3)
src/modules/events       Events and festivals (Phase 3)
src/modules/qr           QR entry points (Phase 3)
src/modules/offline      PWA and downloads (Phase 4)
src/modules/analytics    Privacy-conscious analytics (Phase 5)
src/modules/storytelling Interpretive stories (later)
src/modules/accessibility Accessibility helpers (Phase 4)
src/modules/discoverability Structured data and sitemaps (Phase 5)
src/config               Configuration schema, loader, feature flags
src/hooks                Shared React hooks
src/services             External integration adapters
src/utils                Pure helpers
src/types                Shared TypeScript types inferred from schemas
src/styles               Design tokens and global CSS
public/data              Active deployment geographic data
public/images            Active deployment images
public/icons             Active deployment icons
public/offline           Offline artefacts (Phase 4)
scripts                  Validation and later import tools
tests                    Unit tests
docs                     Architecture, configuration, schemas, risks
examples                 Four fictional project configurations
```

Phase 1 creates these directories. Modules that belong to later phases contain a short README stating that they are reserved and not implemented yet.

## Runtime flow in Phase 1

1. `scripts/validate-project.ts` loads the active configuration and related example datasets.
2. Zod schemas validate configuration, locations, trails, events, and passport documents.
3. Validation errors are formatted for humans and cause `dev`, `build`, and CI to fail.
4. The React shell reads the validated configuration, applies design tokens, and lists enabled features.
5. Feature flags gate later modules. Phase 1 does not render those modules.

## Configuration selection

- Default: `examples/regional-tourism-destination/project.config.json`
- Override: `LL_PROJECT_CONFIG=examples/heritage-walking-trail/project.config.json`

Each example keeps its own content and data beside the configuration file so client isolation is visible from the start.

## Data rules

- Stable string identifiers are required so later favourites, stamps, and deep links do not break.
- Coordinates use WGS84 longitude/latitude when present.
- Geometry may be omitted only when `geometryStatus` is `unlocated`.
- The framework never synthesises coordinates or route lines.
- Demonstration records set `contentStatus` to `fictional` or `illustrative`.

## Branding

Default tokens are Legend & Layer Core defaults for the framework shell. They are original to this repository. Client deployments override tokens through configuration. Core business logic must not depend on a specific palette, typeface, or logo.

## Hosting posture

The application is a static Vite build. Phase 1 does not add serverless functions, environment secrets, or hosting-provider configs. Those belong to Phase 6.

## What Phase 1 deliberately leaves empty

Map rendering, search, trails, passports, QR, events, offline caches, analytics, structured data, and the project scaffolding CLI are reserved. Empty module folders are placeholders, not completed features.
