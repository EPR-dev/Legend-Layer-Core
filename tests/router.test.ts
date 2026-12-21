import { describe, expect, it } from "vitest";
import { parseRoute } from "../src/core/router.ts";

describe("visitor routes", () => {
  it("parses home, directory, and stable place deep links", () => {
    expect(parseRoute("/")).toEqual({ name: "home" });
    expect(parseRoute("/places")).toEqual({ name: "places" });
    expect(parseRoute("/places/cedar-lookout")).toEqual({
      name: "place",
      id: "cedar-lookout",
    });
  });

  it("treats later-phase paths as unavailable sections", () => {
    expect(parseRoute("/trails")).toEqual({ name: "section", path: "/trails" });
  });
});
