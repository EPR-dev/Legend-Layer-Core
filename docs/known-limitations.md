# Known limitations

Phase 1 is a foundation checkpoint. The following limitations are known and accepted for this phase.

- The interactive map, location directory, trails, passport, QR, events, offline, analytics, and discoverability modules are not implemented.
- Example projects are unlocated. They contain no coordinates or route geometries.
- No map tiles are requested. Provider attribution is specified in configuration for later phases.
- Playwright end-to-end tests are not installed.
- CI does not yet run geographic import scripts, accessibility audits, dependency vulnerability scans, or end-to-end smoke tests.
- No service worker or PWA manifest is included.
- No hosting configuration for Vercel or Netlify is included.
- The repository has no licence file yet.
- TypeScript is pinned to 6.0.3 because typescript-eslint does not support TypeScript 7 as the `typescript` package.
- ESLint is pinned to 9.39.5 so jsx-a11y can be used within its declared peer range.
- Automated tests do not constitute accessibility, security, or privacy certification.
- Manual testing on physical phones has not been performed.

These limitations should be revisited at the start of Phase 2.
