import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { attachApiMocks } from "../../../scripts/screenshots/capture_showcase_local.mjs";

// La especificidad puede ocultar una inversión de imports en el CSS compilado.
test("orden de capas e imports del shell", () => {
  const css = readFileSync(
    new URL("../../src/shared/styles/index.css", import.meta.url),
    "utf8",
  );
  const directives = css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .match(/@(?:import|layer)\s+[^;{]+;/g);
  expect(directives).toEqual([
    "@layer krondocs-legacy, kron, krondocs-extensions;",
    '@import "@blandskron/design-system/core.css";',
    '@import "@blandskron/design-system/brands/krondocs.css";',
    '@import "./legacy/index.css";',
    '@import "./kds-bridge.css";',
    '@import "./extensions/tokens.css" layer(krondocs-extensions);',
  ]);
});

for (const theme of ["light", "dark"]) {
  test(`prioridad de estilos en el shell y controles KDS en ${theme}`, async ({
    page,
  }) => {
    await attachApiMocks(page, { theme });
    await page.goto("/");
    await expect(page.locator(".sidebar")).toBeVisible();
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    const styles = await page.evaluate(() => {
      const probes = document.createElement("section");
      probes.innerHTML =
        '<button class="k-button" disabled>Guardar</button><input class="k-input" aria-label="Filtro">';
      document.body.append(probes);
      const input = probes.querySelector("input");
      input.focus();
      const button = getComputedStyle(probes.querySelector("button"));
      const field = getComputedStyle(input);
      return {
        body: getComputedStyle(document.body).backgroundColor,
        root:
          getComputedStyle(document.querySelector("#root")).height ===
          innerHeight + "px",
        sidebar: getComputedStyle(document.querySelector(".sidebar"))
          .backgroundColor,
        disabled: [button.opacity, button.cursor],
        input: [field.padding, field.outlineOffset],
      };
    });
    expect(styles).toEqual({
      body: theme === "light" ? "rgb(250, 250, 250)" : "rgb(20, 20, 20)",
      root: true,
      sidebar: theme === "light" ? "rgb(245, 245, 245)" : "rgb(28, 28, 28)",
      disabled: ["0.55", "not-allowed"],
      input: ["10px 12px", "2px"],
    });
  });
}
