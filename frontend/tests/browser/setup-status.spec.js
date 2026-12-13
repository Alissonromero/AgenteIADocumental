import { test, expect } from "@playwright/test";

const setup = {
  needs_setup: true,
  google_login_enabled: false,
  google_client_id: null,
  smtp_configured: false,
};

test("recuperación por correo, enlace inválido y contraseña nueva", async ({
  page,
}) => {
  await page.route("**/api/users/setup-status/", (route) =>
    route.fulfill({
      json: { ...setup, needs_setup: false, smtp_configured: true },
    }),
  );
  await page.route("**/api/users/password-reset/request/", (route) =>
    route.fulfill({ status: 202, json: { detail: "Revisa tu correo" } }),
  );
  let submitted;
  await page.route("**/api/users/password-reset/confirm/", (route) => {
    submitted = route.request().postDataJSON();
    if (submitted.token === "old")
      return route.fulfill({
        status: 400,
        json: { code: "INVALID_LINK", detail: "Enlace caducado" },
      });
    return route.fulfill({ json: { detail: "Contraseña actualizada" } });
  });
  await page.goto("/login");
  await page.getByText("¿Olvidaste tu contraseña?").click();
  await page.getByLabel("Correo electrónico").fill("test@synthetic.invalid");
  await page.getByRole("button", { name: "Enviar enlace" }).click();
  await expect(page.getByText("Revisa tu correo")).toBeVisible();
  for (const token of ["old", "fresh"]) {
    await page.goto("/login#uid=1&token=" + token);
    await page.reload();
    await expect(
      page.getByRole("heading", { name: "Cambiar contraseña" }),
    ).toBeVisible();
    await expect(page).toHaveURL(/\/login$/);
    await page.getByLabel(/^Nueva contraseña/).fill("New Synthetic 273!");
    await page.getByLabel(/^Repite/).fill("Other Synthetic 273!");
    await page.getByRole("button", { name: "Guardar contraseña" }).click();
    await expect(page.getByRole("alert")).toContainText("no coinciden");
    await page.getByLabel(/^Repite/).fill("New Synthetic 273!");
    await page.getByRole("button", { name: "Guardar contraseña" }).click();
    if (token === "old") {
      await page.getByRole("button", { name: "Solicitar otro enlace" }).click();
      await expect(
        page.getByRole("button", { name: "Enviar enlace" }),
      ).toBeVisible();
    }
  }
  await expect(page.getByText("Contraseña actualizada")).toBeVisible();
  expect(submitted).toEqual({
    uid: "1",
    token: "fresh",
    new_password: "New Synthetic 273!",
  });
});

test("registro conserva espacios y permite corregir un conflicto", async ({
  page,
}) => {
  await page.route("**/api/users/setup-status/", (route) =>
    route.fulfill({ json: setup }),
  );
  let payload;
  await page.route("**/api/users/register/", (route) => {
    payload = route.request().postDataJSON();
    return route.fulfill({
      status: 409,
      json: { detail: "Correo ya registrado" },
    });
  });
  await page.goto("/");
  await page.getByLabel("Correo electrónico").fill("demo@synthetic.local");
  const password = page.getByLabel("Contraseña (entre");
  await expect(password).toHaveAttribute("maxlength", "128");
  await password.fill("  Ejemplo sintético 93!  ");
  const submit = page.getByRole("button", {
    name: "Crear cuenta administradora",
  });
  await submit.click();
  await expect(page.getByRole("alert")).toContainText("Correo ya registrado");
  expect(payload.password).toBe("  Ejemplo sintético 93!  ");
  await expect(submit).toBeEnabled();
});

test("recupera la configuración inicial en pantalla estrecha", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  let failed = false;
  await page.route("**/api/users/setup-status/", (route) =>
    failed ? route.fulfill({ json: setup }) : route.abort(),
  );
  await page.goto("/");
  const retry = page.getByRole("button", { name: "Reintentar" });
  await expect(retry).toBeVisible();
  failed = true;
  await retry.press("Enter");
  await expect(
    page.getByRole("heading", { name: "Configuración inicial" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.body.scrollWidth),
  ).toBeLessThanOrEqual(360);
});

test("una respuesta tardía respeta la recuperación seleccionada", async ({
  page,
}) => {
  let release;
  const ready = new Promise((resolve) => {
    release = resolve;
  });
  await page.route("**/api/users/setup-status/", async (route) => {
    await ready;
    await route.fulfill({ json: setup });
  });
  await page.goto("/");
  await page.getByText("¿Olvidaste tu contraseña?").click();
  await expect(page.getByText("Comprobando configuración…")).toBeVisible();
  release();
  await expect(page.getByText("Comprobando configuración…")).toHaveCount(0);
  await expect(
    page.getByRole("heading", { name: "Recuperar acceso" }),
  ).toBeVisible();
  await expect(page.getByText(/Solicita al administrador/)).toBeVisible();
  await expect(page.getByRole("textbox")).toHaveCount(0);
  await page.getByRole("button", { name: "Ya tengo cuenta" }).click();
  await expect(page.getByLabel("Usuario", { exact: true })).toBeVisible();
});
