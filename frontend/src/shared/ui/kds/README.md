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
