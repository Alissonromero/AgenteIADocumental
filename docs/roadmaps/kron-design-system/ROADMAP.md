# Roadmap maestro · KronDesignSystem en KronDocs

Jerarquía: **Roadmap → Etapas → Ciclos → Tareas → Subtareas (pasos) → Criterios de aceptación → Evidencias**. Integrado con el [roadmap de KronDocs](../../ROADMAP.md) como iniciativa independiente; no sustituye las fases KD-1xx a KD-4xx.

## 1. Resumen

| Etapa | Nombre | Ciclos | Tareas | Puntos | Completados | Ficha |
|---|---|---:|---:|---:|---:|---|
| E00 | Investigación y diagnóstico | 11 | 16 | 38 | 29 | [E00](stages/E00.md) |
| E01 | Fundamentos e integración técnica | 11 | 22 | 54 | 54 | [E01](stages/E01.md) |
| E02 | Componentes fundamentales | 16 | 21 | 54 | 0 | [E02](stages/E02.md) |
| E03 | Landing pública e identidad comercial | 14 | 15 | 25 | 0 | [E03](stages/E03.md) |
| E04 | Layout y navegación de la aplicación | 13 | 17 | 47 | 0 | [E04](stages/E04.md) |
| E05 | Migración de módulos documentales | 10 | 13 | 37 | 0 | [E05](stages/E05.md) |
| E06 | Inteligencia artificial y experiencias especializadas | 16 | 16 | 46 | 0 | [E06](stages/E06.md) |
| E07 | Administración y gestión empresarial | 12 | 13 | 35 | 0 | [E07](stages/E07.md) |
| E08 | Calidad, accesibilidad y rendimiento | 17 | 17 | 43 | 0 | [E08](stages/E08.md) |
| E09 | Consolidación y Production Readiness | 15 | 16 | 39 | 0 | [E09](stages/E09.md) |
| **Total** | | **135** | **166** | **418** | **83** | |

Distribución de prioridades: P0: 35 tareas / 107 pts, P1: 75 tareas / 194 pts, P2: 43 tareas / 97 pts, P3: 13 tareas / 20 pts.

Estimación en puntos Fibonacci: XS=1, S=2, M=3, L=5, XL=8, XXL=13. Ninguna tarea supera 5 puntos: las mayores se dividieron.

## 2. Calendario estimado

Supuestos: 1 persona o agente secuencial, 10 puntos por semana y Etapa 3 en paralelo tras E01. Tras el [piloto de Auditoría](CHANGELOG.md#2026-12-15--kds-e01-c11-t002), se mantienen estas hipótesis hasta medir más pantallas. La unidad de comparación incluye adaptación, revisión visual en ambos temas, teclado y ensayo de reversión.

```mermaid
gantt
    title Roadmap KDS en KronDocs (estimado: 10 pts/semana, 1 persona)
    dateFormat YYYY-MM-DD
    axisFormat %d-%m
    excludes weekends
    section E00
    Cierre E00 (pendientes) :e0, 2027-01-04, 6d
    section E01
    Fundamentos e integración técnica :e1, after e0, 27d
    section E02
    Componentes fundamentales :e2, after e1, 27d
    section E04
    Layout y navegación de la aplicación :e4, after e2, 24d
    section E05
    Migración de módulos documentales :e5, after e4, 19d
    section E06
    Inteligencia artificial y experiencias especializadas :e6, after e5, 23d
    section E07
    Administración y gestión empresarial :e7, after e6, 18d
    section E08
    Calidad, accesibilidad y rendimiento :e8, after e7, 22d
    section E09
    Consolidación y Production Readiness :e9, after e8, 20d
    section E03 (paralela)
    Landing pública e identidad comercial :e3, after e1, 13d
```

## 3. Protocolo obligatorio de ejecución

1. Ejecutar exclusivamente **una tarea a la vez**.
2. Revisar sus dependencias en [BACKLOG](BACKLOG.md): todas deben estar `Completada`.
3. Leer la ficha de la tarea, la documentación enlazada y `frontend/AGENTS.md`.
4. Analizar el estado real del código (puede haber cambiado desde la ficha).
5. Crear la rama `feature/kds-<id-en-minúsculas>` desde `develop` actualizado.
6. Registrar el estado inicial: capturas de las rutas afectadas y salida de la secuencia de verificación.
7. Implementar **únicamente** el alcance de la tarea.
8. Ejecutar pruebas unitarias y de integración correspondientes.
9. Ejecutar pruebas visuales y funcionales.
10. Validar modo claro y oscuro.
11. Validar responsive (390, 768 y 1280 px como mínimo).
12. Validar accesibilidad (axe y teclado).
13. Comparar capturas antes y después.
14. Corregir regresiones atribuibles a la tarea; registrar aparte las preexistentes en PROGRESS.
15. Documentar los cambios.
16. Actualizar el estado en BACKLOG (fuente única), PROGRESS y CHANGELOG.
17. Preparar un commit atómico y descriptivo (Conventional Commits, en español).
18. Preparar el Pull Request hacia `develop` con objetivo, alcance y evidencia.
19. Presentar evidencias de cumplimiento de [QUALITY_GATES](QUALITY_GATES.md).
20. **Detener la ejecución** hasta que la tarea sea revisada o se autorice explícitamente la siguiente.

Prohibido: avanzar automáticamente de ciclo o etapa; implementar varias funcionalidades en una intervención; marcar tareas como completadas sin evidencia; confundir una compilación exitosa con validación funcional; refactorizar fuera de alcance.

## 4. Siguiente tarea

La siguiente tarea es la primera `Pendiente` de BACKLOG cuyas dependencias estén completadas, respetando la prioridad (P0 antes que P1). El 15 de diciembre de 2026 se aprobaron las decisiones de identidad y el inicio de E01. La entrega se realiza directamente en develop por instrucción de Blandskron. E01 terminó su ejecución técnica. Falta la revisión de la persona responsable antes de iniciar E02. La primera tarea P0 disponible es **KDS-E02-C02-T001**.
