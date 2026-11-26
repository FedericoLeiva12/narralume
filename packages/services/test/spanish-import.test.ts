import { describe, expect, it } from "vitest";
import {
  inferStylePayload,
  splitIntoSections,
} from "../src/delivery-service.js";

describe("Spanish manuscript import", () => {
  it("recognizes accented headings, Roman numerals, front matter and epilogues", () => {
    const sections = splitIntoSections(
      "Nota del autor.\n\nPrólogo\n\nAntes de todo.\n\nCapítulo IV: El faro\n\nLucía volvió.\n\nCapitulo 5\n\n—¿Quién está ahí?\n\nEpílogo\n\nFin.",
      "Libro",
      "es",
    );
    expect(sections.map((section) => section.title)).toEqual([
      "Preliminares",
      "Prólogo",
      "Capítulo IV: El faro",
      "Capitulo 5",
      "Epílogo",
    ]);
    expect(sections[3]?.content).toBe("—¿Quién está ahí?");
  });

  it("derives Spanish style references using word and sentence boundaries", () => {
    const style = inferStylePayload(
      "Lucía volvió. El niño salió.\n\n—¿Qué pasó?",
      "es",
    );
    expect(style.name).toBe("Estadísticas del texto original");
    expect(style.rules).toEqual(
      expect.arrayContaining([expect.stringContaining("2 palabras")]),
    );
    expect(style.active).toBe(false);
  });
});
