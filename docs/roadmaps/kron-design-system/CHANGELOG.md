# Changelog de la iniciativa KDS

Formato: fecha, tipo (`docs`, `decisión`, `tarea`, `ajuste`) y descripción. Las decisiones de identidad D-01..D-06 se registran aquí al aprobarse.

## 2026-12-14 · docs

- Investigación inicial de KronDesignSystem `0.1.0-alpha.1` y auditoría del frontend de KronDocs.
- Línea base visual: 72 capturas sintéticas (12 flujos × 2 temas × 3 viewports).
- Documentos de análisis, estrategia, calidad, riesgos y reversión.
- Roadmap de 10 etapas, 135 ciclos y 166 tareas (418 puntos), con backlog como fuente única de estado y fichas por etapa.
- 24 propuestas de mejora para KDS (FB-01..FB-24), sin cambios en el repositorio de KDS.
- Sin cambios en código funcional, dependencias ni configuración.

## 2026-12-15 · Decisiones de identidad aprobadas por Blandskron

| ID | Decisión | Criterio aprobado | Estado |
|---|---|---|---|
| D-01 | Glassmorphism | Retirar | Aprobada |
| D-02 | Color de marca | Adoptar `krondocs` de KDS y validar contraste | Aprobada |
| D-03 | Botón primario | Monocromo KDS también en la acción principal. El azul queda como apoyo | Actualizada en C05 |
| D-04 | Tipografía Sora | Inter en UI; Sora solo en landing y marca | Aprobada |
| D-05 | Tema por defecto | `system` | Aprobada |
| D-06 | Subrayado en hover de botón | Proponer variante sin subrayado en botones con icono (FB-03) | Aprobada |

Detalle en [GAP_ANALYSIS](GAP_ANALYSIS.md).

## 2026-12-15 · KDS-E01-C01-T001

- npm ls confirmó `@blandskron/design-system@0.1.0-alpha.1` como dependencia directa exacta. El SHA-512 coincide con [la estrategia](INTEGRATION_STRATEGY.md). npm audit --omit=dev informó cero vulnerabilidades.
- Formato, ESLint, tipos, comprobación de formato y build correctos. Pasaron 150 pruebas unitarias y 56 de Chromium con contratos sintéticos.
- Sin importación de CSS ni rutas afectadas. Los 30 archivos de dist/assets coincidieron en nombre y SHA-256 antes y después. No se generaron capturas nuevas.
- npm ci --ignore-scripts en un directorio aislado instaló la versión esperada. La aplicación inversa del diff de ambos manifiestos recuperó los hashes originales de Git. Para deshacer en develop, revertir el commit de instalación y ejecutar npm ci en frontend.

## 2026-12-15 · KDS-E01-C02-T001

Se movieron las ocho hojas reales, incluida dialogs.css, sin alterar reglas ni orden. Pasaron formato, lint, tipos, build, 150 pruebas unitarias y 56 de navegador. Los 30 recursos compilados conservaron sus hashes. La primera comparación mostró diferencias de rasterización en 18 capturas. Al reconstruir con las hojas de ca8fadf y repetir ambos lados en Chromium con GPU y rasterización parcial desactivadas y un hilo de rasterización, coincidieron 72 de 72 PNG (12 flujos sintéticos, dos temas y anchos de 390, 768 y 1280). Para revertir, restaurar el árbol de estilos anterior mediante git revert del commit.

## 2026-12-15 · KDS-E01-C02-T002

Se activaron core.css y brands/krondocs.css en html.kron con data-brand=krondocs. Las hojas anteriores conservan prioridad fuera de capas. Chromium resolvió --kron-bg en #fff y #0d0d0d y --kron-brand-base en #2563eb. La importación inicial modificó las 72 capturas al heredar peso 450. Se preservan temporalmente métricas, ajuste de palabras, color de controles, código y enlaces con revert-layer. Retirar cada excepción al migrar su componente.

Pasaron formato, lint, tipos, build, 150 pruebas unitarias y 56 de navegador. Con el perfil de T001, 72 PNG idénticos a la referencia. CSS inicial gzip de 11,38 a 13,26 kB (+1,88 de 4 kB permitidos). JS inicial gzip sin cambios en 73,88 kB. Para desactivar KDS revertir este commit antes de revertir T001. Se comprobó la aplicación inversa del parche de HTML y CSS con git apply --reverse --check.

