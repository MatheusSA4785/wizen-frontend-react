import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function read(path: string) {
  return readFile(new URL(path, root), "utf8").catch(() => "");
}

test("project exposes architecture audit and centralizes raw HTTP transport in Requesitor", async () => {
  const [script, pkg, request, requesitor, apiClient] = await Promise.all([
    read("scripts/architecture_audit.py"),
    read("package.json"),
    read("src/res/ts/Request.ts"),
    read("src/services/Requesitor.ts"),
    read("src/services/apiClient.ts"),
  ]);

  assert.match(script, /basename/i);
  assert.match(script, /console\.log/);
  assert.match(script, /Request\.ts/);
  assert.match(script, /forbidden/i);
  assert.match(pkg, /"audit:architecture"/);
  assert.doesNotMatch(pkg, /"axios"\s*:/);
  assert.equal(request, "");
  assert.match(script, /Requesitor\.ts/);
  assert.match(requesitor, /fetch\s*\(/);
  assert.doesNotMatch(apiClient, /\bfetch\s*\(/);
});
