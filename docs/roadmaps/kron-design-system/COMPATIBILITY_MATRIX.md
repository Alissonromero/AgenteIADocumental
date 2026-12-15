# Matriz de compatibilidad KronDocs ↔ KDS 0.1.0-alpha.1

Estados: **CD** compatible directamente, **CA** compatible mediante adaptación (adaptador React sobre clases `.k-*`), **EX** requiere extensión de KronDocs, **KDS** requiere desarrollo en KronDesignSystem, **INV** requiere investigación adicional y **NA** no aplica.

Alcance: **G** genérico del ecosistema KRON y **D** exclusivo del dominio documental.

## 1. Fundamentos y tokens

| Elemento KronDocs | Elemento KDS | Estado | Alcance | Nota |
|---|---|---|---|---|
| `[data-theme]` en `<html>` | `.kron[data-theme]` | CA | G | Colocar `.kron` y los atributos en `<html>` desde `ThemeProvider`. KDS no resuelve `system` |
| `ThemeProvider` (`dark` por defecto, `system`) | Host decide | CA | G | Conservar la lógica; decidir el tema predeterminado (D-05) |
| Escala `--space-1…12` (4–48 px) | `--kron-space-1…8` (4–32 px) | CA | G | Faltan 20 y 48 px en KDS. Alias temporales y propuesta FB-05 |
| Radios 8/12/16/24/pill | `--kron-radius` 8 px | EX | G | Reducir a 8 px según la dirección minimalista; el pill se conserva para badges |
| Elevación y glass | `--kron-shadow: none` | EX | G | Retirar glass (D-01). Elevación solo en overlays: propuesta FB-06 |
| Movimiento 150/180/240 ms | `--kron-motion` 160 ms | CD | G | |
| `prefers-reduced-motion` | Soportado | CD | G | |
| `prefers-reduced-transparency`, `prefers-contrast` | No soportado | EX | G | Conservar reglas locales hasta que KDS las incorpore (FB-11) |
| `forced-colors` | Foco con `Highlight` | CA | G | |
| Foco 3 px `--focus` | `outline 3px var(--kron-brand-focus)` | CD | G | |
| Colores neutros y superficies | `--kron-bg`, `canvas`, `surface`, `raised`, `divider` y `text*` | CA | G | Alias `--background → --kron-canvas`, etc. (E01-C04) |
| Primaria azul | `--kron-button-bg` negro + marca para acentos | INV | G | Decisión D-03 |
| Knowledge Blue `#699BFF` / `#1D4ED8` | Marca `krondocs` `#2563EB` (`#245fe2` / `#5c8af0`) | INV | G | Decisión D-02; requiere contraste verificado |
| Semánticos `success`, `warning`, `error` e `info` | `--kron-success`… | CA | G | Tonos distintos; verificar contraste |
| Semánticos `ai`, `verified-source` y `pending` | — | EX → KDS | G | Propuesta FB-04 (roles de procedencia e IA) |
| Inter y JetBrains Mono locales | Incluidas en `foundations.css` | CA | G | Evitar declaración doble de `@font-face` (INTEGRATION_STRATEGY §4) |
| Sora (display) | — | INV | G | Decisión D-04 |
| Source Serif 4 (lectura) | — | EX | D | Se conserva como extensión editorial |
| Iconos `lucide-react` inline | `.k-icon` con `<img>` e `invert` en oscuro | EX | G | No usar `.k-icon` con SVG inline. Propuesta FB-08 |
| Densidad | `data-density` 36/44/52 | CD | G | Nueva capacidad |
| Puntos de corte (9 valores) | `--kron-breakpoint` 48 rem | CA | G | Unificar a 48 rem más uno móvil (E04-C12) |

## 2. Componentes

