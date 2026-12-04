import { describe, expect, it } from "vitest";
import { EMPTY_ANSWERS, EDUCATION_LEVELS } from "./discover";
import { questionsFor, sectorPicks, sectorScores } from "./interestQuiz";

describe("25-question compass quiz", () => {
  it("always produces exactly 25 unique questions per stage", () => {
    for (const { id: level } of EDUCATION_LEVELS) {
      const items = questionsFor({ ...EMPTY_ANSWERS, level });
      expect(items).toHaveLength(25);
      expect(new Set(items.map(i => i.id)).size).toBe(25);
    }
  });

  it("gives every curated question at least two options", () => {
    for (const { id: level } of EDUCATION_LEVELS) {
      const items = questionsFor({ ...EMPTY_ANSWERS, level });
      for (const item of items) {
        if (item.kind === "q") expect(item.q.options.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it("scores nothing when no answer was given", () => {
    expect(sectorScores({ ...EMPTY_ANSWERS, level: "class12" })).toEqual({});
    expect(sectorPicks({ ...EMPTY_ANSWERS, level: "class12" })).toEqual({});
  });

  it("scores the sector behind a chosen option", () => {
    const items = questionsFor({ ...EMPTY_ANSWERS, level: "class10" });
    const first = items.find(i => i.kind === "q");
    expect(first?.kind).toBe("q");
    if (first?.kind !== "q") return;
    const scores = sectorScores({ ...EMPTY_ANSWERS, level: "class10", picks: { [first.id]: 0 } });
    expect(Object.values(scores).some(v => v > 0)).toBe(true);
  });
});
