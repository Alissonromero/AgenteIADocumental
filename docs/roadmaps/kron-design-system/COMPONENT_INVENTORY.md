# Inventario de componentes

Clasificación por capa (Atomic Design aplicado al código real) y alcance: **G** genérico (candidato a KDS), **D** dominio documental (KronDocs) y **N** negocio o feature. Los usos se contaron con `grep` sobre `frontend/src` en `develop@45a52ec`.

## 1. Primitivas compartidas (`shared/components`)

| Componente | Nivel | Alcance | Usos | Hoja CSS | Equivalente KDS |
|---|---|---|---|---|---|
| `Button` | Átomo | G | 51 | `primitives.css` | `.k-button` |
| `IconButton` | Átomo | G | 3 | `primitives.css` | `.k-button` (sin variante cuadrada) |
| `Badge` | Átomo | G (tonos `ai`, `verified` y `pending`: D) | 4 | `primitives.css` | `.k-badge` + `data-status` |
| `Brand` | Átomo | D | 2 | `primitives.css` | — (logo de producto) |
| `ThemeSwitcher` | Molécula | G | 1 | `primitives.css` | — |
| `PageHeader` | Molécula | G | 3 | `primitives.css` | `.k-toolbar` (parcial) |
| `PageState` | Molécula | G | Varios | `primitives.css` | `.k-alert` y `.k-spinner` (parcial) |
| `ModalDialog` | Organismo | G | 10 | `dialogs.css` + `ModalDialog.css` | `.k-dialog` |
| `ConfirmModal` | Organismo | G | 1 | `ConfirmModal.css` | `.k-dialog` |
| `TransferModal` / `TransferWarning` | Organismo | N | 2 | `dialogs.css` | `.k-dialog` + contenido de dominio |
| `ErrorBoundary` | Utilidad | G | 1 | — | No aplica |

## 2. Layouts y widgets

| Componente | Nivel | Alcance | Hoja | Equivalente KDS |
|---|---|---|---|---|
| `AppShell` | Plantilla | G | `navigation.css` | `.k-shell` (grid de 15 rem, sin drawer) |
| `Sidebar` (nav, recientes, cuenta, tema, colapso) | Organismo | G + N | `navigation.css` | `.k-nav` (sin colapso ni secciones) |
| `CommandPalette` (`Ctrl+K`, permisos) | Organismo | G | `chat.css` | `data-k-commands` (DOM estático; no React) |
| `ChatComposer` (adjuntos, voz, envío) | Organismo | D | `chat.css` | `.k-input` (parcial) |
| `ChatMessages` + `Message` | Organismo | D | `chat.css` | — |

## 3. UI de features

| Componente | Feature | Alcance | Patrones visuales |
|---|---|---|---|
| `LoginForm`, `GoogleLogin`, `PasswordRecovery` | auth | N | Formulario, alerta y botón de proveedor |
| `SafeMarkdown` | chat | D | Prosa, tablas, código y enlaces seguros |
| `SourceList` | chat | D | Fuentes verificadas y citas `[Fuente N]` |
| `AgentModeSelector` | agents | D | Selector segmentado en píldora |
| `AgentRunPanel`, `AgentHistoryList` | agents | D | Línea de tiempo, estados, código y aprobación HITL |
| `DocumentResultCard`, `DocumentSearchBar` | document-search | D | Tarjeta de documento, menú de acciones y búsqueda |
| `LibraryPagination`, `CreateFolderDialog`, `MoveDocumentModal` | document-library | G / D | Paginación y diálogos de formulario |
| `AssignmentWorkflow`, `DocumentPreviewModal` | document-access | D | Tarjetas de flujo, firma y visor |
| `ExportHistory` | document-export | D | Lista paginada con estados |
| `GoogleDriveApplication`, `GoogleDriveImportModal`, `DriveHistory`, `ImportAttemptNotice` | google-drive-import | N | Tarjeta de conector, `<dialog>` propio, historial y aviso |
| `MarkdownBatchImportCard` | markdown-import | N | Zona de carga y resultado |
| `OllamaConfigPanel` | settings-ai | N | Formularios, tabla de modelos y progreso |
| `InteractiveQuizPanel`, `OfflineFlashcardDeck`, `VerifiedVisualsPanel` | studio | D | Tarjetas de estudio, opciones y visuales verificados |
| `AdminPanel` | tenant-admin | N | Formularios y listas de administración |
| `ProfilePermissions` | profile | N | Lista de definiciones |

## 4. Patrones CSS sin componente React

Familias de clases detectadas (prefijos más frecuentes en `className`) que hoy se repiten como marcado y que conviene encapsular al migrar:

| Patrón | Dónde | Propuesta |
|---|---|---|
| Tarjeta KPI (`kpi-*`, Bento) | Documentos, Studio y Admin | `KpiCard` (D, sobre `.k-card`) y propuesta `k-stat` a KDS |
| Subpestañas de vistas (`documents-subtabs`) | Documentos | `Tabs` sobre `data-k-tabs` o `k-nav` + `aria-current` |
| Formularios `settings-ai-*`, `profile-*` y `admin-*` | Configuración, Perfil y Admin | `Field`, `TextInput`, `Select` y `FormSection` |
| Tablas `.ui-*` | Studio, Auditoría y Ollama | `DataTable` sobre `.k-table` |
| Estados vacíos y error en línea | Varias | `EmptyState` e `InlineAlert` |
| Menú de acciones (⋮) de tarjeta | Documentos | `ActionMenu`: falta en KDS |
| Selector segmentado (tema y modos de chat) | Sidebar y Chat | `SegmentedControl`: falta en KDS |
| Grilla decorativa y glass del lienzo | `global.css` y `tokens.css` | Retirar en E09 si D-01 lo confirma |

## 5. Duplicaciones detectadas

| Duplicación | Instancias | Acción |
|---|---|---|
| Composición `AppShell` + `Sidebar` + `useSidebarState` por página | 8 páginas | Layout autenticado único (E04-C01) |
| Cabeceras de página propias en lugar de `PageHeader` | Documentos, Admin, Perfil, Chat y Aplicaciones | Unificar (E04-C02) |
| `<dialog>` propio fuera de `ModalDialog` | `DriveHistory` y `GoogleDriveImportModal` | Migrar a `Dialog` (E02-C10) |
| Botones con estilos locales | 130 `<button>` directos | `Button` e `IconButton` (E02-C02) |
| Estilos de formulario por página | `ProfilePage.css`, `AdminPage.css` e `integrations.css` | Primitivas de campo (E02-C03) |