| KronDocs | KDS | Estado | Alcance | Nota |
|---|---|---|---|---|
| `Button` (primary, secondary, ghost, danger, busy) | `.k-button` (primaria, `secondary`, `quiet`, `aria-busy`) | CA | G | `danger` → falta en KDS (FB-02). El hover subraya el texto (FB-03) |
| `IconButton` | `.k-button` | CA | G | Falta variante cuadrada solo-icono (FB-02) |
| `Badge` (9 tonos) | `.k-badge` + `data-status` | CA + EX | G/D | `ai`, `verified` y `pending` como extensión |
| Campos nativos | `.k-field`, `.k-input` | CA | G | Error con `aria-invalid` + `aria-describedby` |
| Checkbox, radio y switch | `.k-check` | CA | G | Switch sin estilo dedicado en KDS |
| `select` | `.k-input` | CA | G | Validar flecha y oscuro |
| `textarea` (composer) | `.k-input` | CA + EX | D | Composer con autoaltura: extensión |
| `ModalDialog`, `ConfirmModal` | `.k-dialog` | CA | G | Conservar la gestión de foco del adaptador |
| `PageHeader` | `.k-toolbar` | CA + EX | G | Falta eyebrow y descripción (FB-07) |
| `PageState` (carga, vacío, error) | `.k-spinner`, `.k-skeleton`, `.k-alert` | CA | G | Estado vacío: falta (FB-01) |
| Alertas en línea (`role=status/alert`) | `.k-alert` + `data-status` | CA | G | |
| Toasts o notificaciones globales | — | KDS | G | FB-01 |
| `ThemeSwitcher` (3 estados) | — | EX → KDS | G | Selector segmentado: FB-09 |
| Selector de modos de chat | — | EX → KDS | G | FB-09 |
| `AppShell` + drawer móvil | `.k-shell` | CA + EX | G | Drawer y colapso: FB-10 |
| `Sidebar` | `.k-nav` | CA + EX | G | Secciones, recientes y colapso |
| `CommandPalette` | `data-k-commands` | NA (se conserva React) | G | La versión KDS manipula DOM y no conoce permisos |
| Pestañas de vistas | `data-k-tabs` / `.k-nav` | CA | G | Usar el patrón ARIA sin `interactions.js` (React gestiona el estado) |
| Tooltip | `data-k-tip` | INV | G | Requiere un equivalente React (FB-12) |
| Menú de acciones (⋮) | — | KDS | G | FB-13 |
| `LibraryPagination` | Ruta y paginación (`k-nav`) | CA | G | |
| Tablas (Auditoría, Ollama y Studio) | `.k-table` | CA | G | Responsive y orden: FB-14 |
| Tarjeta de documento | `.k-card` | CA + EX | D | |
| KPI Bento | — | EX → KDS | G | `k-stat` (FB-15) |
| Avatar | `.k-avatar` | CD | G | |
| Progreso (subida y descarga de modelos) | — | KDS | G | FB-16 |
| Zona de carga de archivos | — | EX → KDS | G | FB-17 |
| Burbujas de chat | Plantilla "Conversación" (solo HTML) | EX → KDS | G | FB-18 |
| Citas `[Fuente N]` y fuentes verificadas | — | EX | D | Dominio documental |
| `SafeMarkdown` (prosa) | — | EX → KDS | G | `k-prose` (FB-19) |
| Bloques de código y Code Mode | `code/pre` en mono | CA + EX | G/D | |
| `AgentRunPanel` (HITL) | — | EX | D | Usa `k-card`, `k-alert` y `k-badge` |
| Flashcards y quiz | — | EX | D | |
| Visor de documentos | — | EX | D | |
| `Brand` | — | NA | D | Logo propio del producto |
| `ErrorBoundary` | — | NA | G | Lógica |

## 3. Conflictos de estilo previstos

| Conflicto | Causa | Mitigación |
|---|---|---|
| El CSS legado sin capa gana a KDS | KDS vive en `@layer kron` | Esperado y útil para convivir. Para migrar una pieza, retirar su regla legada en la misma tarea |
| Selectores globales legados (`button`, `input`, `h1…`) | `global.css` y `primitives.css` | Inventariar en E01-C07; encapsular el legado en `@layer krondocs-legacy` **por debajo** de `kron` solo tras validar |
| Doble `@font-face` Inter | KDS `foundations.css` + `tokens.css` legado | Ver INTEGRATION_STRATEGY §4 |
| `--kron-*` frente a `--*` legado con nombres distintos | Dos vocabularios | Puente de alias en un único archivo (`kds-bridge.css`) |
| `.k-icon` invierte color en oscuro | `filter: invert(1)` | No aplicar a `lucide-react` |
| Hover subrayado en `.k-button` | Decisión KDS | Aceptar o proponer cambio (D-06 y FB-03) |

