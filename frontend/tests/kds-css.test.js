import assert from "node:assert/strict";
import test from "node:test";
import stylelint from "stylelint";

test("las extensiones usan tokens y excluyen primitivas legadas", async () => {
  const result = await stylelint.lint({
    code: ".ui-button:hover { color: #fff; background: rgb(1 2 3); border-color: red; colro: var(--surface) !important; }",
    configFile: ".stylelintrc.json",
  });
  const rules = result.results[0].warnings.map(({ rule }) => rule);
  for (const rule of [
    "selector-disallowed-list",
    "color-no-hex",
    "color-named",
    "function-disallowed-list",
    "property-no-unknown",
    "declaration-no-important",
  ])
    assert.ok(rules.includes(rule), rule);
});
