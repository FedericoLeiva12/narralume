import type { settings as Source } from "../zh/settings";

export const settings: typeof Source = {
  ui: {
    prompts: "PROMPTS",
    language: "IDIOMA",
    generation: "GENERACIÓN",
    channels: "PROVEEDORES",
    channel: "PROVEEDOR",
    model: "Modelo",
    advanced: "AVANZADO",
    driver: "MOTOR",
    disaster: "RECUPERACIÓN",
    baseUrl: "URL base",
    anthropicVersion: "Versión de Anthropic",
    settingsIndex: "CONFIGURACIÓN · S1",
  },
  uiLanguage: {
    label: "Idioma de la interfaz",
    hint: "Solo cambia el idioma de la interfaz; no modifica el contenido del proyecto ni los prompts del modelo.",
  },
  title: "Configuración",
  backToProject: "Volver al proyecto",
  band: {
    counts: "{providers} proveedores · {models} modelos · {status}",
    defaultSet: "modelo predeterminado configurado",
    defaultUnset: "modelo predeterminado sin configurar",
  },
  notices: {
    providerSaved:
      "Proveedor guardado; se volverá a cargar desde el servidor al actualizar.",
    modelSaved: "Configuración del modelo guardada.",
    assignmentSaved: "Asignación guardada.",
    assignmentRemoved: "Asignación eliminada.",
    recordDeleted: "Registro eliminado.",
  },
  generation: {
    label: "Modelo de generación predeterminado y herencia de funciones",
    hint: "Elegir un modelo predeterminado para escritura, planificación y revisión. El modelo de embeddings se configura por separado.",
    loadError:
      "La configuración del modelo predeterminado no está disponible temporalmente",
    advancedSummary:
      "Asignaciones avanzadas · usar otro modelo para planificación o revisión",
    advancedHint:
      "Normalmente no hace falta configurar esta sección. Asignar otro modelo solo cuando sea necesario; al quitar la asignación se vuelve a usar el modelo predeterminado.",
  },
  roles: {
    writing: {
      name: "Modelo de generación predeterminado",
      note: "Modelo compartido para escritura, planificación y revisión. Si no se asignan modelos propios a planificación y revisión, usan este. Sin él, la escritura con IA no está disponible; la escritura manual sigue funcionando.",
    },
    planning: {
      name: "Modelo de planificación (opcional)",
      note: "Usa el modelo predeterminado si no hay una asignación propia; asignar otro modelo cambia el proceso de planificación.",
    },
    review: {
      name: "Modelo de revisión (opcional)",
      note: "Usa el modelo predeterminado si no hay una asignación propia; asignar otro modelo cambia el proceso de revisión.",
    },
    embedding: {
      name: "Modelo de embeddings",
      note: "Se usa para recuperar información y preparar el contexto; no hereda otro modelo. Si no se configura, se mostrará un aviso de funcionalidad reducida.",
    },
    rerank: {
      name: "Reordenación de resultados",
      note: "",
    },
  },
  roleCard: {
    statusAssigned: "Asignado",
    statusInherited: "Usando el predeterminado",
    statusPending: "Sin asignar",
    staleConfig: "La configuración dejó de ser válida",
    inheritFrom: "Usando el modelo de generación predeterminado {name}",
    notConnected: "Sin conexión",
    unassign: "Quitar",
    unassignOverride: "Quitar asignación y usar el predeterminado",
    emptyCandidates: "No hay modelos habilitados para esta función.",
    assignError: "No se pudo completar la asignación",
  },
  state: {
    enabled: "Habilitado",
    disabled: "Deshabilitado",
  },
  channels: {
    label: "Administrar proveedores y modelos",
    summaryHint:
      "Agregar proveedores, configurar claves, comprobar conexiones y mantener las especificaciones de modelos",
    counts: "{providers} proveedores · {models} modelos",
    note: "No hace falta abrir esta sección para la escritura habitual. Con el motor local del navegador, la clave solo se guarda en la base OPFS de este navegador y las solicitudes van directamente a la URL base indicada, sin pasar por el relay integrado. El servicio debe permitir solicitudes desde el navegador mediante CORS.",
    providersLabel: "Proveedores de modelos",
    add: "Nuevo",
    providersLoadError:
      "Los servicios de modelos no están disponibles temporalmente",
    emptyProviders: "Todavía no hay proveedores; registrar uno primero.",
    modelCount: "{count} modelos",
    editProviderAria: "Editar proveedor de modelos {name}",
    deleteProviderAria: "Eliminar proveedor de modelos {name}",
    modelsLabel: "Modelos",
    modelsTitle: "Modelos de {name}",
    modelsTitleEmpty: "Elegir primero un proveedor",
    emptyPickProvider: "Elegir un proveedor a la izquierda.",
    modelsLoadError: "La lista de modelos no está disponible temporalmente",
    emptyModels:
      "Todavía no hay modelos; registrar primero un modelo del proveedor. Dejar vacíos los límites de contexto y salida si se desconocen.",
  },
  provider: {
    formTitleEdit: "Editar proveedor de modelos",
    formTitleNew: "Nuevo proveedor de modelos",
    nameLabel: "Nombre del proveedor",
    protocolLabel: "Protocolo",
    endpointLabel: "Endpoint (opcional)",
    credentialLabelEdit: "Clave (dejar vacía para conservar la actual)",
    credentialLabelNew: "Clave o env:NAME",
    credentialRequired:
      "Un proveedor nuevo requiere una clave o una referencia env:NAME.",
    saveErrorTitle: "No se pudo guardar el proveedor",
  },
  model: {
    cardAria: "Modelo {id}",
    context: "Contexto",
    output: "Salida",
    metadataStale: "Revisar especificación",
    limitsMissing:
      "Los límites todavía no están confirmados; el modelo se puede usar y las tareas aplicarán un presupuesto conservador.",
    probe: "Comprobar",
    probing: "Comprobando…",
    probeErrorTitle: "Falló la comprobación",
    probeReportTitle: "Resultados de la comprobación",
    formTitleEdit: "Editar modelo",
    formTitleNew: "Nuevo modelo",
    modelIdLabel: "Nombre del modelo en el proveedor",
    taskTypeLabel: "Tipo de modelo",
    taskTypeHint:
      "Los modelos generativos pueden escribir, planificar y revisar; este campo solo indica su uso principal.",
    contextLabel: "Límite de contexto",
    outputLabel: "Límite de salida",
    limitPlaceholder: "Dejar vacío si se desconoce",
    saveErrorTitle: "No se pudo guardar el modelo",
  },
  tools: {
    label: "Herramientas avanzadas",
    hintTrial:
      "Historial de tareas, laboratorio narrativo y recursos de producción: estilos, habilidades de escritura e importaciones.",
    hintFull:
      "Historial de tareas, laboratorio narrativo, recursos de producción y copias de seguridad del sistema.",
    projectsLoadError: "La lista de proyectos no está disponible temporalmente",
    runsLink: "Centro de tareas · {title}",
    labLink: "Laboratorio narrativo · {title}",
    emptyProjects:
      "Todavía no hay proyectos; los accesos a las herramientas avanzadas aparecerán al crear uno.",
    assetProjectLabel: "Proyecto de los recursos de producción",
  },
  driver: {
    label: "Motor de ejecución",
    note: "Actual: {mode}. Los cambios se aplican al recargar la página; al quitar la selección se restaura la detección automática.",
    modeLocal: "Motor local (datos en el OPFS de este navegador)",
    modeServer: "Servicio local (API de Node)",
    modeProbing: "Detectando",
    optionAuto: "Detectar automáticamente (predeterminado)",
    optionServer: "Servicio local (API de Node)",
    optionLocal: "Motor local del navegador",
    downloadTitleLocal:
      "Exportar el archivo SQLite completo de la biblioteca del navegador, incluidos proyectos, manuscritos e historial de tareas",
    downloadTitleOther:
      "Solo disponible con el motor local del navegador; con el servicio local, usar las copias de seguridad del sistema de abajo",
    downloading: "Exportando…",
    downloadAction: "Descargar mi biblioteca (.sqlite)",
    exportErrorTitle: "No se pudo exportar la biblioteca",
    effectiveLabel: "En uso: {mode}",
    sourceManual: " (selección manual)",
    sourceAuto: " (detección automática)",
    opfsNote:
      "Los datos solo se guardan en el OPFS de este navegador. Borrar los datos del sitio los elimina; exportar el archivo .sqlite antes de guardar obras reales.",
    persistenceState: "Almacenamiento persistente: {state}",
    persistenceGranted: "Concedido",
    persistenceDenied: "No concedido (el navegador podría liberar el espacio)",
    persistenceReading: "Leyendo…",
    storageUsage: " · En uso: {usage} / cuota estimada: {quota}",
    lastExport: " · Última exportación: {date}",
    noExport: " · Todavía no se exportó una copia de seguridad",
    persistGrantedAction: "Almacenamiento persistente concedido",
    persistRequestAction: "Solicitar almacenamiento persistente",
  },
  backups: {
    label: "Copias de seguridad del sistema",
    createLabel: "Copia programada {date}",
    createAria: "Crear copia de seguridad de toda la biblioteca",
    createAction: "Crear copia ahora",
    loadError:
      "La lista de copias de seguridad no está disponible temporalmente",
    empty:
      "Todavía no hay copias. Crear la primera para preservar la biblioteca.",
    meta: "{size} · {pages} páginas · {projects} proyectos · {date}",
    previewAria: "Comprobar integridad de la copia {label}",
    previewAction: "Vista previa",
    restoreResult: "Biblioteca restaurada en {path}; hash {hash}",
    restoreTitle: "Restaurar copia de recuperación de toda la biblioteca",
    restoreConfirm: "Restaurar en el directorio de destino",
    verifyHash: "Suma de verificación: {hash}",
    restoreInfo:
      "Integridad: {check}; infracciones de claves foráneas: {violations}; proyectos: {projects}. La base actual no se sobrescribe. El directorio de destino debe ser distinto del actual; sobrescribir está deshabilitado de forma predeterminada.",
    directoryLabel: "Directorio de destino del servidor",
    directoryWarning: "Indicar un directorio de destino antes de confirmar.",
    restoreErrorTitle: "No se pudo restaurar la biblioteca",
    previewTitle: "Comprobación de copia · {id}",
    closeAria: "Cerrar comprobación de copia",
    closeAction: "Cerrar",
    labelLabel: "Etiqueta",
    hashLabel: "Hash",
    archiveLabel: "Archivado",
    archiveInfo: "{time} · {size} · {pages} páginas",
    hashCheckLabel: "Verificación de hash",
    hashOk: "Coincide",
    hashBad: "No coincide",
    integrityLabel: "Integridad",
    violationsLabel: "Infracciones de claves foráneas",
    countsLabel: "Cantidades",
    countsValue:
      "Proyectos: {projects} · Documentos: {documents} · Versiones: {versions} · Canon: {canon} · Tareas: {runs}",
    restoreAction: "Restaurar en un directorio nuevo",
  },
  confirm: {
    unassignTitle: "Quitar asignación de función",
    deleteTitle: "Eliminar registro de configuración",
    unassignAction: "Quitar",
    errorTitle: "No se pudo completar la operación",
    unassignWriting:
      "Quitar la asignación de {role} deshabilita el proceso de IA; la escritura manual sigue disponible.",
    unassignOther:
      "Quitar la asignación de {role} hará que vuelva a usar el modelo de generación predeterminado.",
    deleteProvider:
      "Se eliminará el proveedor «{name}». Si hay modelos, asignaciones o restricciones del entorno que lo referencien, el servidor rechazará la acción e indicará cómo continuar.",
    deleteModel:
      "Se eliminará el modelo «{name}». Si alguna función o historial de tareas lo referencia, el servidor rechazará la acción e indicará cómo continuar.",
  },
  prompts: {
    label: "Plantillas de prompts",
    hint: "Instrucciones oficiales para los pasos de generación. Los cambios se aplican a las generaciones siguientes; se pueden restaurar los valores oficiales en cualquier momento. El sistema siempre aplica las reglas estructurales, como el canon bloqueado y el formato de salida, aunque se editen las instrucciones.",
    loadError: "Las plantillas de prompts no están disponibles temporalmente",
    modified: "Modificado",
    officialDefault: "Valor oficial",
    invariantLabel: "El sistema siempre agrega estas reglas estructurales:",
    zhLabel: "Instrucciones en chino (para libros zh-CN)",
    enLabel: "Instrucciones en inglés (para libros en)",
    saveAction: "Guardar cambios",
    saveErrorTitle: "No se pudo guardar",
    restoreAction: "Restaurar valor oficial",
    items: {
      chapterDraft: {
        name: "Prosa del capítulo",
        description:
          "Genera la prosa del capítulo a partir del contexto preparado y el plan de escenas.",
      },
      chapterRevision: {
        name: "Corrección del capítulo",
        description:
          "Aplica las correcciones mínimas necesarias a los problemas con evidencia.",
      },
      lineEdit: {
        name: "Editor de selección",
        description:
          "Reescribe el texto seleccionado según la instrucción del autor.",
      },
      cocreateAdoption: {
        name: "Incorporación de coescritura",
        description:
          "Convierte un turno de coescritura elegido en prosa de una escena de novela.",
      },
      bookFoundation: {
        name: "Planificación inicial del libro",
        description:
          "Organiza las ideas del autor en propuestas iniciales para elegir.",
      },
    },
  },
  modelNames: {
    unknownModel: "Modelo desconocido",
    unknownChannel: "Proveedor desconocido",
  },
};
