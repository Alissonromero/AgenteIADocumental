# GAP Analysis

## 1. Resumen cuantitativo

Recuento sobre los 57 elementos de las secciones 1 y 2 de [COMPATIBILITY_MATRIX](COMPATIBILITY_MATRIX.md):

| Estado | Elementos | % |
|---|---:|---:|
| Compatible directamente (CD) | 5 | 9 % |
| Compatible mediante adaptación (CA) | 19 | 33 % |
| Adaptación + extensión KronDocs (CA + EX) | 7 | 12 % |
| Requiere extensión KronDocs (EX) | 9 | 16 % |
| Extensión hoy, desarrollo en KDS después (EX → KDS) | 7 | 12 % |
| Requiere desarrollo en KDS (KDS) | 3 | 5 % |
| Requiere investigación (INV) | 4 | 7 % |
| No aplica (NA) | 3 | 5 % |

**Nivel de compatibilidad: medio-bajo.** El 54 % es utilizable con o sin adaptador. El 18 % depende de que KDS crezca y el 16 % es dominio propio de KronDocs. No hay incompatibilidades técnicas bloqueantes: `@layer`, raíz `.kron`, sin JS obligatorio y sin CDN. Las brechas son de **cobertura** y de **decisiones de identidad**.

## 2. Brechas por categoría

### 2.1 Integración con React (bloqueante para escalar)
KDS no publica componentes React ni tipos de props (ADR 002). KronDocs necesita una capa `shared/ui/kds/` de adaptadores finos que traduzcan props tipadas a clases y atributos `.k-*`, conserven `forwardRef` y ARIA, y no introduzcan estado propio. Si el adaptador resulta genérico, se propone a KDS (FB-20).

### 2.2 Cobertura de componentes
Faltan en KDS piezas que KronDocs ya usa: notificaciones o toasts, estado vacío, menú de acciones, selector segmentado, drawer y barra lateral colapsable, progreso, zona de carga, prosa Markdown, burbujas de chat, KPI o estadística, tabla responsive y ordenable, y tooltip para React. Mientras KDS no las tenga, KronDocs las implementa como **extensiones sobre tokens `--kron-*`** en un directorio identificado, para facilitar su posterior adopción upstream.

### 2.3 Tokens
- Escala de espacio incompleta (20 y 48 px) y un solo radio.
- Elevación nula: incompatible con menús y popovers flotantes sin token de sombra.
- Sin roles de IA, procedencia verificada ni pendiente.
- Sin tokens de tipografía display ni serif.
- Sin token de punto de corte móvil.

### 2.4 Identidad visual (decisiones, no código)
| Decisión | Opciones | Recomendación |
|---|---|---|
| D-01 Glass y lienzo decorativo | Conservar / retirar | Retirar: es coherente con la dirección minimalista solicitada |
| D-02 Color de marca | `#699BFF`/`#1D4ED8` actual / `#2563EB` KDS / nuevo registro | Adoptar `krondocs` de KDS y validar contraste de foreground en ambos temas; registrar ajustes en KDS si fallan |
| D-03 Botón primario | Monocromo KDS / azul de marca | Monocromo para acciones generales y marca para la acción principal de cada vista solo si D-03 lo aprueba |
| D-04 Sora | Mantener como display / Inter para todo | Inter (KDS) en la UI y Sora solo en landing y marca |
| D-05 Tema por defecto | Oscuro (actual) / sistema / claro (KDS) | `system`, con oscuro como respaldo |
| D-06 Hover subrayado | Aceptar / proponer cambio | Proponer a KDS una variante sin subrayado para botones con icono (FB-03) |

### 2.5 Accesibilidad
Ambos sistemas apuntan a WCAG 2.2 AA y **ninguno declara conformidad**. KronDocs tiene más cobertura de preferencias del sistema (transparencia y contraste). KDS aporta un protocolo manual (NVDA, VoiceOver, 400 %, RTL) que KronDocs no aplica hoy. Brecha: no hay pruebas manuales con lector de pantalla registradas en ninguno de los dos.

### 2.6 Pruebas y calidad
KronDocs no tiene regresión visual ni presupuestos. KDS tiene capturas de catálogo por motor y presupuesto CSS (40 KiB gzip). Brecha: se necesita un arnés de comparación visual en KronDocs **antes** de migrar componentes (E01-C09).

### 2.7 Madurez y versionado
KDS es `0.1.0-alpha.1`. Sus API pueden cambiar sin major y `latest` apunta a la alfa. Brecha: se necesita una política de fijado exacto, actualización deliberada y prueba de humo por versión (INTEGRATION_STRATEGY §6).

## 3. Genérico frente a dominio

| Genérico (pertenece a KDS a medio plazo) | Dominio KronDocs (se queda en el producto) |
|---|---|
| Botón de icono, peligro, selector segmentado, toasts, estado vacío, menú, drawer, progreso, zona de carga, tabla responsive, KPI, prosa Markdown, burbuja de chat, tooltip, roles de IA y procedencia | Citas `[Fuente N]` y fuentes verificadas, lectura editorial (Source Serif 4), visor de documentos, tarjeta de documento, flujo de asignación y firma, `AgentRunPanel` HITL, flashcards y quiz, Brand KronDocs |

Las propuestas concretas están en [DESIGN_SYSTEM_FEEDBACK](DESIGN_SYSTEM_FEEDBACK.md).
