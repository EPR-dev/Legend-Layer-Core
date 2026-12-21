import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import {
  loadAndValidateProject,
  resolveProjectConfigPath,
} from "./src/config/load-project.ts";

function projectConfigPlugin(): Plugin {
  const virtualId = "virtual:project-config";
  const resolvedId = `\0${virtualId}`;

  const loadActive = () => {
    const configPath = resolveProjectConfigPath(
      process.cwd(),
      process.env.LL_PROJECT_CONFIG,
    );
    return loadAndValidateProject(configPath).config;
  };

  return {
    name: "legend-layer-project-config",
    resolveId(id) {
      if (id === virtualId) {
        return resolvedId;
      }
      return undefined;
    },
    load(id) {
      if (id === resolvedId) {
        const config = loadActive();
        return `export default ${JSON.stringify(config)};`;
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
