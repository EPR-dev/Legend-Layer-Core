# Known limitations

Phase 3 is a visitor-engagement checkpoint. The following limitations are known and accepted for this phase.

- The four example projects stay unlocated. They contain no coordinates or route geometries, and interactive maps stay disabled.
- Because those examples have no verified geography, the default demonstration cannot show a live basemap without inventing coordinates. The map module is present and stays hidden until a project supplies verified data.
- Trail pages list stops only. They do not draw a route, and they never present a straight line between stops as a walking or driving route.
- Turn-by-turn navigation is not built. External navigation appears only when a stop supplies a navigation URL.
- Passport progress, favourites, and trail-stop markers stay in `localStorage`. Clearing browser data or changing devices can lose them.
- GPS location stamps stay unavailable while `gpsLocation` is off or coordinates are unlocated. The approved examples keep GPS off.
- Static QR codes and GPS are engagement tools. They do not prove attendance.
- Campaign tracking parameters can be added to generated QR URLs. Analytics that would record those parameters belong to Phase 5.
- Browser-based QR scanning is not included. Visitors can use a phone camera or type the stable stamp address.
- Event times use the configured IANA time zone through `Intl.DateTimeFormat`. Physical-device clock and locale testing was not performed.
- Offline support, analytics, storytelling, and discoverability are not implemented.
- Configured navigation items for later phases, such as Stories, open an unavailable-section message rather than those modules.
- Playwright end-to-end tests are not installed.
- Deep links work in Vite development and preview through SPA fallback. Production host fallback belongs to Phase 6.
- CI does not yet run accessibility audits, dependency vulnerability scans, or end-to-end smoke tests.
- No service worker or PWA manifest is included.
- No hosting configuration for Vercel or Netlify is included.
- The repository has no licence file yet. The package remains `UNLICENSED`.
- TypeScript is pinned to 6.0.3 because typescript-eslint does not support TypeScript 7 as the `typescript` package.
- `eslint-plugin-jsx-a11y` is not installed because version 6.10.2 does not declare ESLint 10 support.
- Automated tests do not constitute accessibility, security, or privacy certification.
- Manual testing on physical phones has not been performed. Desktop and a 390px browser viewport are the Phase 3 checks.
- Default design tokens are original framework defaults. They are not a confirmed Legend & Layer brand system.
- Example logo paths in configuration are not yet served from `public/`. The visitor shell does not depend on those logos.
