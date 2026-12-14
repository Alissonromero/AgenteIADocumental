# Estrategia de reversión

## Principios

1. **Un commit atómico por tarea.** `git revert <sha>` debe dejar el frontend en el estado anterior sin pasos manuales.
2. **El legado convive hasta E09.** Mientras exista, retirar KDS de una pieza consiste en revertir su tarea: la regla legada vuelve con el revert.
3. **Sin migraciones de datos.** La iniciativa no toca APIs, bases de datos ni microservicios. La única persistencia nueva es `localStorage["krondocs:density"]`, ignorada sin riesgo tras un revert.
4. **Orden inverso.** Si hay que revertir varias tareas, se hace en orden inverso a su fusión. [DEPENDENCY_MAP](DEPENDENCY_MAP.md) indica qué tareas dependen de cuál.

## Procedimientos por tipo de cambio

| Cambio | Reversión | Verificación |
|---|---|---|
| Dependencia npm (E01-C01) | `git revert`; `npm ci` restaura el lockfile | `npm ls @blandskron/design-system` vacío y build OK |
| Orden de hojas y raíz `.kron` (E01-C02) | `git revert` | Capturas iguales a la línea base |
| Puente de tokens (E01-C04) | `git revert` | Capturas y axe |
| Adaptador + migración de una familia | `git revert` de la tarea; los consumidores vuelven al componente previo | Pruebas de la familia |
| Layout único (E04-C01) | `git revert`; las páginas recuperan su `AppShell` propio | Navegador completo |
| Retiro de legado (E09) | `git revert` del retiro | Regresión visual completa |
| Bump de KDS | `git revert` del bump | Integridad del lockfile |
| Activación de la capa legado (E09-C01) | `git revert` | Regresión visual completa |

## Interruptor de emergencia

Entre E01-C02 y E01-C04, quitar `class="kron"` de `index.html` desactiva todos los estilos `.kron …` de KDS sin revertir código. **Deja de ser válido desde E01-C04**: el puente define tokens legados en función de `--kron-*`, que solo existen bajo `.kron`, y quitar la raíz dejaría variables sin valor. Por eso la reversión oficial es siempre `git revert`.

## Registro

Toda reversión se anota en [CHANGELOG](CHANGELOG.md) con motivo, tareas afectadas y estado resultante en [BACKLOG](BACKLOG.md) (la tarea vuelve a `Pendiente` o pasa a `Bloqueada`).
