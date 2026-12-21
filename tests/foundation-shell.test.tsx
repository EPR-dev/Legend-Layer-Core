import { render, screen } from "@testing-library/react";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { VisitorApp } from "../src/components/VisitorApp.tsx";
import { loadAndValidateProject } from "../src/config/load-project.ts";

describe("visitor shell", () => {
  it("shows the fictional banner and the accessible location list", () => {
    const project = loadAndValidateProject(
      resolve(
        process.cwd(),
        "examples/heritage-walking-trail/project.config.json",
      ),
    );

    window.history.pushState({}, "", "/");
    render(<VisitorApp config={project.config} locations={project.locations} />);

    expect(
      screen.getByRole("heading", { name: "Lantern Street Heritage Walk" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("status")[0]).toHaveTextContent(/fictional/i);
    expect(screen.getByRole("heading", { name: "Location list" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute(
      "href",
      "#main",
    );
    expect(screen.getByRole("main")).toHaveAttribute("tabindex", "-1");
  });
});
