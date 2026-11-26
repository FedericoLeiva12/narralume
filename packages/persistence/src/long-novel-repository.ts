import {
  sha256Hex,
  localizedText,
  normalizeProjectLanguage,
} from "@narralume/domain";

import type { NarrativeDatabase } from "./database.js";
import { PersistenceNotFoundError } from "./project-repository.js";
import { SqliteRetrievalRepository } from "./retrieval-repository.js";
import { PREDICTION_TEXT } from "./long-novel-copy.js";

export type MemoryLayer = "working" | "episodic" | "semantic";
export type MemoryStatus = "active" | "stale" | "retired";

export interface NarrativeMemory {
  id: string;
  projectId: string;
  layer: MemoryLayer;
  scopeType: string;
  scopeId: string;
  title: string;
  content: string;
  stateDelta: Readonly<Record<string, unknown>>;
  sourceHash: string;
  status: MemoryStatus;
  refreshedAt: string;
  createdAt: string;
  updatedAt: string;
}

export interface PlotPrediction {
  id: string;
  projectId: string;
  title: string;
  horizon: number;
  summary: string;
  impact: readonly string[];
  risks: readonly string[];
  uncertainty: number;
  contextFingerprint: string;
  status: "candidate" | "adopted" | "dismissed";
  stale: boolean;
  sourceIds: readonly string[];
  createdAt: string;
  updatedAt: string;
}

interface PredictionOutline {
  id: string;
  title: string;
  summary: string | null;
  conflict: string | null;
}

interface PredictionForeshadow {
  id: string;
  title: string;
  description: string;
  status: string;
}

interface PredictionIntent {
  promise: string | null;
  ending_direction: string | null;
  current_focus: string | null;
}

interface PredictionRelationship {
  id: string;
  relation: string;
  intensity: number | null;
  source_name: string;
  target_name: string;
}

interface PredictionFact {
  id: string;
  subject_name: string;
  predicate: string;
  object_value: string | null;
  authority: string;
}

interface PredictionContext {
  project: {
    title: string;
    language: string;
    premise: string | null;
    phase: string;
    archived_at: string | null;
  };
  outline: PredictionOutline[];
  foreshadows: PredictionForeshadow[];
  intent: PredictionIntent | undefined;
  relationships: PredictionRelationship[];
  facts: PredictionFact[];
  entities: Array<{
    id: string;
    type: string;
    name: string;
    description: string | null;
  }>;
  timeline: Array<{
    id: string;
    title: string;
    description: string | null;
    outline_node_id: string | null;
    story_time_start: string | null;
    story_time_end: string | null;
    sequence: number;
    visibility: string;
  }>;
  fingerprint: string;
}

export interface DryRunFinding {
  kind: "entity" | "fact" | "timeline" | "foreshadow" | "outline";
  sourceId: string;
  label: string;
  impact: string;
  code?: string;
  vars?: Readonly<Record<string, string | number>>;
  severity: "info" | "warning";
}

export class SqliteLongNovelRepository {
  private readonly retrieval: SqliteRetrievalRepository;

  constructor(private readonly database: NarrativeDatabase) {
    this.retrieval = new SqliteRetrievalRepository(database);
  }

  listMemories(
    projectId: string,
    options: { includeStale?: boolean } = {},
  ): NarrativeMemory[] {
    this.requireProject(projectId);
    const rows = this.database.raw
      .prepare(
        options.includeStale
          ? `SELECT * FROM narrative_memories WHERE project_id = ?
             ORDER BY status, CASE layer WHEN 'working' THEN 0 WHEN 'episodic' THEN 1 ELSE 2 END, updated_at DESC`
          : `SELECT * FROM narrative_memories WHERE project_id = ? AND status = 'active'
             ORDER BY CASE layer WHEN 'working' THEN 0 WHEN 'episodic' THEN 1 ELSE 2 END, updated_at DESC`,
      )
      .all(projectId) as unknown as MemoryRow[];
    return rows.map(mapMemory);
  }

