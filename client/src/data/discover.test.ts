import { describe, expect, it } from "vitest";
import { EDUCATION_LEVELS, EMPTY_ANSWERS, groupOf, recommend } from "./discover";
import { OCCUPATION_BY_SERIAL } from "./catalog";

describe("discover stage handling", () => {
  it("covers every supported stage", () => {
    const ids = EDUCATION_LEVELS.map(l => l.id);
    expect(ids).toEqual(expect.arrayContaining(["class10", "class12", "graduate"]));
    expect(ids.some(id => id.startsWith("btech"))).toBe(true);
  });

  it("maps stages to the right journey group", () => {
    expect(groupOf("class10")).toBe("class10");
    expect(groupOf("class12")).toBe("class12");
    expect(groupOf("btech1")).toBe("btech");
    expect(groupOf("graduate")).toBe("graduate");
    expect(groupOf("unknown-stage")).toBe("class10");
  });

  it("returns valid, limited recommendations for every stage", () => {
    for (const { id: level } of EDUCATION_LEVELS) {
      const { recs } = recommend({ ...EMPTY_ANSWERS, level }, 6);
      expect(recs.length).toBeLessThanOrEqual(6);
      for (const rec of recs) {
        expect(OCCUPATION_BY_SERIAL[rec.occupation.serial]).toBeDefined();
        expect(rec.reason.length).toBeGreaterThan(0);
      }
    }
  });

  it("is deterministic for identical answers", () => {
    const answers = { ...EMPTY_ANSWERS, level: "class12", picks: { q1: 0, q2: 1 } };
    const first = recommend(answers, 5);
    const second = recommend(answers, 5);
    expect(second.recs.map(r => r.occupation.serial)).toEqual(first.recs.map(r => r.occupation.serial));
  });
});
