import { describe, expect, it } from "vitest";
import {
  CATALOG_STATS,
  OCCUPATIONS,
  OCCUPATION_BY_SERIAL,
  careersInSector,
  primaryCareersInSector,
  searchOccupations,
} from "./catalog";
import { SECTORS } from "./sectors";

describe("occupation catalogue", () => {
  it("keeps the published catalogue size consistent", () => {
    expect(OCCUPATIONS.length).toBe(CATALOG_STATS.total);
    expect(OCCUPATIONS.length).toBeGreaterThan(500);
    expect(SECTORS).toHaveLength(27);
  });

  it("gives every occupation a unique serial number and lookup entry", () => {
    const serials = OCCUPATIONS.map(o => o.serial);
    expect(new Set(serials).size).toBe(serials.length);
    for (const serial of serials.slice(0, 50)) {
      expect(OCCUPATION_BY_SERIAL[serial]?.serial).toBe(serial);
    }
  });

  it("fills the required fields for every record", () => {
    for (const o of OCCUPATIONS) {
      expect(o.title.trim().length).toBeGreaterThan(0);
      expect(o.summary.trim().length).toBeGreaterThan(10);
      expect(o.sectorName.trim().length).toBeGreaterThan(0);
      expect(Array.isArray(o.skills)).toBe(true);
      expect(o.skills.length).toBeGreaterThan(0);
      expect(Array.isArray(o.officialLinks)).toBe(true);
    }
  });

  it("only references sectors that exist in the sector registry", () => {
    const ids = new Set(SECTORS.map(s => s.id));
    for (const o of OCCUPATIONS) expect(ids.has(o.sector)).toBe(true);
  });

  it("lists occupations for every sector", () => {
    const empty = SECTORS.filter(s => careersInSector(s.id).length === 0).map(s => s.id);
    // Entrepreneurship is intentionally a business-model sector, not an occupation list.
    expect(empty).toEqual(["business-entrepreneurship"]);
    for (const sector of SECTORS.filter(s => s.id !== "business-entrepreneurship")) {
      expect(careersInSector(sector.id).length).toBeGreaterThan(0);
    }
    expect(primaryCareersInSector(SECTORS[0].id).length).toBeGreaterThan(0);
  });

  it("finds aliases through search", () => {
    expect(searchOccupations("railway je").length).toBeGreaterThan(0);
    expect(searchOccupations("driver").length).toBeGreaterThan(0);
    expect(searchOccupations("zzzz-not-a-career").length).toBe(0);
    expect(searchOccupations("engineer", 5).length).toBeLessThanOrEqual(5);
  });
});
