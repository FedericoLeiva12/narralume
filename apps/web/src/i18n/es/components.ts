import type { components as Source } from "../zh/components";

export const components: typeof Source = {
  confirmDialog: {
    pending: "Procesando…",
  },
  empty: {
    sealLabel: "Sello de página «{char}»",
  },
  errorNote: {
    defaultTitle: "Ocurrió un error",
  },
  projectRequired: {
    backToShelf: "Volver a la biblioteca",
  },
  seal: {
    label: "Sello «{char}»",
  },
  kernel: {
    lockBusy:
      "Otra pestaña está usando el motor local. Cerrar las otras páginas de NarraLume y volver a intentarlo.",
    deserializeFailed: "No se pudo interpretar un mensaje del motor",
    workerTerminated: "El proceso del motor terminó",
    bootTimeout:
      "El motor tardó demasiado en iniciar; otra pestaña podría estar usándolo o el proceso podría no haberse cargado",
    workerBootFailed: "No se pudo iniciar el motor",
    pageClosed: "La página se cerró y el motor se detuvo",
    requestFailed: "Falló la solicitud al motor",
  },
};
