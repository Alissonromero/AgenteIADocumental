# Auditoría de ProfileServices · 13 de diciembre de 2026

Base 0912651 en develop. Cada ciclo exige contrato OpenAPI y prueba de comportamiento sobre PostgreSQL sintético. Las rutas llevan el prefijo /api/v1. El orden prioriza disponibilidad, lectura propia, concurrencia de escrituras y ciclo del avatar.

## Registro de ciclos

1. GET /health validado con 14 pruebas de salud y contrato. Sonda pública de proceso sin parámetros, identidad, SQL ni servicios externos. Debe seguir en 200 con estado ok aunque se pierda una dependencia y no admitir caché.
2. GET /health/db validado con 14 pruebas. Compose consulta sin credenciales con timeout de tres segundos. Comprueba clave pública, esquema y función de identidad. Responde 200 o 503 genérico sin caché. Sin consumidor web.
3. GET /profile validado con 67 casos HTTP e identidad, contrato real Auth y cuatro escenarios Chromium. Sin argumentos. Devuelve 200 y versión cero si falta la fila. ProfilePage anuncia la carga y permite reintentar con teclado tras 503 en móvil. La consulta de un dueño difiere el binario del avatar.
4. PUT /profile validado con 65 casos de HTTP, límites y transacciones. JSON estricto con expected_version y al menos un cambio. Se conservan omisiones, null limpia contacto o metadatos. Inserción condicional o actualización por versión con retorno 200. Segunda escritura obsoleta 409. El controlador conserva el borrador y exige recarga explícita.
5. POST /profile/upload validado con 36 casos HTTP y avatar. FormData incluye file y expected_version. El selector limita tamaño y tipo. Dos plazas por proceso, archivo de hasta 5 MiB, normalización fuera del bucle asíncrono, reemplazo transaccional y devolución del perfil 200. Se probó refresh sin perder el borrador, saturación y rollback.
6. GET /profile/avatar validado con 11 casos HTTP y ciclo privado. Versión opcional positiva. Ausencia o versión distinta devuelve 404. Respuesta 200 exclusivamente image/jpeg privada sin caché. Se libera el bloqueo antes de transmitir. usePrivateAvatar valida tipo y tamaño, cancela peticiones y revoca URL temporales.
7. DELETE /profile/avatar validado. JSON estricto con expected_version positiva. Limpia el binario y devuelve 200 con versión nueva. La versión anterior causa 409. Chromium comprueba una sola petición, desaparición de la imagen, desactivación del botón y conservación del nombre editado.

## Decisiones y contratos

El editor ProfilePage usa useProfile, profile-controller y profile.api.ts. Se conserva una cuenta por propietario incluso al cambiar de empresa. El perfil es personal y los permisos visibles dependen de la membresía activa. Las cinco operaciones privadas requieren Bearer. El servicio verifica JWT y vigencia con la función SQL de Auth, bajo el rol profile_runtime. Las credenciales inválidas producen 401 y la indisponibilidad 503. Las tres escrituras comparten errores 400, 409, 413 y 422 documentados en OpenAPI. La lectura de JPEG admite también 422 por versión inválida. No se identificó otro consumidor de negocio, listado, ruta duplicada ni dependencia de IA. Las sondas quedan fuera del editor.

Las rutas manejan HTTP, ManageProfile aplica las reglas y el repositorio PostgreSQL concentra el bloqueo y la versión. El caso de uso depende de la implementación concreta. Con un único almacén no se agregó otra capa. Las consultas están acotadas por propietario sin recorrer colecciones. No se modificó el plan SQL ni se atribuyen mejoras de latencia. El límite de procesamiento de imágenes es local a cada proceso. No se repiten escrituras automáticamente.

## Verificación reproducible

En bd-final-check se ejecutaron profile-db-role, profile-tests (217 pruebas con PostgreSQL) y profile-audit (pip-audit sin avisos para la lista consultada). El contrato de siete operaciones se volvió a probar con test_profile_http.py tras consolidar las aserciones. Se usó scripts/profile/verify_auth_contract.py con Auth real y usuarios sintéticos sin persistir fotos. Los escenarios web usan interceptación HTTP. Pasaron npm ci, formato, lint, tipos, comprobación de formato, 148 pruebas Node y compilación. La primera corrida Chromium informó contraste en el selector global de tema. La repetición focalizada pasó los cinco escenarios de perfil y los dos de diseño. La imagen final pasó de nuevo los 217 casos, el contrato HTTP y pip-audit. Se observaron avisos de deprecación de httpx en TestClient y del módulo de logs de OpenTelemetry empleado por FastAPI.

La configuración de logs usa fecha, nivel, nombre y mensaje en texto. No ofrece eventos JSON ni correlación de solicitudes propia. Como seguimiento operativo, acordar primero el formato con el colector y excluir payloads, JWT, correo y fotos. La prueba de timeout SQL y agotamiento del pool vive en test_readiness.py. La API mantiene el límite de concurrencia de Uvicorn y almacenamiento temporal en tmpfs descritos en la referencia.