  rebuildMemories(projectId: string, now: string): NarrativeMemory[] {
    this.requireProject(projectId);
    const summaries = this.latestSummaries(projectId);
    const language = (
      this.database.raw
        .prepare("SELECT language FROM projects WHERE id = ?")
        .get(projectId) as { language: string }
    ).language;
    this.database.transaction(() => {
      this.database.raw
        .prepare(
          "UPDATE narrative_memories SET status = 'stale', updated_at = ? WHERE project_id = ? AND status = 'active' AND scope_type != 'sleep'",
        )
        .run(now, projectId);
      this.database.raw
        .prepare(
          `DELETE FROM text_segments
           WHERE project_id = ? AND source_type = 'narrative_memory'
             AND source_id IN (
               SELECT id FROM narrative_memories
               WHERE project_id = ? AND status != 'active'
             )`,
        )
        .run(projectId, projectId);
      for (const summary of summaries) {
        const layer = memoryLayer(summary.scope_type);
        const id = stableId(
          "memory",
          projectId,
          layer,
          summary.scope_type,
          summary.scope_id,
          summary.source_hash,
        );
        this.database.raw
          .prepare(
            `INSERT INTO narrative_memories(
               id, project_id, layer, scope_type, scope_id, title, content,
               state_delta_json, source_hash, status, refreshed_at, created_at, updated_at
             ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)
             ON CONFLICT(project_id, layer, scope_type, scope_id, source_hash) DO UPDATE SET
               title = excluded.title,
               content = excluded.content,
               state_delta_json = excluded.state_delta_json,
               source_hash = excluded.source_hash,
               status = 'active',
               refreshed_at = excluded.refreshed_at,
               updated_at = excluded.updated_at`,
          )
          .run(
            id,
            projectId,
            layer,
            summary.scope_type,
            summary.scope_id,
            `${scopeLabel(summary.scope_type, language)} · ${summary.scope_id}`,
            summary.summary,
            summary.state_delta_json,
            summary.source_hash,
            now,
            now,
            now,
          );
      }
    });
    for (const memory of this.listMemories(projectId)) this.indexMemory(memory);
    return this.listMemories(projectId);
  }

  consolidateSleep(projectId: string, now: string): NarrativeMemory | null {
    const language = (
      this.database.raw
        .prepare("SELECT language FROM projects WHERE id = ?")
        .get(projectId) as { language: string } | undefined
    )?.language;
    const title = localizedText(
      {
        "zh-CN": "睡眠整理",
        en: "Memory consolidation",
        es: "Consolidación de memorias",
      },
      normalizeProjectLanguage(language) ?? "zh-CN",
    );
    const sources = this.listMemories(projectId).filter(
      (memory) => memory.layer === "episodic",
    );
    if (sources.length === 0) return null;
    const selected = sources.slice(0, 20);
    const sourceHash = sha256(
      selected
        .map((memory) => memory.sourceHash)
        .sort()
        .join("\n"),
    );
    const id = stableId("memory", projectId, "semantic", "sleep", sourceHash);
    const seenContent = new Set<string>();
    const content = selected
      .filter((memory) => {
        const fingerprint = memory.content.normalize("NFKC").trim();
        if (seenContent.has(fingerprint)) return false;
        seenContent.add(fingerprint);
        return true;
      })
      .map((memory) => `【${memory.title}】${memory.content}`)
      .join("\n");
    const stateDelta = mergeMemoryStateDeltas(selected);
    this.database.raw
      .prepare(
        `INSERT INTO narrative_memories(
           id, project_id, layer, scope_type, scope_id, title, content,
           state_delta_json, source_hash, status, refreshed_at, created_at, updated_at
         ) VALUES (?, ?, 'semantic', 'sleep', ?, ?, ?, ?, ?, 'active', ?, ?, ?)
         ON CONFLICT(project_id, layer, scope_type, scope_id, source_hash) DO UPDATE SET
           title = excluded.title,
           content = excluded.content,
           state_delta_json = excluded.state_delta_json,
           source_hash = excluded.source_hash,
           status = 'active',
           refreshed_at = excluded.refreshed_at,
           updated_at = excluded.updated_at`,
      )
      .run(
        id,
        projectId,
        sourceHash,
        title,
        content,
        JSON.stringify(stateDelta),
        sourceHash,
        now,
        now,
        now,
      );
    const memory = this.listMemories(projectId).find(
      (candidate) =>
        candidate.layer === "semantic" && candidate.scopeId === sourceHash,
    );
    if (!memory) return null;
    this.indexMemory(memory);
    return memory;
  }

