import { localizedText, normalizeProjectLanguage } from "@narralume/domain";

/** Text written into the book or its exports follows the book, not the UI. */
export function deliveryCopy(language: string | null | undefined) {
  return localizedText(
    {
      "zh-CN": {
        restored: "备份恢复",
        duplicate: "副本",
        contents: "目录",
        frontMatter: "卷首",
        chapter: "章节",
        version: "版本",
        annotations: "批注",
        runAppendix: "附录 · AI 运行记录",
        emptyTitle: "空稿",
        emptyContent: "此作品尚无正文。",
        styleName: "原文统计风格",
        styleDescription: "由导入文本的可复验统计生成，采用前应由作者审阅。",
        sentenceRule: "句子平均约 {count} 字，按节奏调整。",
        paragraphRule: "段落平均约 {count} 字，按节奏调整。",
        negativeRules: ["不复制原文句子", "不把统计特征当成不可变文学规则"],
      },
      en: {
        restored: "Restored",
        duplicate: "Copy",
        contents: "Contents",
        frontMatter: "Front matter",
        chapter: "Chapter",
        version: "Version",
        annotations: "Annotations",
        runAppendix: "Appendix · AI run history",
        emptyTitle: "Empty manuscript",
        emptyContent: "This book has no manuscript yet.",
        styleName: "Source text statistics",
        styleDescription:
          "Reproducible source statistics; review before adopting.",
        sentenceRule:
          "Sentences average about {count} words; follow the scene's rhythm, not a rigid target.",
        paragraphRule:
          "Paragraphs average about {count} words; vary with the scene.",
        negativeRules: [
          "Do not copy source sentences.",
          "Statistics are descriptive, not immutable literary rules.",
        ],
      },
      es: {
        restored: "Restaurado",
        duplicate: "Copia",
        contents: "Índice",
        frontMatter: "Preliminares",
        chapter: "Capítulo",
        version: "Versión",
        annotations: "Anotaciones",
        runAppendix: "Apéndice · Historial de tareas de IA",
        emptyTitle: "Manuscrito vacío",
        emptyContent: "Este libro todavía no tiene texto.",
        styleName: "Estadísticas del texto original",
        styleDescription:
          "Estadísticas verificables del original; revísalas antes de adoptar el perfil.",
        sentenceRule:
          "Las frases tienen unas {count} palabras de media; respeta el ritmo de la escena sin imponer una cifra rígida.",
        paragraphRule:
          "Los párrafos tienen unas {count} palabras de media; adapta su extensión a la escena.",
        negativeRules: [
          "No copies frases del original.",
          "Las estadísticas describen el texto; no son reglas literarias inmutables.",
        ],
      },
    },
    normalizeProjectLanguage(language) ?? "zh-CN",
  );
}
