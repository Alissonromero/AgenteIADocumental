import { expect, test } from "@playwright/test";

for (const mode of ["bearer", "cookie"]) {
  test(`Google OIDC abre una sesión ${mode} y recupera un fallo de carga`, async ({
    page,
  }) => {
    const user = { id: 72, username: "oidc-demo", tenant_memberships: [] };
    await page.addInitScript((sessionMode) => {
      window.__BLANDSKRON_CONFIG__ = {
        VITE_AUTH_SESSION_MODE: sessionMode,
        VITE_AUTH_BASE_URL: location.origin + "/gateway/auth",
      };
    }, mode);
    let attempts = 0;
    await page.route("https://accounts.google.com/gsi/client", (route) => {
      if (++attempts === 1) return route.abort();
      return route.fulfill({
        contentType: "application/javascript",
        body: `window.google = {accounts: {id: {
          initialize(options) { this.options = options; },
          renderButton(parent) {
            const button = document.createElement("button");
            button.textContent = "Acceder con Google";
            button.onclick = () => this.options.callback({
              credential: this.options.client_id + "." + this.options.nonce
            });
            parent.append(button);
          }
        }}};`,
      });
    });
    let submitted;
    await page.route("**/gateway/**", (route) => {
      const path = new URL(route.request().url()).pathname;
      const json = (body) => route.fulfill({ json: body });
      if (path.endsWith("/setup-status/"))
        return json({
          needs_setup: false,
          google_login_enabled: true,
          google_client_id: "synthetic-client",
          smtp_configured: false,
        });
      if (path.endsWith("/google/login/")) {
        submitted = route.request().postDataJSON();
        return json(
          mode === "cookie"
            ? { authenticated: true, user, csrf_token: "synthetic" }
            : {
                access: "synthetic-access",
                refresh: "synthetic-refresh",
                user,
                created: false,
              },
        );
      }
      if (path.endsWith("/me/")) return json(user);
      if (path.endsWith("/transfers")) return json({ items: [], total: 0 });
      return json([]);
    });
    await page.goto("/login");
    await page.getByRole("button", { name: "Reintentar con Google" }).click();
    await page.getByRole("button", { name: "Acceder con Google" }).click();
    await expect
      .poll(() =>
        page.evaluate(
          () => JSON.parse(localStorage.getItem("blandskron.auth"))?.user?.id,
        ),
      )
      .toBe(72);
    expect(submitted.session_mode).toBe(mode);
    expect(submitted.nonce).toBeTruthy();
    expect(submitted.id_token).toBe("synthetic-client." + submitted.nonce);
    const saved = await page.evaluate(() =>
      JSON.parse(localStorage.getItem("blandskron.auth")),
    );
    if (mode === "cookie") {
      expect(saved.mode).toBe("cookie");
      expect(saved).not.toHaveProperty("access");
      expect(saved).not.toHaveProperty("refresh");
    } else {
      expect(saved.access).toBe("synthetic-access");
    }
  });
}
