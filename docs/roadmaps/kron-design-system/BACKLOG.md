# Backlog · fuente única de estado

Este archivo es la **única fuente de verdad** del estado de las tareas. Estados válidos: `Pendiente`, `En curso`, `En revisión`, `Completada`, `Bloqueada`, `Descartada`. Cambia el estado en la misma rama de la tarea.

Total: **166 tareas · 418 puntos**. Completadas: 34 (83 pts).

| ID | Etapa | Ciclo | Título | Prio | Pts | Depende de | Estado |
|---|---|---|---|---|---:|---|---|
| [KDS-E00-C01-T001](stages/E00.md#kds-e00-c01-t001--analizar-repositorio-paquete-npm-y-catálogo-de-kds) | E00 | C01 | Analizar repositorio, paquete npm y catálogo de KDS | P0 | 3 | — | Completada |
| [KDS-E00-C02-T001](stages/E00.md#kds-e00-c02-t001--auditar-arquitectura-dependencias-estilos-y-pruebas-del-frontend) | E00 | C02 | Auditar arquitectura, dependencias, estilos y pruebas del frontend | P0 | 3 | — | Completada |
| [KDS-E00-C03-T001](stages/E00.md#kds-e00-c03-t001--inventariar-componentes-y-patrones-visuales) | E00 | C03 | Inventariar componentes y patrones visuales | P1 | 2 | KDS-E00-C02-T001 | Completada |
| [KDS-E00-C04-T001](stages/E00.md#kds-e00-c04-t001--inventariar-rutas-módulos-microservicios-y-pruebas) | E00 | C04 | Inventariar rutas, módulos, microservicios y pruebas | P1 | 2 | KDS-E00-C02-T001 | Completada |
| [KDS-E00-C05-T001](stages/E00.md#kds-e00-c05-t001--capturar-línea-base-visual-12-flujos--2-temas--3-viewports) | E00 | C05 | Capturar línea base visual (12 flujos × 2 temas × 3 viewports) | P0 | 3 | KDS-E00-C02-T001 | Completada |
| [KDS-E00-C05-T002](stages/E00.md#kds-e00-c05-t002--completar-línea-base-de-rutas-y-diálogos-no-capturados) | E00 | C05 | Completar línea base de rutas y diálogos no capturados | P1 | 2 | KDS-E00-C05-T001 | Pendiente |
| [KDS-E00-C06-T001](stages/E00.md#kds-e00-c06-t001--auditoría-estática-de-accesibilidad-y-resultado-axe-de-línea-base) | E00 | C06 | Auditoría estática de accesibilidad y resultado axe de línea base | P1 | 2 | KDS-E00-C02-T001 | Completada |
| [KDS-E00-C06-T002](stages/E00.md#kds-e00-c06-t002--protocolo-manual-de-accesibilidad-de-línea-base-teclado-nvda-zoom-400-) | E00 | C06 | Protocolo manual de accesibilidad de línea base (teclado, NVDA, zoom 400 %) | P1 | 3 | KDS-E00-C06-T001 | Pendiente |
| [KDS-E00-C07-T001](stages/E00.md#kds-e00-c07-t001--analizar-la-composición-del-bundle-js-y-css) | E00 | C07 | Analizar la composición del bundle JS y CSS | P2 | 2 | KDS-E00-C02-T001 | Pendiente |
| [KDS-E00-C07-T002](stages/E00.md#kds-e00-c07-t002--medir-lighthouse-local-de-landing-y-app-autenticada) | E00 | C07 | Medir Lighthouse local de landing y app autenticada | P1 | 2 | KDS-E00-C02-T001 | Pendiente |
| [KDS-E00-C08-T001](stages/E00.md#kds-e00-c08-t001--construir-matriz-de-compatibilidad-y-gap-analysis) | E00 | C08 | Construir matriz de compatibilidad y GAP Analysis | P0 | 3 | KDS-E00-C01-T001, KDS-E00-C03-T001 | Completada |
| [KDS-E00-C09-T001](stages/E00.md#kds-e00-c09-t001--elaborar-el-registro-de-riesgos) | E00 | C09 | Elaborar el registro de riesgos | P1 | 1 | KDS-E00-C08-T001 | Completada |
| [KDS-E00-C10-T001](stages/E00.md#kds-e00-c10-t001--definir-arquitectura-objetivo-e-integración-npm) | E00 | C10 | Definir arquitectura objetivo e integración npm | P0 | 3 | KDS-E00-C08-T001 | Completada |
| [KDS-E00-C11-T001](stages/E00.md#kds-e00-c11-t001--construir-roadmap-backlog-dependencias-y-quality-gates) | E00 | C11 | Construir roadmap, backlog, dependencias y quality gates | P0 | 5 | KDS-E00-C10-T001 | Completada |
| [KDS-E00-C11-T002](stages/E00.md#kds-e00-c11-t002--aprobar-decisiones-de-identidad-d-01-a-d-06) | E00 | C11 | Aprobar decisiones de identidad D-01 a D-06 | P0 | 1 | KDS-E00-C11-T001 | Completada |
| [KDS-E00-C11-T003](stages/E00.md#kds-e00-c11-t003--validar-el-roadmap-y-autorizar-el-inicio-de-la-etapa-1) | E00 | C11 | Validar el roadmap y autorizar el inicio de la Etapa 1 | P0 | 1 | KDS-E00-C11-T002 | Completada |
| [KDS-E01-C01-T001](stages/E01.md#kds-e01-c01-t001--instalar-blandskrondesign-system010-alpha1-con-versión-exacta) | E01 | C01 | Instalar `@blandskron/design-system@0.1.0-alpha.1` con versión exacta | P0 | 2 | KDS-E00-C11-T003 | Completada |
| [KDS-E01-C02-T001](stages/E01.md#kds-e01-c02-t001--mover-hojas-legadas-a-styleslegacy-sin-cambio-de-cascada) | E01 | C02 | Mover hojas legadas a `styles/legacy/` sin cambio de cascada | P0 | 3 | KDS-E01-C01-T001 | Completada |
| [KDS-E01-C02-T002](stages/E01.md#kds-e01-c02-t002--importar-corecss--brandskrondocscss-y-declarar-orden-de-capas) | E01 | C02 | Importar `core.css` + `brands/krondocs.css` y declarar orden de capas | P0 | 2 | KDS-E01-C02-T001 | Completada |
| [KDS-E01-C03-T001](stages/E01.md#kds-e01-c03-t001--unificar-font-face-de-inter-y-jetbrains-mono) | E01 | C03 | Unificar `@font-face` de Inter y JetBrains Mono | P1 | 2 | KDS-E01-C02-T002 | Completada |
| [KDS-E01-C03-T002](stages/E01.md#kds-e01-c03-t002--aplicar-decisiones-de-marca-primaria-y-tipografía-d-02-d-03-d-04) | E01 | C03 | Aplicar decisiones de marca, primaria y tipografía (D-02, D-03, D-04) | P0 | 3 | KDS-E01-C02-T002, KDS-E00-C11-T002 | Completada |
| [KDS-E01-C04-T001](stages/E01.md#kds-e01-c04-t001--crear-kds-bridgecss-neutros-superficies-y-texto) | E01 | C04 | Crear `kds-bridge.css`: neutros, superficies y texto | P0 | 3 | KDS-E01-C02-T002 | Completada |
| [KDS-E01-C04-T002](stages/E01.md#kds-e01-c04-t002--alias-semánticos-y-extensión-ai-verified-source-y-pending) | E01 | C04 | Alias semánticos y extensión `ai`, `verified-source` y `pending` | P1 | 2 | KDS-E01-C04-T001 | Completada |
| [KDS-E01-C04-T003](stages/E01.md#kds-e01-c04-t003--alias-de-espaciado-radios-y-movimiento) | E01 | C04 | Alias de espaciado, radios y movimiento | P1 | 2 | KDS-E01-C04-T001 | Completada |
| [KDS-E01-C05-T001](stages/E01.md#kds-e01-c05-t001--themeprovider-emite-tema-marca-y-raíz-kron-antes-del-pintado) | E01 | C05 | ThemeProvider emite tema, marca y raíz `.kron` antes del pintado | P0 | 3 | KDS-E01-C02-T002 | Completada |
| [KDS-E01-C05-T002](stages/E01.md#kds-e01-c05-t002--retirar-glassmorphism-y-grilla-decorativa-d-01) | E01 | C05 | Retirar glassmorphism y grilla decorativa (D-01) | P1 | 3 | KDS-E01-C04-T003, KDS-E00-C11-T002 | Completada |
| [KDS-E01-C06-T001](stages/E01.md#kds-e01-c06-t001--densidad-configurable-data-density-con-persistencia) | E01 | C06 | Densidad configurable (`data-density`) con persistencia | P1 | 2 | KDS-E01-C05-T001 | Completada |
| [KDS-E01-C07-T001](stages/E01.md#kds-e01-c07-t001--inventariar-selectores-globales-legados-y-conflictos-con-k-) | E01 | C07 | Inventariar selectores globales legados y conflictos con `.k-*` | P0 | 2 | KDS-E01-C02-T002 | Completada |
| [KDS-E01-C07-T002](stages/E01.md#kds-e01-c07-t002--prueba-de-no-regresión-del-orden-de-cascada) | E01 | C07 | Prueba de no-regresión del orden de cascada | P1 | 2 | KDS-E01-C07-T001, KDS-E01-C09-T001 | Completada |
| [KDS-E01-C08-T001](stages/E01.md#kds-e01-c08-t001--estructura-shareduikds-y-contrato-de-adaptador) | E01 | C08 | Estructura `shared/ui/kds` y contrato de adaptador | P0 | 3 | KDS-E01-C02-T002 | Completada |
| [KDS-E01-C08-T002](stages/E01.md#kds-e01-c08-t002--reglas-eslint-k--solo-en-adaptadores) | E01 | C08 | Reglas ESLint: `k-*` solo en adaptadores | P1 | 2 | KDS-E01-C08-T001 | Completada |
| [KDS-E01-C08-T003](stages/E01.md#kds-e01-c08-t003--stylelint-para-css-nuevo-y-selectores-legados-prohibidos-en-módulos-migrados) | E01 | C08 | Stylelint para CSS nuevo y selectores legados prohibidos en módulos migrados | P1 | 2 | KDS-E01-C08-T002 | Completada |
| [KDS-E01-C09-T001](stages/E01.md#kds-e01-c09-t001--arnés-de-regresión-visual-con-tohavescreenshot) | E01 | C09 | Arnés de regresión visual con `toHaveScreenshot` | P0 | 5 | KDS-E01-C02-T001 | Completada |
| [KDS-E01-C09-T002](stages/E01.md#kds-e01-c09-t002--integrar-regresión-visual-en-ci-con-artefactos-de-diff) | E01 | C09 | Integrar regresión visual en CI con artefactos de diff | P1 | 3 | KDS-E01-C09-T001 | Completada |
| [KDS-E01-C10-T001](stages/E01.md#kds-e01-c10-t001--validar-build-docker-y-presupuestos-con-kds) | E01 | C10 | Validar build Docker y presupuestos con KDS | P0 | 2 | KDS-E01-C02-T002 | Completada |
| [KDS-E01-C10-T002](stages/E01.md#kds-e01-c10-t002--prueba-offline-sin-orígenes-externos-en-runtime) | E01 | C10 | Prueba offline: sin orígenes externos en runtime | P1 | 2 | KDS-E01-C10-T001 | Completada |
| [KDS-E01-C11-T001](stages/E01.md#kds-e01-c11-t001--piloto-migrar-la-tabla-y-la-barra-de-auditoría-a-adaptadores) | E01 | C11 | Piloto: migrar la tabla y la barra de Auditoría a adaptadores | P0 | 3 | KDS-E01-C08-T001, KDS-E01-C09-T001, KDS-E01-C04-T001 | Completada |
| [KDS-E01-C11-T002](stages/E01.md#kds-e01-c11-t002--retrospectiva-del-piloto-y-ajuste-del-roadmap) | E01 | C11 | Retrospectiva del piloto y ajuste del roadmap | P1 | 1 | KDS-E01-C11-T001 | Completada |
| [KDS-E02-C01-T001](stages/E02.md#kds-e02-c01-t001--escala-tipográfica-sobre-tokens-kds) | E02 | C01 | Escala tipográfica sobre tokens KDS | P1 | 3 | KDS-E01-C11-T002 | Pendiente |
| [KDS-E02-C01-T002](stages/E02.md#kds-e02-c01-t002--adaptador-icon-para-lucide-react-con-tamaños-tokenizados) | E02 | C01 | Adaptador `Icon` para `lucide-react` con tamaños tokenizados | P2 | 2 | KDS-E02-C01-T001 | Pendiente |
| [KDS-E02-C02-T001](stages/E02.md#kds-e02-c02-t001--adaptadores-button-e-iconbutton-sobre-k-button) | E02 | C02 | Adaptadores `Button` e `IconButton` sobre `.k-button` | P0 | 3 | KDS-E01-C11-T002 | Pendiente |
| [KDS-E02-C02-T002](stages/E02.md#kds-e02-c02-t002--migrar-botones-directos-de-widgets-y-shared) | E02 | C02 | Migrar botones directos de `widgets/` y `shared/` | P1 | 3 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E02-C03-T001](stages/E02.md#kds-e02-c03-t001--adaptadores-field-textinput-y-textarea-con-error-accesible) | E02 | C03 | Adaptadores `Field`, `TextInput` y `Textarea` con error accesible | P0 | 3 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E02-C03-T002](stages/E02.md#kds-e02-c03-t002--patrón-formsection-y-guía-de-formularios) | E02 | C03 | Patrón `FormSection` y guía de formularios | P2 | 2 | KDS-E02-C03-T001 | Pendiente |
| [KDS-E02-C04-T001](stages/E02.md#kds-e02-c04-t001--adaptadores-select-checkbox-radio-y-switch) | E02 | C04 | Adaptadores `Select`, `Checkbox`, `Radio` y `Switch` | P1 | 3 | KDS-E02-C03-T001 | Pendiente |
| [KDS-E02-C05-T001](stages/E02.md#kds-e02-c05-t001--adaptador-card-y-retiro-de-tarjetas-genéricas-legadas) | E02 | C05 | Adaptador `Card` y retiro de tarjetas genéricas legadas | P1 | 2 | KDS-E02-C01-T001 | Pendiente |
| [KDS-E02-C06-T001](stages/E02.md#kds-e02-c06-t001--adaptador-badge-con-data-status-y-tonos-de-extensión) | E02 | C06 | Adaptador `Badge` con `data-status` y tonos de extensión | P1 | 2 | KDS-E01-C04-T002 | Pendiente |
| [KDS-E02-C07-T001](stages/E02.md#kds-e02-c07-t001--adaptador-inlinealert-sobre-k-alert) | E02 | C07 | Adaptador `InlineAlert` sobre `.k-alert` | P1 | 2 | KDS-E02-C06-T001 | Pendiente |
| [KDS-E02-C07-T002](stages/E02.md#kds-e02-c07-t002--notificaciones-globales-toast-como-extensión-fb-01) | E02 | C07 | Notificaciones globales (toast) como extensión FB-01 | P2 | 3 | KDS-E02-C07-T001 | Pendiente |
| [KDS-E02-C08-T001](stages/E02.md#kds-e02-c08-t001--investigar-e-implementar-tooltip-accesible-fb-12) | E02 | C08 | Investigar e implementar `Tooltip` accesible (FB-12) | P3 | 3 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E02-C09-T001](stages/E02.md#kds-e02-c09-t001--actionmenu-apg-menu-button-como-extensión-fb-13) | E02 | C09 | `ActionMenu` (APG Menu Button) como extensión FB-13 | P1 | 5 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E02-C10-T001](stages/E02.md#kds-e02-c10-t001--adaptador-dialog-sobre-k-dialog-conservando-la-lógica-de-modaldialog) | E02 | C10 | Adaptador `Dialog` sobre `.k-dialog` conservando la lógica de `ModalDialog` | P0 | 3 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E02-C10-T002](stages/E02.md#kds-e02-c10-t002--migrar-dialog-propios-de-google-drive-a-dialog) | E02 | C10 | Migrar `<dialog>` propios de Google Drive a `Dialog` | P1 | 2 | KDS-E02-C10-T001 | Pendiente |
| [KDS-E02-C11-T001](stages/E02.md#kds-e02-c11-t001--datatable-sobre-k-table-con-modo-responsive) | E02 | C11 | `DataTable` sobre `.k-table` con modo responsive | P1 | 3 | KDS-E01-C11-T002 | Pendiente |
| [KDS-E02-C12-T001](stages/E02.md#kds-e02-c12-t001--pagination-sobre-k-nav-y-migración-de-librarypagination) | E02 | C12 | `Pagination` sobre `k-nav` y migración de `LibraryPagination` | P2 | 2 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E02-C13-T001](stages/E02.md#kds-e02-c13-t001--skeleton-y-spinner--pagestate) | E02 | C13 | `Skeleton` y `Spinner` + `PageState` | P2 | 2 | KDS-E01-C11-T002 | Pendiente |
| [KDS-E02-C14-T001](stages/E02.md#kds-e02-c14-t001--emptystate-fb-01-con-primera-acción) | E02 | C14 | `EmptyState` (FB-01) con primera acción | P1 | 2 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E02-C15-T001](stages/E02.md#kds-e02-c15-t001--errorstate-y-fallback-de-errorboundary) | E02 | C15 | `ErrorState` y fallback de `ErrorBoundary` | P1 | 2 | KDS-E02-C07-T001 | Pendiente |
| [KDS-E02-C16-T001](stages/E02.md#kds-e02-c16-t001--progress-determinado-e-indeterminado-fb-16) | E02 | C16 | `Progress` determinado e indeterminado (FB-16) | P2 | 2 | KDS-E01-C11-T002 | Pendiente |
| [KDS-E03-C01-T001](stages/E03.md#kds-e03-c01-t001--auditar-landing-axe-lighthouse-enlaces-y-promesas) | E03 | C01 | Auditar landing: axe, Lighthouse, enlaces y promesas | P2 | 2 | KDS-E01-C03-T002 | Pendiente |
| [KDS-E03-C02-T001](stages/E03.md#kds-e03-c02-t001--sincronizar-dist-de-kds-en-docsassetskds-con-versión-y-hash) | E03 | C02 | Sincronizar `dist/` de KDS en `docs/assets/kds/` con versión y hash | P1 | 3 | KDS-E03-C01-T001 | Pendiente |
| [KDS-E03-C02-T002](stages/E03.md#kds-e03-c02-t002--raíz-kron-y-navegación-de-la-landing) | E03 | C02 | Raíz `.kron` y navegación de la landing | P2 | 2 | KDS-E03-C02-T001 | Pendiente |
| [KDS-E03-C03-T001](stages/E03.md#kds-e03-c03-t001--hero-con-mensaje-verificable-y-cta-principal) | E03 | C03 | Hero con mensaje verificable y CTA principal | P2 | 2 | KDS-E03-C02-T002 | Pendiente |
| [KDS-E03-C04-T001](stages/E03.md#kds-e03-c04-t001--sección-de-funcionalidades-con-tarjetas-kds) | E03 | C04 | Sección de funcionalidades con tarjetas KDS | P2 | 2 | KDS-E03-C02-T002 | Pendiente |
| [KDS-E03-C07-T001](stages/E03.md#kds-e03-c07-t001--sección-de-arquitectura-y-tecnología) | E03 | C07 | Sección de arquitectura y tecnología | P3 | 1 | KDS-E03-C02-T002 | Pendiente |
| [KDS-E03-C08-T001](stages/E03.md#kds-e03-c08-t001--instalación-y-primeros-pasos-alineados-con-readme) | E03 | C08 | Instalación y primeros pasos alineados con README | P2 | 1 | KDS-E03-C02-T002 | Pendiente |
| [KDS-E03-C09-T001](stages/E03.md#kds-e03-c09-t001--documentación-y-comunidad) | E03 | C09 | Documentación y comunidad | P3 | 1 | KDS-E03-C02-T002 | Pendiente |
| [KDS-E03-C10-T001](stages/E03.md#kds-e03-c10-t001--llamadas-a-la-acción-sin-promesas-no-respaldadas) | E03 | C10 | Llamadas a la acción sin promesas no respaldadas | P3 | 1 | KDS-E03-C02-T002 | Pendiente |
| [KDS-E03-C11-T001](stages/E03.md#kds-e03-c11-t001--footer-con-licencia-y-atribuciones) | E03 | C11 | Footer con licencia y atribuciones | P3 | 1 | KDS-E03-C02-T002 | Pendiente |
| [KDS-E03-C05-T001](stages/E03.md#kds-e03-c05-t001--regenerar-capturas-reales-de-la-app-migrada) | E03 | C05 | Regenerar capturas reales de la app migrada | P3 | 2 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E03-C06-T001](stages/E03.md#kds-e03-c06-t001--actualizar-demostración-en-vídeo) | E03 | C06 | Actualizar demostración en vídeo | P3 | 2 | KDS-E03-C05-T001 | Pendiente |
| [KDS-E03-C12-T001](stages/E03.md#kds-e03-c12-t001--responsive-de-la-landing-3201440-px) | E03 | C12 | Responsive de la landing (320–1440 px) | P2 | 2 | KDS-E03-C04-T001 | Pendiente |
| [KDS-E03-C13-T001](stages/E03.md#kds-e03-c13-t001--seo-metadatos-open-graph-y-datos-estructurados) | E03 | C13 | SEO: metadatos, Open Graph y datos estructurados | P2 | 1 | KDS-E03-C03-T001 | Pendiente |
| [KDS-E03-C14-T001](stages/E03.md#kds-e03-c14-t001--accesibilidad-y-rendimiento-de-la-landing) | E03 | C14 | Accesibilidad y rendimiento de la landing | P1 | 2 | KDS-E03-C12-T001 | Pendiente |
| [KDS-E04-C01-T001](stages/E04.md#kds-e04-c01-t001--authenticatedlayout-único-en-applayouts) | E04 | C01 | `AuthenticatedLayout` único en `app/layouts` | P0 | 5 | KDS-E02-C10-T001 | Pendiente |
| [KDS-E04-C01-T002](stages/E04.md#kds-e04-c01-t002--retirar-appshellsidebar-de-las-8-páginas) | E04 | C01 | Retirar AppShell/Sidebar de las 8 páginas | P0 | 3 | KDS-E04-C01-T001 | Pendiente |
| [KDS-E04-C02-T001](stages/E04.md#kds-e04-c02-t001--barra-superior-móvil-única-va-01) | E04 | C02 | Barra superior móvil única (VA-01) | P0 | 2 | KDS-E04-C01-T002 | Pendiente |
| [KDS-E04-C02-T002](stages/E04.md#kds-e04-c02-t002--pageheader-con-eyebrow-título-descripción-y-acciones-fb-07) | E04 | C02 | `PageHeader` con eyebrow, título, descripción y acciones (FB-07) | P1 | 3 | KDS-E02-C02-T001 | Pendiente |
| [KDS-E04-C02-T003](stages/E04.md#kds-e04-c02-t003--aplicar-pageheader-a-todas-las-páginas) | E04 | C02 | Aplicar `PageHeader` a todas las páginas | P1 | 3 | KDS-E04-C02-T002 | Pendiente |
| [KDS-E04-C03-T001](stages/E04.md#kds-e04-c03-t001--sidebar-sobre-k-nav-con-colapso-y-drawer-fb-10) | E04 | C03 | Sidebar sobre `k-nav` con colapso y drawer (FB-10) | P0 | 3 | KDS-E04-C01-T001 | Pendiente |
| [KDS-E04-C04-T001](stages/E04.md#kds-e04-c04-t001--navegación-principal-aria-current-permisos-y-orden) | E04 | C04 | Navegación principal: `aria-current`, permisos y orden | P1 | 2 | KDS-E04-C03-T001 | Pendiente |
| [KDS-E04-C05-T001](stages/E04.md#kds-e04-c05-t001--navegación-secundaria-subvistas-de-documentos-y-aplicaciones) | E04 | C05 | Navegación secundaria (subvistas de Documentos y Aplicaciones) | P1 | 2 | KDS-E04-C04-T001 | Pendiente |
| [KDS-E04-C06-T001](stages/E04.md#kds-e04-c06-t001--evaluar-breadcrumbs-para-rutas-anidadas) | E04 | C06 | Evaluar breadcrumbs para rutas anidadas | P3 | 1 | KDS-E04-C05-T001 | Pendiente |
| [KDS-E04-C07-T001](stages/E04.md#kds-e04-c07-t001--menú-de-usuario-con-actionmenu) | E04 | C07 | Menú de usuario con `ActionMenu` | P2 | 2 | KDS-E02-C09-T001, KDS-E04-C03-T001 | Pendiente |
| [KDS-E04-C08-T001](stages/E04.md#kds-e04-c08-t001--investigar-selector-global-de-empresa) | E04 | C08 | Investigar selector global de empresa | P2 | 3 | KDS-E04-C07-T001 | Pendiente |
| [KDS-E04-C09-T001](stages/E04.md#kds-e04-c09-t001--selector-de-tema-con-segmentedcontrol-fb-09) | E04 | C09 | Selector de tema con `SegmentedControl` (FB-09) | P1 | 2 | KDS-E04-C03-T001 | Pendiente |
| [KDS-E04-C10-T001](stages/E04.md#kds-e04-c10-t001--selector-de-densidad-en-la-cuenta) | E04 | C10 | Selector de densidad en la cuenta | P1 | 2 | KDS-E04-C09-T001, KDS-E01-C06-T001 | Pendiente |
| [KDS-E04-C11-T001](stages/E04.md#kds-e04-c11-t001--paleta-de-comandos-sobre-tokens-y-dialog) | E04 | C11 | Paleta de comandos sobre tokens y `Dialog` | P1 | 3 | KDS-E02-C10-T001 | Pendiente |
| [KDS-E04-C12-T001](stages/E04.md#kds-e04-c12-t001--layout-responsive-y-puntos-de-corte-unificados-va-02) | E04 | C12 | Layout responsive y puntos de corte unificados (VA-02) | P0 | 3 | KDS-E04-C03-T001 | Pendiente |
| [KDS-E04-C13-T001](stages/E04.md#kds-e04-c13-t001--login-registro-y-configuración-inicial) | E04 | C13 | Login, registro y configuración inicial | P1 | 5 | KDS-E02-C03-T001, KDS-E02-C07-T001 | Pendiente |
| [KDS-E04-C13-T002](stages/E04.md#kds-e04-c13-t002--recuperación-de-acceso-y-google-oidc) | E04 | C13 | Recuperación de acceso y Google OIDC | P1 | 3 | KDS-E04-C13-T001 | Pendiente |
| [KDS-E05-C01-T001](stages/E05.md#kds-e05-c01-t001--extraer-subcomponentes-de-documentsearchpage-sin-cambio-visual) | E05 | C01 | Extraer subcomponentes de `DocumentSearchPage` sin cambio visual | P0 | 5 | KDS-E04-C12-T001 | Pendiente |
| [KDS-E05-C01-T002](stages/E05.md#kds-e05-c01-t002--cabecera-toolbar-y-kpis-de-la-biblioteca) | E05 | C01 | Cabecera, toolbar y KPIs de la biblioteca | P1 | 3 | KDS-E05-C01-T001 | Pendiente |
| [KDS-E05-C01-T003](stages/E05.md#kds-e05-c01-t003--documentresultcard-y-vistas-gridlista) | E05 | C01 | `DocumentResultCard` y vistas grid/lista | P1 | 3 | KDS-E05-C01-T002, KDS-E02-C09-T001 | Pendiente |
| [KDS-E05-C02-T001](stages/E05.md#kds-e05-c02-t001--carpetas-árbol-creación-y-movimiento) | E05 | C02 | Carpetas: árbol, creación y movimiento | P1 | 3 | KDS-E05-C01-T001, KDS-E02-C10-T001 | Pendiente |
| [KDS-E05-C03-T001](stages/E05.md#kds-e05-c03-t001--carga-de-documentos-e-importación-markdownzip) | E05 | C03 | Carga de documentos e importación Markdown/ZIP | P1 | 3 | KDS-E02-C16-T001 | Pendiente |
| [KDS-E05-C04-T001](stages/E05.md#kds-e05-c04-t001--estados-de-procesamiento-y-ocr) | E05 | C04 | Estados de procesamiento y OCR | P2 | 2 | KDS-E05-C03-T001 | Pendiente |
| [KDS-E05-C05-T001](stages/E05.md#kds-e05-c05-t001--barra-de-búsqueda-y-resultados-vacíos) | E05 | C05 | Barra de búsqueda y resultados vacíos | P1 | 2 | KDS-E05-C01-T001 | Pendiente |
| [KDS-E05-C06-T001](stages/E05.md#kds-e05-c06-t001--visor-y-vista-previa-de-documentos) | E05 | C06 | Visor y vista previa de documentos | P2 | 3 | KDS-E02-C10-T001 | Pendiente |
| [KDS-E05-C07-T001](stages/E05.md#kds-e05-c07-t001--favoritos) | E05 | C07 | Favoritos | P2 | 1 | KDS-E05-C01-T003 | Pendiente |
| [KDS-E05-C08-T001](stages/E05.md#kds-e05-c08-t001--asignaciones-y-bandejas-asignados-gestionados-notificaciones) | E05 | C08 | Asignaciones y bandejas (asignados, gestionados, notificaciones) | P1 | 3 | KDS-E05-C01-T001 | Pendiente |
| [KDS-E05-C09-T001](stages/E05.md#kds-e05-c09-t001--firmas-aprobaciones-y-motivo-obligatorio) | E05 | C09 | Firmas, aprobaciones y motivo obligatorio | P1 | 3 | KDS-E05-C08-T001 | Pendiente |
| [KDS-E05-C10-T001](stages/E05.md#kds-e05-c10-t001--aplicación-google-drive-e-historial) | E05 | C10 | Aplicación Google Drive e historial | P1 | 3 | KDS-E02-C10-T002 | Pendiente |
| [KDS-E05-C10-T002](stages/E05.md#kds-e05-c10-t002--transferencias-y-exportación-pdf) | E05 | C10 | Transferencias y exportación PDF | P2 | 3 | KDS-E02-C10-T001, KDS-E02-C11-T001 | Pendiente |
| [KDS-E06-C01-T001](stages/E06.md#kds-e06-c01-t001--layout-del-chat-estado-inicial-y-selector-de-modos) | E06 | C01 | Layout del chat, estado inicial y selector de modos | P1 | 5 | KDS-E04-C09-T001 | Pendiente |
| [KDS-E06-C02-T001](stages/E06.md#kds-e06-c02-t001--burbujas-de-mensaje-y-composer-fb-18) | E06 | C02 | Burbujas de mensaje y composer (FB-18) | P1 | 3 | KDS-E06-C01-T001 | Pendiente |
| [KDS-E06-C03-T001](stages/E06.md#kds-e06-c03-t001--historial-de-conversaciones-en-la-barra-lateral) | E06 | C03 | Historial de conversaciones en la barra lateral | P2 | 2 | KDS-E04-C03-T001 | Pendiente |
| [KDS-E06-C04-T001](stages/E06.md#kds-e06-c04-t001--prosa-markdown-y-lectura-editorial-fb-19) | E06 | C04 | Prosa Markdown y lectura editorial (FB-19) | P1 | 3 | KDS-E02-C01-T001 | Pendiente |
| [KDS-E06-C05-T001](stages/E06.md#kds-e06-c05-t001--citas-fuente-n-y-panel-de-fuentes-verificadas) | E06 | C05 | Citas `[Fuente N]` y panel de fuentes verificadas | P1 | 3 | KDS-E06-C04-T001, KDS-E01-C04-T002 | Pendiente |
| [KDS-E06-C06-T001](stages/E06.md#kds-e06-c06-t001--indicadores-de-streaming-y-operaciones-largas) | E06 | C06 | Indicadores de streaming y operaciones largas | P1 | 2 | KDS-E06-C02-T001 | Pendiente |
| [KDS-E06-C07-T001](stages/E06.md#kds-e06-c07-t001--agentrunpanel-y-línea-de-tiempo-del-agente) | E06 | C07 | `AgentRunPanel` y línea de tiempo del agente | P1 | 5 | KDS-E06-C01-T001 | Pendiente |
| [KDS-E06-C08-T001](stages/E06.md#kds-e06-c08-t001--code-mode-código-del-sandbox) | E06 | C08 | Code Mode: código del sandbox | P2 | 3 | KDS-E06-C07-T001 | Pendiente |
| [KDS-E06-C09-T001](stages/E06.md#kds-e06-c09-t001--aprobación-human-in-the-loop) | E06 | C09 | Aprobación Human-in-the-Loop | P1 | 3 | KDS-E06-C07-T001 | Pendiente |
| [KDS-E06-C10-T001](stages/E06.md#kds-e06-c10-t001--knowledge-studio-generación-y-selección-de-documentos) | E06 | C10 | Knowledge Studio: generación y selección de documentos | P2 | 5 | KDS-E02-C04-T001 | Pendiente |
| [KDS-E06-C11-T001](stages/E06.md#kds-e06-c11-t001--mis-artefactos-y-deep-link-artifact) | E06 | C11 | Mis artefactos y deep link `?artifact=` | P2 | 2 | KDS-E06-C10-T001 | Pendiente |
| [KDS-E06-C12-T001](stages/E06.md#kds-e06-c12-t001--flashcards-sm-2-offline) | E06 | C12 | Flashcards SM-2 offline | P2 | 2 | KDS-E06-C10-T001 | Pendiente |
| [KDS-E06-C13-T001](stages/E06.md#kds-e06-c13-t001--cuestionarios-interactivos) | E06 | C13 | Cuestionarios interactivos | P2 | 2 | KDS-E06-C10-T001 | Pendiente |
| [KDS-E06-C14-T001](stages/E06.md#kds-e06-c14-t001--configuración-de-modelos-ollama) | E06 | C14 | Configuración de modelos Ollama | P2 | 3 | KDS-E02-C11-T001, KDS-E02-C16-T001 | Pendiente |
| [KDS-E06-C15-T001](stages/E06.md#kds-e06-c15-t001--configuración-de-proveedor-groq-y-página-de-ia) | E06 | C15 | Configuración de proveedor (Groq) y página de IA | P2 | 2 | KDS-E06-C14-T001 | Pendiente |
| [KDS-E06-C16-T001](stages/E06.md#kds-e06-c16-t001--evaluar-ui-para-integraciones-mcp) | E06 | C16 | Evaluar UI para integraciones MCP | P3 | 1 | KDS-E06-C07-T001 | Pendiente |
| [KDS-E07-C01-T001](stages/E07.md#kds-e07-c01-t001--extraer-secciones-de-adminpage-sin-cambio-visual) | E07 | C01 | Extraer secciones de `AdminPage` sin cambio visual | P0 | 5 | KDS-E04-C12-T001 | Pendiente |
| [KDS-E07-C02-T001](stages/E07.md#kds-e07-c02-t001--empresas-alta-y-empresa-activa) | E07 | C02 | Empresas: alta y empresa activa | P1 | 2 | KDS-E07-C01-T001 | Pendiente |
| [KDS-E07-C03-T001](stages/E07.md#kds-e07-c03-t001--usuarios-alta-listado-y-estado) | E07 | C03 | Usuarios: alta, listado y estado | P1 | 3 | KDS-E07-C01-T001, KDS-E02-C11-T001 | Pendiente |
| [KDS-E07-C04-T001](stages/E07.md#kds-e07-c04-t001--áreas-incluye-corrección-de-copy-va-07) | E07 | C04 | Áreas (incluye corrección de copy VA-07) | P2 | 2 | KDS-E07-C01-T001 | Pendiente |
| [KDS-E07-C05-T001](stages/E07.md#kds-e07-c05-t001--grupos-roles-y-permisos) | E07 | C05 | Grupos, roles y permisos | P1 | 3 | KDS-E07-C01-T001 | Pendiente |
| [KDS-E07-C06-T001](stages/E07.md#kds-e07-c06-t001--layout-común-de-páginas-de-configuración) | E07 | C06 | Layout común de páginas de configuración | P2 | 2 | KDS-E02-C03-T002 | Pendiente |
| [KDS-E07-C07-T001](stages/E07.md#kds-e07-c07-t001--auditoría-detalle-legible-fechas-locales-y-filtro) | E07 | C07 | Auditoría: detalle legible, fechas locales y filtro | P2 | 3 | KDS-E01-C11-T001 | Pendiente |
| [KDS-E07-C08-T001](stages/E07.md#kds-e07-c08-t001--tablas-empresariales-orden-y-responsive-fb-14) | E07 | C08 | Tablas empresariales: orden y responsive (FB-14) | P2 | 3 | KDS-E02-C11-T001 | Pendiente |
| [KDS-E07-C09-T001](stages/E07.md#kds-e07-c09-t001--evaluar-filtros-avanzados-en-auditoría-y-usuarios) | E07 | C09 | Evaluar filtros avanzados en Auditoría y Usuarios | P3 | 2 | KDS-E07-C07-T001 | Pendiente |
| [KDS-E07-C10-T001](stages/E07.md#kds-e07-c10-t001--estados-vacíos-carga-y-error-en-administración) | E07 | C10 | Estados vacíos, carga y error en administración | P2 | 2 | KDS-E07-C05-T001 | Pendiente |
| [KDS-E07-C11-T001](stages/E07.md#kds-e07-c11-t001--evaluar-métricas-administrativas) | E07 | C11 | Evaluar métricas administrativas | P3 | 2 | KDS-E07-C10-T001 | Pendiente |
| [KDS-E07-C12-T001](stages/E07.md#kds-e07-c12-t001--extraer-secciones-de-profilepage-sin-cambio-visual) | E07 | C12 | Extraer secciones de `ProfilePage` sin cambio visual | P1 | 3 | KDS-E04-C12-T001 | Pendiente |
| [KDS-E07-C12-T002](stages/E07.md#kds-e07-c12-t002--perfil-avatar-privado-y-permisos-con-kds) | E07 | C12 | Perfil, avatar privado y permisos con KDS | P2 | 3 | KDS-E07-C12-T001 | Pendiente |
| [KDS-E08-C01-T001](stages/E08.md#kds-e08-c01-t001--auditoría-de-accesibilidad-wcag-22-aa) | E08 | C01 | Auditoría de accesibilidad WCAG 2.2 AA | P0 | 5 | KDS-E07-C12-T002, KDS-E06-C15-T001, KDS-E05-C10-T002 | Pendiente |
| [KDS-E08-C02-T001](stages/E08.md#kds-e08-c02-t001--navegación-por-teclado) | E08 | C02 | Navegación por teclado | P0 | 3 | KDS-E08-C01-T001 | Pendiente |
| [KDS-E08-C03-T001](stages/E08.md#kds-e08-c03-t001--lectores-de-pantalla) | E08 | C03 | Lectores de pantalla | P0 | 3 | KDS-E08-C01-T001 | Pendiente |
| [KDS-E08-C04-T001](stages/E08.md#kds-e08-c04-t001--contraste-y-preferencias-del-sistema) | E08 | C04 | Contraste y preferencias del sistema | P1 | 2 | KDS-E08-C01-T001 | Pendiente |
| [KDS-E08-C05-T001](stages/E08.md#kds-e08-c05-t001--gestión-de-foco) | E08 | C05 | Gestión de foco | P1 | 2 | KDS-E08-C01-T001 | Pendiente |
| [KDS-E08-C06-T001](stages/E08.md#kds-e08-c06-t001--responsive-design) | E08 | C06 | Responsive design | P1 | 2 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C07-T001](stages/E08.md#kds-e08-c07-t001--compatibilidad-entre-navegadores) | E08 | C07 | Compatibilidad entre navegadores | P1 | 3 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C08-T001](stages/E08.md#kds-e08-c08-t001--rendimiento-de-renderización) | E08 | C08 | Rendimiento de renderización | P2 | 2 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C09-T001](stages/E08.md#kds-e08-c09-t001--optimización-de-css) | E08 | C09 | Optimización de CSS | P2 | 2 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C10-T001](stages/E08.md#kds-e08-c10-t001--optimización-del-bundle) | E08 | C10 | Optimización del bundle | P2 | 2 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C11-T001](stages/E08.md#kds-e08-c11-t001--pruebas-unitarias) | E08 | C11 | Pruebas unitarias | P1 | 2 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C12-T001](stages/E08.md#kds-e08-c12-t001--pruebas-de-integración) | E08 | C12 | Pruebas de integración | P1 | 3 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C13-T001](stages/E08.md#kds-e08-c13-t001--pruebas-e2e-con-servicios-reales) | E08 | C13 | Pruebas E2E con servicios reales | P1 | 3 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C14-T001](stages/E08.md#kds-e08-c14-t001--visual-regression-testing-completo) | E08 | C14 | Visual Regression Testing completo | P0 | 2 | KDS-E07-C12-T002, KDS-E06-C15-T001, KDS-E05-C10-T002 | Pendiente |
| [KDS-E08-C15-T001](stages/E08.md#kds-e08-c15-t001--seguridad-del-frontend-y-csp) | E08 | C15 | Seguridad del frontend y CSP | P1 | 3 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C16-T001](stages/E08.md#kds-e08-c16-t001--validación-offline) | E08 | C16 | Validación offline | P1 | 1 | KDS-E07-C12-T002 | Pendiente |
| [KDS-E08-C17-T001](stages/E08.md#kds-e08-c17-t001--validación-de-todos-los-flujos-funcionales) | E08 | C17 | Validación de todos los flujos funcionales | P0 | 3 | KDS-E07-C12-T002, KDS-E06-C15-T001, KDS-E05-C10-T002 | Pendiente |
| [KDS-E09-C01-T001](stages/E09.md#kds-e09-c01-t001--activar-layer-krondocs-legacy-bajo-kron) | E09 | C01 | Activar `@layer krondocs-legacy` bajo `kron` | P1 | 3 | KDS-E08-C17-T001 | Pendiente |
| [KDS-E09-C01-T002](stages/E09.md#kds-e09-c01-t002--retirar-hojas-legadas-sin-consumidores) | E09 | C01 | Retirar hojas legadas sin consumidores | P1 | 5 | KDS-E09-C01-T001 | Pendiente |
| [KDS-E09-C02-T001](stages/E09.md#kds-e09-c02-t001--retirar-extensiones-resueltas-por-kds-fb-xx) | E09 | C02 | Retirar extensiones resueltas por KDS (FB-xx) | P2 | 3 | KDS-E09-C12-T001 | Pendiente |
| [KDS-E09-C03-T001](stages/E09.md#kds-e09-c03-t001--limpiar-fuentes-claves-y-dependencias-obsoletas) | E09 | C03 | Limpiar fuentes, claves y dependencias obsoletas | P2 | 2 | KDS-E09-C01-T002 | Pendiente |
| [KDS-E09-C04-T001](stages/E09.md#kds-e09-c04-t001--consolidar-sharedcomponents-en-sharedui) | E09 | C04 | Consolidar `shared/components` en `shared/ui` | P2 | 3 | KDS-E09-C02-T001 | Pendiente |
| [KDS-E09-C05-T001](stages/E09.md#kds-e09-c05-t001--actualizar-design_system-brand_guidelines-y-development) | E09 | C05 | Actualizar DESIGN_SYSTEM, BRAND_GUIDELINES y DEVELOPMENT | P1 | 2 | KDS-E09-C04-T001 | Pendiente |
| [KDS-E09-C06-T001](stages/E09.md#kds-e09-c06-t001--documentar-contratos-de-cada-adaptador-y-extensión) | E09 | C06 | Documentar contratos de cada adaptador y extensión | P2 | 3 | KDS-E09-C04-T001 | Pendiente |
| [KDS-E09-C07-T001](stages/E09.md#kds-e09-c07-t001--actualizar-capturas-oficiales) | E09 | C07 | Actualizar capturas oficiales | P2 | 2 | KDS-E09-C01-T002 | Pendiente |
| [KDS-E09-C08-T001](stages/E09.md#kds-e09-c08-t001--actualizar-demostraciones) | E09 | C08 | Actualizar demostraciones | P3 | 2 | KDS-E09-C07-T001 | Pendiente |
| [KDS-E09-C09-T001](stages/E09.md#kds-e09-c09-t001--actualizar-landing-con-capturas-finales) | E09 | C09 | Actualizar landing con capturas finales | P3 | 1 | KDS-E09-C07-T001 | Pendiente |
| [KDS-E09-C10-T001](stages/E09.md#kds-e09-c10-t001--quality-gates-en-ci-presupuestos-lint-css-visual) | E09 | C10 | Quality gates en CI (presupuestos, lint CSS, visual) | P1 | 3 | KDS-E09-C01-T002 | Pendiente |
| [KDS-E09-C11-T001](stages/E09.md#kds-e09-c11-t001--validar-cicd-completo-y-estrategia-de-ramas) | E09 | C11 | Validar CI/CD completo y estrategia de ramas | P1 | 2 | KDS-E09-C10-T001 | Pendiente |
| [KDS-E09-C12-T001](stages/E09.md#kds-e09-c12-t001--documentar-estrategia-de-actualización-de-kds) | E09 | C12 | Documentar estrategia de actualización de KDS | P1 | 2 | KDS-E01-C01-T001 | Pendiente |
| [KDS-E09-C13-T001](stages/E09.md#kds-e09-c13-t001--estrategia-de-mantenimiento-y-propiedad) | E09 | C13 | Estrategia de mantenimiento y propiedad | P2 | 1 | KDS-E09-C12-T001 | Pendiente |
| [KDS-E09-C14-T001](stages/E09.md#kds-e09-c14-t001--preparar-release-y-notas) | E09 | C14 | Preparar release y notas | P1 | 2 | KDS-E09-C11-T001 | Pendiente |
| [KDS-E09-C15-T001](stages/E09.md#kds-e09-c15-t001--auditoría-final-y-cierre-de-la-iniciativa) | E09 | C15 | Auditoría final y cierre de la iniciativa | P0 | 3 | KDS-E09-C14-T001 | Pendiente |
