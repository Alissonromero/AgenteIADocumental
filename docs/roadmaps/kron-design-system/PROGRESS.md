# Seguimiento del avance

Resumen derivado de [BACKLOG](BACKLOG.md). Si hay discrepancia, prevalece BACKLOG.

| Etapa | Tareas completadas | Puntos completados | % puntos |
|---|---:|---:|---:|
| E00 Investigación y diagnóstico | 12/16 | 29/38 | 76 % |
| E01 Fundamentos e integración técnica | 22/22 | 54/54 | 100 % |
| E02 Componentes fundamentales | 0/21 | 0/54 | 0 % |
| E03 Landing pública e identidad comercial | 0/15 | 0/25 | 0 % |
| E04 Layout y navegación de la aplicación | 0/17 | 0/47 | 0 % |
| E05 Migración de módulos documentales | 0/13 | 0/37 | 0 % |
| E06 Inteligencia artificial y experiencias especializadas | 0/16 | 0/46 | 0 % |
| E07 Administración y gestión empresarial | 0/13 | 0/35 | 0 % |
| E08 Calidad, accesibilidad y rendimiento | 0/17 | 0/43 | 0 % |
| E09 Consolidación y Production Readiness | 0/16 | 0/39 | 0 % |

## Registro de intervenciones

| Fecha | Tarea(s) | Resultado | Evidencia |
|---|---|---|---|
| 2026-12-14 | E00 (C01–C04, C05-T001, C06-T001, C08–C10, C11-T001) | Investigación y roadmap documentados | Documentos de esta carpeta, baseline/ |
| 2026-12-15 | E00-C11-T002 y T003 | Identidad aprobada e inicio de E01 autorizado | [Decisiones](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C01-T001 | Paquete fijado y verificado sin importar CSS | [Pruebas y reversión](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C02-T001 | Ocho hojas en legacy, sin cambios visuales | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C02-T002 | Núcleo KDS y marca krondocs | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C03-T002 | Identidad y contraste | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C03-T001 | Fuentes locales y cobertura extendida | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C04-T001 | Superficies y texto | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C04-T002 | Estados y extensiones | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C04-T003 | Espaciado, radios y movimiento | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C05-T001 | Tema desde el primer pintado | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C05-T002 | Paleta monocromática y superficies opacas | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C06-T001 | Preferencia de densidad persistente | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C07-T001 | Inventario de conflictos | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C09-T001 | Referencias Linux para C07 | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C07-T002 | Prueba de cascada | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C08-T001 | Plantilla React | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C08-T002 | Límite de clases KDS | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C08-T003 | Stylelint en CI | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C09-T002 | Artefactos de diferencias visuales | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C10-T001 | Build Docker y presupuestos | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C10-T002 | Carga sin red externa | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C11-T001 | Piloto de Auditoría | [Validación](CHANGELOG.md) |
| 2026-12-15 | KDS-E01-C11-T002 | Retrospectiva de Auditoría | [Validación](CHANGELOG.md) |

## Revisión de E01

Ejecución técnica completa. Revisión de Blandskron pendiente según [la puerta de etapa](QUALITY_GATES.md). Revisar en particular las [capturas de Auditoría](CHANGELOG.md#2026-12-15--kds-e01-c11-t001) y el desplazamiento interno en móvil.

## Autorizaciones

| Fecha | Alcance autorizado | Persona |
|---|---|---|
| 2026-12-15 | D-01 a D-06 e inicio de E01 desde KDS-E01-C01-T001. Solo frontend y seguimiento documental, con publicación directa en develop. | Blandskron |

## Incidencias preexistentes

Fallos o defectos detectados antes de la migración, que no deben atribuirse a KDS:

| ID | Descripción | Fuente |
|---|---|---|
| PRE-01 | Doble botón de menú en móvil | VISUAL_AUDIT VA-01 |
| PRE-02 | Barra lateral expandida en tablet de 768 px | VISUAL_AUDIT VA-02 |
| PRE-03 | Detalle de Auditoría accesible mediante desplazamiento interno y teclado desde C11. Presentación JSON pendiente en E07-C07 | VISUAL_AUDIT VA-05 |
| PRE-04 | Errores ortográficos de UI ('todavia', 'Areas') | VISUAL_AUDIT VA-07 |
| PRE-05 | Sin CSP en nginx | FRONTEND_AUDIT §7 |
