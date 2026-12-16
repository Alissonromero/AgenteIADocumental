# Registro de riesgos

Probabilidad (P) e impacto (I) de 1 a 5. Exposición = P × I. Revisar al cerrar cada ciclo.

| ID | Riesgo | P | I | Exp. | Mitigación | Disparador | Responsable | Tareas |
|---|---|---:|---:|---:|---|---|---|---|
| R-01 | Cambios incompatibles en KDS durante la alfa | 4 | 4 | 16 | Mantener la versión exacta y verificar los contratos de los tres adaptadores de Auditoría antes de actualizar KDS | Nuevo release de KDS | Frontend | E09-C12 |
| R-02 | Regresiones visuales fuera de los recorridos cubiertos | 2 | 4 | 8 | Revisar los diffs por ruta y probar estados de error, vacío y paginación con [pruebas de interacción](../../../frontend/tests/browser/audit-pilot.spec.js) | Ruta nueva o cambio de referencias | QA | Transversal |
| R-03 | Conflictos de cascada entre el legado sin capa y `@layer kron` | 3 | 4 | 12 | Comprobar consumidores compartidos antes de retirar reglas, incluidas las tablas Markdown; activar la capa legado solo en E09 | Diferencias visuales inesperadas | Frontend | E09-C01 |
| R-04 | Pérdida de identidad KronDocs (citas, lectura editorial, visor) | 3 | 4 | 12 | Extensiones de dominio explícitas; no forzar componentes genéricos | Revisión de diseño | Diseño | E06 |
| R-05 | Contraste insuficiente con la marca `krondocs` de KDS | 3 | 4 | 12 | Validar con axe y contraste manual (D-02) en cada cambio de color | Fallo axe | Diseño | Transversal |
| R-06 | Regresión funcional en páginas monolíticas al migrar (Documentos, Admin, Perfil) | 4 | 3 | 12 | Extraer subcomponentes sin cambio visual antes de migrar | Fallo de pruebas de navegador | Frontend | E05-C01-T001, E07-C01 |
| R-07 | Romper flujos de seguridad (login, OIDC, CSRF, permisos) | 2 | 5 | 10 | Tareas visuales sin tocar lógica; pruebas existentes obligatorias | Cambio en `features/auth/api` | Frontend | E04-C13 |
| R-08 | Doble descarga de fuentes y crecimiento del CSS | 3 | 2 | 6 | Unificar `@font-face`; presupuesto CSS | Build supera el presupuesto | Frontend | Transversal |
| R-09 | KDS no incorpora las propuestas a tiempo y las extensiones locales crecen hasta un fork | 3 | 3 | 9 | Extensiones etiquetadas `FB-xx`; revisión por ciclo | Más de 5 extensiones sin propuesta | Arquitectura | E09-C02 |
| R-10 | Diferencias de captura entre sistemas operativos (fuentes y antialiasing) | 4 | 2 | 8 | Snapshots generados solo en CI Linux | Falsos positivos | QA | Transversal |
| R-11 | Accesibilidad declarada sin prueba manual | 2 | 4 | 8 | Protocolo manual en E08; no declarar conformidad | Afirmaciones en la documentación | QA | E08-C01 a C05 |
| R-12 | Alcance excesivo por tarea (varias familias en un PR) | 3 | 3 | 9 | Protocolo de una tarea por PR | PR con más de una familia | Revisión | Todas |
| R-14 | La landing en GitHub Pages pierde recursos al cambiar rutas | 2 | 3 | 6 | Copia versionada de KDS en `docs/assets/kds` y comprobación de enlaces | Pages con 404 | Frontend | E03-C02 |
| R-15 | `latest` de npm apunta a una alfa y alguien instala sin versión | 3 | 2 | 6 | Fijado exacto y lint de `package.json` en revisión | `^` o `latest` en el diff | Revisión | Transversal |
