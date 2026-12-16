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
    '@import "./extensions/typography.css" layer(krondocs-extensions);',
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

for (const theme of ["light", "dark"]) {
  test(`escala KDS e iconos compartidos en ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await attachApiMocks(page, { theme });
    await page.goto("/documents");
    const title = page
      .getByRole("heading", { name: "Documentos", exact: true })
      .first();
    await expect(title).toHaveCSS("font-size", "32px");
    await expect(title).toHaveCSS("font-weight", "650");
    await expect(page.locator("body")).toHaveCSS("font-family", /Inter/);
    await expect(page.locator("body")).toHaveCSS("font-size", "16px");
    const icon = page
      .getByRole("group", { name: "Preferencia de tema" })
      .locator("svg")
      .first();
    await expect(icon).toHaveAttribute("aria-hidden", "true");
    await expect(icon).toHaveCSS("width", "14px");
    const sizes = await page.evaluate(() => {
      const section = document.createElement("section");
      document.body.append(section);
      const result = ["h1", "h2", "h3", "h4", "small", "code"].map((tag) => {
        const element = document.createElement(tag);
        section.append(element);
        const style = getComputedStyle(element);
        return tag === "code"
          ? style.fontFamily.split(",")[0].replaceAll('"', "")
          : style.fontSize;
      });
      section.remove();
      document.body.style.setProperty("--kron-icon", "30px");
      return result;
    });
    expect(sizes).toEqual([
      "32px",
      "22px",
      "18px",
      "16px",
      "14px",
      "JetBrains Mono",
    ]);
    await expect(icon).toHaveCSS("width", "21px");
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(title).toHaveCSS("font-size", "24px");
  });
}
