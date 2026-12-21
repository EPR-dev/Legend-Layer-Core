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
- `eslint-plugin-jsx-a11y` is not installed because version 6.10.2 does not declare ESLint 10 support.
- Automated tests do not constitute accessibility, security, or privacy certification.
- Manual testing on physical phones has not been performed. Desktop and a 390px browser viewport were checked on the production preview.
- Default design tokens are original framework defaults. They are not a confirmed Legend & Layer brand system.

These limitations should be revisited at the start of Phase 2.