  listPredictions(projectId: string): PlotPrediction[] {
    this.requireProject(projectId);
    const currentFingerprint = this.predictionContext(projectId).fingerprint;
    const rows = this.database.raw
      .prepare(
        "SELECT * FROM plot_predictions WHERE project_id = ? ORDER BY created_at DESC, id",
      )
      .all(projectId) as unknown as PredictionRow[];
    return rows.map((row) => {
      const prediction = mapPrediction(row);
      return {
        ...prediction,
        stale:
          prediction.status === "candidate" &&
          prediction.contextFingerprint !== currentFingerprint,
      };
    });
  }

  generatePredictions(
    projectId: string,
    input: { direction: string; horizon: number; count: number },
    now: string,
  ): PlotPrediction[] {
    this.requireProject(projectId);
    const {
      project,
      outline,
      foreshadows,
      intent,
      relationships,
      facts,
      fingerprint,
    } = this.predictionContext(projectId);
    const generationFingerprint = sha256(
      stableJson({
        contextFingerprint: fingerprint,
        direction: input.direction,
        horizon: input.horizon,
      }),
    );
    const seeds = predictionSeeds(
      project.language,
      input.direction,
      outline,
      foreshadows,
      intent,
      relationships,
      facts,
    );
    const predictions = seeds.slice(0, input.count).map((seed, index) => ({
      id: stableId(
        "prediction",
        projectId,
        generationFingerprint,
        String(index),
      ),
      projectId,
      title: seed.title,
      horizon: input.horizon,
      summary: seed.summary,
      impact: seed.impact,
      risks: seed.risks,
      uncertainty: Math.min(0.9, 0.35 + index * 0.12),
      contextFingerprint: fingerprint,
      status: "candidate" as const,
      stale: false,
      sourceIds: seed.sourceIds,
      createdAt: now,
      updatedAt: now,
    }));
    const insert = this.database.raw.prepare(
      `INSERT INTO plot_predictions(
         id, project_id, title, horizon, summary, impact_json, risks_json,
         uncertainty, context_fingerprint, status, source_ids_json, created_at, updated_at
       ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'candidate', ?, ?, ?)
       ON CONFLICT(id) DO UPDATE SET
         title = excluded.title,
         summary = excluded.summary,
         impact_json = excluded.impact_json,
         risks_json = excluded.risks_json,
         uncertainty = excluded.uncertainty,
         source_ids_json = excluded.source_ids_json,
         updated_at = excluded.updated_at`,
    );
    for (const prediction of predictions)
      insert.run(
        prediction.id,
        projectId,
        prediction.title,
        prediction.horizon,
        prediction.summary,
        JSON.stringify(prediction.impact),
        JSON.stringify(prediction.risks),
        prediction.uncertainty,
        prediction.contextFingerprint,
        JSON.stringify(prediction.sourceIds),
        now,
        now,
      );
    const stored = new Map(
      this.listPredictions(projectId).map((prediction) => [
        prediction.id,
        prediction,
      ]),
    );
    return predictions.map((prediction) => stored.get(prediction.id)!);
  }

  decidePrediction(
    projectId: string,
    predictionId: string,
    status: "adopted" | "dismissed",
    now: string,
  ): PlotPrediction {
    const candidate = this.database.raw
      .prepare(
        "SELECT * FROM plot_predictions WHERE project_id = ? AND id = ? AND status = 'candidate'",
      )
      .get(projectId, predictionId) as PredictionRow | undefined;
    if (!candidate)
      throw new PersistenceNotFoundError("plot_prediction", predictionId);
    if (
      status === "adopted" &&
      candidate.context_fingerprint !==
        this.predictionContext(projectId).fingerprint
    ) {
      throw new LongNovelPersistenceError(
        "prediction.context.stale",
        "The story state has changed, so this prediction can no longer be adopted; please regenerate it",
      );
    }
    const changed = this.database.raw
      .prepare(
        "UPDATE plot_predictions SET status = ?, updated_at = ? WHERE project_id = ? AND id = ? AND status = 'candidate'",
      )
      .run(status, now, projectId, predictionId).changes;
    if (changed !== 1)
      throw new PersistenceNotFoundError("plot_prediction", predictionId);
    return this.listPredictions(projectId).find(
      (prediction) => prediction.id === predictionId,
    )!;
  }

