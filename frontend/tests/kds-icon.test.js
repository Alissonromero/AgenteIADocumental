import assert from "node:assert/strict";
import test from "node:test";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Sun } from "lucide-react";
import { createServer } from "vite";

test("Icon usa el token KDS y solo anuncia iconos con nombre", async () => {
  const server = await createServer({
    configFile: false,
    optimizeDeps: { noDiscovery: true, include: [] },
    server: { middlewareMode: true, hmr: false, ws: false },
    appType: "custom",
  });
  try {
    const { Icon } = await server.ssrLoadModule("/src/shared/ui/kds/Icon.tsx");
    const render = (props) =>
      renderToStaticMarkup(createElement(Icon, { icon: Sun, ...props }));
    for (const label of [undefined, "  "]) {
      const decoration = render({ label });
      assert.match(decoration, /aria-hidden="true"/);
      assert.doesNotMatch(decoration, /aria-label=|role=|k-icon/);
      assert.ok(
        decoration.includes("width:var(--kron-icon);height:var(--kron-icon)"),
      );
      assert.match(decoration, /stroke="currentColor"/);
    }
    const named = render({ label: "  Día  ", size: "compact" });
    assert.match(named, /role="img"/);
    assert.match(named, /aria-label="Día"/);
    assert.doesNotMatch(named, /aria-hidden/);
    assert.ok(named.includes("calc(var(--kron-icon) * 0.7)"));
  } finally {
    await server.close();
  }
});
