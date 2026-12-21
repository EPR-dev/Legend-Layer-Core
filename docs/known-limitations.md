# Known limitations

Phase 2 is a visitor-experience checkpoint. The following limitations are known and accepted for this phase.

- The four example projects stay unlocated. They contain no coordinates or route geometries, and interactive maps stay disabled.
- Because those examples have no verified geography, the default demonstration cannot show a live basemap without inventing coordinates. The map module is present and stays hidden until a project supplies verified data.
- Trails, passports, QR codes, events, favourites, offline support, analytics, and discoverability are not implemented.
- Configured navigation items for later phases, such as Trails or Passport, open an unavailable-section message rather than those modules.
- Current-location / GPS is not enabled. The approved examples keep `gpsLocation` off while geography is unlocated.
- Trail geometry validation is deferred to Phase 3. Phase 2 import and quality checks cover locations only.
- Straight-line geometries are never drawn. No route lines are shown.
- Playwright end-to-end tests are not installed.
- Deep links work in Vite development and preview through SPA fallback. Production host fallback belongs to Phase 6.
- CI does not yet run accessibility audits, dependency vulnerability scans, or end-to-end smoke tests.
- No service worker or PWA manifest is included.
- No hosting configuration for Vercel or Netlify is included.
- The repository has no licence file yet. The package remains `UNLICENSED`.
- TypeScript is pinned to 6.0.3 because typescript-eslint does not support TypeScript 7 as the `typescript` package.
- `eslint-plugin-jsx-a11y` is not installed because version 6.10.2 does not declare ESLint 10 support.
- Automated tests do not constitute accessibility, security, or privacy certification.
- Manual testing on physical phones has not been performed. Desktop and a 390px browser viewport are the Phase 2 checks.
- Default design tokens are original framework defaults. They are not a confirmed Legend & Layer brand system.
- Example logo paths in configuration are not yet served from `public/`. The visitor shell does not depend on those logos.
