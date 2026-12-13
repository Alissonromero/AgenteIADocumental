import assert from "node:assert/strict";
import test from "node:test";
import { parseResponse } from "../src/shared/api/httpClient.ts";

test("logout accepts an empty 205 without parsing JSON", async () => {
  const response = new Response(null, {
    status: 205,
    headers: { "Content-Type": "application/json" },
  });
  assert.equal(await parseResponse(response), null);
});
