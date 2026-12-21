import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FoundationShell } from "../src/components/FoundationShell.tsx";
import { loadAndValidateProject } from "../src/config/load-project.ts";
import { resolve } from "node:path";

describe("foundation shell", () => {
  it("shows the fictional banner and disabled map flag", () => {
    const { config } = loadAndValidateProject(
      resolve(
        process.cwd(),
        "examples/heritage-walking-trail/project.config.json",
      ),
    );

    render(<FoundationShell config={config} />);

    expect(
      screen.getByRole("heading", { name: "Lantern Street Heritage Walk" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("status")).toHaveTextContent(/fictional/i);
    expect(screen.getByText("Interactive map")).toBeInTheDocument();
    expect(screen.getAllByText("Disabled").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#main",
    );
    expect(screen.getByRole("main")).toHaveAttribute("tabindex", "-1");
  });
});