  dryRun(
    projectId: string,
    change: string,
  ): {
    fingerprint: string;
    findings: DryRunFinding[];
    safeToProceed: boolean;
  } {
    this.requireProject(projectId);
    const normalized = change.normalize("NFKC").toLocaleLowerCase();
    const findings: DryRunFinding[] = [];
    const findingKeys = new Set<string>();
    const addFinding = (finding: DryRunFinding) => {
      const key = `${finding.kind}:${finding.sourceId}`;
      if (findingKeys.has(key)) return;
      findingKeys.add(key);
      findings.push(finding);
    };
    const matchedEntityIds = new Set<string>();
    const entities = this.database.raw
      .prepare(
        "SELECT id, name, description FROM canon_entities WHERE project_id = ? AND status = 'active'",
      )
      .all(projectId) as unknown as Array<{
      id: string;
      name: string;
      description: string | null;
    }>;
    for (const entity of entities) {
      if (!normalized.includes(entity.name.toLocaleLowerCase())) continue;
      matchedEntityIds.add(entity.id);
      addFinding({
        kind: "entity",
        sourceId: entity.id,
        label: entity.name,
        impact: `将影响人物/设定“${entity.name}”及其关联事实。`,
        code: "entity",
        vars: { name: entity.name },
        severity: "info",
      });
      const facts = this.database.raw
        .prepare(
          `SELECT id, predicate FROM canon_facts
           WHERE project_id = ? AND (subject_id = ? OR object_entity_id = ?)
             AND id NOT IN (SELECT fact_id FROM canon_fact_withdrawals)`,
        )
        .all(projectId, entity.id, entity.id) as unknown as Array<{
        id: string;
        predicate: string;
      }>;
      for (const fact of facts.slice(0, 12))
        addFinding({
          kind: "fact",
          sourceId: fact.id,
          label: fact.predicate,
          impact: `需复核正典事实“${fact.predicate}”是否仍成立。`,
          code: "fact",
          vars: { predicate: fact.predicate },
          severity: "warning",
        });
    }
    for (const entityId of matchedEntityIds) {
      const relationships = this.database.raw
        .prepare(
          `SELECT id, relation FROM relationship_events
           WHERE project_id = ? AND (from_entity_id = ? OR to_entity_id = ?)
           ORDER BY created_at DESC LIMIT 12`,
        )
        .all(projectId, entityId, entityId) as unknown as Array<{
        id: string;
        relation: string;
      }>;
      for (const relationship of relationships)
        addFinding({
          kind: "entity",
          sourceId: relationship.id,
          label: relationship.relation,
          impact: `需复核关联关系“${relationship.relation}”及双方动机。`,
          code: "relationship",
          vars: { relation: relationship.relation },
          severity: "warning",
        });
      const directEvents = this.database.raw
        .prepare(
          `SELECT event.id, event.title
           FROM timeline_events event
           JOIN timeline_participants participant ON participant.event_id = event.id
           WHERE event.project_id = ? AND participant.entity_id = ?
           ORDER BY event.sequence LIMIT 20`,
        )
        .all(projectId, entityId) as unknown as Array<{
        id: string;
        title: string;
      }>;
      for (const event of directEvents) {
        addFinding({
          kind: "timeline",
          sourceId: event.id,
          label: event.title,
          impact: "该时间线事件直接包含被改动实体，需要重验参与结果。",
          code: "timeline-direct",
          severity: "warning",
        });
        const descendants = this.database.raw
          .prepare(
            `WITH RECURSIVE impacted(id) AS (
               SELECT effect_event_id FROM causal_links WHERE cause_event_id = ?
               UNION
               SELECT links.effect_event_id FROM causal_links links
               JOIN impacted ON links.cause_event_id = impacted.id
             )
             SELECT event.id, event.title FROM impacted
             JOIN timeline_events event ON event.id = impacted.id
             WHERE event.project_id = ? ORDER BY event.sequence LIMIT 30`,
          )
          .all(event.id, projectId) as unknown as Array<{
          id: string;
          title: string;
        }>;
        for (const descendant of descendants)
          addFinding({
            kind: "timeline",
            sourceId: descendant.id,
            label: descendant.title,
            impact: `该事件位于“${event.title}”的下游因果链，需重新验证。`,
            code: "timeline-downstream",
            vars: { title: event.title },
            severity: "warning",
          });
      }
    }
    const clues = this.database.raw
      .prepare(
        `SELECT id, title FROM foreshadows
         WHERE project_id = ? AND status IN ('planned','planted','developing')`,
      )
      .all(projectId) as unknown as Array<{ id: string; title: string }>;
    for (const clue of clues) {
      if (!normalized.includes(clue.title.toLocaleLowerCase())) continue;
      addFinding({
        kind: "foreshadow",
        sourceId: clue.id,
        label: clue.title,
        impact: "该改动触及尚未回收的伏笔，需要确认兑现窗口。",
        code: "foreshadow",
        severity: "warning",
      });
      const dependents = this.database.raw
        .prepare(
          `WITH RECURSIVE impacted(id) AS (
             SELECT foreshadow_id FROM foreshadow_dependencies WHERE depends_on_id = ?
             UNION
             SELECT dependencies.foreshadow_id
             FROM foreshadow_dependencies dependencies
             JOIN impacted ON dependencies.depends_on_id = impacted.id
           )
           SELECT item.id, item.title FROM impacted
           JOIN foreshadows item ON item.id = impacted.id
           WHERE item.project_id = ? LIMIT 30`,
        )
        .all(clue.id, projectId) as unknown as Array<{
        id: string;
        title: string;
      }>;
      for (const dependent of dependents)
        addFinding({
          kind: "foreshadow",
          sourceId: dependent.id,
          label: dependent.title,
          impact: `该伏笔依赖“${clue.title}”，上游变化会传递到其回收条件。`,
          code: "foreshadow-dependent",
          vars: { title: clue.title },
          severity: "warning",
        });
    }
    const outlineMatches = this.database.raw
      .prepare(
        `SELECT id, title FROM outline_nodes
         WHERE project_id = ? ORDER BY depth, ordinal`,
      )
      .all(projectId) as unknown as Array<{ id: string; title: string }>;
    for (const node of outlineMatches) {
      if (!normalized.includes(node.title.toLocaleLowerCase())) continue;
      addFinding({
        kind: "outline",
        sourceId: node.id,
        label: node.title,
        impact: "该大纲节点被直接提及，需要复核目标、冲突与结果。",
        code: "outline",
        severity: "warning",
      });
      const descendants = this.database.raw
        .prepare(
          `WITH RECURSIVE children(id) AS (
             SELECT id FROM outline_nodes WHERE project_id = ? AND parent_id = ?
             UNION
             SELECT node.id FROM outline_nodes node
             JOIN children ON node.parent_id = children.id
             WHERE node.project_id = ?
           )
           SELECT node.id, node.title FROM children
           JOIN outline_nodes node ON node.id = children.id LIMIT 50`,
        )
        .all(projectId, node.id, projectId) as unknown as Array<{
        id: string;
        title: string;
      }>;
      for (const descendant of descendants)
        addFinding({
          kind: "outline",
          sourceId: descendant.id,
          label: descendant.title,
          impact: `该节点是“${node.title}”的下游结构，需要随上游变更复核。`,
          code: "outline-descendant",
          vars: { title: node.title },
          severity: "warning",
        });
    }
    return {
      fingerprint: sha256(stableJson({ projectId, change, findings })),
      findings,
      safeToProceed: findings.every(
        (finding) => finding.severity !== "warning",
      ),
    };
  }

