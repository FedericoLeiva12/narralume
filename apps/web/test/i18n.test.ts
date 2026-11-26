// @vitest-environment jsdom
import { afterEach, describe, expect, it } from "vitest";
import { enMessages } from "../src/i18n/en";
import { esMessages } from "../src/i18n/es";
import { zhMessages } from "../src/i18n/zh";
import {
  getLocale,
  localeFromPreferences,
  LOCALES,
  setLocale,
  translate,
} from "../src/i18n";
import { instructionsFor } from "../../../packages/narrative/src/prompt-language.js";
import { createProject } from "@narralume/domain";
import { apiErrorMessage, ApiError } from "../src/lib/api";

function leaves(value: object, prefix = ""): Record<string, string> {
  return Object.fromEntries(
    Object.entries(value).flatMap(([key, entry]) =>
      typeof entry === "string"
        ? [[prefix + key, entry]]
        : Object.entries(leaves(entry, `${prefix}${key}.`)),
    ),
  );
}

afterEach(() => {
  setLocale("en");
  localStorage.clear();
});

describe("Spanish interface catalog", () => {
  it("covers every key and preserves interpolation variables without relying on fallback", () => {
    const english = leaves(enMessages);
    const spanish = leaves(esMessages);
    expect(Object.keys(spanish).sort()).toEqual(Object.keys(english).sort());
    expect(Object.keys(spanish).sort()).toEqual(
      Object.keys(leaves(zhMessages)).sort(),
    );
    for (const [key, text] of Object.entries(spanish)) {
      expect(
        [...text.matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort(),
        key,
      ).toEqual(
        [...english[key]!.matchAll(/\{(\w+)\}/g)]
          .map((match) => match[1])
          .sort(),
      );
      if (english[key]!.trim()) expect(text.trim(), key).not.toBe("");
    }
    expect(translate("es", "shell.nav.shelf")).toBe("Biblioteca");
    expect(translate("es", "shelf.book.open", { name: "The Lighthouse" })).toBe(
      "Abrir «The Lighthouse»",
    );
    expect(translate("es", "errors.message.httpFailed", { status: 409 })).toBe(
      "La solicitud falló (409)",
    );
  });

  it("uses a task noun for a linked run", () => {
    expect(translate("es", "assistant.trace.sourceRun")).toBe("Tarea");
  });

  it("points backup help to the actual settings controls", () => {
    const help = translate("es", "shelf.trialNote");
    expect(help).toContain("Configuración");
    expect(help).toContain(translate("es", "settings.driver.label"));
    expect(help).toContain(translate("es", "settings.driver.downloadAction"));
    expect(help).not.toContain("desde Tareas");
  });

  it("recognizes regional browser languages while preserving the saved choice", () => {
    expect(localeFromPreferences(null, ["es-AR", "en-US"])).toBe("es");
    expect(localeFromPreferences(null, ["es-ES"])).toBe("es");
    expect(localeFromPreferences("en", ["es-AR"])).toBe("en");
    expect(localeFromPreferences("zh-CN", ["es-AR"])).toBe("zh-CN");
    expect(localeFromPreferences("unsupported", ["fr-FR", "es-MX"])).toBe("es");
    expect(localeFromPreferences(null, ["fr-FR"])).toBe("en");
    expect(LOCALES).toEqual(["zh-CN", "en", "es"]);
  });

  it("persists only the UI preference and does not change an existing or new book's language", () => {
    const book = createProject({
      id: "english",
      title: "The Lighthouse",
      language: "en",
      now: "2026-11-26",
    });
    setLocale("es");
    expect(getLocale()).toBe("es");
    expect(document.documentElement.lang).toBe("es");
    expect(localStorage.getItem("narralume:ui-locale")).toBe("es");
    expect(book.language).toBe("en");
    expect(instructionsFor(book.language, { "zh-CN": [], en: [] })).toContain(
      "Output language: English",
    );
    localStorage.removeItem("narralume:ui-locale");
    setLocale("es");
    expect(localStorage.getItem("narralume:ui-locale")).toBe("es");
    expect(
      createProject({ id: "blank", title: "Blank", now: "2026-11-26" })
        .language,
    ).toBe("zh-CN");
    expect(
      apiErrorMessage(new ApiError("project.language.busy", "blocked", 409)),
    ).toContain("idioma del libro");
  });
});
