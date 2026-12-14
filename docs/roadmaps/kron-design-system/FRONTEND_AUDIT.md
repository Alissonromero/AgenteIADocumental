# Auditoría técnica del frontend · línea base

Revisión `develop@45a52ec`, 14-12-2026, Windows 11 x64, Node 24.15.0. Las cifras salen de `git ls-files`, `grep` sobre `frontend/src` y de las ejecuciones listadas en la sección 9. No se modificó código.

## 1. Stack y dependencias

| Área | Versión / herramienta | Observación |
|---|---|---|
| UI | React 19.3.1, React DOM 19.3.1 | Versiones exactas |
| Lenguaje | TypeScript 6.0.3 (`strict`, `noUnused*`, `verbatimModuleSyntax`, `erasableSyntaxOnly`) | `tsc --noEmit` sin errores |
| Build | Vite 8.3.7 + `@vitejs/plugin-react` 6.3.0 | Alias `@/` → `src/` |
| Iconos | `lucide-react` 1.70.0 | Importado en 35 archivos `.tsx`; SVG inline `currentColor` |
| Estilos | CSS nativo, sin frameworks ni CSS-in-JS | 8 hojas globales + 5 hojas locales (2 de página grandes) |
| Calidad | ESLint 10 (`--max-warnings=0`), Prettier 3.9, `node --test`, Playwright 1.65 + `@axe-core/playwright` 4.14 | |
| Despliegue | Docker multi-stage `node:24-alpine` → `nginx-unprivileged` (fijado por digest), usuario 101, puerto 8080 | Configuración en runtime vía `runtime-config.js` |
| Runtime | `engines.node` `>=24.15.0 <25` | |

Solo hay tres dependencias de runtime. No se usan Redux, Zustand, React Router, Tailwind ni librerías de componentes.

## 2. Arquitectura de carpetas

```
frontend/src
├── app/        main.tsx, App.tsx, config/env, providers/{AuthProvider, ThemeProvider, session-clients}, router/{routes, useAppRouter}
├── pages/      9 páginas (Admin, Applications, AuditLogs, Chat, DocumentSearch, Login, Profile, SettingsAI, Studio)
├── widgets/    ChatComposer, ChatMessages, CommandPalette, Sidebar
├── features/   20 dominios (agents, audit-logs, auth, chat, conversations, document-access, document-export,
│               document-library, document-search, documents, google-drive-import, markdown-import, profile,
│               settings-ai, studio, tenant-admin, transfers)
├── entities/   auth, conversation, document, message (modelos)
└── shared/     api, components (12), hooks (3), layouts (AppShell), lib, styles (8 hojas), types, utils
```

- 142 archivos TypeScript (58 `.tsx`, 84 `.ts`) y 23 953 líneas en `src`, CSS incluido.
- Las capas siguen un enfoque tipo Feature-Sliced. ESLint impide que `shared/` y `entities/` importen capas superiores y obliga a usar el alias `@/`.
- El enrutamiento es propio (`useAppRouter`): 15 rutas fijas, `pushState`/`popstate` y títulos con `Record<AppRoute, string>`. Las páginas se cargan con `lazy`. Los permisos de UI se evalúan en `App.tsx`; la autorización efectiva es del servidor.
- Cada página compone su propio `AppShell` + `Sidebar` + `useSidebarState`. Ese patrón está **repetido en 8 páginas**: no existe un layout de aplicación único.

## 3. Componentes reutilizables (`shared/components`)

| Componente | Líneas | Uso real | Nota |
|---|---:|---|---|
| `Button` | 34 | 51 usos | Variantes `primary/secondary/ghost/danger`, `busy`, `forwardRef` |
| `IconButton` | 17 | 3 usos | Exige `aria-label` |
| `Badge` | 39 | 4 usos | 9 tonos semánticos |
| `PageHeader` | 51 | 3 páginas (AuditLogs, SettingsAI, Studio) | Admin, Profile y Documentos tienen cabeceras propias |
| `ModalDialog` | 79 | 10 consumidores | `<dialog>` nativo, foco y restitución |
| `ConfirmModal` | 46 | Documentos | Sobre `ModalDialog` |
| `TransferModal` / `TransferWarning` | 136 / 17 | Chat y Documentos | Dominio de transferencias en `shared/` |
| `ThemeSwitcher` | 80 | Sidebar | 3 estados (Oscuro · Claro · Sistema) |
| `Brand` | 53 | Login y Sidebar | Lockup e isotipo |
| `PageState` | 26 | App y páginas | Carga, vacío y error de página |
| `ErrorBoundary` | 33 | App | `resetKey` por ruta |

