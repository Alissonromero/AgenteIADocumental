# Quality Gates

## 1. Línea base medida (14-12-2026, `develop@45a52ec`)

| Indicador | Línea base | Presupuesto para la migración |
|---|---|---|
| Lint / typecheck / format | 0 errores, 0 avisos | Igual |
| Pruebas unitarias | 150/150 | Sin bajas; las nuevas suman |
| Pruebas de navegador | 56/56 (Chromium) | Sin bajas |
| Violaciones axe en specs existentes | 0 | 0 |
| CSS de producción (inicial) | 60,8 kB, 11,4 kB gzip | ≤ +4 kB gzip durante la convivencia (E01 a E08). Por debajo de la línea base al cerrar E09 |
| JS inicial (`index-*.js`) | 233,9 kB, 73,9 kB gzip | ≤ +3 kB gzip por adaptadores |
| JS total | 495,6 kB, 161,1 kB gzip | ≤ +5 % |
| Tiempo de build | 571 ms | Informativo |
| `npm audit --omit=dev` | 0 vulnerabilidades | 0 altas o críticas |
| Lighthouse landing (registro previo) | Rendimiento 86 / 77 móvil, Accesibilidad 100 | No bajar. Se vuelve a medir en E00-C07-T002 |
| Lighthouse app | Login 97/100/96/91 (registro previo) | Igual o mejor. La app autenticada se mide en E00-C07-T002 |

Los presupuestos se revisan al terminar E00-C07. Un fallo que ya existiera antes de una tarea se registra en [PROGRESS](PROGRESS.md#incidencias-preexistentes) y **no** se atribuye a KDS.

### E01-C10 · Imagen del frontend del 15-12-2026

Desde la raíz, con Docker y el archivo de ejemplo, ejecutar los dos comandos.
La compilación necesita acceso a los registros de paquetes. La comprobación
sin red externa se aplica al navegador durante la ejecución.

```sh
docker compose -p bd-final-check --env-file .env.example -f docker/docker-compose.yml config --quiet
docker compose -p bd-final-check --env-file .env.example -f docker/docker-compose.yml build blandskron-frontend
```

| Recurso | Vite, kB | Vite gzip, kB | Límite gzip, kB | Resultado |
|---|---:|---:|---:|---|
| CSS inicial | 68,93 | 12,95 | 15,40 | Cumple |
| JS inicial | 233,88 | 73,88 | 76,90 | Cumple |
| JS total (24 archivos) | 495,72 | 162,19 | 169,155 | Cumple |

Se comparan las filas `index-*.css` e `index-*.js` y la suma de las filas
JS de Vite, redondeadas individualmente. El total JS sin comprimir también
cumple el límite de 520,38 kB. Como control independiente se extrajeron
los archivos de `/usr/share/nginx/html/assets` de la imagen y se comprimió
cada uno con `node:zlib.gzipSync` en Node 24. Se obtuvieron 12.917, 73.109
y 161.158 bytes respectivamente. Las cifras de compresión dependen del
compresor. Se conserva Vite como referencia para la comparación.

## 2. Puerta de tarea (obligatoria)

| # | Control | Evidencia |
|---|---|---|
| G1 | `npm run format`, `lint`, `typecheck`, `format:check`, `test` y `build` en verde | Salida resumida en el PR |
| G2 | Sin nuevos errores de TypeScript ni avisos de ESLint | Igual |
| G3 | `npm run test:browser` en verde (si la tarea toca UI) | Recuento de pruebas |
| G4 | Sin errores nuevos de consola en las rutas afectadas | Log de Playwright o captura de consola |
| G5 | Regresión visual: solo las diferencias esperadas y descritas | Diff de capturas antes y después, en ambos temas |
| G6 | Responsive: 390, 768 y 1280 px en las rutas afectadas | Capturas |
| G7 | Accesibilidad: axe sin violaciones, teclado (Tab, Shift+Tab, Escape y flechas) y foco visible | Resultado axe y nota manual |
| G8 | Integraciones: los flujos de la ruta siguen operativos con contratos simulados; contratos de API intactos | Pruebas de navegador |
| G9 | Seguridad: sin `dangerouslySetInnerHTML`, sin orígenes externos nuevos y sin secretos | Revisión del diff |
| G10 | Presupuestos de la sección 1 respetados | Tamaños del build |
| G11 | Documentación: BACKLOG (estado), PROGRESS y CHANGELOG actualizados | Diff |
| G12 | Rollback descrito y probado cuando la tarea toca dependencias o el orden de hojas | Nota en el PR |

## 3. Puerta de ciclo

Todas las tareas del ciclo cumplen la puerta de tarea. Se agrega una revisión visual del conjunto del ciclo en ambos temas, sin regresiones acumuladas, y las propuestas `FB-xx` derivadas quedan registradas.

## 4. Puerta de etapa

- Todos los ciclos cerrados y la revisión de la persona responsable registrada en PROGRESS.
- `npm run test:browser` completo y regresión visual completa contra la línea base.
- Para E08 y E09: protocolo manual de accesibilidad (NVDA o VoiceOver, 400 %, contraste forzado y movimiento reducido) documentado, sin declarar conformidad WCAG solo por herramientas automáticas.
- Verificación transversal de AGENTS.md cuando la etapa toque Compose o la documentación (`check_docs_links.py`).
