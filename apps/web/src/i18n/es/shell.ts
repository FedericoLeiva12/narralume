import type { shell as Source } from "../zh/shell";

export const shell: typeof Source = {
  nav: {
    shelf: "Biblioteca",
    shelfBlurb: "Organizar, buscar y crear libros",
    overview: "Resumen",
    overviewBlurb: "Progreso actual, tareas activas y próximos pasos",
    bible: "Historia",
    bibleBlurb: "Intención, personajes, esquema y hechos de la historia",
    studio: "Escritura",
    studioBlurb: "Manuscrito, versiones, borradores y revisión",
    delivery: "Entrega",
    deliveryBlurb: "Controles de calidad, exportación y copias de seguridad",
    autopilot: "Creación rápida con IA",
    autopilotBlurb:
      "Completa varios capítulos siguiendo el proceso habitual; el autor puede intervenir en cualquier momento",
    runs: "Tareas",
    runsBlurb: "Archivo del proceso de cada tarea",
    lab: "Laboratorio narrativo",
    labBlurb:
      "Previsión de la trama, memoria de la historia y simulación de cambios",
    settings: "Configuración",
    settingsBlurb:
      "Modelo de generación predeterminado y asignación de funciones y proveedores",
    goTo: "Ir a {label}",
    aria: "Navegación principal",
  },
  groups: {
    quick: "Crear con IA",
    advanced: "Herramientas avanzadas",
  },
  status: {
    connecting: "Conectando con el motor local",
    online: "Motor conectado",
    offline: "Motor desconectado",
  },
  repository: {
    viewSource: "Ver código en GitHub",
  },
  seal: {
    current: "Sello del espacio de trabajo actual «{seal}»",
  },
  rail: {
    expand: "Expandir navegación",
    collapse: "Contraer navegación",
  },
  loading: {
    workspace: "Cargando el espacio de trabajo…",
  },
  theme: {
    followSystem: "Volver a usar el tema del sistema",
    toDark: "Cambiar al tema oscuro",
    toLight: "Cambiar al tema claro",
  },
  language: {
    switch: "Cambiar idioma de la interfaz",
  },
  palette: {
    button: "Paleta de comandos (⌘K)",
    title: "Paleta de comandos",
    search: "Buscar comandos",
    placeholder: "Escribir un comando o espacio de trabajo…",
    close: "Cerrar paleta de comandos",
    noResults: "No hay comandos coincidentes",
    footerSelect: "Seleccionar",
    footerRun: "Ejecutar",
    hintAdvanced: "Avanzado",
  },
  trial: {
    title: "Entrar en la prueba en línea",
    configMissing:
      "La verificación del sitio de prueba aún no está configurada.",
    checking: "Confirmando la sesión…",
    challenge: "Completar la verificación humana.",
    timeout:
      "El servicio de verificación agotó el tiempo de espera. Volver a cargarlo.",
    rejected: "La verificación falló. Volver a intentarlo.",
    unavailable:
      "La verificación no está disponible temporalmente. Volver a cargarla.",
    loadFailed:
      "No se pudo cargar la verificación. Revisar la conexión o los bloqueadores de contenido y volver a intentarlo.",
    reload: "Volver a cargar la verificación",
  },
};