## 2026-12-15 · KDS-E01-C03-T002

La interfaz usa Inter, salvo la identidad en Sora y las familias editorial y de código. El azul de marca identifica acciones principales y la navegación global usa tonos neutros. Se conservaron las superficies existentes. El acento mezcla el color de marca para texto con un 22 % del color de texto KDS para conservar legibilidad. Valores sRGB redondeados.

| Par | Colores | Contraste |
| --- | --- | --- |
| Principal | #ffffff sobre #2563eb | 5,17:1 |
| Principal con puntero | #ffffff sobre #1f53c5 | 6,77:1 |
| Acento y foco claro | #214fb5 sobre #ffffff y #e2e9f6 | 7,37 y 6,04:1 |
| Acento y foco oscuro | #7ea2f1 sobre #182338 y #21304c | 6,23 y 5,23:1 |
| Nuevo chat claro | #ffffff sobre #171717 | 17,93:1 |
| Nuevo chat oscuro | #0d0d0d sobre #f5f5f5 | 17,83:1 |

Formato, lint, tipos, build, 150 pruebas unitarias y 56 de navegador con controles axe. Se regeneraron 72 capturas locales sintéticas en ambos temas y tres anchos. Las 72 cambiaron frente a C02. Revertir el commit del puente para restaurar la identidad anterior.

Axe detectó 4,19:1 en la descripción de plantilla activa de Studio. Se limitó la opacidad reducida a plantillas sin seleccionar. La descripción seleccionada obtuvo 5,17:1 en ambos temas.

## 2026-12-15 · KDS-E01-C03-T001

Inter y JetBrains Mono usan los archivos latinos de KDS. En Chromium con datos sintéticos, cada tema solicitó una vez Inter (48 368 bytes frente a 352 240) y una vez JetBrains Mono (40 404 bytes en ambos casos) para la muestra española. Al añadir ŁąŽŠĐŞİŐčř se solicitaron bajo demanda los dos respaldos locales. Se mantienen los archivos públicos porque la landing también los referencia. Los pesos CSS del respaldo de Inter y de KDS deben coincidir (100–800) para que Chromium elija el subconjunto correcto.

A 16 px y peso 400, «Información, acción y diseño» pasó de 215,66 a 217,92 px en Inter. JetBrains Mono conservó 268,81 px. Las 72 imágenes cambiaron al sustituir Inter. Revisión visual puntual en móvil de acceso y chat, sin recortes en los textos revisados. CSS inicial 13,61 kB gzip. Pasaron formato, lint, tipos, build, 150 pruebas unitarias y 57 de Chromium, incluida la comprobación de carga local de fuentes en krondocs-design-system.spec.js. Para revertir, deshacer el commit de fuentes antes que el del puente.

## 2026-12-15 · KDS-E01-C04-T001

Se trasladaron diez roles neutros del archivo legado a kds-bridge.css. El lienzo, navegación y paneles adoptan canvas, surface y raised. Se ajustaron hover y los dos niveles de texto auxiliar. Se mantienen los tratamientos de vidrio de la aplicación. Chromium midió texto normal, secundario y terciario sobre fondo, navegación, superficie y hover. Mínimos de 5,90:1 en claro y 6,26:1 en oscuro. Borde de control desde 4,48:1. Las 72 capturas de 12 flujos en ambos temas a 390, 768 y 1280 cambiaron respecto de C03. Revisión puntual del chat móvil oscuro. Pasaron formato, lint, tipos, build, 150 pruebas unitarias y 57 de navegador con axe.

## 2026-12-15 · KDS-E01-C04-T002

Los estados comunes se derivan de KDS y las extensiones FB-04 usan series-b para IA, series-a para fuente verificada y secondary para pendiente. Los fondos se mezclan al 7 % y los bordes al 85 % con la superficie. Las dos nuevas pruebas de Chromium leen los colores calculados y comprueban contraste de texto sobre fondo sutil y superficie, y del borde sobre fondo sutil. La tabla muestra las relaciones sobre el fondo sutil. Los componentes con mezclas de borde propias conservan sus reglas hasta su migración.