  private latestSummaries(projectId: string): SummaryRow[] {
    return this.database.raw
      .prepare(
        `SELECT summary.* FROM narrative_summaries summary
         JOIN (
           SELECT scope_type, scope_id, MAX(created_at) AS latest_at
           FROM narrative_summaries WHERE project_id = ?
           GROUP BY scope_type, scope_id
         ) latest ON latest.scope_type = summary.scope_type
           AND latest.scope_id = summary.scope_id AND latest.latest_at = summary.created_at
         WHERE summary.project_id = ? ORDER BY summary.created_at DESC`,
      )
      .all(projectId, projectId) as unknown as SummaryRow[];
  }

  private predictionContext(projectId: string): PredictionContext {
    const project = this.database.raw
      .prepare(
        "SELECT title, language, premise, phase, archived_at FROM projects WHERE id = ?",
      )
      .get(projectId) as PredictionContext["project"] | undefined;
    if (!project) throw new PersistenceNotFoundError("project", projectId);
    const outline = this.database.raw
      .prepare(
        `SELECT id, title, summary, conflict FROM outline_nodes
         WHERE project_id = ? AND status IN ('planned','drafting')
         ORDER BY depth, ordinal, id LIMIT 12`,
      )
      .all(projectId) as unknown as PredictionOutline[];
    const foreshadows = this.database.raw
      .prepare(
        `SELECT id, title, description, status FROM foreshadows
         WHERE project_id = ? AND status IN ('planned','planted','developing')
         ORDER BY importance DESC, updated_at DESC, id LIMIT 12`,
      )
      .all(projectId) as unknown as PredictionForeshadow[];
    const intent = this.database.raw
      .prepare(
        "SELECT promise, ending_direction, current_focus FROM author_intents WHERE project_id = ?",
      )
      .get(projectId) as PredictionIntent | undefined;
    const relationships = this.database.raw
      .prepare(
        `SELECT current.id, current.relation, current.intensity,
                source.name AS source_name, target.name AS target_name
         FROM (
           SELECT event.*,
             ROW_NUMBER() OVER (
               PARTITION BY from_entity_id, to_entity_id, relation
               ORDER BY created_at DESC, event.rowid DESC
             ) AS rank
           FROM relationship_events event WHERE project_id = ?
         ) current
         JOIN canon_entities source ON source.id = current.from_entity_id
         JOIN canon_entities target ON target.id = current.to_entity_id
         WHERE current.rank = 1
         ORDER BY source.id, target.id, current.relation LIMIT 12`,
      )
      .all(projectId) as unknown as PredictionRelationship[];
    const facts = this.database.raw
      .prepare(
        `SELECT fact.id, entity.name AS subject_name, fact.predicate,
                COALESCE(object_entity.name, fact.value_json) AS object_value,
                fact.authority
         FROM canon_facts fact
         JOIN canon_entities entity ON entity.id = fact.subject_id
         LEFT JOIN canon_entities object_entity ON object_entity.id = fact.object_entity_id
         WHERE fact.project_id = ? AND fact.authority IN ('confirmed','locked')
           AND fact.id NOT IN (SELECT fact_id FROM canon_fact_withdrawals)
         ORDER BY CASE fact.authority WHEN 'locked' THEN 0 ELSE 1 END,
                  fact.created_at DESC, fact.id LIMIT 12`,
      )
      .all(projectId) as unknown as PredictionFact[];
    const entities = this.database.raw
      .prepare(
        `SELECT id, type, name, description FROM canon_entities
         WHERE project_id = ? AND status = 'active' ORDER BY id LIMIT 100`,
      )
      .all(projectId) as unknown as PredictionContext["entities"];
    const timeline = this.database.raw
      .prepare(
        `SELECT id, title, description, outline_node_id, story_time_start,
                story_time_end, sequence, visibility
         FROM timeline_events WHERE project_id = ?
         ORDER BY sequence, id LIMIT 100`,
      )
      .all(projectId) as unknown as PredictionContext["timeline"];
    return {
      project,
      outline,
      foreshadows,
      intent,
      relationships,
      facts,
      entities,
      timeline,
      fingerprint: sha256(
        stableJson({
          project,
          outline,
          foreshadows,
          intent,
          relationships,
          facts,
          entities,
          timeline,
        }),
      ),
    };
  }

