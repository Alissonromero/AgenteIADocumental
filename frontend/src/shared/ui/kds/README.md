# Adaptadores React de Kron Design System

La plantilla ejecutable es [KdsButton](index.ts). Para añadir un control, parte del elemento HTML que aporta su semántica y conserva sus atributos, eventos y referencia DOM con `ComponentPropsWithoutRef` y `forwardRef`. Exporta el adaptador y sus tipos desde este índice.

```tsx
import { KdsButton } from "@/shared/ui/kds";

<KdsButton variant="secondary" ref={cancelRef} onClick={onCancel}>
  Cancelar
</KdsButton>;
```

El botón usa `type="button"` y la variante primaria por defecto. Solicita `submit` explícitamente para enviar formularios. Las variantes secundaria y discreta usan `secondary` y `quiet`. La clase adicional sirve para composición local. El adaptador controla la clase base y traduce la variante a `data-variant`.

- Mantén las clases de KDS aquí. Evita copiar selectores, colores o reglas de negocio a los adaptadores.
- Conserva la etiqueta visible. Para un botón de solo icono aporta un nombre accesible con `aria-label`. Evita roles redundantes y controles interactivos anidados.
- Usa `disabled` cuando corresponda. `aria-disabled` por sí solo permite activar el control.
- Amplía [las pruebas de HTML](../../../../tests/kds-adapters.test.js) para cada variante. El render de servidor comprueba atributos. Al integrar un consumidor, verifica foco, teclado y eventos en navegador.

Esta plantilla no cambia los consumidores actuales. La matriz de compatibilidad documenta las reglas globales que aún tienen prioridad.

## Patrón validado en Auditoría

- `KdsTextInput` conserva las propiedades de un campo de texto y la referencia a HTMLInputElement. Encierra el control en un label visible o vincúlalo con htmlFor. El filtro y sus efectos pertenecen a la página.
- `KdsTable` conserva el marcado nativo. Dale un nombre, usa th con scope y sitúa la tabla en una región etiquetada con foco visible cuando necesite desplazamiento. Comprueba la flecha derecha y la salida con Mayús + Tab.
- Mantén las extensiones específicas bajo selectores del consumidor. Antes de eliminar CSS compartido, busca usos en otras rutas y en contenido generado, como las tablas Markdown del chat.
- Prueba los estados de carga, datos, vacío y error. Evita exportar filas anteriores cuando la consulta actual haya fallado. Verifica la descarga con datos sintéticos.
