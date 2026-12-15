import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { KdsButton } from "@/shared/ui/kds/index";

test("el botón conserva semántica y evita envíos implícitos", () => {
  const html = renderToStaticMarkup(createElement(KdsButton, null, "Cerrar"));
  assert.match(
    html,
    /^<button type="button" class="k-button" data-variant="primary">Cerrar<\/button>$/,
  );
});

for (const variant of ["secondary", "quiet"]) {
  test(`el adaptador conserva atributos nativos y ARIA en ${variant}`, () => {
    const html = renderToStaticMarkup(
      createElement(KdsButton, {
        variant,
        type: "submit",
        className: "toolbar-action",
        disabled: true,
        "aria-label": "Guardar",
        "aria-describedby": "ayuda",
        "data-variant": "invalid",
      }),
    );
    for (const attr of [
      'type="submit"',
      'class="k-button toolbar-action"',
      'disabled=""',
      'aria-label="Guardar"',
      'aria-describedby="ayuda"',
      `data-variant="${variant}"`,
    ])
      assert.ok(html.includes(attr), html);
    assert.doesNotMatch(html, / variant=/);
  });
}
