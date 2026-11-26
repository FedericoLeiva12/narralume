import { describe, expect, it } from "vitest";
import {
  PROMPT_TEMPLATE_DEFINITIONS,
  serializeLocalizedPromptText,
  validatePromptTemplateContent,
} from "../src/prompt-defaults.js";

describe("multilingual prompt templates", () => {
  it("ships Spanish craft instructions for every generation template", () => {
    for (const definition of PROMPT_TEMPLATE_DEFINITIONS) {
      expect(definition.instructions.es?.trim().length).toBeGreaterThan(20);
      expect(
        JSON.parse(serializeLocalizedPromptText(definition.instructions)).es,
      ).toBe(definition.instructions.es);
    }
  });

  it("preserves additional language keys and accepts old bilingual overrides", () => {
    expect(() =>
      validatePromptTemplateContent(
        JSON.stringify({ "zh-CN": "旧模板", en: "" }),
      ),
    ).not.toThrow();
    expect(() =>
      validatePromptTemplateContent(
        JSON.stringify({ es: "Escribe una escena." }),
      ),
    ).not.toThrow();
    expect(() =>
      validatePromptTemplateContent(JSON.stringify({ es: 123 })),
    ).toThrow();
    expect(() => validatePromptTemplateContent("{}")).toThrow();
  });
});
