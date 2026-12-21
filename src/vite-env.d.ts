/// <reference types="vite/client" />

declare module "virtual:project-config" {
  import type { ProjectConfig } from "./config/schema.ts";
  const config: ProjectConfig;
  export default config;
}
