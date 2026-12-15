# Iniciativa KronDesignSystem en KronDocs

Investigación, análisis y plan de adopción de [KronDesignSystem](RESEARCH.md) (`@blandskron/design-system`) en el frontend de KronDocs. Esta carpeta contiene **solo documentación y evidencia**: ninguna tarea de implementación se inicia sin autorización explícita (ver [protocolo](ROADMAP.md#3-protocolo-obligatorio-de-ejecución)).

## Estado

- Etapa 0 (investigación y diagnóstico): mayoritariamente completada; quedan pendientes la línea base de rutas restantes, la prueba manual de accesibilidad, el análisis del bundle y Lighthouse.
- Etapa 1 iniciada con publicación directa en develop. Las etapas 2 a 9 quedan fuera de esta entrega.
- Estado por tarea: **[BACKLOG](BACKLOG.md)** (fuente única). Resumen: [PROGRESS](PROGRESS.md).

## Índice

| Documento | Propósito |
|---|---|
| [RESEARCH](RESEARCH.md) | Investigación técnica de KDS: versión, paquete, catálogo y limitaciones |
| [FRONTEND_AUDIT](FRONTEND_AUDIT.md) | Auditoría técnica del frontend y línea base de pruebas |
| [VISUAL_AUDIT](VISUAL_AUDIT.md) | Auditoría visual con 72 capturas de [línea base](baseline/README.md) |
| [COMPONENT_INVENTORY](COMPONENT_INVENTORY.md) | Inventario de componentes y patrones |
| [ROUTE_INVENTORY](ROUTE_INVENTORY.md) | Rutas, módulos y funcionalidades |
| [COMPATIBILITY_MATRIX](COMPATIBILITY_MATRIX.md) | Matriz de compatibilidad (57 elementos) |
| [GAP_ANALYSIS](GAP_ANALYSIS.md) | Brechas y decisiones de identidad D-01..D-06 |
| [TARGET_ARCHITECTURE](TARGET_ARCHITECTURE.md) | Arquitectura objetivo y diagrama |
| [INTEGRATION_STRATEGY](INTEGRATION_STRATEGY.md) | Integración npm, CSS, fuentes, build y actualización |
| [MIGRATION_STRATEGY](MIGRATION_STRATEGY.md) | Estrategia incremental de migración |
| [ROADMAP](ROADMAP.md) | Roadmap maestro, calendario y protocolo de ejecución |
| [BACKLOG](BACKLOG.md) | Backlog priorizado y fuente única de estado |
| [stages/](stages/E00.md) | Fichas completas de tareas por etapa (E00–E09) |
| [DEPENDENCY_MAP](DEPENDENCY_MAP.md) | Dependencias entre etapas y tareas, ruta crítica |
| [RISK_REGISTER](RISK_REGISTER.md) | Registro de riesgos |
| [QUALITY_GATES](QUALITY_GATES.md) | Puertas de calidad y presupuestos |
| [TESTING_STRATEGY](TESTING_STRATEGY.md) | Estrategia de pruebas |
| [ROLLBACK_STRATEGY](ROLLBACK_STRATEGY.md) | Estrategia de reversión |
| [DESIGN_SYSTEM_FEEDBACK](DESIGN_SYSTEM_FEEDBACK.md) | Propuestas de mejora para KDS (FB-01..FB-24) |
| [PROGRESS](PROGRESS.md) | Avance, autorizaciones e incidencias preexistentes |
| [CHANGELOG](CHANGELOG.md) | Cambios de la iniciativa y decisiones |

## Metodología

1. **Evidencia antes que suposición.** Cada cifra cita su comando o archivo de origen; lo declarado por KDS y no verificado se marca como tal.
2. **Jerarquía:** Roadmap → Etapa → Ciclo → Tarea (`KDS-Exx-Cyy-Tzzz`) → Pasos → Criterios → Evidencias.
3. **Estimación:** puntos Fibonacci (XS=1, S=2, M=3, L=5, XL=8, XXL=13); prioridad P0–P3. Ninguna tarea supera L (5).
4. **Una tarea por intervención**, con commit atómico y PR hacia `develop`, y parada obligatoria tras cada tarea.
5. **Datos sintéticos:** capturas y pruebas usan contratos simulados en loopback; no hay datos personales ni credenciales.

## Relación con otros documentos

- [Roadmap de KronDocs](../../ROADMAP.md): fases KD-1xx a KD-4xx (completadas). Esta iniciativa es independiente y no las sustituye.
- [Sistema de diseño actual](../../DESIGN_SYSTEM.md) y [guía de marca](../../BRAND_GUIDELINES.md): describen el estado previo; se actualizarán en KDS-E09-C05-T001.
- [Reglas del frontend](../../../frontend/AGENTS.md).