## 4. Dependencias que podrían eliminarse después

- Ninguna dependencia npm de runtime: `lucide-react` se conserva porque KDS solo trae 15 SVG estáticos.
- Fuentes locales duplicadas (Inter y JetBrains Mono de `public/fonts`) si se adoptan las de KDS. Sora, si D-04 la retira.
- `blandskron:theme` (clave legada), cuando ya no haya consumidores (E09).
- Hojas globales `primitives.css`, `navigation.css`, `documents.css`, `integrations.css` y `dialogs.css`, de forma progresiva (E09-C01).

## Inventario de cascada · E01-C07-T001 · 15 de diciembre de 2026

Referencia de partida de06162. Se revisaron las hojas de [legacy/index.css](../../../frontend/src/shared/styles/legacy/index.css) frente a [core.css de KDS](https://blandskron.github.io/KronDesignSystem/dist/core.css) de la versión fijada en package-lock.json. Las reglas normales sin capa ganan a las de kron incluso con menor especificidad. Son conflictos potenciales al incorporar las clases indicadas. La tabla agrupa selectores por efecto y asigna la migración que debe preceder a su retirada.

| Origen y selectores | Testigo KDS y efecto | Migración que debe resolverlo |
| --- | --- | --- |
| [global.css](../../../frontend/src/shared/styles/legacy/global.css) líneas 1–19, universal, body y #root | El tamaño de caja coincide. El lienzo, altura, scroll y fuente se heredan del shell. | E09-C01-T001, limitar el reset al shell antes de cambiar capas |
| global.css 21–42, button, input, textarea, select y button:disabled | .k-button y .k-input heredan fuente, transición y cursor. La opacidad deshabilitada del botón es 0,55 frente a 0,65 de KDS. | E02-C02-T001 y E02-C03-T001 |
| global.css 43–56, controles, a, summary y :where(...):focus-visible | Foco de .k-button y .k-input con separación de 2 px frente a 3 px. Revisar también tap-highlight. | E02-C02-T001 y E02-C04-T001 |
| global.css 57–80, input excepto checkbox y radio, textarea, select y ::placeholder | .k-input conserva borde, fondo y relleno locales. Los controles nativos heredan el acento. | E02-C03-T001 y E02-C04-T001 |
| global.css 81–100, a, code, pre y kbd | El enlace puede ganar al color de a.k-button. El puente revierte reglas de enlaces y código en la capa kron. | E02-C01-T001 y E02-C02-T001 |
| global.css desde 101, svg, img, h1–h4, p y ::selection | Iconos, títulos y contenido de .k-card heredan límites de tamaño, tipografía, ajuste y selección. | E02-C01-T001 y E02-C01-T002 |
| global.css, medios de movimiento reducido y colores forzados, universal y pseudoelementos, button, input, select, textarea y dialog | Mantener la protección de accesibilidad para .k-button, .k-input y .k-dialog hasta verificar equivalencia. | E09-C01-T001 |
| [dialogs.css](../../../frontend/src/shared/styles/legacy/dialogs.css) 1–17, dialog, dialog::backdrop y dialog button | .k-dialog hereda fondo, límite y sombra. El color de .k-button dentro del diálogo requiere revisión al adoptar el adaptador. | E02-C10-T001 y E02-C10-T002 |
| [tokens.css](../../../frontend/src/shared/styles/legacy/tokens.css), :root, data-theme y html.kron | Esquema de color, fuentes y excepciones de alto contraste compartidas por todos los controles. | E09-C01-T001, conservar las excepciones accesibles |
| [chat.css](../../../frontend/src/shared/styles/legacy/chat.css), button.citation-chip:hover | Solo coincide al combinar citation-chip con .k-button. Revisar hover y foco al migrar el botón. | E02-C02-T002 |

Los descendientes con clases propias se revisan al migrar cada componente. E09-C01-T002 retira las hojas sin consumidores después de comprobar el orden y las capturas. Esta tarea conserva las reglas actuales.