No se modificaron variables, permisos, migraciones ni datos de producción. Para revertir basta con restaurar las imágenes previas de web y Profile. La [referencia](REFERENCE.md) conserva procedimientos y resultados históricos. Esta revisión defensiva no incluye pruebas ofensivas ni certificación de producción.

## Historial de imágenes Debian

Comparación local del 13 de diciembre con la misma base de Trivy 0.76.2, paquetes HIGH y CRITICAL de la imagen runtime exportada por Docker. Se mantuvieron las comprobaciones de dependencias y los permisos mínimos.

| Imagen local SHA-256 | Altos por paquete | Identificadores distintos | Críticos |
| --- | ---: | ---: | ---: |
| 3959185b723942cc1e8315de6e18a10e6e69e2161d1e53ada9385e547de9afb8 | 56 | 15 | 0 |
| 8bf6415eefc31deffbfd3ea1db034da7b29335fc0cf761ffe0acfb3897a816dc | 47 | 11 | 0 |

La base actualizada mantiene Python 3.12 y Debian trixie. En la segunda imagen todos los avisos altos corresponden a Debian y ninguno indica versión corregida. El recuento describe coincidencias de paquetes, sin demostrar explotabilidad. Trivy advierte que la información de inventario de terceros puede afectar la precisión. Los informes locales se conservan fuera de Git en .release-reports/profile-image/trivy.json y final.json.

P0 en la primera ronda de Debian. Revisar actualizaciones de Debian y reconstruir antes de promover. El criterio de cero avisos altos sigue abierto. Para reproducir la comparación usar la [guía de imagen](REFERENCE.md) y registrar el nuevo digest y la fecha de la base de avisos. No extrapolar estos resultados a futuras reconstrucciones.

P1 en la primera ronda web. En la suite final Chromium pasaron 49 de 50 casos, incluidos los cinco de profile.spec.js y las verificaciones de perfil en ambos temas. En krondocs-design-system.spec.js, línea 158, la página de chat mostró contraste 1,59 frente al mínimo 4,5 en el selector de tema al pasar de Claro a Sistema. El caso pasó aislado con los de perfil y volvió a fallar en la suite completa con Docker detenido. Se mantuvo la aserción intacta. No se atribuye el origen a ProfileServices. Evidencia local en .release-reports/profile-browser-serial.log y profile-focused.log.

## Seguimiento del 13 de diciembre de 2026

### P0 · Imagen de ProfileServices

Se sustituyó Debian por la imagen oficial Python 3.12 Alpine fijada por digest en el Dockerfile. El cambio afecta a runtime, pruebas, auditoría y mantenimiento. Se mantiene la actualización de paquetes al construir y la eliminación de pip y ensurepip en runtime. CI exige zlib ≥ 1.4 tanto en apk como en Python. El inventario de entrega fue probado en ambos formatos, con 38 paquetes Alpine y 88 en el contenedor Debian de Auth. El usuario de Profile sigue siendo 10008. No se modificaron esquema, permisos de PostgreSQL ni configuración de los consumidores.

La imagen local sha256:7f1b30569cc41c4f2b494e5048c1158d42bc0e7a7a04bf92393c6a36d5c5be0b pasó de 47 avisos altos de Debian a cero altos y cero críticos con Trivy 0.76.2 sobre paquetes de Alpine y Python. No se añadieron exclusiones. El cambio retira los componentes de Debian de esta imagen. Las imágenes anteriores conservan sus avisos. Informe local en .release-reports/profile-image/alpine.json.

Trivy reconoció Alpine 3.25.0 y advirtió que esta versión aún no figuraba en su lista de fin de soporte. Se contrastaron los 38 registros instalados con [Alpine SecDB 3.25](https://secdb.alpinelinux.org/v3.25/) de main y community por paquete de origen. En 216 comparaciones con apk version -t ninguna versión instalada resultó anterior a la corrección publicada. Esta verificación depende de la cobertura de los catálogos. Revisar [soporte de Alpine](https://alpinelinux.org/releases/) y repetir con la imagen de cada entrega.

La suite sobre musl pasó los 217 casos de PostgreSQL, imágenes, mantenimiento y concurrencia. También pasaron el contrato HTTP real con Auth, pip-audit, Ruff y Compose. Para volver a Debian, revertir conjuntamente Dockerfile y la comprobación de zlib de CI, reconstruir y reevaluar los avisos antes de desplegar.

### P1 · Selector de tema

El fondo del grupo cambiaba de inmediato mientras los botones heredaban la interpolación global del texto y del relleno. Se conservaron las transiciones de borde, sombra y movimiento. El escenario de lectura editorial comprueba que ninguna regla vuelva a interpolar texto o fondo y mantiene la evaluación axe sin excluir elementos ni alterar la espera.

Resultado local de cierre. Pasaron formato, lint, tipos, comprobación de formato, 148 pruebas de Node, compilación y los 50 escenarios Chromium. El caso de contraste pasó otras tres ejecuciones con --repeat-each=3. Tras reiniciar el contenedor, la sonda de disponibilidad respondió 200 con UID 10008 y sin herramientas de prueba ni pip en runtime. Se cierran P0 y P1 para este artefacto local. Las dos advertencias de deprecación de la suite Python siguen registradas.
