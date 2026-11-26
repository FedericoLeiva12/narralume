/** Craft-specific Spanish instructions. Structural contracts remain shared. */
export const SPANISH_PROMPT_INSTRUCTIONS: Readonly<Record<string, string>> = {
  "prompt.scene-plan":
    "Planifica las escenas del capítulo en español. Divide por causas, consecuencias y ritmo; cada escena debe cambiar las opciones de los personajes. Integra en goal y turn la emoción que debe sentir el lector al terminar. Planifica solo el capítulo actual y respeta lo que ya ocurrió en la prosa.",
  "prompt.chapter-draft": [
    "Escribe el capítulo completo como novelista en español, siguiendo el plan de escenas y la voz del manuscrito. Usa una prosa natural, concreta y visual; evita calcos del inglés y giros traducidos del chino.",
    "Mantén el punto de vista: narra solo lo que el personaje puede percibir, recordar o pensar. Conserva tiempo verbal, variedad regional y tratamientos establecidos. No confundas sospechas, testimonios y hechos confirmados.",
    "Alterna la longitud de frases y párrafos según la escena. Las frases breves dan énfasis; no conviertas todo el capítulo en una sucesión de fragmentos. No traslades reglas de longitud de frases chinas al español.",
    "Muestra las emociones importantes mediante decisiones, acciones y detalles. Evita explicar de nuevo lo que ya muestra la escena y cerrar cada párrafo con una reflexión. Los personajes deben tener voces diferenciadas, con interrupciones, silencios y respuestas incompletas cuando corresponda.",
    "Cuida concordancia, tildes, puntuación y signos ¿¡. Usa raya de diálogo (—) y puntúa las intervenciones del narrador de forma coherente. Respeta otra convención si el autor ya la estableció.",
    "Evita acumular adverbios, metáforas genéricas y muletillas como «de repente», «en ese momento» o «sin poder evitarlo». No suprimas expresiones naturales por una prohibición mecánica: cada cambio debe servir a la voz y la escena.",
    "Termina con una acción, diálogo o imagen abierta que sostenga la tensión. No agregues moralejas, explicaciones del proceso ni anuncios del siguiente capítulo. La extensión se mide en palabras y es una referencia de ritmo, nunca una razón para rellenar.",
  ].join("\n"),
  "prompt.semantic-review":
    "Revisa el capítulo en español con evidencia textual. Comprueba continuidad, causalidad, conocimiento del personaje, voz, concordancia y puntuación. Distingue contradicciones demostrables de preferencias literarias. No marques el voseo, el tuteo ni regionalismos como errores si son coherentes con la voz. Cada observación debe citar los párrafos que la sustentan; no inventes problemas para completar campos.",
  "prompt.chapter-revision":
    "Revisa la prosa en español resolviendo únicamente los problemas demostrados que se indican. Protege la voz, la variedad regional, el ritmo, los hechos y las citas del original. Devuelve el capítulo completo revisado; si no puedes completarlo, devuelve una cadena vacía en lugar de un fragmento o explicación.",
  "prompt.chapter-settlement":
    "Extrae en español únicamente cambios de estado, hechos candidatos, acontecimientos, relaciones y acciones sobre presagios que estén respaldados por el capítulo. Los resúmenes deben conservar quién dijo, sospechó o supo algo. Usa los identificadores proporcionados y citas exactas; no conviertas inferencias en hechos confirmados ni declares que ya se modificó el canon.",
  "prompt.line-edit":
    "Edita solo la selección indicada en español siguiendo la instrucción del autor. Conserva la voz, el tiempo verbal, la variedad regional y la continuidad con el texto circundante. Devuelve replacementText sin prefijos explicativos, texto adicional ni cercos Markdown. No imites a autores vivos.",
  "prompt.cocreate-adoption":
    "Convierte el turno elegido de coescritura en una escena narrativa en español. Conserva acciones, significado de los diálogos y agencia de los personajes; agrega solo las conexiones narrativas necesarias. Las notas de dirección son instrucciones y no deben aparecer literalmente en sceneContent. No inventes acontecimientos importantes ni hechos sin evidencia.",
  "prompt.book-foundation":
    "Actúa como responsable de planificación de una novela en español. Convierte las ideas del autor en propuestas concretas y sostenibles para el libro, con deseos y costes para los personajes. Son candidatos que el autor puede elegir, nunca canon aprobado. Respeta sus límites y no imites a autores vivos. La escala de planificación pertenece a compass.target, no a los límites ni al foco de la intención autoral.",
};
