import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { attachApiMocks } from "../../../scripts/screenshots/capture_showcase_local.mjs";

for (const theme of ["light", "dark"]) {
  test(`auditoría navegable por teclado en móvil ${theme}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await attachApiMocks(page, { theme });
    await page.goto("/admin/audit");
    const table = page.getByRole("table", { name: "Eventos de auditoría" });
    await expect(table.getByRole("columnheader")).toHaveCount(5);
    const filter = page.getByRole("textbox", { name: "Filtrar acción" });
    await filter.focus();
    for (const name of ["Exportar CSV", "Actualizar"]) {
      await page.keyboard.press("Tab");
      await expect(page.getByRole("button", { name })).toBeFocused();
    }
    await page.keyboard.press("Tab");
    const scroll = page.getByRole("region", { name: /Tabla de auditoría/ });
    await expect(scroll).toBeFocused();
    await page.keyboard.press("ArrowRight");
    await expect
      .poll(() => scroll.evaluate((el) => el.scrollLeft))
      .toBeGreaterThan(0);
    await page.keyboard.press("Shift+Tab");
    await expect(
      page.getByRole("button", { name: "Actualizar" }),
    ).toBeFocused();
    expect(
      await page
        .locator("main")
        .evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}

test("auditoría pagina, filtra desde cero, exporta la página y permite reintentar", async ({
  page,
}) => {
  await attachApiMocks(page);
  let fail = false;
  await page.route("**/api/audit-logs/**", (route) => {
    const query = new URL(route.request().url()).searchParams;
    const offset = Number(query.get("offset"));
    const action = query.get("action");
    if (fail)
      return route.fulfill({
        status: 500,
        json: { detail: "Error de prueba" },
      });
    const total = action === "empty" ? 0 : action ? 1 : 51;
    const items = Array.from(
      { length: Math.min(50, Math.max(0, total - offset)) },
      (_, i) => ({
        audit_id: String(offset + i),
        created_at: "2026-12-15T12:00:00Z",
        action: action || "evento_" + (offset + i),
        resource_type: "demo",
        metadata: {},
      }),
    );
    return route.fulfill({ json: { items, offset, total, limit: 50 } });
  });
  await page.goto("/admin/audit");
  const button = (name) => page.getByRole("button", { name });
  await button("Siguiente").click();
  await expect(page.locator("tbody td:nth-child(2)")).toHaveText(["evento_50"]);
  await expect(button("Siguiente")).toBeDisabled();
  const filter = page.getByRole("textbox", { name: "Filtrar acción" });
  await filter.fill("cambio");
  await expect(page.getByRole("cell", { name: "cambio" })).toBeVisible();
  const download = page.waitForEvent("download");
  await button("Exportar CSV").click();
  const csv = await (await download).createReadStream();
  let content = "";
  for await (const chunk of csv) content += chunk;
  expect(content).toContain('"cambio"');
  expect(content).not.toContain("evento_50");
  fail = true;
  await button("Actualizar").click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(button("Exportar CSV")).toBeDisabled();
  fail = false;
  await button("Actualizar").click();
  await expect(page.getByRole("table")).toBeVisible();
  await filter.fill("empty");
  await expect(page.getByText(/Sin eventos registrados/)).toBeVisible();
  await expect(button("Exportar CSV")).toBeDisabled();
});
