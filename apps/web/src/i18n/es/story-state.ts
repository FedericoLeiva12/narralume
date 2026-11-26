import type { storyState as Source } from "../zh/story-state";

export const storyState: typeof Source = {
  title: "Estado del capítulo",
  hint: "Consultar los registros hasta el final de este capítulo, incluidas sus escenas, en el orden del manuscrito. Los registros ayudan a revisar la historia; no verifican la prosa línea por línea.",
  chapter: "Hasta el capítulo",
  audience: "Perspectiva del conocimiento",
  author: "Vista del autor",
  reader: "Lector",
  character: "Personaje · {name}",
  retired: "Retirado del reparto",
  position: "Hasta el final de «{title}»",
  noChapters:
    "Agregar un capítulo para consultar el estado de la historia por capítulo.",
  unavailableChapter: "El capítulo seleccionado no está disponible",
  unavailableCharacter: "El personaje seleccionado no está disponible",
  loadError: "No se pudo cargar el estado del capítulo",
  openChapterState: "Ver estado del capítulo",
  knowledge: "Registros de conocimiento",
  knowledgeOf: "Conocimientos de {name}",
  knowledgeHint:
    "Cada afirmación muestra la última creencia registrada hasta este capítulo. Un cambio en un hecho no implica que un personaje se haya enterado. Las creencias, sospechas y creencias falsas no establecen la verdad.",
  noKnowledge:
    "No hay conocimientos relevantes registrados hasta este capítulo. Esto no demuestra que el personaje o el lector desconozcan la información.",
  beliefs: {
    known: "Conocido",
    believed: "Creído",
    suspected: "Sospechado",
    false_belief: "Creencia falsa",
  },
  falseBeliefHint:
    "Es una creencia equivocada de esta persona o del lector, no un hecho establecido.",
  learnedAt: "Registrado como aprendido en:",
  recordedAt: "Registrado en:",
  relationships: "Relaciones registradas",
  relationshipsHint:
    "Relaciones activas registradas por el autor, reconstruidas hasta este capítulo. La vista de personaje muestra sus relaciones; no demuestra que ninguno de los participantes las conozca.",
  noRelationships:
    "No hay relaciones activas relevantes registradas hasta este capítulo.",
  intensity: "Intensidad: {value}",
  editRelationships: "Administrar relaciones",
  foreshadows: "Planes y evidencias de anticipaciones",
  foreshadowsHint:
    "El estado del plan refleja la configuración actual del autor, no su estado histórico en este capítulo. La evidencia se limita a los nodos hasta este capítulo; los planes futuros no son eventos pasados.",
  noForeshadows: "No hay anticipaciones registradas.",
  currentPlan: "Estado actual del plan:",
  evidence: "Evidencia del indicio hasta este capítulo:",
  noEvidence: "Sin registrar",
  resolution: "Evidencia de resolución hasta este capítulo:",
  noResolution: "Sin registrar",
  editForeshadows: "Administrar anticipaciones",
  authorPlansHidden:
    "Los planes de anticipaciones solo aparecen en la vista del autor y no se consideran conocimientos del lector ni de los personajes.",
  reference: "Ver registros accesibles · {facts} hechos / {events} eventos",
  referenceHint:
    "Registros filtrados por visibilidad y límite de capítulo. Los registros sin un nodo vinculado se consideran datos globales. Los conocimientos explícitos del lector y los personajes aparecen arriba.",
  facts: "Hechos accesibles",
  noFacts: "No hay otros hechos accesibles.",
  editFacts: "Administrar hechos",
  validFrom: "Vigente desde:",
  events: "Eventos accesibles",
  noEvents: "No hay eventos accesibles.",
  editEvents: "Administrar eventos",
  noNode: "Sin nodo vinculado",
  unavailableEvidence: "El nodo vinculado no está disponible",
};
