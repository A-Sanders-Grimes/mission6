import { beforeEach, describe, expect, it } from "vitest";
import { createBuildRecord, getAllBuilds, getBuildBySlug, resetBuildsStore } from "@/data/builds";

describe("Garage builds domain logic", () => {
  beforeEach(() => {
    resetBuildsStore();
  });

  it("returns all builds by default and filters accurately by spec tier", () => {
    const all = getAllBuilds();
    expect(all.length).toBe(4);

    const trackBuilds = getAllBuilds("track-spec");
    expect(trackBuilds.length).toBe(2);
    expect(trackBuilds.every((b) => b.specTier === "track-spec")).toBe(true);
  });

  it("finds a build by slug and returns undefined for unknown slugs", () => {
    const found = getBuildBySlug("civic-type-r-fl5");
    expect(found?.model).toContain("Civic Type R");
    expect(getBuildBySlug("non-existent-chassis-999")).toBeUndefined();
  });

  it("creates unique slugs even when duplicate model and year are submitted", () => {
    const first = createBuildRecord({
      model: "GR Corolla",
      year: 2024,
      specTier: "track-spec",
      circuit: "Jarama",
      summary: "AWD rally-bred hot hatch setup",
    });
    const second = createBuildRecord({
      model: "GR Corolla",
      year: 2024,
      specTier: "track-spec",
      circuit: "Jarama",
      summary: "Second chassis telemetry test",
    });

    expect(first.slug).toBe("gr-corolla-2024");
    expect(second.slug).not.toBe(first.slug);
    expect(getBuildBySlug("gr-corolla-2024")?.model).toBe("GR Corolla");
  });
});
