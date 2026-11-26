/** Book languages are independent from the languages available in the UI. */
export const PROJECT_LANGUAGES = ["zh-CN", "en", "es"] as const;
export type ProjectLanguage = (typeof PROJECT_LANGUAGES)[number];
export const DEFAULT_PROJECT_LANGUAGE: ProjectLanguage = "zh-CN";

export const PROJECT_LANGUAGE_PROFILES: Record<
  ProjectLanguage,
  {
    label: string;
    lengthUnit: "characters" | "words";
    outputInstructions: string;
  }
> = {
  "zh-CN": {
    label: "中文",
    lengthUnit: "characters",
    outputInstructions:
      "输出语言：简体中文。正文、计划、摘要、解释和面向作者的文本均使用中文，不随界面语言或界面生成的操作提示改变。JSON 键、枚举、ID、专有名称和来源原文引用保持不变。",
  },
  en: {
    label: "English",
    lengthUnit: "words",
    outputInstructions:
      "Output language: English. Write prose, plans, summaries, explanations and author-facing text in English regardless of the interface language or UI-generated action instructions. Preserve JSON keys, enum values, IDs, proper names and verbatim source quotations.",
  },
  es: {
    label: "Español",
    lengthUnit: "words",
    outputInstructions: [
      "Idioma de salida: español. Escribe en español toda la prosa, títulos, planes, resúmenes, explicaciones, propuestas y demás campos de texto destinados al autor, aunque las instrucciones o etiquetas internas estén en otro idioma.",
      "Conserva sin traducir las claves JSON, valores enumerados del contrato, identificadores, nombres propios y citas literales de las fuentes. No traduzcas ni alteres evidencia para justificar una observación.",
      "Usa español natural, con concordancia, tildes y signos de apertura ¿ y ¡. En diálogos narrativos usa la raya (—), salvo que la voz o el formato del manuscrito indiquen otra convención. Respeta la variedad regional y el tratamiento ya establecidos por el autor; no impongas voseo, tuteo ni giros de otra región.",
    ].join("\n"),
  },
};

/** Canonicalize regional tags without accepting unrelated/unsupported languages. */
export function normalizeProjectLanguage(
  value: unknown,
): ProjectLanguage | null {
  if (typeof value !== "string") return null;
  const tag = value.trim().replaceAll("_", "-").toLowerCase();
  const exact = PROJECT_LANGUAGES.find(
    (language) => language.toLowerCase() === tag,
  );
  if (exact) return exact;
  const base = tag.split("-")[0];
  return (
    PROJECT_LANGUAGES.find((language) => language === base) ??
    (tag === "zh" || tag === "zh-hans" ? "zh-CN" : null)
  );
}

/** English is the shared instruction fallback; output language is enforced separately. */
export type LocalizedText<T> = { "zh-CN": T; en: T } & Partial<
  Record<ProjectLanguage, T>
>;

export function localizedText<T>(
  table: LocalizedText<T>,
  language: ProjectLanguage,
): T {
  return table[language] ?? table.en;
}

const wordSegmenters = new Map<ProjectLanguage, Intl.Segmenter>();

export function countWords(text: string, language: string = "en"): number {
  const locale = normalizeProjectLanguage(language) ?? "en";
  let segmenter = wordSegmenters.get(locale);
  if (!segmenter) {
    segmenter = new Intl.Segmenter(locale, { granularity: "word" });
    wordSegmenters.set(locale, segmenter);
  }
  let count = 0;
  for (const part of segmenter.segment(text.normalize("NFC")))
    if (part.isWordLike) count += 1;
  return count;
}

/** Keep the historical Chinese character metric; alphabetic books use words. */
export function countWritingUnits(text: string, language: string): number {
  const profile =
    PROJECT_LANGUAGE_PROFILES[
      normalizeProjectLanguage(language) ?? DEFAULT_PROJECT_LANGUAGE
    ];
  return profile.lengthUnit === "characters"
    ? [...text.replace(/\s/gu, "")].length
    : countWords(text, language);
}
