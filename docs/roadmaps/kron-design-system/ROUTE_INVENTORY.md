# Inventario de rutas, módulos y flujos

Fuente: `frontend/src/app/router/routes.ts` (15 rutas), `App.tsx` (permisos de UI), imports de cada página y las suites de `frontend/tests`. Complejidad: **B** baja, **M** media, **A** alta y **MA** muy alta. Prioridad de migración según [MIGRATION_STRATEGY](MIGRATION_STRATEGY.md).

## 1. Rutas

| Ruta | Título | Página | Permiso de UI | Etapa |
|---|---|---|---|---|
| `/login` | Iniciar sesión | `LoginPage` | Público | E04 |
| `/` | Chat documental | `ChatPage` | `use_chat` o superusuario | E06 |
| `/documents` | Documentos | `DocumentSearchPage` (vista `all`) | Autenticado | E05 |
| `/documents/assignments` | Asignaciones | `DocumentSearchPage` | Autenticado | E05 |
| `/documents/managed` | Documentos gestionados | `DocumentSearchPage` | Autenticado | E05 |
| `/documents/notifications` | Notificaciones | `DocumentSearchPage` | Autenticado | E05 |
| `/documents/folders` | Carpetas | `DocumentSearchPage` | Autenticado | E05 |
| `/documents/favorites` | Favoritos | `DocumentSearchPage` | Autenticado | E05 |
| `/applications` | Aplicaciones | `ApplicationsPage` | `use_google_drive` o `use_sharepoint` | E05 |
| `/applications/google-drive` | Google Drive | `ApplicationsPage` | Igual | E05 |
| `/studio` (`?artifact=<id>`) | Knowledge Studio | `StudioPage` | Autenticado (servicio opcional) | E06 |
| `/settings/ai` | Configuración de IA | `SettingsAIPage` | `manage_ai_settings` o superusuario | E06 |
| `/admin` | Administración | `AdminPage` | Admin de tenant | E07 |
| `/admin/audit` | Auditoría de seguridad | `AuditLogsPage` | Admin de tenant | E07 |
| `/profile` | Mi perfil | `ProfilePage` | Autenticado | E07 |

Una ruta desconocida redirige a `/`. Si no hay permiso, redirige a `/documents`. Los permisos de UI son orientativos: el servidor decide.

Superficies transversales: `AppShell`, `Sidebar` (navegación, recientes, tema, cuenta), `CommandPalette` (`Ctrl+K`), `ErrorBoundary` y `PageState`. Superficie pública fuera de la SPA: la landing `index.html` (GitHub Pages).

## 2. Módulos

### M01 · Landing pública
- **Archivos:** `index.html` (1 082 líneas), `docs/assets/landing.css` (839), `docs/assets/landing.js` (119) y `docs/assets/screenshots/*.webp`.
- **Secciones:** inicio, características, capturas, IA flexible, instalación, arquitectura y open source. Switcher de tema y fuentes locales.
- **Microservicios:** ninguno. **Complejidad:** M. **Estado visual:** dark-first con identidad propia; no usa tokens de la app.
- **Riesgos:** romper rutas relativas en GitHub Pages; promesas comerciales sin respaldo.
- **KDS aplicable:** `.kron`, `k-container`, `k-grid`, `k-card`, `k-button`, `k-nav` y plantilla "Landing".
- **Pruebas:** Lighthouse manual registrado en `docs/ROADMAP.md`. **Faltan:** axe automatizado, enlaces y captura comparada.
- **Prioridad:** P2 (E03). **Depende de:** E01.

