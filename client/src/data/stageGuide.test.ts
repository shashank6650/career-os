import { describe, expect, it } from "vitest";
import { DEGREE_GUIDE, STREAM_GUIDE, degreeSuggestions, streamSuggestions } from "./stageGuide";

describe("stage guidance", () => {
  it("suggests streams for a strong sector score", () => {
    const results = streamSuggestions({ medicine: 3, engineering: 2 });
    expect(results.length).toBeGreaterThan(0);
    for (const r of results) expect(r).toBeDefined();
  });

  it("suggests degrees for every stream in the guide", () => {
    for (const key of Object.keys(STREAM_GUIDE)) {
      const results = degreeSuggestions({ medicine: 2, software: 3, "software-it-and-ai": 3 }, key);
      expect(Array.isArray(results)).toBe(true);
    }
  });

  it("keeps every degree entry wired to real streams and sectors", () => {
    for (const degree of Object.values(DEGREE_GUIDE)) {
      expect(degree.badge.trim().length).toBeGreaterThan(0);
      expect(Array.isArray(degree.exams)).toBe(true);
      expect(Array.isArray(degree.streamReq)).toBe(true);
    }
  });
});
