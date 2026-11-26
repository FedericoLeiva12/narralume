import type { delivery as Source } from "../zh/delivery";

export const delivery: typeof Source = {
  ui: {
    assets: "RECURSOS DE PRODUCCIÓN",
    scope: "Alcance",
    pressIndex: "ENTREGA · 05",
  },
  quality: {
    issues: {
      premise: {
        message: "El libro no tiene premisa.",
        suggestion: "Agregar el conflicto central a la intención del autor.",
      },
      promise: {
        message: "No se definió la promesa al lector.",
        suggestion: "Completar y bloquear la intención del autor.",
      },
      chapters: {
        message: "El esquema no tiene capítulos.",
        suggestion: "Crear capítulos o ejecutar la planificación progresiva.",
      },
      manuscript: {
        message: "No hay un manuscrito para entregar.",
        suggestion: "Escribir, importar o aceptar al menos una escena.",
      },
      emptyDocument: {
        message: "«{title}» todavía está vacío.",
        suggestion: "Escribir contenido o archivar el borrador.",
      },
      candidateFacts: {
        message:
          "Hay {candidateFacts} hechos del canon pendientes de decisión.",
        suggestion:
          "Confirmar, aumentar la autoridad o descartar las propuestas en Historia.",
      },
      unresolvedForeshadows: {
        message: "Hay {unresolvedForeshadows} anticipaciones sin resolver.",
        suggestion:
          "Antes de exportar, confirmar que se conservaron abiertas de forma intencional.",
      },
      openComments: {
        message: "Hay {openComments} comentarios abiertos del manuscrito.",
        suggestion:
          "Resolverlos o conservarlos explícitamente para una corrección posterior.",
      },
      style: {
        message: "No hay un perfil de estilo activo.",
        suggestion: "Extraer un perfil de una muestra o crearlo manualmente.",
      },
    },
    gates: {
      "author-promise": {
        label: "Promesa al lector definida",
        message:
          "Definir la experiencia central que el libro promete al lector.",
      },
      "chapter-plan": {
        label: "Estructura de capítulos creada",
        message:
          "Crear al menos un capítulo para verificar la estructura de exportación.",
      },
      "chapter-commitment": {
        label: "Capítulos planificados confirmados",
        message:
          "Confirmados: {committedChapters}/{chapters}. La puntuación no oculta los capítulos sin terminar.",
      },
      "manuscript-present": {
        label: "Manuscrito disponible para comprobar la entrega",
        message:
          "Manuscrito actual: {manuscriptCharacters} caracteres. Se requieren al menos 1.000 para evaluar la entrega.",
      },
      "no-blocking-errors": {
        label: "Sin errores bloqueantes de estructura o manuscrito",
        message: "Resolver primero todas las observaciones bloqueantes.",
      },
    },
  },

  requiredState: {
    seal: "E",
    title: "Entrega",
    description:
      "Seleccionar un libro para revisar su calidad, exportar archivos y guardar versiones recuperables del contenido.",
  },
  pageBand: {
    meta: "Preparación de entrega · {count} formatos de exportación",
  },
  gates: {
    title: "Controles de calidad para la entrega",
    note: "Los controles de calidad solo muestran avisos; nunca impiden descargar. Si aparecen riesgos, revisar primero los elementos señalados.",
    loadError: "Los controles de calidad no están disponibles temporalmente",
    issuesHead: "Notas de revisión · {count}",
  },
  readiness: {
    ready: "Listo para entregar",
    needsAttention: "Se recomienda revisar",
    blocked: "Hay riesgos; se permite exportar",
  },
  metrics: {
    outlineNodes: "Nodos del esquema",
    chapters: "Capítulos",
    committedChapters: "Capítulos confirmados",
    documents: "Documentos",
    versions: "Versiones",
    manuscriptCharacters: "Caracteres del manuscrito",
    entities: "Personajes y elementos",
    facts: "Hechos de la historia",
    candidateFacts: "Hechos pendientes",
    unresolvedForeshadows: "Anticipaciones sin resolver",
    openComments: "Comentarios abiertos",
    activeStyleProfiles: "Estilos activos",
    enabledSkills: "Habilidades de escritura habilitadas",
  },
  issueCategory: {
    structure: "Estructura",
    manuscript: "Manuscrito",
    canon: "Canon",
    continuity: "Continuidad",
    workflow: "Proceso de trabajo",
  },
  issueSeverity: {
    info: "Información",
    warning: "Advertencia",
    error: "Error",
  },
  exports: {
    title: "Formatos de exportación",
    meta: "La descarga comienza al elegir un formato; los controles de calidad nunca bloquean la exportación",
    buttonAria: "Exportar el libro actual como {format}",
    error: "No se pudo completar la exportación",
  },
  snapshots: {
    title: "Versiones recuperables del contenido",
    description:
      "Incluyen los datos de la historia, manuscritos y borradores, anotaciones, portada, revisiones, coescritura e historial del asistente. Al restaurar se verifican las cantidades de cada elemento. Las tareas en curso solo se conservan como historial y no se reanudan en la copia. Para recuperar toda la biblioteca, usar las copias de seguridad del sistema en Configuración.",
    labelField: "Etiqueta de la copia",
    placeholder: "Versión previa a la entrega",
    submit: "Guardar versión recuperable",
    createError: "No se pudo guardar la versión recuperable",
    loadError: "Las versiones recuperables no están disponibles temporalmente",
    empty: "Todavía no hay versiones recuperables del contenido.",
    restoreButton: "Restaurar copia del contenido",
    restored: "Restaurado como proyecto nuevo.",
    openRestored: "Abrir copia restaurada",
  },
  restoreDialog: {
    title: "Restaurar versión recuperable del contenido",
    confirm: "Restaurar copia del contenido",
    body: "La restauración no sobrescribe el libro actual. El servidor crea una copia nueva con todos los datos visibles para el autor y verifica las cantidades de cada elemento exportado y restaurado.",
    error: "No se pudo restaurar el contenido",
  },
  backupCounts: {
    knowledgeRecords: "Registros de conocimiento",
    knowledgeCorrections: "Correcciones de conocimientos",
    outline: "Esquema",
    entities: "Entidades",
    facts: "Hechos",
    documents: "Documentos",
    versions: "Versiones",
    drafts: "Borradores",
    annotations: "Anotaciones",
    cover: "Portada",
    personas: "Perfiles de personajes",
    cocreateSessions: "Coescritura",
    storyTurns: "Turnos",
    reviews: "Revisiones",
    assistantConversations: "Conversaciones",
    assistantMessages: "Mensajes",
    empty: "Proyecto vacío",
  },
  productionTools: {
    heading: "Estilos, habilidades e importaciones",
    tabs: {
      styles: "Estilos",
      skills: "Habilidad de escritura",
      agentSkills: "Habilidad del agente",
      imports: "Administrar importaciones",
    },
    styles: {
      loading: "Cargando estilos…",
      loadError: "La lista de estilos no está disponible temporalmente",
      retired: "Archivado",
      newStyle: "＋ Nuevo estilo",
      hideRetired: "Ocultar archivados",
      showRetired: "Mostrar archivados",
      archive: "Archivar estilo",
      restore: "Restaurar estilo",
      archiveDialog: {
        confirm: "Archivar",
        body: "Al archivar, el estilo deja de usarse en nuevas generaciones. Los manuscritos y el historial se conservan; el estilo se puede restaurar en cualquier momento.",
      },
      form: {
        editTitle: "Editar estilo",
        createTitle: "Crear estilo",
        name: "Nombre",
        description: "Descripción",
        rules: "Reglas que se deben seguir (una por línea)",
        negativeRules: "Reglas que se deben evitar (una por línea)",
        examples: "Ejemplos (separados por ---)",
        saveError: "No se pudo guardar el estilo",
        submit: "Guardar estilo",
      },
      extract: {
        label: "Extraer estilo de un texto",
        placeholder:
          "Pegar un pasaje propio o de referencia de al menos 200 caracteres…",
        hint: "Pegar una muestra para que la IA prepare un perfil de estilo. Revisarlo y habilitarlo manualmente. Las plantillas de prompts definen la técnica general; el perfil define la voz de este libro.",
        tooShort:
          "La muestra es demasiado breve ({count} caracteres); se necesitan al menos 200 para extraer reglas de escritura estables.",
        submit: "Extraer perfil de estilo",
        running: "Extrayendo…",
        runningNote:
          "La extracción se ejecuta en segundo plano; al terminar se seleccionará el perfil propuesto",
        viewRun: "Ver tarea",
        failed:
          "La extracción no terminó; consultar los detalles de la tarea y reintentar.",
        error: "No se pudo iniciar la extracción",
      },
    },
    skills: {
      loading: "Cargando habilidades de escritura…",
      loadError:
        "La lista de habilidades de escritura no está disponible temporalmente",
      newSkill: "＋ Nueva habilidad",
      importPackage: "Importar .skill.zip",
      validate: "Validar",
      exportPackage: "Exportar paquete",
      deleteSkill: "Eliminar habilidad",
      deleteDialog: {
        title: "Eliminar habilidad de escritura",
        body: "También se eliminan los materiales de referencia del paquete. Solo afecta a futuras generaciones; no reescribe los manuscritos terminados.",
      },
      form: {
        editTitle: "Editar habilidad de escritura",
        createTitle: "Crear habilidad de escritura",
        name: "Nombre",
        description: "Descripción",
        instructions: "Instrucciones",
        priority: "Prioridad",
        error: "No se pudo completar la operación de la habilidad de escritura",
        submit: "Guardar habilidad",
      },
    },
    imports: {
      dropLabel: "Subir manuscritos existentes al proyecto actual",
      processing: "Procesando {progress}%",
      supportNote:
        "Se admiten Markdown, texto, DOCX, HTML, EPUB y paquetes del libro",
      historyLabel: "Importaciones anteriores",
      historyAria: "Seleccionar un lote de importación",
      loadError: "Los lotes de importación no están disponibles temporalmente",
      operationError: "No se pudo completar la importación",
      restoring: "Recuperando lote de importación…",
      detailError: "Los detalles del lote no están disponibles temporalmente",
      analyze: "Analizar con IA",
      apply: "Aplicar {count} elementos",
      discard: "Descartar lote",
      refresh: "Actualizar desde el servidor",
      viewRun: "Ver tarea de análisis",
      applied: "Importación aplicada.",
      openTarget: "Abrir proyecto de destino",
      empty: "Todavía no hay lotes de importación.",
    },
    agentSkills: {
      loading: "Cargando habilidades del agente…",
      loadError:
        "La lista de habilidades del agente no está disponible temporalmente",
      hint: "Una habilidad importada solo define cuándo se usa, sus instrucciones y las capacidades permitidas de lectura o propuesta. Incorporar cambios al manuscrito y al canon sigue requiriendo la confirmación prevista por el sistema. El paquete es un ZIP con agent-skill.json e INSTRUCTIONS.md.",
      importPackage: "Importar paquete de habilidad del agente",
      error: "No se pudo completar la operación de la habilidad del agente",
      empty: "Todavía no se importaron habilidades del agente.",
      deleteDialog: {
        title: "Eliminar habilidad del agente «{name}»",
        body: "Al eliminarla dejará de aparecer en las sesiones del asistente. Esta acción no se puede deshacer.",
      },
    },
  },
};