### M02 · Autenticación (login, registro, configuración inicial, recuperación, Google OIDC)
- **Archivos:** `pages/LoginPage`, `features/auth/ui/{LoginForm, GoogleLogin, PasswordRecovery}`, `features/auth/api`, `app/providers/AuthProvider` y `session-clients`.
- **Componentes:** `Brand`, `Button`, campos nativos y `ThemeSwitcher`.
- **Microservicios:** Auth (8001). **Complejidad:** A, por los modos Bearer y cookie, CSRF, bootstrap y nonce de Google.
- **Estado visual:** cuidado, con ventana de acceso glass.
- **Riesgos:** romper autofill, nombres accesibles o el flujo OIDC; regresión de seguridad.
- **KDS:** `k-field`, `k-input`, `k-button`, `k-alert`, `k-card` y plantilla "Autenticación".
- **Pruebas:** `auth-response`, `cookie-session*`, `ollama-and-registration.api`, `setup-status.spec` (4), `google-login.spec` (2), `modern-ui.spec` y `session-admin.spec`. **Faltan:** captura de cada estado (registro, recuperación, error) y prueba de densidad.
- **Prioridad:** P1 (E04-C13). **Depende de:** E02 (formularios y alertas).

### M03 · Layout, navegación y paleta de comandos
- **Archivos:** `shared/layouts/AppShell.tsx`, `widgets/Sidebar`, `widgets/CommandPalette`, `shared/components/ThemeSwitcher`, `shared/hooks/useSidebarState` y `useMediaQuery`, y `styles/navigation.css`.
- **Microservicios:** Conversation (recientes en la barra lateral). **Complejidad:** A.
- **Estado visual:** consistente en escritorio. Defectos VA-01 (doble menú móvil) y VA-02 (tablet).
- **Riesgos:** foco del drawer, `Ctrl+K`, persistencia del colapso, permisos de los ítems.
- **KDS:** `k-shell`, `k-nav`, `k-toolbar`, `data-k-commands` (no sustituye la paleta React), `k-dialog` y `k-avatar`.
- **Pruebas:** `app-router`, `modern-ui.spec` y `krondocs-design-system.spec`. **Faltan:** drawer móvil, tablet, paleta con teclado completo y cambio de densidad.
- **Prioridad:** P0 (E04). **Depende de:** E01 y E02 (botones, navegación y diálogo).

### M04 · Biblioteca documental (todos, recientes, búsqueda, vista grid/lista y KPIs)
- **Archivos:** `pages/DocumentSearchPage` (1 093 líneas), `features/document-search/{ui, hooks, api}`, `features/document-library`, `features/documents` (subida y sondeo de estado) y `styles/documents.css`.
- **Microservicios:** DocSearch, DocLibrary, RagDocEmbedding (ingesta y estado) y DocAccess (vista previa). **Complejidad:** MA.
- **Riesgos:** paginación, sondeo de procesamiento, filtros por tenant y estados vacíos falsos (cubiertos por pruebas).
- **KDS:** `k-toolbar`, `k-input`, `k-button`, `k-card`, `k-badge`, `k-grid`, `k-skeleton` y `k-alert`.
- **Pruebas:** `library-*`, `document-workflow`, `modern-ui.spec` y `krondocs-design-system.spec`. **Faltan:** prueba de componente de `DocumentResultCard` y regresión visual grid/lista.
- **Prioridad:** P1 (E05-C01). **Depende de:** E04 y la extracción previa de subcomponentes (E05-C01-T001).

### M05 · Carpetas y favoritos
- **Archivos:** `features/document-library/ui/{CreateFolderDialog, MoveDocumentModal, LibraryPagination}` y `library-controller.ts`.
- **Microservicios:** DocLibrary. **Complejidad:** M.
- **KDS:** `k-dialog`, `k-field`, `k-nav` (paginación) y `k-button`.
- **Pruebas:** `library-pagination`, `library-permissions`, `library-versions-tags`, `session-admin.spec` (diálogo de carpeta) y `modern-ui.spec` (envío duplicado). **Faltan:** captura de `/documents/folders` y `/documents/favorites`.
- **Prioridad:** P1 (E05-C02). **Depende de:** E02-C10 (diálogos).

