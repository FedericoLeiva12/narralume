import type { knowledge as Source } from "../zh/knowledge";

export const knowledge: typeof Source = {
  manage: "Registrar y corregir conocimientos",
  title: "Administrar conocimientos como autor",
  hint: "Esta vista incluye todos los registros del libro, capítulos futuros e historial de correcciones, sin depender de la perspectiva anterior. Los registros orientan la consulta por capítulo y la generación futura; no modifican la prosa ni los hechos.",
  add: "Registrar cambio de conocimiento",
  addHint:
    "Registrar dónde el lector o un personaje conoce, cree o sospecha una afirmación existente. Los cambios posteriores se registran por separado; agregar un registro anterior no borra los conocimientos posteriores.",
  correct: "Corregir registro",
  correctHint:
    "Corregir un error de registro para los capítulos afectados. El original y el motivo quedan en el historial. Para cambiar quién sabe algo o qué afirmación conoce, retirar este registro y crear uno nuevo.",
  withdraw: "Retirar registro",
  withdrawHint:
    "Retirar una entrada incorrecta puede volver a mostrar conocimientos anteriores válidos. Esto no representa un olvido dentro de la historia ni retira hechos o prosa.",
  knower: "Quién lo sabe",
  claim: "Afirmación conocida",
  chooseClaim: "Seleccionar un hecho o evento existente",
  facts: "Hechos (incluidas las versiones anteriores)",
  events: "Eventos",
  belief: "Estado de creencia",
  node: "Nodo con evidencia del aprendizaje",
  nodeHint:
    "Elegir un capítulo confirmado o una de sus escenas. Los planes sin confirmar no son evidencia de eventos ocurridos.",
  chooseNode: "Seleccionar un capítulo o escena confirmados",
  noNodes:
    "No hay capítulos confirmados. Confirmar primero el capítulo correspondiente.",
  reason: "Motivo de corrección o retiro",
  save: "Guardar registro de conocimiento",
  saved:
    "Conocimiento guardado. La consulta por capítulo y la generación futura usarán los registros actualizados.",
  saveError: "No se pudo guardar el conocimiento",
  loadError: "No se pudieron cargar los registros de conocimiento",
  reload: "Descartar cambios y volver a cargar",
  conflictHint:
    "La entrada se conservó. Copiar lo que se desee guardar y luego volver a cargar para revisar los cambios ajenos.",
  history: "Registros del libro e historial de correcciones",
  allKnowers: "Todos los sujetos",
  filter: "Filtrar por quién lo sabe",
  empty: "No hay registros que coincidan con el filtro.",
  active: "Registro válido",
  corrected: "Corregido",
  withdrawn: "Retirado",
  unavailable: "Afirmación retirada o no disponible",
  manual: "Registro manual",
  automatic: "Registrado durante la creación",
  recorded: "Registrado: {time}",
  revised: "Corregido: {time}",
  replacement: "Corregido a: {belief} · {node}",
};
