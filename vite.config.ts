import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import {
  loadAndValidateProject,
  resolveProjectConfigPath,
} from "./src/config/load-project.ts";

function projectConfigPlugin(): Plugin {
  const configId = "virtual:project-config";
  const locationsId = "virtual:project-locations";
  const resolvedConfigId = `\0${configId}`;
  const resolvedLocationsId = `\0${locationsId}`;

  const loadActive = () => {
    const configPath = resolveProjectConfigPath(
      process.cwd(),
      process.env.LL_PROJECT_CONFIG,
    );
    return loadAndValidateProject(configPath);
  };

  return {
    name: "legend-layer-project-config",
    resolveId(id) {
      if (id === configId) {
        return resolvedConfigId;
      }
      if (id === locationsId) {
        return resolvedLocationsId;
      }
      return undefined;
    },
    load(id) {
      if (id === resolvedConfigId) {
        return `export default ${JSON.stringify(loadActive().config)};`;
      }
      if (id === resolvedLocationsId) {
        return `export default ${JSON.stringify(loadActive().locations)};`;
      }
      return undefined;
    },
    buildStart() {
      loadActive();
    },
    configureServer() {
      loadActive();
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), projectConfigPlugin()],
  resolve: {
    alias: {
      "@": resolve(import.meta.dirname, "src"),
    },
  },
});
