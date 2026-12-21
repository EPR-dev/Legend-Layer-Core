# Mapping provider configuration

Maps render only when geography is verified, `features.interactiveMap` is true, and a tile URL plus attribution are configured.

OpenStreetMap standard tiles are development-only. Their usage policy forbids offline downloads, so the service worker never caches those tiles.

A production client should use a provider whose terms allow the expected traffic, caching, and attribution. Keep `offlineTilesPermitted` false unless the provider explicitly allows offline tiles.

Never remove required attribution.
