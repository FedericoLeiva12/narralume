import { createProject } from "@narralume/domain";
import {
  SqliteLongNovelRepository,
  SqliteProjectRepository,
  SqliteProjectStatisticsRepository,
  SqliteRetrievalRepository,
  SqliteStoryRepository,
  SqliteCanonRepository,
  SqliteNarrativeStateRepository,
} from "@narralume/persistence";
import { NodeNarrativeDatabase } from "@narralume/persistence/node";
import JSZip from "jszip";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DeliveryService } from "../src/delivery-service.js";

const now = "2026-11-26T12:00:00.000Z";
let database: NodeNarrativeDatabase;
let service: DeliveryService;
beforeEach(() => {
  database = new NodeNarrativeDatabase();
  database.migrate();
  new SqliteProjectRepository(database).insert(
    createProject({
      id: "es-book",
      title: "El niño y el faro",
      language: "es",
      now,
    }),
  );
  service = new DeliveryService(database);
});
afterEach(() => database.close());

describe("Spanish book lifecycle", () => {
  it("imports chapters, counts words, exports language metadata and restores Spanish intact", async () => {
    const preview = await service.previewImport({
      targetProjectId: "es-book",
      filename: "faro.txt",
      format: "text",
      contentBase64: Buffer.from(
        "Capítulo I\n\n—¿Qué ocurrió? —preguntó Lucía.\n\nCapítulo II\n\n¡El niño volvió!",
      ).toString("base64"),
      now,
    });
    service.applyImport({
      batchId: preview.batch.id,
      selectedCandidateIds: preview.candidates
        .filter((item) => item.kind === "document")
        .map((item) => item.id),
      now,
    });
    expect(
      new SqliteProjectStatisticsRepository(database).get("es-book")?.wordCount,
    ).toBe(7);
    const epub = await JSZip.loadAsync(
      (await service.exportProject("es-book", "epub", now)).bytes,
    );
    expect(await epub.file("OEBPS/content.opf")!.async("string")).toContain(
      "<dc:language>es</dc:language>",
    );
    expect(await epub.file("OEBPS/nav.xhtml")!.async("string")).toContain(
      "<h1>Índice</h1>",
    );
    expect(await epub.file("OEBPS/chapter-1.xhtml")!.async("string")).toContain(
      "—¿Qué ocurrió?",
    );
    const docx = await JSZip.loadAsync(
      (await service.exportProject("es-book", "docx", now)).bytes,
    );
    const document = await docx.file("word/document.xml")!.async("string");
    expect(document).toContain('w:lang w:val="es"');
    expect(document).toContain("Lucía");
    const snapshot = service.createBackup("es-book", "Antes de editar", now);
    const restored = service.restoreBackup(snapshot.id, "Restaurado", now);
    expect(
      new SqliteProjectRepository(database).get(restored.projectId)?.language,
    ).toBe("es");
    expect(
      new SqliteProjectStatisticsRepository(database).get(restored.projectId)
        ?.wordCount,
    ).toBe(7);
    const bundle = await service.exportProject(
      "es-book",
      "narrative-bundle",
      now,
    );
    const imported = await service.previewImport({
      targetProjectId: null,
      filename: bundle.filename,
      format: "narrative-bundle",
      contentBase64: Buffer.from(bundle.bytes).toString("base64"),
      now,
    });
    const applied = service.applyImport({
      batchId: imported.batch.id,
      selectedCandidateIds: [],
      now,
    });
    expect(
      new SqliteProjectRepository(database).get(applied.projectId)?.language,
    ).toBe("es");
  });

  it("uses Spanish for deterministic story proposals and memory titles", () => {
    const story = new SqliteStoryRepository(database);
    new SqliteNarrativeStateRepository(
      database,
      new SqliteCanonRepository(database),
      story,
    ).upsertSummary({
      id: "summary-es",
      projectId: "es-book",
      scopeType: "chapter",
      scopeId: "chapter-es",
      summary: "Lucía volvió al faro.",
      stateDelta: {},
      sourceHash: "es-hash",
      createdAt: now,
    });
    const repository = new SqliteLongNovelRepository(database);
    expect(repository.rebuildMemories("es-book", now)[0]?.title).toContain(
      "Capítulo",
    );
    expect(
      repository.generatePredictions(
        "es-book",
        { direction: "Explorar la memoria", count: 2, horizon: 2 },
        now,
      )[0]?.title,
    ).toBe("Aumentar la presión");
  });

  it("retrieves Spanish words and exact quotes with accents", () => {
    const retrieval = new SqliteRetrievalRepository(database);
    retrieval.upsertSegment({
      id: "es-segment",
      projectId: "es-book",
      sourceType: "document",
      sourceId: "es-doc",
      title: "El faro",
      content: "Lucía encontró la brújula junto al faro.",
      authority: "confirmed",
      metadata: {},
      entityIds: [],
      createdAt: now,
      updatedAt: now,
    });
    expect(retrieval.search("es-book", "brújula")[0]?.content).toContain(
      "brújula",
    );
    expect(retrieval.search("es-book", "encontró brújula")[0]?.id).toBe(
      "es-segment",
    );
  });
});