| Estado | Texto claro | Texto oscuro | Borde claro | Borde oscuro |
| --- | ---: | ---: | ---: | ---: |
| Éxito | 6,41 | 9,10 | 4,52 | 6,92 |
| Error | 5,75 | 6,92 | 4,54 | 5,36 |
| Advertencia | 6,38 | 8,88 | 4,55 | 6,75 |
| Información | 7,78 | 7,25 | 5,35 | 5,59 |
| IA | 7,72 | 7,09 | 5,50 | 5,50 |
| Fuente verificada | 6,81 | 8,68 | 4,73 | 6,63 |
| Pendiente | 7,04 | 5,31 | 4,73 | 4,19 |

Cambiaron 60 de las 72 capturas respecto a T001. Pasaron formato, lint, tipos, build, 150 pruebas unitarias y 59 de Chromium.

## 2026-12-15 · KDS-E01-C04-T003

Los pasos 1, 2, 3, 4, 6 y 8 usan directamente KDS. Para FB-05, 20 px se obtienen con 16 + 4 y 48 px con 2 × 24. Las otras excepciones son 40 px (32 + 8), 64 px (2 × 32) y la silueta de cápsula de insignias y algunos controles de chat. Los radios xs a xl usan 8 px y las duraciones usan 160 ms con ease-out o cero con movimiento reducido. La primera prueba comparaba cadenas y falló al serializar 160ms como .16s. Ahora verifica los tres tiempos en milisegundos.

Pasaron formato, lint, tipos, build, 150 pruebas unitarias y 60 de Chromium. El CSS inicial gzip pesa 13,59 kB frente a 13,61 en C03, y el JS inicial 73,87 kB. Se compararon los PNG de 12 flujos sintéticos en claro y oscuro, a 390, 768 y 1280 px, con el mismo perfil de Chromium de C02. Cambiaron los 72 por los radios comunes. Revisión visual puntual de Documentos y chat en móvil y Studio en tablet. Se conservan las pestañas de Documentos con desplazamiento horizontal y la barra lateral expandida en tablet (PRE-02). Las capturas quedan bajo .release-reports/kds-c02/ en las carpetas final03, c41, c42 y c43. Para revertir, deshacer T003, T002 y T001 en ese orden. Se verificó la aplicación inversa del diff de estilos contra fb44921 con git apply --reverse --check.

## 2026-12-15 · KDS-E01-C05-T001

La primera visita sigue el sistema y usa oscuro si no hay matchMedia. Una elección guardada en krondocs:theme prevalece sobre blandskron:theme. El script local theme-init.js y la hoja theme-init.css establecen tema, esquema de color y fondo antes del módulo de React. Se verificó el fondo oscuro al recargar con los módulos de la aplicación bloqueados y el cambio de preferencia en vivo. Sin cambios en los 72 PNG de tema explícito. Pasaron 159 pruebas unitarias, 62 de Chromium, lint, formato, tipos y build.

## 2026-12-15 · KDS-E01-C05-T002

