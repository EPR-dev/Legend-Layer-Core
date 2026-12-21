import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import {
  loadAndValidateProject,
  resolveProjectConfigPath,
} from "./src/config/load-project.ts";

function projectConfigPlugin(): Plugin {
  const modules = {
    "virtual:project-config": "config",
    "virtual:project-locations": "locations",
    "virtual:project-trails": "trails",
    "virtual:project-events": "events",
    "virtual:project-passport": "passport",
  } as const;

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
      if (id in modules) {
        return `\0${id}`;
      }
      return undefined;
    },
    load(id) {
      const match = Object.entries(modules).find(
        ([moduleId]) => id === `\0${moduleId}`,
      );
      if (!match) {
        return undefined;
      }
      const key = match[1];
      return `export default ${JSON.stringify(loadActive()[key])};`;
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