**Infrautilización de primitivas:**

| Elemento | Componente compartido | Elemento HTML directo |
|---|---:|---:|
| Botones | 51 `<Button>` + 3 `<IconButton>` | 130 `<button>` |
| Campos | — | 52 `<input>`, 12 `<select>`, 5 `<textarea>` |
| Tablas | — | 2 `<table>` (AuditLogs y SafeMarkdown) |

Los archivos con más `<button>` directos son `DocumentSearchPage` (16), `AssignmentWorkflow` (13), `ProfilePage` (11), `Sidebar` (8) y `DocumentResultCard` (8). No hay primitivas de campo, select, tabla, tarjeta, alerta, estado vacío, tooltip, menú ni pestañas.

## 4. Estilos y tokens

| Métrica | Valor |
|---|---:|
| Líneas CSS totales | 4 864 en 14 archivos (`chat.css` 946, `primitives.css` 653, `documents.css` 595, `integrations.css` 566, `ProfilePage.css` 523…) |
| Propiedades personalizadas declaradas en `tokens.css` | 106 |
| Selectores de clase únicos | 378 |
| Colores hex fuera de `tokens.css` | 18 |
| `rgb()/rgba()` en CSS | 41 |
| `!important` | 7 |
| `@media` | 16 (puntos de corte 480, 600, 620, 760 ×6, 800, 920 y 1100 px) |
| `style={{…}}` en TSX | 19 |
| `className=` en TSX | 607 |
| CSS de producción | `index-*.css` 60,8 kB (11,4 kB gzip), más 14,6 kB repartidos en hojas por página |

- Temas: `[data-theme]` en `<html>`. Oscuro es el valor por defecto en `:root`. `ThemeProvider` resuelve `system` con `matchMedia` y persiste en `krondocs:theme` + `blandskron:theme` (legado).
- Tipografía autohospedada: Inter (variable), Sora, Source Serif 4 y JetBrains Mono (latin + latin-ext, OFL).
- Estética actual: glassmorphism (`--glass-blur`), grilla decorativa de 32 px en el lienzo, radios de 8 a 24 px y sombras. Esto difiere de la dirección minimalista de KDS (radio único de 8 px, sin sombra).
- ESLint bloquea 7 tokens fantasma, pero no hay stylelint ni control de colores literales en CSS.
- Puntos de corte dispersos y no tokenizados: 9 valores distintos.

## 5. Estado, servicios e integraciones

- Contexto global solo para sesión (`AuthProvider`) y tema (`ThemeProvider`). El resto es estado local más controladores por dominio (`library-controller`, `export-controller`, `drive-controller`, `transfer-controller`, `profile-controller`), protegidos frente a cambios de identidad y tenant.
- `shared/api/httpClient.ts` centraliza el modo Bearer o cookie HttpOnly, CSRF y errores. 13 URL base `VITE_*` se inyectan en runtime.
- Streaming SSE de agentes en `features/agents/api/agents.stream.ts`. La entrada Markdown pasa por `SafeMarkdown` (render como elementos React, sin `dangerouslySetInnerHTML`: 0 apariciones).
- Microservicios consumidos: Auth, Profile, RagDocChat, RagDocEmbedding, DocSearch, DocAccess, DocLibrary, DocTransfer, DocExport, GoogleDriveImport, Conversation, KnowledgeStudio (opcional) y AgentOrchestrator (opcional).

## 6. Accesibilidad (estática)

- 185 atributos `aria-*`. Roles: `status` (30), `alert` (25), `presentation` (6), `group` (4), `dialog` (3), `region` (2), `listbox`/`option` (1). Skip link, foco visible de 3 px y soporte de `prefers-reduced-motion`, `prefers-reduced-transparency`, `prefers-contrast` y `forced-colors`.
- 25 `role="alert"` es un número alto. Revisar si todos los mensajes son urgentes (ver la regla de KDS sobre `role=alert` solo para urgencias dinámicas).
- Playwright + axe pasa en claro, oscuro, 320 px y 390 px (ver la sección 9). No hay prueba manual con lector de pantalla registrada.