Revisión de D-03 por instrucción de Blandskron. Se compararon [core.css](https://blandskron.github.io/KronDesignSystem/dist/core.css) y [la marca krondocs](https://blandskron.github.io/KronDesignSystem/dist/brands/krondocs.css) publicados con los archivos locales de KDS 0.1.0-alpha.1. Coincidieron al normalizar saltos de línea y extremos. La paleta principal es neutra. Los botones principales usan fondo negro y texto blanco en claro, con el par invertido en oscuro (21:1 en estado normal). El azul aporta identidad, foco y selección. Los colores semánticos conservan su significado.

Se retiraron el lienzo decorativo, los degradados y el desenfoque en todas las hojas consumidoras, incluidas administración, perfil y confirmaciones. Se mantienen superficies opacas y reglas de alto contraste y colores forzados. Pasaron formato, lint, tipos, build, 159 pruebas unitarias y 64 pruebas de Chromium con axe. Las 72 capturas cambiaron frente a C04. Se compararon 12 recorridos sintéticos en ambos temas a 390, 768 y 1280 px, con revisión visual puntual de acceso, chat y Studio. Evidencia local en .release-reports/kds-c02/c52. CSS inicial gzip de 13,59 a 12,95 kB. Para revertir, deshacer T002 y después T001.

## 2026-12-15 · KDS-E01-C06-T001

El arranque y ThemeProvider aplican la densidad guardada antes del pintado y mantienen su persistencia independiente del tema. Se validaron los tres modos, los valores ausentes o incorrectos y el arranque sin almacenamiento. El selector corresponde a E04-C10.

Pasaron formato, lint, tipos, build, 164 pruebas unitarias y 68 pruebas de Chromium con axe. Las pruebas de recarga verificaron data-density y --kron-size (36, 44 y 52 px), incluido el retorno a 44 px ante un valor no admitido. Coincidieron los 72 PNG de C05 y C06 en densidad predeterminada, con 12 recorridos sintéticos en ambos temas a 390, 768 y 1280 px. Evidencia local en .release-reports/kds-c02/c61. Revertir el commit para desactivar la preferencia. C05 ignora la clave adicional.

## 2026-12-15 · KDS-E01-C07-T001

Inventario de selectores globales, efectos sobre clases KDS y tareas de retiro en [la matriz](COMPATIBILITY_MATRIX.md). Se conservaron las reglas. El segundo paso necesita E01-C09-T001, que se adelanta como dependencia.

## 2026-12-15 · KDS-E01-C09-T001

Prerrequisito de C07-T002. Se reutilizaron los contratos sintéticos del script de capturas. Las 72 referencias distintas de Chromium se generaron con la imagen Linux de CI (Playwright 1.65.0). Pasaron las 216 comparaciones de tres repeticiones. En una copia aislada se inyectó texto rojo en el login claro a 390 px. Playwright rechazó 8.260 píxeles diferentes y el caso pasó tras retirar la inyección. Procedimiento y tolerancias en [la estrategia de pruebas](TESTING_STRATEGY.md). C09-T002 conserva la publicación de artefactos como tarea pendiente. Revertir este cambio solo después de retirar las pruebas dependientes.

## 2026-12-15 · KDS-E01-C07-T002

Se fijó el orden de capas e imports de index.css y se verificaron en Chromium cinco testigos de la [matriz](COMPATIBILITY_MATRIX.md) en ambos temas. Se miden fondo de body, altura de #root, fondo de .sidebar, opacidad y cursor de .k-button deshabilitado, relleno y separación de foco de .k-input. Invertir core.css y brands/krondocs.css en una copia Linux hizo fallar la prueba de orden. Al restaurar el orden pasaron las tres pruebas de kds-cascade.spec.js. La comprobación explícita cubre inversiones que la especificidad podría ocultar. Para reproducir, ejecutar `npx playwright test kds-cascade.spec.js` desde frontend tras el build. Pasaron formato, lint, tipos, verificación de formato, 164 pruebas unitarias, build y 143 pruebas de navegador en Windows con axe en ambos temas. Las 216 comparaciones Linux se registran en C09-T001. Los informes locales están en .release-reports (invert7.log, pass7.log, stable7.log, negative7.log, restore7.log y kds-c7-test-browser.log). Revertir este commit retira la protección sin modificar el CSS.

## 2026-12-15 · KDS-E01-C08-T001

Se añadió [KdsButton](../../../frontend/src/shared/ui/kds/README.md) como plantilla tipada con referencia al botón nativo. Tres pruebas de react-dom/server verifican las variantes, la clase, el tipo y los atributos ARIA. No se migraron consumidores. La interacción del adaptador en pantalla se probará al adoptarlo.

## 2026-12-15 · KDS-E01-C08-T002

ESLint reserva las clases k-* a shared/ui/kds. La prueba de línea de comandos con `<button className="k-button" />` en src/features/probe.tsx devolvió 1 por no-restricted-syntax. Las pruebas comprueban además plantillas, clases compuestas, la excepción de adaptadores y los tokens fantasma. El lint del código real pasó.

## 2026-12-15 · KDS-E01-C08-T003

Stylelint 18.2.0 se añadió como dependencia de desarrollo para extensions y se integró npm run lint:css en CI Rápido. La prueba con `.ui-button { color: #abc; }` devolvió 2 con ambos diagnósticos. La lista preventiva de primitivas en [la guía](../../../frontend/docs/DEVELOPMENT.md) se ampliará por módulo. Las hojas legadas conservan su alcance. Validación conjunta de C08 con formato, ESLint, Stylelint, tipos, verificación de formato, 169 pruebas unitarias, build, 143 pruebas de navegador con axe y 72 comparaciones en Linux sin actualizar las referencias. npm audit sin vulnerabilidades. Evidencia local en .release-reports/kds-c8-*.log y kds08-visual.log. Para revertir el ciclo, revertir los tres commits en orden inverso y ejecutar npm ci.

## 2026-12-15 · KDS-E01-C09-T002

El job de frontend de [CI Rápido](https://github.com/Blandskron/KronDocs/actions/runs/49642985635) pasó sin publicar diferencias. Para respetar la entrega exclusiva en develop se verificó el mismo paso de publicación mediante [ejecución manual en develop](https://github.com/Blandskron/KronDocs/actions/runs/49642985126) en lugar del PR de prueba previsto. Se descargó el [artefacto sintético](https://github.com/Blandskron/KronDocs/actions/runs/49642985126/artifacts/16927688579) con retención de 14 días. Contenía únicamente expected, actual y diff del login a 390 × 844. Los SHA-256 de expected y actual coincidieron respectivamente con las referencias oscura y clara. La suite real sigue bloqueando las regresiones. [Procedimiento de diagnóstico y actualización](TESTING_STRATEGY.md).

En local pasaron formato, ESLint, Stylelint, tipos, verificación de formato, 169 pruebas unitarias, build y 143 pruebas de navegador con axe. En Linux se comprobó el fallo deliberado y las 72 comparaciones posteriores a la restauración. No se modificaron referencias. Para retirar la publicación, revertir a87f069 y actualizar el estado documental.

## 2026-12-15 · KDS-E01-C10-T001

Compose validó .env.example y construyó bd-final-check-blandskron-frontend desde 9767d16 sin modificar Dockerfile ni arrancar servicios de backend. Imagen local de 133.238.247 bytes con identificador sha256:237b2f6b641e0b11bd929258f03fef09efdd323a5648e25ea1eae408e35effe7. El login de Nginx respondió HTTP 200. Chromium pasó las 72 comparaciones contra la imagen a 390, 768 y 1280 px en claro y oscuro con API sintética. [Mediciones y límites](QUALITY_GATES.md). Log de build local en .release-reports/kds10-build.log y resultados en kds10visual.log. El cambio es documental y no modifica la imagen distribuida.

## 2026-12-15 · KDS-E01-C10-T002

Se añadieron nueve pruebas de [carga sin red externa](TESTING_STRATEGY.md) para login, chat, documentos, asignaciones, configuración de IA, Studio, auditoría, administración y aplicaciones. Contra Nginx se registraron 253 solicitudes locales, cuatro familias tipográficas por caso y cero orígenes externos. Una solicitud a https://probe.invalid/test-api/check inyectada en una copia desechable fue bloqueada e hizo fallar el login. Tras retirarla se recuperó el resultado verde. Evidencia local en .release-reports/kds10offline.log, kds10-negative.log y kds10-restore.log. Sin OIDC ni Picker.

Pasaron formato, ESLint, Stylelint, tipos, verificación de formato, 169 pruebas unitarias, build y 152 pruebas de navegador con axe en ambos temas. npm audit sin vulnerabilidades. Revertir este commit retira los casos sin cambiar el frontend en producción.

## 2026-12-15 · KDS-E01-C11-T001

La [página de Auditoría](../../../frontend/src/pages/AuditLogsPage/AuditLogsPage.tsx) usa KdsButton, KdsTextInput y KdsTable. El filtro y las acciones comparten una barra adaptable. La tabla muestra el recuento, ordena visualmente la fecha y la hora y permite partir identificadores por guion bajo. La región desplazable recibe foco. Se bloquea la exportación de resultados anteriores tras un error. Se conserva el detalle JSON. Las reglas de tabla legadas siguen en uso en SafeMarkdown. No se encontró una regla exclusiva de Auditoría que pudiera eliminarse.

Referencias actualizadas solo para Auditoría en Linux. [390 px claro](../../../frontend/tests/browser/visual.spec.js-snapshots/audit-logs-390-light-linux.png), [390 px oscuro](../../../frontend/tests/browser/visual.spec.js-snapshots/audit-logs-390-dark-linux.png), [768 px claro](../../../frontend/tests/browser/visual.spec.js-snapshots/audit-logs-768-light-linux.png), [768 px oscuro](../../../frontend/tests/browser/visual.spec.js-snapshots/audit-logs-768-dark-linux.png), [1280 px claro](../../../frontend/tests/browser/visual.spec.js-snapshots/audit-logs-1280-light-linux.png), [1280 px oscuro](../../../frontend/tests/browser/visual.spec.js-snapshots/audit-logs-1280-dark-linux.png).

Pasaron formato, ESLint, Stylelint, tipos, verificación de formato, auditoría npm, build, 171 pruebas unitarias y 155 de navegador en Windows. Se conservó [el contrato de API](../../../frontend/tests/audit-logs.api.test.js). Las [pruebas del piloto](../../../frontend/tests/browser/audit-pilot.spec.js) verifican teclado, axe en ambos temas, filtro desde la segunda página, CSV, error, reintento y estado vacío con datos sintéticos. Linux pasó las 72 comparaciones y los tres casos del piloto. Registros locales en .release-reports/full11.log y kds-c11-test-browser.log. El build de Vite registró 12,95 kB gzip de CSS inicial, 0,63 kB de CSS de la ruta, 73,89 kB de JS inicial y 162,53 kB de JS total sumando los archivos de kds-c11-build.log. [Presupuestos](QUALITY_GATES.md) respetados.

## 2026-12-15 · KDS-E01-C11-T002

Retrospectiva de [80bd909](https://github.com/Blandskron/KronDocs/commit/80bd909). La estimación inicial de tres puntos del [backlog](BACKLOG.md) cubrió una pantalla. Se reutilizó un adaptador, se añadieron dos y se necesitaron dos rondas de capturas por la partición de fechas e identificadores. El CSS de tabla también lo usa el chat. La revisión de consumidores y la segunda ronda visual son trabajo explícito para futuros pilotos. Se mantiene la estimación M para una pantalla de complejidad similar. Una sola observación no permite extrapolar la velocidad semanal.

En [E02](stages/E02.md) los tres puntos de C02-T001 y C03-T001 se dedicarán a ampliar los controles existentes con variantes, iconos y errores accesibles. Los tres puntos de C11-T001 incluyen probar desplazamiento e identificadores largos. Se conserva el total de puntos, se actualizan [los riesgos](RISK_REGISTER.md) y se usa la [guía de adaptadores](../../../frontend/src/shared/ui/kds/README.md) como plantilla. R-02 baja en probabilidad por la comprobación de las referencias y la cobertura de estados. Persiste el riesgo en flujos no capturados.

Reversión ensayada en una copia local aislada con `git revert --no-commit 80bd909`. El árbol obtenido con `git write-tree` coincidió con el de 45fd7f3 (6208440e3a9d8f825fa57a3f7204132fe2c462ab), sin diferencias de trabajo ni archivos sin seguimiento. Si se revierte todo el ciclo, revertir primero la retrospectiva y después el piloto. Entrega directa en develop por instrucción del usuario. La revisión humana de etapa queda pendiente.

### Corrección de la prueba de paginación

En la [primera ejecución de CI](https://github.com/Blandskron/KronDocs/actions/runs/49650362660) la aserción de elemento único encontró las 50 filas de la página anterior antes de completarse la navegación. La aserción de lista espera la segunda página completa y exige exactamente una fila con evento_50. Pasaron las 12 repeticiones locales y la suite completa de 155 pruebas de navegador. Sin cambios de producto. Para revertir el ciclo completo, retirar esta corrección antes de la retrospectiva y el piloto.
