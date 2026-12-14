# Estrategia de integración de `@blandskron/design-system`

> **Estado:** documentado, **no ejecutado**. Ningún archivo de configuración ni dependencia se ha modificado en esta investigación.

## 1. Versión

| Aspecto | Decisión propuesta |
|---|---|
| Versión inicial | `0.1.0-alpha.1`, la única estable de la línea alfa; `0.0.0-stage` se descarta |
| Fijado | Versión **exacta**: `npm install --save-exact @blandskron/design-system@0.1.0-alpha.1` en `frontend/` |
| Verificación | Comparar `integrity` del lockfile con `sha512-tDcyC95MRZ17oBBC6Iv07jyiE8eaqtE8wTa+8iQG7xX+/RLIYgDh23sUPz6xn/nZVKKVZuyGGLdgOyNwfbz5iw==` |
| Etiqueta | No usar `latest` ni rangos `^`/`~`: `latest` apunta hoy a una alfa |
| Tipo de dependencia | `dependencies` (CSS en el bundle de producción) |
| `npm audit` | Sin dependencias de runtime en KDS; el paquete no amplía la superficie de `npm audit --omit=dev` |

## 2. Importación de hojas

Opción recomendada, modular y sin marcas ajenas:

```css
/* frontend/src/shared/styles/index.css (orden propuesto, E01-C02) */
@layer krondocs-legacy, kron, krondocs-extensions;   /* orden de prioridad creciente: legado < KDS < extensiones */
@import "@blandskron/design-system/core.css";            /* fuentes + tokens + fundamentos + componentes (capa kron) */
@import "@blandskron/design-system/brands/krondocs.css"; /* alias de marca (capa kron) */
@import "./kds-bridge.css";                               /* alias legado → --kron-* (sin capa, temporal) */
@import "./extensions/index.css" layer(krondocs-extensions);
@import "./legacy/index.css";                             /* sin capa al inicio: no altera la cascada actual */
```

- `kron.css` (14,6 kB) incluye 10 marcas: se descarta para no enviar 9 identidades ajenas. `core.css` + `brands/krondocs.css` suma unos 9,8 kB (≈ 2,6 kB gzip).
- **Orden de cascada:** KDS vive en `@layer kron`. El legado **sin capa** gana siempre, así que la convivencia no rompe nada el primer día. Cada migración de componente retira su regla legada en la misma tarea.
- Mover el legado a `@layer krondocs-legacy` (por debajo de `kron`) invertiría la prioridad de golpe. Se hace solo en E09-C01, cuando el legado esté casi vacío y la regresión visual pase.

## 3. Raíz y atributos

| Atributo | Fuente | Valor |
|---|---|---|
| `class="kron"` | `index.html` (estático) | Siempre |
| `data-brand` | `index.html` (estático) | `krondocs` |
| `data-theme` | `ThemeProvider` + script previo al pintado | `light`/`dark`, resuelto desde `system` |
| `data-density` | `ThemeProvider` (nuevo) | `compact`/`default`/`comfortable`; predeterminado `default` |

## 4. Fuentes e iconos

- KDS declara `@font-face` para Inter y JetBrains Mono en `foundations.css` (incluido en `core.css`), con `url("./assets/*.woff2")`. Vite resuelve y versiona esos recursos: **funcionan offline y en Docker sin CDN**.
- KronDocs ya declara Inter y JetBrains Mono desde `/fonts`. Con dos declaraciones de la misma familia, el navegador puede descargar ambos archivos. Opciones (tarea E01-C03-T001, **INV**):
  1. Usar las fuentes de KDS y retirar las `@font-face` legadas de Inter y JetBrains Mono (recomendada; ahorra un archivo).
  2. Importar `tokens.css` + `components.css` + una copia propia de los fundamentos sin `@font-face` (rechazada: duplica código de KDS).
- Sora y Source Serif 4 se mantienen como `@font-face` locales de KronDocs (extensión), según D-04.
- Iconos: se mantiene `lucide-react`. Los SVG de `dist/assets` de KDS no se usan; `.k-icon` no se aplica a SVG inline (FB-08).

## 5. Build, Docker y offline

- `npm ci` en `frontend/Dockerfile` instala la dependencia sin cambios en el Dockerfile.
- El CSS de KDS queda dentro de `dist/assets` con hash, servido por nginx con `Cache-Control: immutable`.
- Sin peticiones de red en runtime: verificable con Playwright y `page.route('**', …)` bloqueando orígenes externos (E01-C10-T002).
- La landing (`index.html` raíz, GitHub Pages) no tiene bundler: copiar `dist/` de KDS a `docs/assets/kds/` mediante un script de sincronización con versión y hash (E03-C02), nunca por CDN.

## 6. Actualización y rollback

| Situación | Procedimiento |
|---|---|
| Nueva versión de KDS | Rama `feature/kds-bump-<versión>`. Leer CHANGELOG, actualizar con versión exacta, comparar `integrity`, ejecutar todas las quality gates más regresión visual completa, y registrar en CHANGELOG de la iniciativa |
| Incompatibilidad en alfa | No actualizar. Registrar en DESIGN_SYSTEM_FEEDBACK y mantener la versión fijada |
| Rollback de dependencia | `git revert` del commit de bump: el lockfile restaura la versión anterior |
| Rollback total de la integración | Revertir E01-C01 y E01-C02 en orden inverso. El legado sin capa nunca dejó de estar presente hasta E09 |

Detalle en [ROLLBACK_STRATEGY](ROLLBACK_STRATEGY.md).

## 7. Seguridad de la dependencia

- Paquete MIT, sin scripts `postinstall` (solo `prepack` en el origen), sin dependencias y firmado por el registro (2 firmas ECDSA en `dist.signatures`).
- Revisar en cada bump: `npm view <versión> dist.integrity`, la lista de archivos del TGZ (`npm pack --dry-run`) y que no haya JS nuevo de ejecución obligatoria.
- `interactions.js` no se importa: React gestiona el comportamiento.
