import { useEffect } from "react";
import projectConfig from "virtual:project-config";
import projectLocations from "virtual:project-locations";
import { VisitorApp } from "./components/VisitorApp.tsx";
import { applyTokens } from "./core/tokens.ts";

export function App() {
  useEffect(() => {
    applyTokens(projectConfig);
    document.title = projectConfig.search.title;
  }, []);

  return <VisitorApp config={projectConfig} locations={projectLocations} />;
}
