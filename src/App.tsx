import { useEffect } from "react";
import projectConfig from "virtual:project-config";
import { FoundationShell } from "./components/FoundationShell.tsx";
import { applyTokens } from "./core/tokens.ts";

export function App() {
  useEffect(() => {
    applyTokens(projectConfig);
    document.title = projectConfig.search.title;
  }, []);

  return <FoundationShell config={projectConfig} />;
}
