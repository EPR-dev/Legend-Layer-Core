import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { VisitorApp } from "../src/components/VisitorApp.tsx";
import { loadAndValidateProject } from "../src/config/load-project.ts";

function loadTourismProject() {
  return loadAndValidateProject(
    resolve(
      process.cwd(),
      "examples/regional-tourism-destination/project.config.json",
    ),
  );
}

describe("visitor app", () => {
  it("lets a visitor search and open a place without a map", async () => {
    const user = userEvent.setup();
    const project = loadTourismProject();

    window.history.pushState({}, "", "/");
    render(<VisitorApp config={project.config} locations={project.locations} />);

    expect(
      screen.getByRole("heading", { name: "Cedar Ranges Discovery" }),
    ).toBeInTheDocument();
    expect(
      screen.getByText(/interactive map is turned off for this project/i),
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Location list" })).toBeInTheDocument();

    await user.type(screen.getByLabelText("Search places"), "bakehouse");
    expect(screen.getByRole("link", { name: "Ranges Bakehouse" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Cedar Lookout" })).not.toBeInTheDocument();

    await user.click(screen.getByRole("link", { name: "Ranges Bakehouse" }));
    expect(
      screen.getByRole("heading", { name: "Ranges Bakehouse" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Not supplied")).toBeInTheDocument();
  });

  it("opens a stable deep link without using the map", () => {
    const project = loadTourismProject();
    window.history.pushState({}, "", "/places/cedar-lookout");
    render(<VisitorApp config={project.config} locations={project.locations} />);

    expect(
      screen.getByRole("heading", { name: "Cedar Lookout" }),
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Back to places" })).toBeInTheDocument();
  });

  it("filters the list by category", async () => {
    const user = userEvent.setup();
    const project = loadTourismProject();
    window.history.pushState({}, "", "/places");
    render(<VisitorApp config={project.config} locations={project.locations} />);

    await user.click(screen.getByLabelText("food"));
    expect(screen.getByRole("link", { name: "Ranges Bakehouse" })).toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Cedar Lookout" })).not.toBeInTheDocument();
  });
});
