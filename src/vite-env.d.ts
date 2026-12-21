/// <reference types="vite/client" />

declare module "virtual:project-config" {
  import type { ProjectConfig } from "./config/schema.ts";
  const config: ProjectConfig;
  export default config;
}

declare module "virtual:project-locations" {
  import type { LocationCollection } from "./config/location-schema.ts";
  const locations: LocationCollection;
  export default locations;
}