### M06 · Carga, procesamiento e importación (subida, Markdown/ZIP, Drive)
- **Archivos:** `features/documents/{api, lib/document-status}`, `features/markdown-import/MarkdownBatchImportCard`, `features/google-drive-import/*` (13 archivos) y `pages/ApplicationsPage`.
- **Microservicios:** RagDocEmbedding (extracción y OCR con pytesseract en el backend; **no hay UI de OCR específica**) y GoogleDriveImport. **Complejidad:** A, por OAuth PKCE, Picker externo y sondeo.
- **KDS:** `k-card`, `k-button`, `k-alert`, `k-spinner` y `k-table` (historial). Barra de progreso: **falta en KDS**.
- **Pruebas:** `drive-controller`, `drive-import-*`, `drive-oauth`, `drive-picker`, `drive.spec` (6) y `tracked-transfer`. **Faltan:** captura de errores de importación.
- **Prioridad:** P1 (E05-C03 y C04). **Depende de:** E02-C16 (progreso).

### M07 · Visores y vista previa
- **Archivos:** `features/document-access/ui/DocumentPreviewModal` y `styles/dialogs.css`.
- **Microservicios:** DocAccess. **Complejidad:** M. **Riesgos:** URL privadas y revocación de blobs.
- **KDS:** `k-dialog` y `k-toolbar`. Visor: extensión de dominio KronDocs.
- **Pruebas:** cubiertas de forma indirecta. **Faltan:** prueba de foco y tamaños del visor.
- **Prioridad:** P2 (E05-C06).

### M08 · Asignaciones, notificaciones, firmas y aprobaciones
- **Archivos:** `features/document-access/{ui/AssignmentWorkflow, hooks/useWorkflowList, api}`. Estados `SIGNED` y `APPROVED`, motivo y `signature_value` obligatorios.
- **Microservicios:** DocAccess y Auth (usuarios). **Complejidad:** A.
- **KDS:** `k-card`, `k-badge` con `data-status`, `k-field`, `k-button` y `k-alert`.
- **Pruebas:** `document-workflow` y `krondocs-design-system.spec` (6 casos de asignaciones, bandejas y firma). **Faltan:** regresión visual por estado.
- **Prioridad:** P1 (E05-C08 y C09).

### M09 · Transferencias y exportación PDF
- **Archivos:** `shared/components/TransferModal`, `features/transfers`, `features/document-export/{ExportHistory, export-controller}`.
- **Microservicios:** DocTransfer y DocExport. **Complejidad:** M.
- **KDS:** `k-dialog`, `k-table` o lista, `k-badge` y `k-button`.
- **Pruebas:** `transfer-*`, `tracked-transfer`, `export-*` y `export.spec` (3). **Prioridad:** P2 (E05-C10).

### M10 · Chat RAG, conversaciones, historial, citas y Markdown seguro
- **Archivos:** `pages/ChatPage`, `widgets/{ChatComposer, ChatMessages}`, `features/chat/{Message, SafeMarkdown, SourceList, hooks, api}`, `features/conversations` y `styles/chat.css` (946 líneas).
- **Microservicios:** RagDocChat, Conversation, RagDocEmbedding (adjuntos), DocExport y DocTransfer. **Complejidad:** MA.
- **Riesgos:** sanitización, scroll, citas clicables, lectura editorial y streaming.
- **KDS:** `k-button`, `k-input` (composer), `k-badge` y `k-alert`. Burbujas, citas, prosa y código: **extensión KronDocs** con propuesta a KDS.
- **Pruebas:** `safe-markdown`, `export-references`, `modern-ui.spec` y `krondocs-design-system.spec` (lectura editorial). **Faltan:** regresión visual de una conversación con citas y tablas Markdown.
- **Prioridad:** P1 (E06-C01 a C06).

### M11 · Agentes, Code Mode y Human-in-the-Loop
- **Archivos:** `features/agents/{components/AgentRunPanel, AgentModeSelector, AgentHistoryList, hooks/useAgentExecution, api/agents.stream}`.
- **Microservicios:** AgentOrchestrator (opcional), CodeSandboxRunner (vía orquestador) y KnowledgeStudio (MCP). **Complejidad:** MA.
- **KDS:** `k-nav` o pestañas para el selector de modos, `k-card`, `k-badge`, `k-alert` (aprobación) y `k-button`.
- **Pruebas:** `agents-*.test` (4 suites) y `agents.spec` (3). **Faltan:** captura de cada estado del run (pendiente, aprobación, error, cancelado).
- **Prioridad:** P1 (E06-C07 a C09).

