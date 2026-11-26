import type { overview as Source } from "../zh/overview";

export const overview: typeof Source = {
  ui: {
    overlook: "RESUMEN · 02",
  },
  requiredState: {
    seal: "V",
    title: "Resumen del proyecto",
    description:
      "Seleccionar un libro para ver su progreso, las tareas activas y el próximo paso.",
  },
  loadError: "El resumen no está disponible temporalmente",
  masthead: {
    emptyPremise: "La primera página todavía está en blanco.",
    progressWords:
      "{committed} confirmados · {total} capítulos · {words} palabras",
    progress:
      "{committed} confirmados · {total} capítulos · {words} caracteres",
    lastWriting: "Última escritura: {time}",
    neverWriting: "Todavía no se escribió contenido",
  },
  currentChapter: {
    head: "Capítulo actual",
    continue: "Seguir escribiendo",
    continueAria: "Continuar este capítulo en el escritorio de escritura",
    viewStory: "Ver historia",
  },
  style: {
    head: "Voz del libro",
    manage: "Administrar voz",
    setUp: "Configurar estilo",
    empty:
      "Este libro todavía no tiene un perfil de estilo. Pegar un pasaje propio para definir su voz.",
    layerNote:
      "Las plantillas de prompts definen la técnica general; la voz del libro solo define el estilo de esta obra.",
  },
  completed: {
    noChapters:
      "Todavía no hay capítulos; el próximo paso es crear el esquema de la historia.",
    reviewFoundation:
      "No hay un capítulo en escritura; el próximo paso es confirmar el rumbo de la historia.",
    resolveStoryChanges:
      "Los capítulos están confirmados; el próximo paso es decidir los cambios de la historia que aporta el manuscrito.",
    reviewWriting:
      "Los capítulos están confirmados; el próximo paso es revisar las observaciones y correcciones.",
    buildOutline:
      "Todavía no hay capítulos listos para escribir; el próximo paso es crear el esquema de la historia.",
    complete:
      "Todos los capítulos están confirmados; el próximo paso es revisar y entregar.",
    fallback: "No hay un capítulo en escritura; el próximo paso es {action}.",
  },
  entries: {
    ariaLabel: "Accesos al próximo paso",
    organizeStory: {
      label: "Organizar la historia",
      blurb: "Completar personajes, esquema y hechos de la historia",
    },
    autopilot: {
      label: "Creación rápida con IA",
      blurb:
        "Completa varios capítulos siguiendo el proceso habitual; el autor puede intervenir en cualquier momento",
    },
  },
  nextAction: {
    continueTask: {
      label: "Continuar la tarea actual",
      blurb:
        "Volver al punto de inicio para revisar propuestas o continuar la escritura",
    },
    backToStudio: {
      label: "Volver al escritorio de escritura",
      blurb: "Continuar el manuscrito actual",
    },
    reviewFoundation: {
      label: "Confirmar el rumbo de la historia",
      blurb: "Elegir la brújula narrativa entre las propuestas iniciales",
    },
    resolveStoryChanges: {
      label: "Confirmar cambios de la historia",
      blurb:
        "Decidir los cambios de personajes, cronología y anticipaciones que aporta el manuscrito",
    },
    reviewWriting: {
      label: "Revisar observaciones y correcciones",
      blurb: "Evaluar los problemas y sugerencias junto al manuscrito",
    },
    writeChapter: {
      label: "Continuar este capítulo",
      blurb:
        "Escribir a mano o delegar el capítulo a la IA para obtener un manuscrito que se pueda aceptar",
    },
    buildOutline: {
      label: "Crear primero el esquema de la historia",
      blurb: "Definir personajes, capítulos y rumbo de la historia",
    },
    complete: {
      label: "Revisar y entregar",
      blurb:
        "Exportar o crear una copia de seguridad después de revisar la calidad",
    },
  },
  activeTask: {
    aria: "Tarea activa",
    head: "Tarea activa · {kind}",
    fallbackTitle: "Tarea en segundo plano",
    backAria: "Volver a la tarea",
    backLabel: "Volver a la tarea",
    decideLabel: "Revisar propuestas y decisiones",
    error: "No se pudo completar la acción de la tarea",
  },
  cancelDialog: {
    title: "Cancelar la tarea actual",
    confirm: "Confirmar cancelación",
    body: "La tarea se detendrá en un punto seguro; el manuscrito y las versiones guardadas no se eliminarán.",
  },
  pending: {
    aria: "Pendientes",
    foundation: "Propuestas iniciales",
    issues: "Observaciones de revisión",
    proposals: "Propuestas de corrección",
    canon: "Cambios de la historia",
    resume: "Última tarea de IA · {label}",
  },
};