## 7. Seguridad del frontend

- Sin `dangerouslySetInnerHTML`, `eval` ni `alert/confirm`. Markdown sanitizado por construcción. CSV exportado con protección (Studio).
- nginx con `nosniff`, `DENY` y `Referrer-Policy`, y `no-store` en `index.html`. **No hay `Content-Security-Policy`**. Es una mejora aplicable al integrar hojas externas: la tarea KDS-E08-C15-T001 la evalúa.
- Los valores `VITE_*` son públicos por diseño. El modo Bearer guarda tokens en `localStorage`; el modo cookie es opcional.

## 8. Rendimiento (build de producción)

| Métrica | Valor |
|---|---:|
| Tiempo de `vite build` | 571 ms |
| JS total | 495,6 kB (161,1 kB gzip) en 24 fragmentos |
| Fragmento inicial `index-*.js` | 233,9 kB (73,9 kB gzip) |
| Fragmentos más grandes | `DocumentSearchPage` 50,1 kB, `ChatPage` 40,2 kB, `ThemeProvider` 34,5 kB |
| `dist/` total | ≈ 1,3 MB, fuentes incluidas |

`ThemeProvider-*.js` (34 kB) parece agrupar código compartido por Rollup. Conviene analizarlo con un visualizador de bundle (KDS-E00-C07-T001). No hay presupuestos de bundle ni Lighthouse de la app autenticada registrados.

## 9. Pruebas · línea base ejecutada

| Comando | Resultado | Duración |
|---|---|---:|
| `npm run format:check` | OK | 3 s |
| `npm run lint` | OK, 0 avisos | 3 s |
| `npm run typecheck` | OK | 4 s |
| `npm test` | **150/150** aprobadas (36 suites) | 5 s |
| `npm run build` | OK | 6 s |
| `npx playwright test` (Chromium) | **56/56** aprobadas (9 specs, axe incluido) | 61 s |
| `npm audit --omit=dev` | 0 vulnerabilidades | — |

Las pruebas unitarias cubren contratos HTTP, controladores, sesión y `SafeMarkdown`, pero no renderizado de componentes. Las de navegador cubren flujos con contratos simulados en loopback. **No hay regresión visual automatizada**: las capturas existentes son de documentación, no de comparación.

## 10. Deuda técnica priorizada

| ID | Deuda | Impacto | Prioridad |
|---|---|---|---|
| DT-01 | AppShell + Sidebar recompuestos en 8 páginas | Inconsistencia y coste de migrar el layout | P0 |
| DT-02 | 130 `<button>` y 69 campos sin primitiva | La migración a KDS exige tocarlos uno a uno | P0 |
| DT-03 | Páginas monolíticas: `DocumentSearchPage` 1 093 líneas, `AdminPage` 888, `ProfilePage` 851 | Riesgo alto de regresión al migrar | P1 |
| DT-04 | CSS por página (`ProfilePage.css`, `AdminPage.css`) con convenciones propias | Duplicación de patrones de tarjeta y formulario | P1 |
| DT-05 | 9 puntos de corte distintos; tablet de 768 px conserva la barra lateral completa | Contenido comprimido en tablet | P1 |
| DT-06 | 18 hex y 41 `rgb()` fuera de tokens, 7 `!important` | Tematización incompleta | P2 |
| DT-07 | `PageHeader` usado solo en 3 de 9 páginas | Jerarquía inconsistente | P1 |
| DT-08 | Sin regresión visual ni presupuesto de bundle | No se puede demostrar que la migración no rompe nada | P0 |
| DT-09 | Sin CSP en nginx | Defensa en profundidad | P2 |
| DT-10 | `TransferModal` (dominio) vive en `shared/` | Límite de capa difuso | P3 |

## 11. Compatibilidad

- Navegadores: solo Chromium verificado (Playwright). Firefox y WebKit no están en `playwright.config.js`.
- Offline y local: fuentes e iconos locales y sin CDN. Google Identity y Picker son opcionales y externos por naturaleza.
- Docker: build reproducible con `npm ci`. Integrar KDS solo añade una dependencia npm; no requiere red en runtime.
