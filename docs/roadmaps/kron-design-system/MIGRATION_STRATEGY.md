# Estrategia de migración incremental

## 1. Modelo elegido: estrangulamiento por capas (strangler) con convivencia en cascada

Se descartan dos alternativas:

| Alternativa | Motivo del descarte |
|---|---|
| Reescritura "big bang" de la UI | 24 k líneas, 15 rutas y 206 pruebas existentes. Riesgo inaceptable sin regresión visual |
| Envolver solo zonas aisladas con `.kron` anidado | ADR 001 de KDS prohíbe anidar raíces, y produciría dos identidades simultáneas |

Modelo adoptado:

1. **Fundamentos invisibles (E01):** instalar, importar, raíz `.kron` y puente de alias. El resultado visual debe ser **idéntico** a la línea base, salvo los cambios aprobados.
2. **Piezas por familia (E02):** cada familia migra a un adaptador y retira su CSS legado. Una familia por ciclo, con pruebas antes de pasar a la siguiente.
3. **Layout (E04):** layout autenticado único. Corrige VA-01 y VA-02.
4. **Módulos (E05 a E07):** una pantalla o flujo por tarea, consumiendo adaptadores.
5. **Consolidación (E09):** retirar el legado cuando no quedan consumidores.

La landing (E03) es independiente de la SPA y puede avanzar en paralelo tras E01.

## 2. Orden de módulos y justificación

| Orden | Módulo | Motivo |
|---|---|---|
| 1 | Auditoría (piloto en E01-C11) | Baja complejidad, una tabla y sin escritura: ideal para validar el método |
| 2 | Layout y navegación | Lo ve todo el mundo; desbloquea la coherencia del resto |
| 3 | Autenticación | Primera impresión; formularios ya cubiertos por E02 |
| 4 | Biblioteca, carpetas, carga y asignaciones | Núcleo del producto; requiere extraer subcomponentes antes (DT-03) |
| 5 | Chat, agentes y Studio | Mayor parte de extensión de dominio; se beneficia de lo aprendido |
| 6 | Administración, configuración y perfil | Formularios densos, donde la densidad configurable aporta más |

## 3. Reglas de convivencia

- El legado no se edita para "parecerse" a KDS: se **reemplaza** por el adaptador y se borra la regla en la misma tarea.
- El puente `kds-bridge.css` es el único lugar donde un token legado se define en función de `--kron-*`. Se vacía en E09.
- Toda extensión de dominio usa solo tokens `--kron-*` (lint en E01-C08).
- Un módulo migrado no vuelve a importar clases legadas: hay control por lint de selectores prohibidos por ruta (E01-C08-T003).
- Los contratos de API, permisos, controladores y pruebas de comportamiento **no cambian** en tareas visuales. Si una prueba de comportamiento necesita cambiar, la tarea se detiene y se reporta.

## 4. Unidad de trabajo

Una **tarea** del [BACKLOG](BACKLOG.md) = una rama `feature/kds-<id>` = un commit atómico = un PR. Se aplica el protocolo de ejecución de [ROADMAP §3](ROADMAP.md#3-protocolo-obligatorio-de-ejecución) y las [QUALITY_GATES](QUALITY_GATES.md).

## 5. Decisiones pendientes que condicionan la migración

D-01 a D-06 en [GAP_ANALYSIS §2.4](GAP_ANALYSIS.md#24-identidad-visual-decisiones-no-código). La tarea KDS-E00-C11-T002 las recoge para su aprobación. Ninguna tarea de E01-C03 en adelante comienza sin esas decisiones.
