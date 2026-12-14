# Auditoría visual · línea base

## 1. Cómo se generó la línea base

- Build de producción de `develop@45a52ec`, servido con `vite preview` en `127.0.0.1`.
- Contratos HTTP simulados con la identidad sintética "Ana Martínez" (`empresa-demo.invalid`), los mismos de `scripts/screenshots/capture_showcase_local.mjs`. No se usaron credenciales ni datos reales.
- Para no sobrescribir `docs/assets/screenshots/`, se ejecutó una copia temporal del script con dos cambios: destino `baseline/<resolución>/` y `deviceScaleFactor: 1`.
- Resultado: **72 capturas WebP** (12 flujos × 2 temas × 3 resoluciones), 2,6 MB.

| Resolución | Viewport | Carpeta |
|---|---|---|
| Escritorio | 1280 × 800 | [baseline/desktop](baseline/desktop/) |
| Tablet | 768 × 1024 | [baseline/tablet](baseline/tablet/) |
| Móvil | 390 × 844 | [baseline/mobile](baseline/mobile/) |

Flujos (sufijo `-dark` para el tema oscuro): `login`, `document-chat`, `agent-orchestrator`, `documents`, `document-assignments`, `ai-settings`, `ai-settings-groq`, `knowledge-studio`, `knowledge-studio-study`, `audit-logs`, `admin-panel` y `applications-drive`.

**Rutas sin captura en la línea base:** `/profile`, `/documents/managed`, `/documents/notifications`, `/documents/folders`, `/documents/favorites` y `/applications/google-drive`, además de los diálogos (vista previa, mover, crear carpeta, transferencia, confirmación). Se capturan en KDS-E00-C05-T002 antes de migrar esos módulos.

| Escritorio claro | Escritorio oscuro |
|---|---|
| ![Biblioteca documental en claro](baseline/desktop/documents.webp) | ![Chat documental en oscuro](baseline/desktop/document-chat-dark.webp) |

## 2. Fortalezas actuales

- Identidad coherente con la guía de marca: isotipo, eyebrows en JetBrains Mono y títulos en Sora.
- Contraste correcto en ambos temas según axe (56/56 pruebas de navegador).
- Patrones de dominio maduros: chat con modos `Chat · Agente · Code Mode`, citas `[Fuente N]`, lectura editorial, KPIs con `tabular-nums` y panel HITL.
- El móvil (390 px) colapsa la barra lateral en un drawer y las tarjetas de inicio se apilan correctamente.

## 3. Hallazgos

| ID | Hallazgo | Evidencia | Severidad | Etapa |
|---|---|---|---|---|
| VA-01 | **Doble botón de menú en móvil**: el disparador global del drawer y otro dentro de la cabecera de página | `mobile/admin-panel.webp` | Alta | E04 |
| VA-02 | En tablet (768 px) la barra lateral sigue expandida y ocupa cerca del 37 % del ancho; los KPIs se comprimen en cuatro columnas estrechas | `tablet/documents-dark.webp`, `tablet/knowledge-studio-dark.webp` | Alta | E04 |
| VA-03 | Cabeceras de página heterogéneas: Documentos, Admin, Studio y Auditoría usan estructuras y alineaciones distintas | Escritorio, varias capturas | Media | E04/E05 |
| VA-04 | Exceso de contenedores con radio grande, sombra y desenfoque (lienzo con grilla, tarjeta dentro de tarjeta) frente a la dirección minimalista solicitada | `desktop/documents.webp` | Media | E01/E02 |
| VA-05 | La tabla de auditoría corta la columna "Detalle" (JSON crudo) y muestra fechas ISO partidas en tres líneas | `desktop/audit-logs.webp` | Media | E07 |
| VA-06 | Textos técnicos expuestos al usuario: "studio.artifacts", "Plantilla P0", acciones `snake_case` | `tablet/knowledge-studio-dark.webp`, `desktop/audit-logs.webp` | Media | E06/E07 |
| VA-07 | Ortografía: "Sin conversaciones todavia", "Areas" | Barra lateral, `mobile/admin-panel.webp` | Baja | E04/E07 |
| VA-08 | Botones de acción de cabecera con cuatro estilos distintos en una misma fila (Documentos) | `desktop/documents.webp` | Media | E02 |
| VA-09 | `select` nativo sin estilo coherente con los inputs (Admin móvil) | `mobile/admin-panel.webp` | Baja | E02 |
| VA-10 | En claro, el acento azul satura la navegación: activo, botón primario y KPIs compiten | `desktop/documents.webp` | Baja | E01 |

## 4. Dirección visual objetivo

| Aspecto | Actual | Objetivo con KDS |
|---|---|---|
| Base clara | `#F5F7FB` azulado con grilla decorativa | Blancos y neutros KDS (`--kron-bg #ffffff`, `--kron-canvas #fafafa`) |
| Base oscura | `#0B1020` azul noche | Negros y grises KDS en oscuro. El azul queda solo como acento |
| Acento | Knowledge Blue `#699BFF` (oscuro) / `#1D4ED8` (claro) | Marca `krondocs` `#2563EB` con estados calculados. Decisión de color pendiente (D-02) |
| Primaria | Botón azul | Decisión D-03: primaria monocroma KDS o primaria de marca |
| Radios | 8 / 12 / 16 / 24 / pill | Radio KDS (8 px) más una excepción documentada para burbujas de chat |
| Elevación | Glass + sombras | Plano con divisores. Elevación solo en diálogos y menús |
| Tipografía | Sora, Inter, Source Serif 4, JetBrains Mono | Inter y JetBrains Mono de KDS. Source Serif 4 se conserva como extensión editorial; Sora, según D-04 |
| Densidad | Fija | `data-density` configurable (36/44/52 px) |

## 5. Protocolo de comparación

Cada tarea visual regenera las capturas afectadas con el mismo script, viewport, datos y tema, y las compara con [baseline](baseline/). Desde KDS-E01-C09 la comparación es automática (ver [TESTING_STRATEGY](TESTING_STRATEGY.md)). Las capturas de esta carpeta **no se sobrescriben**: cada etapa guarda su evidencia en `.release-reports/kds/<tarea>/` o en los artefactos de CI.
