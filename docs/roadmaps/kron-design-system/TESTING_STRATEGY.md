# Estrategia integral de pruebas

| Nivel | Herramienta (existente / nueva) | Qué cubre en la migración | Cuándo |
|---|---|---|---|
| Estático | ESLint, `tsc` y Prettier (existentes); stylelint (nueva, E01-C08) | Capas, tokens fantasma, literales `k-*` fuera de adaptadores y colores literales en CSS nuevo | Cada tarea |
| Unitario | `node --test` (existente) | Controladores, contratos HTTP y lógica de tema y densidad (`ThemeProvider`) | Cada tarea que toque lógica |
| Componente | `node --test` + `react-dom/server` (render a HTML) **sin dependencias nuevas** | Contrato de cada adaptador: clases, atributos ARIA y variantes | E01-C08 y E02 |
| Integración y navegador | Playwright + contratos simulados (existente) | Flujos por ruta y diálogos con foco | Cada tarea de UI |
| Accesibilidad automática | `@axe-core/playwright` (existente) | `wcag2a`, `wcag2aa`, `wcag21aa` y `wcag22aa` en claro, oscuro, 320 y 390 px, y densidades | Cada tarea de UI |
| Accesibilidad manual | NVDA (Windows) y VoiceOver (macOS o iOS), zoom 400 %, contraste forzado y movimiento reducido | Protocolo de ACCESSIBILITY.md de KDS | Fin de etapa; E08 completo |
| Regresión visual | Playwright `toHaveScreenshot` (existente en `@playwright/test`, **sin dependencia nueva**) | Rutas de la línea base en 3 viewports y 2 temas | Desde E01-C09 |
| Navegadores | Chromium (existente); Firefox y WebKit (proyectos nuevos de Playwright, E08-C07) | Compatibilidad | E08 |
| Rendimiento | `vite build` (tamaños), Lighthouse local (sin red externa) | Presupuestos de QUALITY_GATES | Fin de ciclo; E08 |
| Offline | Playwright bloqueando orígenes externos | Sin peticiones a CDN | E01-C10 y E08-C16 |
| E2E con servicios reales | Proyecto sintético `bd-final-check` + `.env.example` (AGENTS.md) | Integración real de microservicios | Fin de E05, E06 y E07 |

## Reglas

- Las capturas de comparación se generan en **Linux en CI** (imagen oficial de Playwright ya usada en `ci-fast.yml`) para evitar diferencias de fuentes entre sistemas operativos. Las capturas locales de Windows sirven solo como evidencia de revisión.
- Una diferencia visual esperada se aprueba actualizando el snapshot **en la misma tarea** y describiendo el cambio en el PR.
- No se borran pruebas existentes. Si un selector de prueba depende de una clase legada, se sustituye por un selector de rol o texto en la misma tarea, sin cambiar lo que se verifica.
- Los datos de prueba son siempre sintéticos (dominio `.invalid` e identidades ficticias).
