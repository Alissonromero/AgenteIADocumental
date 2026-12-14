# Arquitectura frontend objetivo

## 1. Principios aplicados (y descartados)

| Principio | Aplicación concreta | Por qué |
|---|---|---|
| Feature-based + capas (vigente) | Se conserva `app → pages → widgets/features → entities/shared` y sus reglas ESLint | Ya funciona y está blindado. Cambiarlo no aporta valor |
| Design Tokens | `--kron-*` como única fuente; los tokens legados pasan a ser alias temporales | Una sola identidad en el ecosistema |
| Atomic Design (moderado) | Átomos y moléculas genéricos en `shared/ui/kds`; organismos de dominio en `features` | Evita la sobreingeniería de las cinco capas |
| Composition over inheritance | Adaptadores que aceptan `children` y `as` limitado; nada de jerarquías de clases | React idiomático |
| Headless + presentación | La lógica de comportamiento (foco del diálogo, menú, paleta) en hooks de `shared/hooks`; la presentación en clases KDS | Permite cambiar la piel sin tocar la lógica |
| Dependency inversion | Las features dependen de la API de `shared/ui`, no de nombres de clase `.k-*` | Aísla de rupturas de la alfa |
| Contratos de componentes | Cada adaptador documenta props, ARIA, estados y antipatrones, igual que el catálogo KDS | Trazabilidad con KDS |
| DRY, KISS y YAGNI | Un adaptador solo se crea cuando hay al menos 2 consumidores o una pieza KDS equivalente | Sin componentes especulativos |
| Clean Architecture / DDD completo | **No se adopta** más allá de lo existente (controladores por dominio) | No hay lógica de dominio en el frontend que lo justifique |
| Librería de estado global | **No se adopta** | Context + controladores cubren el caso |

## 2. Separación de responsabilidades

```mermaid
flowchart TB
  subgraph npm["@blandskron/design-system (fijado exacto)"]
    T["tokens.css / themes / brands/krondocs.css"]
    C["components.css (.k-*)"]
    F["foundations.css (.kron, fuentes)"]
  end
  subgraph styles["frontend/src/shared/styles"]
    BR["kds-bridge.css · alias legado → --kron-*"]
    EXT["extensions/*.css · piezas KronDocs sobre --kron-*"]
    LEG["legacy (@layer krondocs-legacy) · se retira por fases"]
  end
  subgraph ui["frontend/src/shared/ui"]
    KDS["kds/ · adaptadores React tipados (Button, Field, Dialog, Table…)"]
    PRIM["primitives de dominio genérico (EmptyState, Toast, SegmentedControl…) hasta que KDS las tenga"]
  end
  subgraph app["frontend/src/app"]
    TP["ThemeProvider → .kron + data-theme/brand/density en <html>"]
    LAY["AuthenticatedLayout (AppShell + Sidebar únicos)"]
  end
  subgraph domain["features / widgets / pages"]
    DOM["Componentes de dominio: citas, visor, chat, HITL, Studio"]
    PG["Páginas: composición y datos"]
  end
  T --> F --> C
  C --> KDS
  T --> BR --> LEG
  T --> EXT --> PRIM
  KDS --> DOM
  PRIM --> DOM
  TP --> LAY --> PG
  DOM --> PG
  PG --> API["shared/api · microservicios (sin cambios de contrato)"]
```

| Capa | Responsabilidad | Puede importar | No puede |
|---|---|---|---|
| KDS (npm) | Identidad visual y piezas genéricas | — | — |
| `shared/styles` | Orden de hojas, puente de tokens, extensiones y legado | KDS | Selectores de features |
| `shared/ui/kds` | Adaptadores React finos 1:1 con `.k-*` | `shared/lib`, tipos | Estado de dominio, API |
| `shared/ui` (resto) | Piezas genéricas que KDS aún no tiene (marcadas con `FB-xx`) | `shared/ui/kds`, hooks | Features |
| `shared/hooks` | Comportamiento headless (foco, media, atajos) | — | Presentación |
| `app/providers` | Tema, marca, densidad y sesión | `shared/*` | Features |
| `app/layouts` | Layout autenticado único | `widgets`, `shared/ui` | API directa |
| `features/*/ui` | Componentes de dominio | `shared/ui`, `entities` | Otras features (vigente) |
| `pages` | Composición y orquestación de datos | Todo lo anterior | Estilos globales nuevos |

## 3. Estructura objetivo de carpetas

```
frontend/src
├── app/
│   ├── layouts/AuthenticatedLayout.tsx      # nuevo: AppShell + Sidebar + CommandPalette una sola vez (E04-C01)
│   ├── providers/{AuthProvider, ThemeProvider (tema+marca+densidad), session-clients}
│   └── router/
├── pages/                                    # solo composición; sin AppShell propio
├── widgets/{Sidebar, CommandPalette, ChatComposer, ChatMessages}
├── features/<dominio>/{api, hooks, model, ui}
├── entities/
└── shared/
    ├── ui/
    │   ├── kds/            # Button, IconButton, Field, TextInput, Select, Checkbox, Badge, Alert,
    │   │                   # Card, Dialog, Table, Nav, Toolbar, Spinner, Skeleton, Avatar
    │   └── (genéricos)     # EmptyState, Toast, SegmentedControl, ActionMenu, Progress, PageHeader…
    ├── components/         # se vacía progresivamente hacia ui/ (alias temporales de re-exportación)
    ├── hooks/              # useDialogFocus, useMenuButton, useMediaQuery…
    ├── styles/
    │   ├── index.css       # orden: @layer declarations → KDS → bridge → extensions → legacy
    │   ├── kds-bridge.css
    │   ├── extensions/     # chat.css, citations.css, reader.css, viewer.css (dominio)
    │   └── legacy/         # hojas actuales movidas tal cual, retiradas en E09
    └── api, lib, types, utils
```

Reglas nuevas de ESLint (E01-C08): `features/**` no puede usar literales `className="k-…"` y debe importar adaptadores. `shared/ui/kds/**` no puede importar `@/features`.

## 4. Raíz `.kron` y proveedores

- Una sola raíz: `<html class="kron" data-theme data-brand="krondocs" data-density>`. ADR 001 de KDS prohíbe anidar raíces. Los `<dialog>` en top layer siguen heredando las propiedades porque están dentro de `<html>`.
- `ThemeProvider` conserva `system` y la persistencia, y añade `brand` (fijo `krondocs`) y `density` (persistido en `krondocs:density`).
- Script inline mínimo o atributos por defecto en `index.html` para fijar tema y densidad **antes de pintar**, como pide THEMING de KDS. Debe ser compatible con una CSP futura (E08-C15).
