import type { runs as Source } from "../zh/runs";

export const runs: typeof Source = {
  ui: {
    issue: "REGISTRO N.º",
    run: "TAREA",
    ledgerIndex: "TAREAS · L1",
  },
  title: "Centro de tareas",
  volumeMeta: "{runs} tareas / {issues} registros",
  issueArchiveLabel: "Archivo de registros",
  catalog: {
    title: "Catálogo de volúmenes",
    count: "{count} registros",
  },
  emptyGuide:
    "Todavía no hay tareas; generar un capítulo desde el esquema de la historia.",
  issueTitle: "Registro {issue} · {count} tareas",
  currentIssueLabel: "Registro actual",
  emptyArchive: "Todavía no hay archivos",
  volumePrefix: "Este volumen · {issue}",
  sheetCount: "{count} elementos",
  sheetMeta:
    "Completadas: {completed} · Fallidas: {failed} · Pendientes de reintento: {retry} · En curso: {running}",
  revisionCycles: "{count} ciclos de corrección",
  retryIncluded: "Incluye reintentos automáticos",
  modelCallsCount: "{count} llamadas al modelo",
  modelCallsWithId: "{count} llamadas al modelo · {id}",
  selectHint:
    "Seleccionar una tarea para ver el texto guardado, la política, las referencias de contexto, las configuraciones del modelo y las llamadas realizadas.",
  actionSubmitted:
    "Acción enviada; se están actualizando los detalles desde el servidor.",
  detailLabel: "Detalles de la tarea {id}",
  handleCanonChange: "Resolver cambios de la historia",
  backToAutopilot: "Volver a la tarea de creación rápida",
  flowProgress: "Pasos {done}/{total}",
  inputTokens: "Entrada: {count} tokens",
  outputTokens: "Salida: {count} tokens",
  wallTime: "Tiempo del modelo: {seconds}s",
  attempt: "Intento {attempt}/{max}",
  blocks: {
    streams: "Flujos de texto",
    noStreams: "Todavía no hay flujos de texto.",
    liveIncrement: "Texto recibido en vivo; todavía sin guardar",
    steps: "Pasos y errores",
    events: "Eventos, puntos de control y revisiones",
    policy: "Política de ejecución efectiva",
    receipts: "Registros de contexto: {count}",
    snapshots: "Configuraciones de modelos: {count}",
    calls: "Registro de llamadas: {count}",
    noCalls: "Todavía no hay llamadas.",
    callMetrics:
      "Primer token: {ttft}ms · Total: {duration}ms · Tokens: {tokens}",
  },
  confirmCancel: {
    title: "Cancelar tarea",
    confirm: "Confirmar cancelación",
    body: "Cancelar detendrá los pasos pendientes; el texto parcial guardado seguirá disponible en los detalles para recuperarlo.",
  },
  revision: {
    ariaLabel: "Instrucción de corrección",
    placeholder:
      "Instrucción para el modelo de corrección; dejar en blanco para usar la predeterminada.",
    defaultInstruction:
      "Revisar y mejorar esta versión del texto conservando sus puntos fuertes.",
  },
  stream: {
    attemptOnly: "Intento {attempt}",
    continue: "Continuar",
    discard: "Descartar",
    tooShortTitle:
      "Menos de {count} caracteres; no se puede continuar ni aceptar",
    tooShortWarning:
      "El texto parcial tiene menos de {count} caracteres; solo se puede descartar o regenerar.",
  },
  missing: {
    seal: "T",
    description:
      "Seleccionar un proyecto para consultar el proceso, los resultados, el uso de modelos y los motivos de error de cada tarea de IA.",
  },
  error: {
    loadList: "El historial de tareas no está disponible temporalmente",
    loadDetail: "Los detalles de la tarea no están disponibles temporalmente",
    action: "No se pudo completar la operación de la tarea",
  },
};
