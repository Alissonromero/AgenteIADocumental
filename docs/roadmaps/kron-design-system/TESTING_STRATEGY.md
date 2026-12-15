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

### Reproducir la comprobación visual de E01

Desde frontend, con las dependencias instaladas y el build actualizado, ejecutar
`npx playwright test visual.spec.js --repeat-each=3` en la imagen Linux de
Playwright fijada en ci-fast.yml. El comando habitual `npm run test:browser`
también ejecuta las 72 comparaciones una vez. En Windows y macOS se comprueban
los recorridos y se guardan capturas locales en test-results para revisión.

Los 12 recorridos usan los contratos sintéticos de capture_showcase_local.mjs
en claro y oscuro a 390 × 844, 768 × 1024 y 1280 × 800. Se fijan reloj, zona
UTC, idioma es-CL y escala 1. Se espera a las fuentes, se desactivan las
animaciones y se oculta el cursor de texto. No se enmascaran regiones porque
el reloj y los datos fijos estabilizan el contenido. El umbral por píxel es
0,1 y se tolera hasta el 0,05 % de píxeles distintos por captura.

Ante diferencias, revisar esperado, actual y diff en test-results. Solo para
un cambio aprobado, regenerar el caso en el mismo entorno con
`npx playwright test visual.spec.js -g "light 390 login" --update-snapshots`
y repetir la comprobación sin actualizar. Ajustar el filtro al caso revisado.

### Diagnosticar diferencias en GitHub Actions

El job de frontend de [CI Rápido](../../../.github/workflows/ci-fast.yml)
ejecuta el arnés dentro de `npm run test:browser`. Si falla una comparación
con diff, abre el resumen de la ejecución y descarga el artefacto
`kds-visual-diff-<id>-<intento>` antes de 14 días. Cada carpeta identifica
el tema, el ancho y el recorrido. Compara la referencia (`-expected.png`)
con la captura (`-actual.png`) y localiza los cambios en `-diff.png`.
Solo se suben esos PNG de las pruebas visuales sintéticas. Una ejecución
normal sin diferencias no genera artefacto. Si el fallo ocurre antes de
crear un diff, consulta el registro de Playwright.

La subida no corrige ni oculta el fallo. Para aprobar una referencia nueva,
revisa el cambio de diseño, regenera solo el caso afectado en Linux según
el procedimiento anterior y versiona el PNG revisado en
`frontend/tests/browser/visual.spec.js-snapshots/` junto al cambio y su
justificación. No uses las imágenes de diagnóstico como referencia directa.

Para verificar la entrega sin cambiar archivos versionados en el remoto,
ejecuta `gh workflow run ci-fast.yml --ref develop -f verify_visual_diff=true`.
El disparo manual activa todos los ámbitos de CI. Tras pasar la suite real,
el job sustituye temporalmente la referencia clara del login a 390 px por
la oscura en el runner. Exige que falle esa comparación y que los tres PNG
existan y tengan contenido. Al salir restaura la referencia. Solo este
ensayo manual trata esa diferencia concreta como un resultado esperado.

### E01-C10 · Carga sin acceso a Internet

Desde `frontend`, ejecutar `npm run build` y
`npm run test:browser -- offline.spec.js`. La suite de CI también incluye
[estas pruebas](../../../frontend/tests/browser/offline.spec.js).
Cada caso abre un contexto limpio de Chromium, bloquea los service workers,
permite solo el origen local del servidor y controla las conexiones WebSocket.
La ruta se comprueba mediante la URL y un elemento visible. Se fuerzan
Inter, JetBrains Mono, Sora y Source Serif 4 con texto en español. El registro
JSON por ruta informa del número de peticiones, los archivos tipográficos
recibidos y los orígenes bloqueados, sin cabeceras ni parámetros de consulta.
Una solicitud externa hace fallar el caso aunque la pantalla siga funcionando.

Para repetirlo contra la [imagen Docker](QUALITY_GATES.md), ejecutar Chromium
y Nginx en el mismo espacio de red de Docker y asignar a cada variable
`VITE_*_BASE_URL` de la imagen el valor `http://127.0.0.1:8080/test-api`.
Usar una configuración temporal de Playwright con `testDir: "./tests/browser"`,
`use: { baseURL: "http://127.0.0.1:8080" }` y sin `webServer` para apuntar
a Nginx. Las API se simulan con los contratos de las capturas.

La prueba requiere un servidor local. No acredita navegación con el servidor
apagado ni sincronización sin conexión. No activa Google OIDC ni Picker.