  private indexMemory(memory: NarrativeMemory): void {
    this.retrieval.upsertSegment({
      id: `segment:${memory.id}`,
      projectId: memory.projectId,
      sourceType: "narrative_memory",
      sourceId: memory.id,
      title: memory.title,
      content: memory.content,
      authority: "confirmed",
      metadata: {
        layer: memory.layer,
        scopeType: memory.scopeType,
        scopeId: memory.scopeId,
        sourceHash: memory.sourceHash,
      },
      entityIds: [],
      createdAt: memory.createdAt,
      updatedAt: memory.updatedAt,
    });
  }

  private requireProject(projectId: string): void {
    const project = this.database.raw
      .prepare("SELECT id FROM projects WHERE id = ?")
      .get(projectId);
    if (!project) throw new PersistenceNotFoundError("project", projectId);
  }
}

export class LongNovelPersistenceError extends Error {
  constructor(
    readonly code: string,
    message: string,
  ) {
    super(message);
    this.name = "LongNovelPersistenceError";
  }
}

interface MemoryRow {
  id: string;
  project_id: string;
  layer: MemoryLayer;
  scope_type: string;
  scope_id: string;
  title: string;
  content: string;
  state_delta_json: string;
  source_hash: string;
  status: MemoryStatus;
  refreshed_at: string;
  created_at: string;
  updated_at: string;
}

