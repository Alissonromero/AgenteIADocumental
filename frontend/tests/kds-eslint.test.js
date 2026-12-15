import assert from "node:assert/strict";
import test from "node:test";
import { ESLint } from "eslint";

const eslint = new ESLint();
async function violations(code, filePath = "src/features/example/Test.tsx") {
  const [result] = await eslint.lintText(code, { filePath });
  assert.equal(result.fatalErrorCount, 0);
  return result.messages.filter((m) => m.ruleId === "no-restricted-syntax");
}

test("las clases KDS quedan en los adaptadores", async () => {
  const button = '<button className="k-button" />';
  for (const code of [
    button,
    'const classes = "row k-input";',
    "const classes = `row k-button ${extra}`;",
  ]) {
    assert.equal((await violations(code)).length, 1, code);
  }
  assert.deepEqual(await violations(button, "src/shared/ui/kds/Test.tsx"), []);
  assert.deepEqual(await violations('const classes = "quick-search";'), []);
  assert.equal(
    (
      await violations(
        'const token = "--text-muted";',
        "src/shared/ui/kds/Test.tsx",
      )
    ).length,
    1,
  );
});
