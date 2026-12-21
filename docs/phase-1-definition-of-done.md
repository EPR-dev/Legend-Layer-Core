# Phase 1 definition of done

Phase 1 is done when all of the following are true. This is a foundation checkpoint, not commercial readiness and not a formal certification.

## Required outcomes

- [ ] The repository structure in the brief exists and separates framework logic, configuration, content, geographic data, branding, and integrations.
- [ ] TypeScript is configured with `strict` and additional safety flags. `npm run typecheck` passes on the committed code.
- [ ] Vite, React, and Tailwind CSS build a static production bundle.
- [ ] Design tokens exist as CSS variables and can be overridden from project configuration.
- [ ] A primary project configuration file is validated during development and production builds.
- [ ] Invalid configuration fails the build with human-readable errors that include the file, field path, and problem.
- [ ] Feature flags cover every flag named in the brief.
- [ ] Four example configurations exist for a heritage walking trail, a regional food festival, a regional tourism destination, and a conservation interpretation project.
- [ ] Demonstration content is marked fictional or illustrative.
- [ ] Example data does not invent coordinates or route geometries.
- [ ] Zod schemas exist for configuration, locations, trails, events, and passport documents.
- [ ] Unit tests cover valid examples and representative invalid inputs.
- [ ] CI runs typecheck, lint, unit tests, configuration validation, and a production build.
- [ ] Architecture documentation, dependency notes, risks, an ADR, AGENTS.md, known limitations, and this definition of done are committed.
- [ ] Actual typecheck, lint, test, and build results are recorded. Results are not fabricated.
- [ ] The public repository contains no credentials, secrets, or private client data.
- [ ] Phases 2 through 6 have not been started.

## Explicitly not required for Phase 1

- Interactive map rendering
- Location directory or detail pages
- Trails, passports, QR codes, events, or favourites
- Service workers or offline downloads
- Analytics or structured data
- Playwright end-to-end tests
- Hosting-provider deployment configs
- Project scaffolding CLI
- Formal accessibility, security, or privacy certification

## Review gate

Phase 1 can be merged only after Eric has reviewed the pull request. Phase 2 starts only after that review, or after recorded follow-up decisions.