interface SummaryRow {
  id: string;
  project_id: string;
  scope_type: string;
  scope_id: string;
  summary: string;
  state_delta_json: string;
  source_hash: string;
  created_at: string;
}

interface PredictionRow {
  id: string;
  project_id: string;
  title: string;
  horizon: number;
  summary: string;
  impact_json: string;
  risks_json: string;
  uncertainty: number;
  context_fingerprint: string;
  status: PlotPrediction["status"];
  source_ids_json: string;
  created_at: string;
  updated_at: string;
}

function mapMemory(row: MemoryRow): NarrativeMemory {
  return {
    id: row.id,
    projectId: row.project_id,
    layer: row.layer,
    scopeType: row.scope_type,
    scopeId: row.scope_id,
    title: row.title,
    content: row.content,
    stateDelta: parseObject(row.state_delta_json),
    sourceHash: row.source_hash,
    status: row.status,
    refreshedAt: row.refreshed_at,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapPrediction(row: PredictionRow): PlotPrediction {
  return {
    id: row.id,
    projectId: row.project_id,
    title: row.title,
    horizon: row.horizon,
    summary: row.summary,
    impact: parseStrings(row.impact_json),
    risks: parseStrings(row.risks_json),
    uncertainty: row.uncertainty,
    contextFingerprint: row.context_fingerprint,
    status: row.status,
    stale: false,
    sourceIds: parseStrings(row.source_ids_json),
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function memoryLayer(scopeType: string): MemoryLayer {
  if (scopeType === "session") return "working";
  if (scopeType === "scene" || scopeType === "chapter") return "episodic";
  return "semantic";
}

function scopeLabel(scopeType: string, language: string): string {
  const labels = localizedText<Record<string, string>>(
    {
      "zh-CN": {
        scene: "场景",
        chapter: "章节",
        arc: "故事弧",
        volume: "卷",
        book: "全书",
        session: "会话",
      },
      en: {
        scene: "Scene",
        chapter: "Chapter",
        arc: "Arc",
        volume: "Volume",
        book: "Book",
        session: "Session",
      },
      es: {
        scene: "Escena",
        chapter: "Capítulo",
        arc: "Arco",
        volume: "Volumen",
        book: "Libro",
        session: "Sesión",
      },
    },
    normalizeProjectLanguage(language) ?? "zh-CN",
  );
  return labels[scopeType] ?? scopeType;
}

function predictionSeeds(
  language: string,
  direction: string,
  outline: PredictionOutline[],
  foreshadows: PredictionForeshadow[],
  intent: PredictionIntent | undefined,
  relationships: PredictionRelationship[],
  facts: PredictionFact[],
) {
  const copy = localizedText(
    PREDICTION_TEXT,
    normalizeProjectLanguage(language) ?? "zh-CN",
  );
  const text = (
    key: keyof typeof copy,
    vars: Record<string, string | number> = {},
  ) =>
    copy[key].replace(/\{(\w+)\}/g, (match, name: string) =>
      name in vars ? String(vars[name]) : match,
    );
  const advance = direction.trim()
    ? text("direction", { direction: direction.trim() })
    : copy.defaultDirection;
  const result: Array<{
    title: string;
    summary: string;
    impact: string[];
    risks: string[];
    sourceIds: string[];
  }> = [];
  for (const relationship of relationships.slice(0, 2)) {
    const vars = {
      source: relationship.source_name,
      target: relationship.target_name,
      relation: relationship.relation,
      direction: advance,
      intensity: relationship.intensity ?? copy.unknown,
    };
    result.push({
      title: text("relationshipTitle", vars),
      summary: text("relationshipSummary", vars),
      impact: [text("intensity", vars), text("parties", vars)],
      risks: [copy.relationshipRisk1, copy.relationshipRisk2],
      sourceIds: [relationship.id],
    });
  }
  for (const fact of facts.slice(0, 2)) {
    const vars = {
      subject: fact.subject_name,
      predicate: fact.predicate,
      value: fact.object_value ?? "",
      direction: advance,
      authority: fact.authority === "locked" ? copy.locked : copy.confirmed,
    };
    result.push({
      title: text("factTitle", vars),
      summary: text("factSummary", vars),
      impact: [text("authority", vars), copy.factImpact],
      risks: [copy.factRisk1, copy.factRisk2],
      sourceIds: [fact.id],
    });
  }
  for (const node of outline.slice(0, 2))
    result.push({
      title: text("chapterTitle", { title: node.title }),
      summary: text("chapterSummary", {
        direction: direction || copy.chapterDirection,
        title: node.title,
        summary: node.summary ?? "",
      }),
      impact: [
        copy.chapterImpact,
        node.conflict
          ? text("conflict", { conflict: node.conflict })
          : copy.causalChain,
      ],
      risks: [copy.chapterRisk1, copy.chapterRisk2],
      sourceIds: [node.id],
    });
  for (const clue of foreshadows.slice(0, 2))
    result.push({
      title: text("clueTitle", { title: clue.title }),
      summary: text("clueSummary", { title: clue.title }),
      impact: [copy.clueImpact1, copy.clueImpact2],
      risks: [copy.clueRisk1, copy.clueRisk2],
      sourceIds: [clue.id],
    });
  result.push({
    title: copy.oppositeTitle,
    summary: text("oppositeSummary", {
      focus: intent?.current_focus ?? (direction || copy.goal),
    }),
    impact: [copy.oppositeImpact1, copy.oppositeImpact2],
    risks: [copy.oppositeRisk1, copy.oppositeRisk2],
    sourceIds: [],
  });
  result.push({
    title: copy.variableTitle,
    summary: text("variableSummary", { direction: direction || copy.plan }),
    impact: [copy.variableImpact1, copy.variableImpact2],
    risks: [copy.variableRisk1, copy.variableRisk2],
    sourceIds: [],
  });
  result.push({
    title: copy.delayTitle,
    summary: copy.delaySummary,
    impact: [copy.delayImpact1, copy.delayImpact2],
    risks: [copy.delayRisk1, copy.delayRisk2],
    sourceIds: [],
  });
  return result;
}

function stableId(...parts: string[]): string {
  return `${parts[0]}-${sha256(parts.join("\0")).slice(0, 24)}`;
}

function sha256(value: string): string {
  return sha256Hex(value);
}

function stableJson(value: unknown): string {
  if (value === null || typeof value !== "object") return JSON.stringify(value);
  if (Array.isArray(value)) return `[${value.map(stableJson).join(",")}]`;
  return `{${Object.entries(value as Record<string, unknown>)
    .sort(([left], [right]) => left.localeCompare(right))
    .map(([key, entry]) => `${JSON.stringify(key)}:${stableJson(entry)}`)
    .join(",")}}`;
}

function parseObject(value: string): Record<string, unknown> {
  const parsed = JSON.parse(value) as unknown;
  return parsed && typeof parsed === "object" && !Array.isArray(parsed)
    ? (parsed as Record<string, unknown>)
    : {};
}

function parseStrings(value: string): string[] {
  const parsed = JSON.parse(value) as unknown;
  return Array.isArray(parsed)
    ? parsed.filter((item): item is string => typeof item === "string")
    : [];
}

function mergeMemoryStateDeltas(
  memories: readonly NarrativeMemory[],
): Record<string, unknown> {
  const values = new Map<string, unknown[]>();
  for (const memory of memories) {
    for (const [key, value] of Object.entries(memory.stateDelta)) {
      const entries = values.get(key) ?? [];
      const fingerprint = stableJson(value);
      if (!entries.some((entry) => stableJson(entry) === fingerprint))
        entries.push(value);
      values.set(key, entries);
    }
  }
  return {
    consolidatedFrom: memories.map((memory) => memory.id),
    ...Object.fromEntries(
      [...values.entries()].map(([key, entries]) => [
        key,
        entries.length === 1 ? entries[0] : entries,
      ]),
    ),
  };
}
