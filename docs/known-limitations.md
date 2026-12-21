# Known limitations

Phase 4 is an offline and accessibility checkpoint. The following limitations are known and accepted for this phase.

- The four example projects stay unlocated. Interactive maps stay disabled.
- Trail pages list stops only and never draw a route.
- Passport progress, favourites, and trail-stop markers stay in `localStorage`.
- Application cache and visitor data are separate. Clearing one does not automatically clear the other.
- Map tiles are not downloaded. OpenStreetMap standard tiles remain development-only and forbid offline downloads.
- Offline maps stay unavailable unless a later provider explicitly permits tile downloads.
- Physical iOS Safari and Android Chrome testing has not been performed. Desktop, a 390px viewport, and a browser offline check are the Phase 4 checks.
- Automated tests do not constitute accessibility, security, or privacy certification.
- Analytics, structured data, sitemap, and public data export are not implemented.
- Hosting configuration, monitoring, and the project scaffolding CLI are not implemented.
- Deep links work in Vite preview through SPA fallback. Production host fallback belongs to Phase 6.
- The package remains `UNLICENSED`.
- TypeScript stays on 6.0.3. ESLint stays on 10.17.0.