### M12 · Knowledge Studio (artefactos, flashcards SM-2 y cuestionarios)
- **Archivos:** `pages/StudioPage` (534 líneas), `features/studio/{InteractiveQuizPanel, OfflineFlashcardDeck, VerifiedVisualsPanel, studioExport, api}`.
- **Microservicios:** KnowledgeStudio (opcional), RagDocChat y DocSearch. **Complejidad:** A.
- **KDS:** `k-check`, `k-card`, `k-button`, `data-k-tabs` (generar y mis artefactos) y `k-table`.
- **Pruebas:** `studio.api`, `sm2-offline` y `verified-visuals`. **Faltan:** prueba de navegador de Studio, quiz con teclado y deep link `?artifact=`.
- **Prioridad:** P2 (E06-C10 a C13).

### M13 · Configuración de IA (Groq y Ollama)
- **Archivos:** `pages/SettingsAIPage` (512 líneas), `features/settings-ai/{ui/OllamaConfigPanel, api}`.
- **Microservicios:** Auth (integraciones de IA cifradas). **Complejidad:** M.
- **Riesgos:** exposición de la clave (campo `password`) y progreso de descarga de modelos.
- **KDS:** `k-field`, `k-input`, `k-check` (radio), `k-alert`, `k-table` y `k-badge`.
- **Pruebas:** `settings-ai.api`, `ollama-and-registration.api` y `agents.spec` (Ollama). **Prioridad:** P2 (E06-C14 y C15).

### M14 · Administración multiempresa (empresas, áreas, usuarios, grupos y permisos)
- **Archivos:** `pages/AdminPage` (888 líneas) + `AdminPage.css` (355), `features/tenant-admin/{ui/AdminPanel, api}` y `features/auth/api/user-management.api`.
- **Microservicios:** Auth. **Complejidad:** MA, por aislamiento de tenant, envíos duplicados y conflictos.
- **KDS:** `k-field`, `k-input`, `k-table`, `k-card`, `k-dialog`, `k-badge` y `k-alert`.
- **Pruebas:** `session-admin.spec` (envío duplicado, conflictos y cambio de tenant). **Faltan:** pruebas de componentes de tabla y permisos.
- **Prioridad:** P1 (E07-C02 a C05).

### M15 · Auditoría de seguridad
- **Archivos:** `pages/AuditLogsPage` y `features/audit-logs/api`.
- **Microservicios:** Auth (`audit_logs`). **Complejidad:** B. Defecto VA-05.
- **KDS:** `k-table`, `k-toolbar`, `k-input` y `k-button`.
- **Pruebas:** `audit-logs.api`. **Faltan:** navegador con axe y tabla en móvil.
- **Prioridad:** P2 (E07-C07). Buen candidato para el **piloto** de E01-C11 por su bajo riesgo.

### M16 · Perfil de usuario
- **Archivos:** `pages/ProfilePage` (851 líneas) + `ProfilePage.css` (523), `features/profile/*`.
- **Microservicios:** Profile y Auth. **Complejidad:** A (avatar privado, conflictos y borradores).
- **KDS:** `k-field`, `k-input`, `k-avatar`, `k-card` y `k-button`.
- **Pruebas:** `profile-*`, `private-avatar` y `profile.spec` (5). **Faltan:** captura de línea base de `/profile`.
- **Prioridad:** P2 (E07-C12).

## 3. Funcionalidades mencionadas sin UI propia

| Funcionalidad | Situación |
|---|---|
| OCR | Ocurre en el backend (RagDocEmbedding). La UI solo muestra estado de procesamiento |
| SharePoint | Solo como permiso (`use_sharepoint`); no hay integración en UI |
| Integraciones MCP | Consumidas por AgentOrchestrator; sin pantalla de configuración |
| Selector de empresa | Se cambia el tenant desde Admin. No hay selector global en el layout (propuesta E04-C08) |
| Selector de densidad | No existe; lo introduce E04-C10 |
