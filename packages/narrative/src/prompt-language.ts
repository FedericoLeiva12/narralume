import {
  DEFAULT_PROJECT_LANGUAGE,
  PROJECT_LANGUAGE_PROFILES,
  normalizeProjectLanguage,
  localizedText,
  type LocalizedText,
  type ProjectLanguage,
} from "@narralume/domain";

export function outputLanguageInstructions(language: ProjectLanguage): string {
  return PROJECT_LANGUAGE_PROFILES[language].outputInstructions;
}

/** AI 指令与产出跟随作品语言（project.language），与界面语言无关。
 *  未知值回落中文，覆盖存量数据与缺省路径。 */
export function promptLanguageOf(
  language: string | null | undefined,
): ProjectLanguage {
  return normalizeProjectLanguage(language) ?? DEFAULT_PROJECT_LANGUAGE;
}

/** Use the project language or shared English instructions, then enforce the output language. */
export function instructionsFor(
  language: string | null | undefined,
  table: LocalizedText<readonly string[]>,
): string {
  const selected = promptLanguageOf(language);
  return [textFor(language, table), outputLanguageInstructions(selected)]
    .filter(Boolean)
    .join("\n");
}

/** Localized context data must not acquire system instructions. */
export function textFor(
  language: string | null | undefined,
  table: LocalizedText<readonly string[]>,
): string {
  return localizedText(table, promptLanguageOf(language)).join("\n");
}

/** Resolve a localized override; legacy plain text applies only to Chinese. */
export function editableInstructionOf(
  content: string,
  language: ProjectLanguage,
): string | null {
  const trimmed = content.trim();
  if (!trimmed) return null;
  try {
    const parsed = JSON.parse(trimmed) as Record<string, unknown>;
    const text = parsed && typeof parsed === "object" ? parsed[language] : null;
    return typeof text === "string" && text.trim() ? text.trim() : null;
  } catch {
    return language === "zh-CN" ? trimmed : null;
  }
}

/** 作品写作法：chapter-draft 写作层的生效内容（override ?? 官方默认）。
 *  重写产出正文的步骤（修订、选区编辑、共创场景化）共用，使写作法成为作品属性而非步骤属性。 */
export function workCraftLayer(options: {
  language: ProjectLanguage;
  templateContent: string | null;
  fallback: LocalizedText<string>;
}): string {
  const { language, templateContent, fallback } = options;
  const authored =
    templateContent === null
      ? null
      : editableInstructionOf(templateContent, language);
  return (authored ?? localizedText(fallback, language)).trim();
}

/** 替换式指令组装：模板生效内容整体替换默认写作层；可选 craft 为作品写作法，
 *  追加在步骤指令之后；结构不变量始终由代码追加，不受模板内容影响。 */
export function authoredInstructions(options: {
  language: ProjectLanguage;
  templateContent: string | null;
  fallback: LocalizedText<string>;
  invariants: LocalizedText<string>;
  craft?: string | null;
}): string {
  const { language, templateContent, fallback, invariants, craft } = options;
  const authored =
    templateContent === null
      ? null
      : editableInstructionOf(templateContent, language);
  const craftBlock =
    craft && craft.trim()
      ? `<writing-craft>\n${craft.trim()}\n</writing-craft>`
      : null;
  return [
    authored ?? localizedText(fallback, language),
    craftBlock,
    localizedText(invariants, language),
    outputLanguageInstructions(language),
  ]
    .filter((part) => part !== null && part.trim().length > 0)
    .join("\n");
}
