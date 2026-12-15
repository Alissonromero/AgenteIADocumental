# Investigación · KronDocs y KronDesignSystem

Este documento recoge la evidencia recogida en la tarea KDS-E00 el 14 de diciembre de 2026. Todo dato proviene de código, paquetes o ejecuciones reproducibles. Cuando un dato solo aparece en documentación ajena se indica como "declarado".

## 1. Revisiones analizadas

| Fuente | Referencia exacta | Observación |
|---|---|---|
| KronDocs | rama `develop`, commit `45a52ec` (rama de trabajo `feature/kds-roadmap-research`) | Estado tras renombrar los microservicios a `backend/<Nombre>` |
| KronDesignSystem `main` | `980c1229320e7b8849ce16c708780378ea0d41a2a8c8d6943dd19b6e5f70b168` (repositorio con SHA-256), 12-12-2026 | Último commit: publicación en GitHub Pages (#5) |
| KronDesignSystem `develop` | `848fde4b…` | Ancestro de `main`; sin cambios propios pendientes |
| Etiqueta | `v0.1.0-alpha.1` | Única etiqueta publicada |
| Paquete npm | `@blandskron/design-system@0.1.0-alpha.1` | Publicado el 12-12-2026 17:34 UTC |
| Catálogo | <https://blandskron.github.io/KronDesignSystem/> y `/showcase/` | Responden HTTP 200 |
| Landing KronDocs | <https://blandskron.github.io/KronDocs/> | Responde HTTP 200; fuente en `index.html` y `docs/assets/landing.*` |

## 2. KronDesignSystem (KDS)

### 2.1 Naturaleza y arquitectura

- Sistema **CSS-first y agnóstico de framework**. ADR 001 (núcleo estático): la clase `.kron` delimita cada raíz y recibe `data-theme`, `data-brand` y `data-density`. No se deben anidar raíces.
- ADR 002 (distribución): "No hay adaptadores de runtime". Los frameworks solo intervienen en fixtures de prueba. **No existen componentes React publicados.**
- ADR 003 (interacción): preferir elementos nativos (`button`, `dialog`, `details`). El estado, i18n y datos pertenecen al host. Tres comportamientos opcionales en `dist/interactions.js`: `data-k-tabs`, `data-k-tip` y `data-k-commands`.
- Todo el CSS se emite dentro de `@layer kron`. **Los estilos sin capa del consumidor tienen prioridad** (documentado en ARCHITECTURE.md y verificado en `dist/*.css`).

### 2.2 Paquete publicado (verificado con `npm view` y `npm pack`)

| Dato | Valor |
|---|---|
| Versiones | `0.0.0-stage`, `0.1.0-alpha.1` |
| dist-tags | `latest` **y** `alpha` apuntan a `0.1.0-alpha.1` |
| Integridad | `sha512-tDcyC95MRZ17oBBC6Iv07jyiE8eaqtE8wTa+8iQG7xX+/RLIYgDh23sUPz6xn/nZVKKVZuyGGLdgOyNwfbz5iw==` |
| SHA-256 del TGZ | `6fa21be97297a7d6cf181a1cee430a0ed3a2fc6d3c07a1b76a4c1eaf3051db44` (coincide con VALIDATION.md de KDS) |
| Archivos / tamaño | 47 archivos, 181 152 bytes desempaquetados, sin dependencias de runtime |
| `exports` | `"."` → `dist/tokens.js`; `"./*"` → `dist/*` |
| Tipos | `dist/tokens.d.ts` (solo tokens) |
| Licencia | MIT; fuentes Inter y JetBrains Mono bajo OFL; iconos Lucide (ISC) con licencias incluidas |

Hojas distribuidas:

| Hoja | Bytes | gzip | Contenido |
|---|---:|---:|---|
| `kron.css` | 14 623 | 3 199 | Fuentes, tokens, temas, 10 marcas, fundamentos y componentes |
| `core.css` | 9 271 | 2 359 | Igual que `kron.css` sin marcas |
| `tokens.css` | 2 632 | — | 56 propiedades `--kron-*` por tema |
| `foundations.css` | 1 766 | — | `@font-face` + estilos base de `.kron` |
| `components.css` | 4 873 | — | Clases `.k-*`, sin `@font-face` |
| `brands/krondocs.css` | 547 | — | 8 alias de marca claro/oscuro |
| `themes/light.css`, `themes/dark.css` | 1 071 c/u | — | Tokens por tema |
| `interactions.js` | 2 558 | — | Pestañas, ayuda contextual y paleta de comandos |

Recursos: `inter.woff2` (48 KB), `jetbrains-mono.woff2` (40 KB) y 15 iconos SVG de Lucide.

### 2.3 Reproducibilidad, pruebas y auditoría (ejecutadas)

| Comprobación | Resultado |
|---|---|
| `npm ci --ignore-scripts` en un clon aislado de `main` | OK |
| `npm test` (compila y ejecuta `tests/*.test.mjs`) | 4/4 aprobadas (presupuesto CSS, rutas de agentes, referencias y contraste) |
| `npm run lint` (stylelint + html-validate) | OK |
| `npm audit --omit=dev` | 0 vulnerabilidades |
| Build local frente al paquete npm | `dist/kron.css`, `core.css`, `components.css`, `foundations.css`, `tokens.css` y `brands/krondocs.css` **idénticos byte a byte** |
| Pruebas de navegador KDS | No ejecutadas en esta investigación. Declarado: 21 pruebas en CI Linux con Chromium, Firefox y WebKit (PR #1) |

### 2.4 Catálogo real de la alfa

Clases emitidas (21): `k-alert`, `k-avatar`, `k-badge`, `k-button`, `k-card`, `k-check`, `k-container`, `k-dialog`, `k-divider`, `k-field`, `k-grid`, `k-icon`, `k-input`, `k-nav`, `k-row`, `k-shell`, `k-skeleton`, `k-spinner`, `k-stack`, `k-table`, `k-toolbar`.

Variantes y estados: `data-variant="secondary|quiet"` en botón, `aria-pressed`, `aria-invalid` en input, `data-status="success|warning|error"`, `aria-current` y `aria-selected` en navegación.

Las 16 fichas del catálogo agrupan estas clases (botones, controles, identidad, carga, formulario, mensajes, navegación, tarjeta, tabla, diálogo, herramientas, pestañas, ayuda contextual, filtros, ruta y paginación, paleta de comandos). Las 13 plantillas de `templates/` son composiciones HTML de ejemplo (landing, aplicación empresarial, dashboard, autenticación, configuración, administración, conversación, editor, educación, gestión documental, ciberseguridad, workspace, escritorio).

### 2.5 Tokens y temas

- Escalas: espaciado 4/8/12/16/24/32 px (no existen pasos 20 ni 48 px), un único radio de 8 px, `--kron-shadow: none`, movimiento 160 ms `ease-out`, tipografía 0.875/1/2 rem, pesos 450/650.
- Densidades: `compact` 36 px, `default` 44 px y `comfortable` 52 px (altura de control).
- Temas `light` (predeterminado) y `dark`. La preferencia de sistema y la persistencia son responsabilidad del host.
- La acción primaria es monocroma: `--kron-button-bg` = `#000000` en claro. La marca colorea enlaces, foco, selección y la variante `quiet`.
- Marca `krondocs` registrada con base `#2563EB`. Claro: foreground `#245fe2`, selected `#e0e9fc`. Oscuro: foreground `#5c8af0`, selected `#10192c`.
- Tipografía: solo Inter y JetBrains Mono. No hay familias display ni serif editorial.

### 2.6 Limitaciones detectadas en KDS

1. Sin adaptadores React ni tipos de componentes: solo hay tipos de tokens.
2. Faltan componentes que KronDocs ya usa: notificaciones o toasts, menú desplegable, selector de tema de 3 estados, barra lateral colapsable, drawer móvil, estado vacío, barra de progreso, carga de archivos, burbujas de chat, citas y fuentes verificadas, prosa Markdown, bloques de código, KPI y paginación con estado.
3. Escala de radios y elevación mínima frente a la identidad actual de KronDocs (8/12/16/24 px y sombras).
4. `.k-icon` invierte colores en oscuro con `filter: invert(1)`. Funciona con `<img>` monocromos, no con SVG inline `currentColor` como `lucide-react`.
5. El hover de `.k-button` subraya el texto: es una decisión de interacción distinta a la actual.
6. El README de npm enlaza `docs/*.md`, que no se incluyen en el paquete. Sugiere instalar `@alpha` sin `--save-exact`; el README de GitHub sí fija la versión.
7. `latest` apunta a una alfa: `npm i @blandskron/design-system` sin versión instala la alfa.
8. Sin conformidad WCAG declarada. La revisión manual, WebView y la aprobación de identidades están pendientes en su roadmap (ciclos KDS-1 a KDS-12 abiertos).
9. La identidad `krondocs` es una propuesta experimental. AUDIT.md de KDS registra "Revisar azul oscuro propuesto" respecto de KronDocs `37a4ebd`.

## 3. KronDocs (resumen; detalle en [FRONTEND_AUDIT](FRONTEND_AUDIT.md))

- React 19.3.1, TypeScript 6 estricto, Vite 8.3.7, Node ≥ 24.15. Dependencias de runtime: `react`, `react-dom` y `lucide-react` 1.70.0.
- Arquitectura por capas `app → pages → widgets/features → entities/shared`, con límites de importación forzados por ESLint.
- Design System propio maduro: 106 propiedades en `tokens.css`, 8 hojas globales (4 864 líneas de CSS en total), 4 familias tipográficas autohospedadas y tema oscuro predeterminado con `system`.
- Pruebas: 36 suites `node --test` y 9 specs Playwright con `@axe-core/playwright`.
- Documentación de marca y del sistema: [BRAND_GUIDELINES](../../BRAND_GUIDELINES.md), [DESIGN_SYSTEM](../../DESIGN_SYSTEM.md) y [ROADMAP](../../ROADMAP.md) (fases KD-1xx a KD-4xx completadas).

## 4. Conclusión de compatibilidad

KDS y KronDocs comparten principios: HTML semántico, `<dialog>` nativo, foco visible de 3 px, `prefers-reduced-motion`, fuentes locales y ausencia de CDN. Pero KDS 0.1.0-alpha.1 cubre aproximadamente un tercio de las piezas visuales de KronDocs y no aporta React. La integración viable es **progresiva y por capas**:

1. Adoptar los tokens semánticos `--kron-*` y la raíz `.kron`.
2. Mapear los tokens de KronDocs como alias.
3. Crear adaptadores React finos sobre las clases `.k-*`.
4. Mantener extensiones de dominio (chat, citas, visores, lectura editorial) en KronDocs.
5. Proponer a KDS las piezas genéricas que falten.

La matriz detallada está en [COMPATIBILITY_MATRIX](COMPATIBILITY_MATRIX.md).

## 5. Skills y herramientas utilizadas

- Skills del repositorio consultadas: `documental-frontend`, `documental-project` y `ui-ux-pro-max` (KronDocs); `kron-design-system`, `frontend-integration` y `design-system-governance` (KDS, solo lectura de sus guías).
- Herramientas: `git`, `npm view` y `npm pack`, Node 24.15.0, ESLint, TypeScript, Playwright (Chromium) con datos sintéticos, Python con Pillow para convertir capturas.
- No se usaron skills de regresión visual, lectores de pantalla ni Lighthouse en esta etapa. Sus mediciones quedan como tareas de la Etapa 0 y la Etapa 8.
