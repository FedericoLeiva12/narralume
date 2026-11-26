import type { errors as Source } from "../zh/errors";

export const errors: typeof Source = {
  hint: {
    requestUnknownField:
      "La solicitud contiene campos desconocidos; la interfaz está usando un contrato obsoleto. Actualizar la interfaz y reintentar.",
    requestUnknownFieldFields:
      "La solicitud contiene campos desconocidos: {fields}. La interfaz usa un contrato obsoleto; actualizarla y reintentar.",
    policyUnknownField:
      "La política contiene campos desconocidos; quitarlos y reintentar.",
    policyUnknownFieldFields:
      "La política contiene campos desconocidos: {fields}; quitarlos y reintentar.",
    assignmentModelLimitsRequired:
      "Los modelos de escritura, planificación y revisión deben declarar contextWindow y maxOutputTokens.",
    assignmentTaskTypeMismatch:
      "El tipo de tarea del modelo no coincide con la función; elegir un modelo con el mismo taskType.",
    assignmentModelDisabled:
      "El modelo está deshabilitado; habilitarlo antes de asignarlo.",
    assignmentProviderDisabled:
      "El proveedor del modelo está deshabilitado; habilitarlo antes de asignarlo.",
    providerAssignmentInUse:
      "El proveedor tiene modelos asignados; ajustar primero las asignaciones.",
    providerModelsInUse:
      "El proveedor todavía tiene modelos; eliminarlos o moverlos primero.",
    providerEnvironmentManaged:
      "No se puede eliminar un proveedor administrado por el entorno; se puede deshabilitar.",
    providerCredentialRequired:
      "Crear un proveedor requiere credentialRef: una clave o referencia env:NAME.",
    modelEnvironmentManaged:
      "No se puede eliminar un modelo administrado por el entorno; se puede deshabilitar.",
    modelAssignmentInUse:
      "Una asignación todavía referencia este modelo; ajustarla primero.",
    modelIdentityInUse:
      "El modelo tiene historial de tareas; no se pueden cambiar su proveedor, nombre o tipo de tarea. Crear otro modelo.",
    modelHistoryInUse:
      "El modelo tiene historial de tareas y no se puede eliminar; se puede deshabilitar.",
    modelDuplicate:
      "Ya existe un modelo con el mismo nombre y tipo de tarea en este proveedor.",
    modelAssignmentUnavailable:
      "Configurar primero un modelo de escritura disponible y declarar sus límites de contexto y salida.",
    modelCredentialMissing:
      "Faltan las credenciales del modelo en el servidor.",
    runTerminal: "La tarea ya terminó y no admite esta acción.",
    runStreamNotFound:
      "El flujo parcial no existe; puede que ya se haya procesado.",
    routeNotFound: "El endpoint de la API no existe.",
  },
  message: {
    projectLanguageBusy:
      "Terminar o cancelar las tareas activas antes de cambiar el idioma del libro.",
    planningMemoryStale:
      "El manuscrito, los detalles de entidades o las decisiones del autor cambiaron. Generar otro plan antes de continuar.",
    modelCapacityUnknown:
      "La capacidad del modelo no está verificada. Comprobar los límites de contexto y salida en Configuración.",
    reviewSourceChanged:
      "La intención del autor o el manuscrito cambiaron durante la verificación. Repetir la revisión.",
    storyLineProposalIndividualRequired:
      "Revisar y decidir cada propuesta en Líneas narrativas.",
    storyLineProposalNotFound:
      "La propuesta de línea narrativa no está disponible. Actualizar para comprobarlo.",
    storyLineProposalDecisionConflict:
      "Esta propuesta ya tiene otra decisión. Actualizar para verla.",
    storyLineProposalStale:
      "Las líneas narrativas o la evidencia cambiaron. Revisar una propuesta nueva de etapa.",
    importBundleReferenceMissing:
      "Faltan datos del paquete referenciados por conocimientos o hechos. Se canceló la restauración sin crear una copia incompleta.",
    knowledgeVersionConflict:
      "Los conocimientos o sus referencias cambiaron. Volver a cargar y revisar antes de guardar.",
    knowledgeIdempotencyConflict:
      "Este ID de envío ya se usó para otros cambios. Volver a cargar y reintentar.",
    knowledgeRecordUnavailable:
      "El registro fue corregido, retirado o no está disponible. Volver a cargar para continuar.",
    knowledgeTargetMismatch:
      "Las correcciones no pueden cambiar el sujeto ni la afirmación. Retirar y registrar otra vez.",
    knowledgeCharacterUnavailable:
      "Seleccionar un personaje disponible del proyecto.",
    knowledgeEvidenceUnavailable:
      "Seleccionar como evidencia un capítulo confirmado, no abandonado, o una de sus escenas.",
    knowledgeClaimUnavailable:
      "La afirmación no está disponible. Seleccionar un hecho establecido o evento activo del proyecto.",
    knowledgeFutureClaim:
      "La afirmación ocurre después del nodo de evidencia. Revisar dónde se aprende o qué afirmación se eligió.",
    knowledgeDuplicate:
      "Este sujeto ya tiene la afirmación registrada en este nodo. Corregir el registro existente.",
    storyStateChapterUnavailable:
      "El capítulo no existe o está abandonado. Seleccionar otro.",
    storyStateCharacterUnavailable:
      "El personaje no está disponible en el proyecto. Seleccionar otro.",
    trialAutopilotChapterLimit:
      "El modelo de prueba escribe hasta 3 capítulos por tarea. Agregar un proveedor propio en Configuración y usarlo como predeterminado para continuar.",
    downloadUnsupported: "El motor actual no permite exportar la biblioteca",
    requestFailed: "La solicitud falló",
    httpFailed: "La solicitud falló ({status})",
    adoptionIdempotencyConflict:
      "El mismo requestId ya se usó para incorporar otra escena",
    adoptionRangeInvalid:
      "El tramo seleccionado está fuera de la rama actual o tiene un orden incorrecto",
    adoptionScopeMismatch:
      "La rama o el turno del tramo no pertenecen a la sesión actual",
    adoptionTurnsStale:
      "Se retiraron turnos del tramo seleccionado; iniciar la incorporación otra vez",
    agentSkillCapabilityNotAllowed:
      "La capacidad no está permitida en habilidades de agente importadas",
    agentSkillDuplicateLabel:
      "Ya existe una habilidad del agente llamada «{label}» en el proyecto",
    agentSkillDuplicateReference: "Ruta de referencia duplicada",
    agentSkillEmptyInstructions: "INSTRUCTIONS.md no puede estar vacío",
    agentSkillInstructionsTooLarge:
      "El tamaño sin comprimir de INSTRUCTIONS.md supera el límite de seguridad",
    agentSkillInvalidManifest:
      "agent-skill.json no es un manifiesto de habilidad del agente válido",
    agentSkillInvalidZip:
      "El paquete de habilidad del agente no es un ZIP válido",
    agentSkillMissingInstructions:
      "Falta INSTRUCTIONS.md en el paquete de habilidad del agente",
    agentSkillMissingManifest: "Falta agent-skill.json en la raíz del paquete",
    agentSkillNotFound: "No se encontró la habilidad del agente importada",
    agentSkillPackageTooLarge:
      "El paquete de habilidad del agente no debe superar los 8 MB",
    agentSkillTooManyEntries:
      "El paquete contiene más entradas que las permitidas",
    agentSkillTooManyReferences:
      "El paquete no debe contener más de 50 documentos de referencia",
    agentSkillUnsafePath:
      "El paquete de habilidad del agente contiene una ruta insegura",
    artifactFieldInvalid: "El campo {key} del resultado no es texto",
    artifactInvalid: "El campo {key} del resultado no es válido",
    artifactMissing: "Falta el resultado de tipo {kind}",
    artifactValueInvalid: "Falta {key} en el resultado",
    assignmentModelDisabled: "No se puede asignar un modelo deshabilitado",
    assignmentModelNotFound: "La asignación referencia un modelo inexistente",
    assignmentNotFound: "La asignación {id} no existe",
    assignmentProviderDisabled:
      "No se puede asignar un modelo cuyo proveedor falta o está deshabilitado",
    assignmentTaskTypeMismatch:
      "El tipo de tarea {taskType} no se puede asignar a {role}",
    assistantActivityConflict:
      "El estado de la actividad cambió de {from} a {to}",
    assistantActivityInvalidState:
      "La actividad está en estado «{status}» y no admite {action}",
    assistantActivityNotFound: "La actividad del asistente {id} no existe",
    assistantContextDocumentNotFound: "El documento no existe en este proyecto",
    assistantContextMismatch:
      "La conversación, el mensaje y el proyecto actual no coinciden",
    assistantContextOutlineNotFound:
      "El nodo del esquema no existe en este proyecto",
    assistantContextSelectionInvalid:
      "El final de la selección no puede estar antes del inicio",
    assistantConversationArchived: "Esta conversación está archivada",
    assistantConversationIdempotencyConflict:
      "El mismo requestId ya se usó para otra conversación del asistente",
    assistantConversationNotFound:
      "La conversación del asistente {id} no existe",
    assistantLongGoalActive:
      "El proyecto ya tiene una tarea de largo alcance activa",
    assistantLongGoalBaselineChanged:
      "La tarea se pausó porque cambió el manuscrito, esquema o canon del que depende. Al reanudar leerá el estado actualizado.",
    assistantLongGoalBraindumpMissing:
      "La tarea compuesta no tiene material de historia para definir un rumbo",
    assistantLongGoalConflict:
      "La versión de la tarea de largo alcance cambió desde {expectedVersion}",
    assistantLongGoalFoundationFailed:
      "Falló la preparación del rumbo de la historia; la tarea compuesta quedó en espera",
    assistantLongGoalFoundationMissing:
      "Falta la tarea de preparación inicial; la tarea compuesta no puede continuar",
    assistantLongGoalIdempotencyConflict:
      "El mismo requestId ya se usó para otra tarea de creación compuesta",
    assistantLongGoalInvalidState:
      "La tarea de largo alcance está en estado «{status}» y no se puede reanudar",
    assistantLongGoalNotFound:
      "La tarea de largo alcance del asistente {id} no existe",
    assistantLongGoalOutlineFailed:
      "Falló la preparación del esquema de capítulos; la tarea compuesta quedó en espera",
    assistantLongGoalOutlineIncomplete:
      "La planificación no completó suficientes capítulos; la tarea compuesta quedó en espera",
    assistantLongGoalUnavailable:
      "El coordinador de creación compuesta no está habilitado",
    assistantLongGoalWritingFailed:
      "La sesión de escritura falló; la tarea compuesta quedó en espera",
    assistantMessageIdempotencyConflict:
      "El mismo requestId ya se usó para otro mensaje del asistente",
    assistantMessageNotFound: "El mensaje del asistente {id} no existe",
    assistantMessageResponseInProgress:
      "El mensaje anterior sigue en proceso; esperar la respuesta antes de enviar otro",
    assistantModelAnchorUnavailable:
      "No hay un modelo de generación predeterminado. Configurar uno primero",
    assistantModelNotAvailable:
      "El modelo de la conversación no existe o está deshabilitado; elegir otro en el panel del asistente",
    assistantModelProtocolMismatch:
      "En una conversación solo se puede cambiar a otro modelo {wireApi}; para usar otro protocolo, cambiar el modelo predeterminado en Configuración",
    assistantToolActionUnavailable:
      "La tarea espera un reintento automático o una decisión sobre texto parcial; no se puede reanudar directamente",
    assistantToolArgumentsInvalid: "Argumento de herramienta no válido",
    assistantToolExecutionFailed: "Falló la ejecución de la herramienta",
    assistantToolFailed: "Falló la ejecución de la herramienta",
    assistantToolReadOnly:
      "Las consultas de solo lectura no requieren ejecución delegada",
    assistantToolSourceCollision:
      "El ID de tarea {id} ya se usa en otro proyecto",
    authRequired: "Se requiere un token válido del servicio local",
    autopilotActionIdempotencyConflict:
      "El mismo requestId ya se usó para otra confirmación de creación continua",
    autopilotChapterNone: "No hay capítulos pendientes de aceptación",
    autopilotChapterNotAwaitingApproval:
      "El capítulo actual todavía no llegó al punto de aceptación",
    autopilotChildActive:
      "La sesión de creación continua ya tiene una tarea dependiente activa",
    autopilotNotResumable:
      "No se puede reanudar la sesión de creación continua en estado {status}",
    autopilotPlanNotAwaitingApproval:
      "El plan del capítulo actual todavía no llegó al punto de confirmación",
    autopilotReviewDecisionEvidenceMissing:
      "No se encontró una observación que requiera decisión del autor; actualizar y reintentar",
    autopilotReviewIssueAlreadyDecided:
      "Una observación ya tiene otra decisión; no se puede conservar directamente el manuscrito actual",
    autopilotReviewNotAwaitingDecision:
      "La creación actual no espera una decisión de revisión",
    autopilotReviewNotBlocked:
      "El manuscrito no está en un estado de revisión que el autor pueda anular",
    autopilotResolutionUnsafe:
      "Solo se puede resolver cuando el capítulo falló, está en pausa o espera al autor",
    autopilotRunLinkNotFound:
      "El vínculo de tarea de creación continua {id} no existe",
    autopilotSessionActive:
      "El proyecto ya tiene una sesión de creación continua activa",
    autopilotSessionIdempotencyConflict:
      "El mismo requestId ya se usó para otra solicitud de creación continua",
    autopilotSessionNotAwaitingSteer:
      "La sesión no espera una decisión sobre instrucciones",
    autopilotSessionNotFound:
      "La sesión de escritura no existe en este proyecto",
    autopilotSteerIdempotencyConflict:
      "El mismo requestId ya se usó para otra instrucción creativa",
    autopilotSteerNotDecidable:
      "Esta instrucción creativa no requiere una decisión ahora",
    autopilotSteerScopeMismatch:
      "La instrucción no pertenece a la sesión de creación continua actual",
    autopilotSteerSessionTerminal:
      "La sesión de creación continua terminó y ya no acepta instrucciones nuevas",
    backupCoverIntegrity:
      "Falló la verificación de la portada; no se realizó la restauración",
    backupFileMissing: "El archivo de base de datos de la copia no existe",
    backupIdInvalid: "El ID de la copia de seguridad no es válido",
    backupIntegrityFailed:
      "Falló la verificación del hash de la copia; no se realizó la restauración",
    backupManifestCorrupt: "El manifiesto de la copia está dañado",
    backupMemoryDatabase:
      "Las bases en memoria no permiten recuperación mediante archivos",
    backupNotFound: "No se encontró la copia de seguridad",
    backupOrphanDetected:
      "El directorio de copias contiene bases sin manifiesto",
    backupPartialDetected:
      "El directorio de copias contiene archivos incompletos",
    backupPathInvalid: "El manifiesto contiene una ruta no válida",
    backupRestoreBackupDirectory:
      "El directorio de copias no se puede usar como directorio de restauración",
    backupRestoreCopyInvalid:
      "La copia restaurada no superó la validación; los datos existentes no se modificaron",
    backupRestoreCountMismatch:
      "Falló la comprobación de cantidades restauradas",
    backupRestoreCurrentDirectory:
      "No se puede sobrescribir el directorio de datos en uso; elegir otro",
    backupRestoreIdempotencyConflict:
      "El mismo requestId ya se usó para otra restauración de copia",
    backupRestoreInstallFailed:
      "Falló la instalación de la restauración; se recuperó la base original",
    backupRestoreInvalid:
      "La copia no superó la validación previa a la restauración",
    backupRestoreLinkForbidden:
      "El directorio de restauración no debe contener enlaces simbólicos ni uniones",
    backupRestoreRollbackFailed:
      "Falló la instalación de la restauración; la base anterior quedó en {previousPath}",
    backupRestoreRootForbidden:
      "No se puede usar la raíz de un sistema de archivos como directorio de datos",
    backupRestoreTargetExists:
      "El destino ya contiene una base de datos; habilitar explícitamente la sobrescritura para reemplazarla",
    backupValidationFailed:
      "La copia en línea no superó la comprobación de integridad de SQLite",
    branchForkInvalidTurn:
      "El punto de bifurcación no pertenece al historial visible de esta sesión",
    branchNameEmpty: "El nombre de la rama no puede estar vacío",
    branchSessionMismatch:
      "La rama no pertenece a esta sesión o ya está archivada",
    bridgeAuthRequired: "Falló la autenticación de Bridge",
    bridgeBusy: "El servicio de modelos está ocupado; reintentar más tarde",
    bridgeInvalidBody: "El cuerpo de la solicitud debe ser un objeto JSON",
    bridgeTimeout: "El servicio de modelos agotó el tiempo de espera.",
    bridgeUnavailable:
      "El servicio de modelos no está disponible temporalmente.",
    bridgeUpstreamFailed: "No se pudo conectar con el servicio de modelos",
    bridgeUpstreamTimeout: "El servicio de modelos agotó el tiempo de espera",
    bundleFieldMissing: "Falta {label} en el paquete del proyecto",
    candidateNotFound: "La propuesta {id} no existe",
    candidateSetNotFound: "El conjunto de propuestas {id} no existe",
    canonCandidateActiveRunExists:
      "La sección actual del canon ya tiene una tarea de propuestas activa",
    canonCandidateIdempotencyConflict:
      "El mismo requestId ya se usó para otra solicitud de propuestas de canon",
    canonCandidateItemConflict:
      "Una entidad del mismo tipo ya usa este nombre o alias. Conservar la entrada existente y volver a planificar o generar propuestas.",
    planningEntitiesPending:
      "Decidir sobre cada elemento nuevo de este plan antes de continuar.",
    planningEntitiesRejected:
      "Se rechazó un elemento nuevo. Volver a planificar para continuar; las entradas aceptadas se conservarán.",
    planningEntitiesConflict:
      "Una entidad referenciada no está disponible o hay un conflicto de nombres o alias. Revisar las entidades y volver a planificar.",
    planningEntitiesStale:
      "Este plan terminó o se canceló. Volver a planificar antes de aceptar propuestas.",
    planningEntitiesNotAwaiting:
      "La tarea no espera decisiones sobre elementos de la historia. Actualizar su progreso.",
    canonCandidateItemDecisionConflict: "Esta propuesta ya tiene otra decisión",
    canonCandidateItemInvalid: "Falta texto obligatorio en la propuesta",
    canonCandidateItemNotFound: "No se encontró el elemento propuesto",
    canonCandidateItemVersionConflict:
      "El canon cambió después de generar las propuestas; conservar el contenido actual y generar otras",
    canonCandidateLockedConfirmationRequired:
      "La propuesta modifica contenido bloqueado y requiere una nueva confirmación explícita",
    canonCandidateNotFound:
      "No se encontró el conjunto de propuestas de la sección del canon",
    canonChangeSetAlreadyDecided:
      "El conjunto de cambios del canon ya está en estado «{status}» y no admite {action}",
    canonChangeSetIdempotencyConflict:
      "El mismo requestId ya se usó para otra decisión de cambios del canon",
    canonChangeSetNotFound: "No se encontró el conjunto de cambios del canon",
    canonChangeSetVersionConflict:
      "Cambió el estado del conjunto: se esperaba {expected}, pero es {actual}",
    canonEntityNameEmpty: "El nombre de la entidad no puede estar vacío",
    canonEntityNotFound: "La entidad del canon {id} no existe",
    canonEntityVersionConflict:
      "Otro proceso actualizó la entidad; actualizar antes de editar",
    canonFactCharacterScopeMissing:
      "Los hechos limitados a un personaje deben indicar qué personaje",
    canonFactConfidenceInvalid: "La confianza del hecho debe estar entre 0 y 1",
    canonFactLocked:
      "Modificar un hecho bloqueado requiere confirmación explícita",
    canonFactNotEffective: "Solo se puede retirar el hecho vigente",
    canonFactNotFound: "El hecho del canon {id} no existe",
    canonFactObjectInvalid:
      "El hecho debe contener exactamente uno de estos campos: objectEntityId o value",
    canonFactPredicateEmpty: "El predicado del hecho no puede estar vacío",
    canonFactSuperseded:
      "Una corrección o retiro posterior reemplazó este hecho; actualizar antes de editar",
    chapterRunIdempotencyConflict:
      "El mismo requestId ya se usó para otra tarea de capítulo",
    cocreateBranchMismatch: "La rama activa no pertenece a la sesión actual",
    cocreateBranchMissing: "La sesión no tiene una rama activa",
    cocreateOpeningGreetingEmpty:
      "El saludo de apertura seleccionado está vacío",
    cocreateOpeningPersonaInvalid:
      "Quien abre debe ser uno de los participantes de IA seleccionados",
    cocreateOpeningSelectionInvalid:
      "El saludo elegido ya no existe; seleccionarlo de nuevo",
    cocreateParticipantDuplicate:
      "El mismo perfil no puede participar más de una vez en la sesión",
    cocreateParticipantsEmpty:
      "Debe haber al menos un participante de IA habilitado",
    cocreateParticipantsRequired:
      "La política de selección manual requiere al menos un participante",
    cocreateSessionInactive:
      "La sesión de coescritura no puede generar contenido ahora",
    cocreateSessionNotFound: "La sesión de coescritura {id} no existe",
    cocreateSessionVersionConflict:
      "La sala narrativa se actualizó en otro lugar; actualizar y reintentar",
    cocreateSpeakerInvalid: "El perfil indicado no está habilitado",
    cocreateSpeakerRequired:
      "La política de selección manual debe indicar un perfil habilitado",
    cocreateSwipeIdempotencyConflict:
      "El mismo requestId ya se usó para otra variante de respuesta",
    cocreateTalkativenessInvalid:
      "La tendencia a participar debe estar entre 0 y 1",
    cocreateTargetMismatch:
      "El nodo de destino de coescritura no pertenece al proyecto",
    cocreateTitleEmpty: "El título de la sesión no puede estar vacío",
    cocreateTurnIdempotencyConflict:
      "El mismo requestId ya se usó para otro turno de coescritura",
    commentBodyEmpty: "El comentario no puede estar vacío",
    commentQuoteMismatch:
      "El anclaje del comentario no coincide con el texto de la versión",
    compassVersionConflict:
      "Otro proceso actualizó la brújula de la historia; actualizar y guardar de nuevo",
    compassScopeInvalid:
      "La etapa de una línea narrativa debe referenciar un volumen o arco activo del proyecto. Seleccionar la etapa de nuevo.",
    compassEvidenceInvalid:
      "La evidencia de avance debe referenciar capítulos confirmados de este proyecto. Revisar las referencias.",
    compassBaselineConflict:
      "La brújula cambió durante la planificación. Generar otro plan desde el rumbo actual.",
    contextBudgetInvalid:
      "El presupuesto {name} debe ser un entero no negativo",
    contextBudgetNoCapacity:
      "No queda espacio de contexto después de los presupuestos reservados",
    contextBudgetRequiredOverflow:
      "El contexto obligatorio {label} supera el presupuesto; requiere {needed} y quedan {remaining}",
    contextCompileFailed: "Falló la preparación del contexto de {purpose}",
    contextPurposeMissing: "Falta el contexto específico de {purpose}",
    contextSourceDuplicate: "Hay IDs de fuentes de contexto duplicados",
    deletedProjectNotFound: "El proyecto eliminado {id} no existe",
    documentCommentNotFound: "El comentario de documento {id} no existe",
    documentCreateIdempotencyConflict:
      "El mismo requestId ya se usó para crear otro documento",
    documentNotFound: "No se encontró el documento",
    documentOutlineNodeInUse: "El nodo del esquema ya tiene un manuscrito",
    documentOutlineNodeInvalid:
      "El nodo vinculado al manuscrito no existe o tiene un tipo incorrecto",
    documentOutlineNodeMissing:
      "El destino del registro manual de cambios no está vinculado a un nodo del esquema",
    documentOutlineNodeRequired:
      "Los manuscritos de capítulo o escena deben estar vinculados a su nodo del esquema",
    documentOutlineNodeUnsupported:
      "Solo los manuscritos de capítulo o escena pueden vincularse a un nodo del esquema",
    documentReviewIdempotencyConflict:
      "El mismo requestId ya se usó para otra revisión",
    documentReviewNotChapter:
      "Solo se puede revisar un manuscrito vinculado a un nodo de capítulo",
    documentReviewTargetConflict:
      "El destino de revisión no coincide con el capítulo de la tarea",
    documentReviewTargetMissing:
      "La tarea de revisión no tiene una versión de manuscrito de destino",
    documentTitleEmpty: "El título del documento no puede estar vacío",
    documentVersionConflict:
      "El manuscrito se actualizó; recargar y revisar la última versión",
    documentVersionMissing:
      "Este manuscrito no tiene una versión que se pueda usar como base",
    documentVersionNotFound: "No se encontró la versión base",
    draftBaseVersionConflict:
      "La versión del manuscrito cambió; actualizar antes de guardar el borrador",
    draftEmpty: "El modelo no devolvió un manuscrito de capítulo",
    draftOutputLimit:
      "El manuscrito llegó al límite de salida o contexto del modelo; se puede continuar desde el texto parcial guardado",
    draftUpdatedAtConflict:
      "Otra página actualizó el borrador; actualizar antes de guardar",
    editBaseVersionConflict:
      "La versión cambió; volver a seleccionar sobre la versión actual",
    editDraftChanged:
      "El borrador cambió; reiniciar la edición de IA desde el borrador actualizado",
    editProposalAlreadyDecided:
      "La propuesta de selección ya está en estado {status}; no se puede realizar {action}",
    editProposalIdempotencyConflict:
      "El mismo requestId ya se usó para otra decisión sobre esta propuesta de selección",
    editProposalNotFound: "La propuesta de edición {id} no existe",
    editSelectionChanged: "La selección no coincide con la versión base",
    editSelectionInvalid:
      "La selección está fuera del manuscrito actual; seleccionarla de nuevo y reintentar",
    foreshadowCycle: "Una anticipación no puede depender de sí misma",
    foreshadowNotFound: "No se encontró la anticipación",
    foreshadowVersionConflict:
      "Otro proceso actualizó la anticipación; actualizar antes de editar",
    foundationCandidateCompassStale:
      "La brújula cambió tras generar la propuesta; conservar el contenido actual y regenerarla",
    foundationCandidateIntentStale:
      "La intención del autor cambió tras generar la propuesta; conservar el contenido actual y regenerarla",
    foundationIdempotencyConflict:
      "El mismo requestId ya se usó para otra solicitud de preparación inicial",
    harnessTemplateKeyConflict: "La clave de plantilla ya existe; elegir otra",
    harnessTemplateNotFound: "La plantilla {id} no existe",
    harnessTemplateVersionConflict:
      "La plantilla se actualizó en otro lugar; actualizar y reintentar",
    importAnalysisIdempotencyConflict:
      "El mismo requestId ya se usó para otro análisis de importación",
    importAnalysisNotAvailable: "El lote no se puede analizar de nuevo ahora",
    importAnalysisNotNeeded:
      "Un paquete de proyecto completo no necesita dividirse",
    importAnalysisTargetRequired:
      "El análisis con IA requiere un proyecto de destino",
    importBundleAnalysisNotNeeded:
      "Un paquete completo ya contiene datos estructurados y no necesita otro análisis",
    importBundleInvalidJson: "El paquete del proyecto no contiene JSON válido",
    importBundleInvalidSchema:
      "La estructura o versión del paquete no es compatible",
    importCandidateBatchTerminal:
      "El lote terminó y ya no se pueden cambiar los estados de sus propuestas",
    importCandidatesEmpty:
      "Seleccionar al menos una propuesta de la importación",
    importContentEmpty: "No hay contenido de manuscrito para analizar con IA",
    importDiscarded: "Una importación descartada no se puede aplicar de nuevo",
    importDocxDocumentMissing: "Falta word/document.xml en el DOCX",
    importDocxDocumentTooLarge:
      "El contenido expandido del DOCX supera el límite de seguridad",
    importDocxEntryLimit:
      "El DOCX contiene más de 2000 entradas, el máximo permitido",
    importDocxExpansionLimit:
      "El tamaño sin comprimir del DOCX supera el límite de 100 MB",
    importDocxInvalid: "No se pudo leer el contenedor DOCX",
    importedAgentSkillNotFound:
      "La habilidad del agente importada {id} no existe",
    importedAgentSkillVersionConflict:
      "Otra operación actualizó la habilidad del agente {id}",
    importEpubContainerMissing:
      "Falta META-INF/container.xml o la ruta OPF en el EPUB",
    importEpubContainerTooLarge:
      "El manifiesto del contenedor EPUB es demasiado grande",
    importEpubContentLimit:
      "El contenido sin comprimir del EPUB supera el límite de 50 MB",
    importEpubEmpty: "El EPUB no contiene texto de manuscrito legible",
    importEpubEntryLimit:
      "El EPUB contiene más de 2000 entradas, el máximo permitido",
    importEpubExpansionLimit:
      "El tamaño sin comprimir del EPUB supera el límite de 100 MB",
    importEpubInvalid: "No se pudo leer el contenedor EPUB",
    importEpubInvalidHref:
      "El manifiesto EPUB contiene una ruta de contenido con codificación no válida",
    importEpubOpfMissing: "Falta el manifiesto OPF del EPUB",
    importEpubOpfTooLarge: "El manifiesto OPF del EPUB es demasiado grande",
    importEpubPageTooLarge: "Una página del EPUB supera el límite de 10 MB",
    importNotFound: "No se encontró el lote de importación",
    importProjectMismatch:
      "El lote de importación no pertenece al proyecto actual",
    importSizeInvalid: "El archivo importado debe tener entre 1 byte y 50 MB",
    importTargetNotFound: "No se encontró el proyecto de destino",
    importUploadBase64: "El fragmento subido no contiene Base64 válido",
    importUploadBatchMissing:
      "La carga completada no tiene un lote de importación vinculado",
    importUploadChunkHash: "Falló la verificación del hash del fragmento",
    importUploadChunkIndex: "El índice del fragmento está fuera del archivo",
    importUploadChunkSize:
      "El fragmento está vacío o supera el tamaño declarado en la sesión",
    importUploadExpired: "La sesión de carga caducó",
    importUploadFileHash: "Falló la verificación del hash del archivo completo",
    importUploadIncomplete: "Todavía no se subieron todos los fragmentos",
    importUploadNotOpen: "La sesión de carga terminó",
    intentVersionConflict:
      "Otro proceso actualizó la intención del autor; actualizar antes de editar",
    internal: "Error interno del servidor",
    fieldNotAllowed:
      "La solicitud contiene un campo que el modelo de prueba no permite.",
    globalQuotaExhausted:
      "Se agotó la cuota global de hoy del modelo de prueba; volver a intentarlo más tarde.",
    invalidBody: "El cuerpo de la solicitud debe ser un objeto JSON.",
    invalidJson: "El cuerpo de la solicitud debe contener JSON válido.",
    invalidTurnstileToken: "El token de verificación humana no es válido.",
    llmCallNotFound: "La llamada al modelo {id} no existe",
    manualSettlementTargetMissing:
      "La tarea de registro manual de cambios no tiene una versión de manuscrito de destino",
    methodNotAllowed: "Este endpoint solo acepta solicitudes POST.",
    loreActivationCandidateConflict:
      "La activación de trasfondo contiene entradas duplicadas en conflicto",
    loreActivationCandidateInvalid:
      "Una entrada de activación de trasfondo tiene un alcance o campo no válido",
    loreActivationInputInvalid:
      "Los datos de activación de trasfondo no son válidos",
    lorebookBindingDuplicate:
      "No se puede vincular dos veces el mismo libro de trasfondo",
    lorebookNameConflict: "Ya existe un libro de trasfondo con este nombre",
    lorebookNotFound: "No se encontró el libro de trasfondo",
    lorebookProjectMismatch:
      "El libro de trasfondo y el destino del vínculo pertenecen a proyectos distintos",
    lorebookVersionConflict:
      "El libro de trasfondo se actualizó en otro lugar; actualizar y reintentar",
    loreEntryNotFound: "No se encontró la entrada de trasfondo",
    loreEntryTitleConflict:
      "Ya existe una entrada con este título en el libro de trasfondo",
    loreEntryVersionConflict:
      "La entrada se actualizó en otro lugar; actualizar y reintentar",
    modelAssignmentInUse:
      "Una asignación todavía referencia este modelo; ajustarla primero",
    modelAssignmentUnavailable:
      "No hay un modelo asignado disponible para {role}",
    modelBaseUrlInvalid: "La URL base del modelo no es válida",
    modelCancelled: "La llamada al modelo se canceló",
    modelContextLength:
      "El presupuesto conservador de entrada de {budget} tokens supera la ventana de contexto efectiva de {contextWindow}",
    modelCredentialEmpty: "La credencial del proveedor «{provider}» está vacía",
    modelCredentialMissing:
      "Falta una clave de API del servidor en la configuración del modelo",
    modelCredentialMissingEnv:
      "La credencial de «{provider}» referencia la variable de entorno {env}, que no está definida",
    modelDuplicate:
      "Ya existe un modelo con el mismo modelId y taskType en este proveedor",
    modelEmbeddingAssignmentUnavailable:
      "No hay un modelo de embeddings utilizable asignado",
    modelEmbeddingProfileUnavailable:
      "El proveedor «{provider}» con protocolo {wireApi} no admite embeddings",
    modelEmptyResponse: "El modelo devolvió una respuesta vacía",
    modelEndpointOrigin:
      "El endpoint del modelo debe permanecer en el origen de la URL base",
    modelEnvironmentManaged:
      "No se pueden eliminar modelos administrados por el entorno; se pueden deshabilitar",
    modelHistoryInUse:
      "El modelo tiene historial y no se puede eliminar; se puede deshabilitar",
    modelIdentityInUse:
      "El modelo tiene historial; no se pueden cambiar el proveedor, el nombre ni el tipo de tarea. Crear otro modelo",
    modelInvalidJson: "El modelo devolvió JSON no válido",
    modelLogicalCallTimeout:
      "La llamada lógica al modelo superó el plazo total de {deadlineMs}ms",
    modelNotFound: "El modelo {id} no existe",
    modelOverrideUnavailable:
      "El modelo de la conversación no está disponible ({modelId}); elegir otro en el panel del asistente",
    modelRequestTimeout: "La solicitud al modelo agotó el tiempo de espera",
    modelResponseTooLarge: "La respuesta del modelo superó el tamaño permitido",
    modelSseInvalidJson:
      "Se recibió un evento JSON de SSE que no se puede interpretar",
    modelStreamIncomplete:
      "El flujo de eventos del modelo terminó sin un evento de finalización",
    modelStreamInterrupted: "El flujo SSE terminó antes de completarse",
    modelStructuredOutputLimit:
      "La salida estructurada sigue alcanzando el límite del modelo tras corregirse; aumentar el límite efectivo o reducir la entrada",
    modelToolArgumentsInvalid:
      "Los argumentos de la herramienta {name} no contienen JSON válido",
    modelVersionConflict:
      "El modelo {id} se actualizó en otro lugar; actualizar y reintentar",
    originNotAllowed: "El origen de la solicitud no está permitido.",
    outlineBaselineConflict:
      "El esquema cambió después de la planificación progresiva; el plan quedó desactualizado. Volver a planificar",
    outlineNodeNotFound: "El nodo del esquema {id} no existe",
    outlineOrdinalInvalid: "El orden del nodo debe ser un entero no negativo",
    outlineParentCrossProject: "El nodo superior no pertenece a este proyecto",
    outlineParentInvalidKind: "No se puede crear {kind} dentro de {parent}",
    outlineRootInvalidKind: "El nodo raíz debe ser un libro",
    outlineRootMissing: "Falta el nodo raíz del libro en el proyecto",
    outlineRootProtected: "No se puede quitar el nodo raíz del libro",
    outlineTitleEmpty: "El título del nodo no puede estar vacío",
    outlineVersionConflict:
      "Otro proceso actualizó el nodo; actualizar antes de editar",
    outlineStructureInvalid:
      "El volumen o arco planificado no está disponible. Volver a planificar y elegir un arco del volumen seleccionado.",
    outlineReorderInvalid:
      "La lista de capítulos cambió. Actualizar antes de reordenar.",
    outlinePreviewStale:
      "El esquema, las tareas relacionadas o las anticipaciones cambiaron. Actualizar la vista previa de impacto antes de guardar.",
    outlineMoveTargetInvalid:
      "Elegir otro volumen o arco disponible y una posición de inserción válida en el proyecto.",
    outlineReorderProtected:
      "Solo se pueden mover capítulos planificados sin escribir, sin atravesar capítulos escritos ni otros nodos.",
    outlineContextStale:
      "La estructura del esquema cambió. Regenerar el capítulo con el orden actual.",
    pathNotAllowed: "Este endpoint no está permitido para acceso público.",
    personaCardFileBase64Invalid:
      "La codificación del archivo de ficha de personaje no es válida",
    personaCardFileExtensionInvalid:
      "La extensión de la ficha no es compatible",
    personaCardFileTooLarge: "El archivo de ficha supera el tamaño permitido",
    personaCardImportIdempotencyConflict:
      "El mismo requestId ya se usó para importar otra ficha de personaje",
    personaCardJsonMalformed: "El JSON de la ficha está mal formado",
    personaCardJsonObjectRequired:
      "La raíz del JSON de la ficha debe ser un objeto",
    personaCardJsonUtf8Invalid:
      "El JSON de la ficha no contiene texto UTF-8 válido",
    personaCardKindInvalid:
      "Una identidad del autor no se puede importar ni exportar como ficha externa",
    personaCardPngCcv3Missing: "No se encontraron datos de ficha V3 en el PNG",
    personaCardPngCcv3SizeInvalid:
      "Los datos de ficha V3 del PNG tienen un tamaño no válido",
    personaCardPngCompressedCcv3Unsupported:
      "No se admiten datos comprimidos de ficha en PNG",
    personaCardPngDimensionsUnsupported:
      "Las dimensiones del PNG superan el límite de seguridad",
    personaCardPngDuplicateCcv3: "El PNG contiene datos de ficha V3 duplicados",
    personaCardPngInvalid: "La estructura de la ficha PNG no es válida",
    personaCardPngTooLarge: "La ficha PNG supera el límite de análisis seguro",
    personaCardSchemaInvalid:
      "La ficha no cumple la especificación Character Card V3",
    personaCardTargetMismatch:
      "La ficha que se desea reemplazar no pertenece al proyecto",
    personaEntityMismatch:
      "La entidad vinculada al perfil no pertenece al proyecto",
    personaNameConflict: "Ya existe un perfil con este nombre; elegir otro",
    personaNameEmpty: "El nombre del perfil no puede estar vacío",
    personaProjectMismatch:
      "El perfil no pertenece al proyecto o está deshabilitado",
    personaVersionConflict:
      "El perfil se actualizó en otro lugar; actualizar y reintentar",
    planningReviewScopeInvalid:
      "El tipo de destino de revisión {kind} no es {scopeType}",
    plotPredictionNotFound: "La previsión de trama {id} no existe",
    policyUnknownField: "La política contiene campos desconocidos",
    policyValueInvalid: "Falta {key} en la política de la tarea",
    predictionContextStale:
      "El estado de la historia cambió; la previsión no se puede aceptar. Generarla de nuevo",
    projectCoverEmpty: "La imagen de portada no puede estar vacía",
    projectCoverInvalidBase64: "La codificación de la portada no es válida",
    projectCoverMediaMismatch:
      "El contenido de la portada no coincide con el tipo de imagen declarado",
    projectCoverNotFound:
      "El proyecto todavía no tiene una portada personalizada",
    projectCoverTooLarge: "La portada procesada no debe superar los 8 MB",
    projectCreateIdempotencyConflict:
      "El mismo requestId ya se usó para crear otro libro en blanco",
    projectDeleteArchiveRequired:
      "Archivar el proyecto antes de moverlo a la papelera",
    projectDeleteConfirmationMismatch:
      "El título de confirmación no coincide con el título del proyecto",
    projectFoundationIdempotencyConflict:
      "El mismo requestId ya se usó para otro contenido de creación",
    projectNotFound: "No se encontró el proyecto",
    projectPhaseInvalidTransition: "No se puede pasar de {from} a {to}",
    projectPurgeConfirmationMismatch:
      "El título de confirmación no coincide con el título del proyecto",
    projectPurgeTokenMismatch:
      "El token de eliminación no es válido; actualizar la papelera y reintentar",
    projectRecycleNotFound: "El proyecto no está en la papelera",
    projectTitleEmpty: "El título del proyecto no puede estar vacío",
    projectVersionConflict:
      "Los datos del proyecto cambiaron; actualizar antes de editar otra vez",
    projectWritingTaskActive:
      "El proyecto ya tiene una sesión de creación continua activa",
    providerAssignmentInUse:
      "El proveedor tiene modelos asignados y no se puede deshabilitar",
    providerCredentialRequired:
      "Crear un proveedor requiere credentialRef: una clave o referencia env:NAME",
    providerEnvironmentManaged:
      "No se pueden eliminar proveedores administrados por el entorno; se pueden deshabilitar",
    providerModelsInUse:
      "El proveedor todavía tiene modelos; eliminarlos o moverlos primero",
    providerNotFound: "No se encontró el proveedor",
    providerVersionConflict:
      "El proveedor {id} se actualizó en otro lugar; actualizar y reintentar",
    quotaUnavailable:
      "El servicio de cuotas de prueba no está disponible temporalmente.",
    rateLimited: "Hay demasiadas solicitudes; reintentar más tarde.",
    recipeTemplateDuplicateStep:
      "La plantilla de proceso no puede tener pasos duplicados",
    recipeTemplateInvalid: "La plantilla de proceso debe ser un objeto JSON",
    recipeTemplateInvalidJson:
      "La plantilla de proceso no contiene JSON válido",
    recipeTemplateInvariant:
      "{recipe} debe conservar {expected}; el registro de cambios y el control de seguridad deben ocurrir antes del guardado",
    recipeTemplateMissing:
      "No se encontró la plantilla de producción de capítulos",
    recipeTemplateStepInvalid: "Falta kind en el paso {index}",
    recipeTemplateStepsMissing: "Faltan pasos en la plantilla de proceso",
    recipeTemplateStepUnsupported: "El paso del proceso no es compatible",
    recipeTemplateValueInvalid:
      "{field} debe ser un entero entre {minimum} y {maximum}",
    relationshipNotFound: "No se encontró la relación",
    relationshipSupersedesNotFound:
      "El evento de relación reemplazado {supersedesEventId} no existe",
    relationshipSupersedesPairMismatch:
      "Actualizar una relación no puede cambiar sus participantes",
    relationshipVersionConflict:
      "La relación cambió; actualizar antes de quitarla",
    relayDisabled: "El modelo de prueba está deshabilitado temporalmente.",
    relayNotConfigured: "El relay todavía no tiene una configuración segura.",
    requestTooLarge:
      "La solicitud supera el tamaño permitido por el modelo de prueba.",
    requestUnknownField: "La solicitud contiene campos desconocidos",
    reviewIssueAlreadyDecided:
      "La observación ya se decidió como {existing} y no se puede cambiar a {action}",
    reviewIssueIdempotencyConflict:
      "El mismo requestId ya se usó para otra decisión de revisión",
    reviewIssueNotFound: "No se encontró la observación de revisión",
    reviewIssueVersionConflict:
      "Cambió el estado de la observación: se esperaba {expected}, pero es {actual}",
    reviewMissing:
      "No existe un resultado del control de calidad previo a la corrección",
    revisionBaseManuscriptMissing:
      "La tarea de corrección no dispone de un manuscrito original completo",
    revisionIdempotencyConflict:
      "El mismo requestId ya se usó para otra solicitud de corrección",
    revisionIncomplete:
      "La corrección solo devolvió {characters} caracteres, menos del mínimo de {minimumCharacters} para el manuscrito completo",
    revisionOutputLimit:
      "La corrección llegó al límite de salida o contexto del modelo; un texto truncado no se puede convertir en manuscrito nuevo",
    revisionProposalAlreadyDecided:
      "La propuesta de corrección ya está en estado «{status}» y no admite {action}",
    revisionProposalBaseMissing:
      "La propuesta de corrección no referencia una versión de documento existente",
    revisionProposalBaseStale:
      "El documento pasó de {baseDocumentVersionId} a {currentVersionId}",
    revisionProposalDocumentMissing: "No se encontró el documento",
    revisionProposalIdempotencyConflict:
      "El mismo requestId ya se usó para otra decisión sobre una propuesta de corrección",
    revisionProposalNotFound: "No se encontró la propuesta de corrección",
    revisionProposalVersionConflict:
      "La propuesta de corrección ya está en estado {status}",
    revisionRequestedNoop:
      "La IA no produjo una versión con los cambios sustanciales solicitados",
    revisionSessionSourceNotCurrent:
      "El manuscrito de origen ya no es el capítulo actual de la sesión",
    revisionSourceManuscriptMissing:
      "La tarea de origen no tiene un manuscrito completo que se pueda corregir",
    revisionSourceNotAwaitingManuscript:
      "Solo se puede pedir otra corrección de IA para un manuscrito de capítulo que espere al autor",
    revisionSourceScopeMismatch:
      "El manuscrito de origen no pertenece al proyecto y capítulo actuales",
    routeNotFound: "No se encontró la ruta",
    runActionNotAvailable:
      "La tarea no admite esta acción ahora; se esperaba el motivo de espera {expected}",
    runLeaseExpired:
      "El permiso temporal del proceso venció mientras ejecutaba el paso",
    runLeaseLost:
      "El permiso temporal de la tarea {runId} no pertenece a {workerId}",
    runNotFound: "La tarea no existe en este proyecto",
    runNotResumable: "La tarea {runId} en estado {status} no se puede reanudar",
    runPartialNotRecoverable:
      "La tarea {runId} en estado {status} no puede usar un texto parcial",
    runPolicyInvalid: "Falta {key} en la política de la tarea",
    runRecipeDuplicateStep:
      "Los IDs, órdenes y claves de idempotencia de los pasos deben ser únicos",
    runRetryCollision:
      "El ID de la tarea de reintento coincide con el de otro proyecto",
    runRetryNoTarget:
      "La tarea fallida no tiene un capítulo de destino y no se puede reintentar",
    runRetryNotFailedChapter:
      "Solo se pueden reintentar tareas de capítulo fallidas",
    runRetryOwnedByAutopilot:
      "La sesión de creación continua {sessionId} administra este capítulo; reintentar o ajustar el proceso desde esa sesión",
    runStepAttemptsExhausted: "El paso {stepId} agotó sus reintentos",
    runStepNotFound: "El paso de tarea {id} no existe",
    runStepNotRunning: "El paso {stepId} no está en ejecución",
    runStepNotStartable:
      "No se puede iniciar el paso {stepId} en estado {status}",
    runStreamNotFound: "No existe un flujo parcial coincidente",
    runStreamTooShort:
      "El manuscrito parcial tiene menos de {min} caracteres; solo se puede descartar o regenerar",
    runTargetMissing: "La tarea de capítulo no tiene un nodo de destino",
    runTargetNotChapter: "El destino de producción debe ser un capítulo",
    runTerminal: "La tarea ya terminó con estado {status}",
    sceneAdoptionNotFound: "La incorporación de escena {id} no existe",
    sessionQuotaExhausted:
      "Esta sesión de prueba agotó sus 60 llamadas al modelo.",
    sessionRequired: "Se requiere verificación humana.",
    settlementChangesInvalid:
      "Los datos del conjunto de cambios no son compatibles",
    settlementConflict:
      "Estos cambios de la historia entran en conflicto con el canon actual",
    skillNameConflict:
      "Ya existe una habilidad de escritura con este nombre; elegir otro",
    skillNotFound: "No se encontró la habilidad de escritura",
    skillPackageDuplicateReference:
      "El ZIP de habilidad contiene una ruta de referencia duplicada",
    skillPackageInvalidZip: "No se pudo leer el ZIP de habilidad",
    skillPackageManifestTooLarge:
      "El tamaño sin comprimir de SKILL.md supera el límite de seguridad",
    skillPackageMissingManifest: "Falta SKILL.md en la raíz del ZIP",
    skillPackageTooLarge:
      "El tamaño sin comprimir del ZIP de habilidad supera el límite de seguridad",
    skillPackageTooManyEntries:
      "El ZIP de habilidad contiene más entradas que las permitidas",
    skillPackageTooManyReferences:
      "No puede haber más de 100 documentos de referencia",
    skillPackageUnsafePath: "El ZIP de habilidad contiene una ruta insegura",
    storyBranchNotFound: "La rama de historia {id} no existe",
    storyCompassNotFound: "Todavía no se definió una brújula para la historia",
    storyPersonaNotFound: "El perfil de personaje {id} no existe",
    storySteerNotFound: "La instrucción creativa {id} no existe",
    storyTurnNotFound: "El turno de historia {id} no existe",
    styleNameConflict: "Ya existe un estilo con este nombre; elegir otro",
    styleExtractIdempotencyConflict:
      "El mismo requestId ya se usó para otra extracción de estilo; actualizar y reintentar.",
    swipeContentEmpty: "La propuesta de IA no puede estar vacía",
    swipeTurnInvalid:
      "Una variante solo se puede vincular a un turno de IA de la rama actual",
    swipeTurnMismatch: "La propuesta no pertenece a este turno",
    swipeTurnNotAssistant: "Solo se pueden generar variantes para turnos de IA",
    textRangeInvalid:
      "La selección está fuera del intervalo de la versión actual",
    timelineCauseCycle:
      "Los eventos de la cronología no deben formar un ciclo causal",
    timelineCauseNotFound: "El antecedente causal {causeId} no existe",
    timelineCauseSelf:
      "Un evento de la cronología no puede causarse a sí mismo",
    timelineNotFound: "No se encontró el evento de cronología",
    timelineVersionConflict: "El evento cambió; actualizar antes de editar",
    turnBranchInvalid: "No se pueden agregar turnos a esta rama",
    turnContentEmpty: "El contenido del turno no puede estar vacío",
    turnstileRejected: "La verificación humana falló; volver a intentarlo.",
    turnstileUnavailable:
      "El servicio de verificación humana no está disponible temporalmente.",
    unsupportedMediaType: "La solicitud debe usar el tipo de contenido JSON.",
    turnSwipeNotFound: "La variante del turno {id} no existe",
    workerMissing: "El paso {kind} no tiene un proceso registrado",
  },
};
