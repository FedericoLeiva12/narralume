import { describe, expect, it } from "vitest";
import {
  countWords,
  countWritingUnits,
  normalizeProjectLanguage,
} from "../src/language.js";

describe("book language profiles", () => {
  it("normalizes regional tags and rejects unsupported languages", () => {
    expect(normalizeProjectLanguage(" ES-ar ")).toBe("es");
    expect(normalizeProjectLanguage("es_ES")).toBe("es");
    expect(normalizeProjectLanguage("en-GB")).toBe("en");
    expect(normalizeProjectLanguage("fr-FR")).toBeNull();
  });

  it("counts Spanish words including accents and dialogue independently of characters", () => {
    const text = "—¿Qué ocurrió? —preguntó Lucía.\n\n¡El niño volvió!";
    expect(countWords(text, "es")).toBe(7);
    expect(countWords(text.normalize("NFD"), "es")).toBe(7);
    expect(countWritingUnits(text, "es")).toBe(7);
    expect(countWritingUnits("中文 文稿", "zh-CN")).toBe(4);
  });
});
