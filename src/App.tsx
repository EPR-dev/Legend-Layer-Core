import { useEffect } from "react";
import projectConfig from "virtual:project-config";
import projectEvents from "virtual:project-events";
import projectLocations from "virtual:project-locations";
import projectPassport from "virtual:project-passport";
import projectTrails from "virtual:project-trails";
import { VisitorApp } from "./components/VisitorApp.tsx";
import { applyTokens } from "./core/tokens.ts";

export function App() {
  useEffect(() => {
    applyTokens(projectConfig);
    document.title = projectConfig.search.title;
  }, []);

  return (
    <VisitorApp
      config={projectConfig}
      locations={projectLocations}
      trails={projectTrails}
      events={projectEvents}
      passport={projectPassport}
    />
  );
}
