/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a consumer boundary.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:path`, `node:test`, `node:url`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const src = fileURLToPath(new URL("../", import.meta.url));

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  return (
    await Promise.all(
      entries.map(async (entry) => {
        const absolute = path.join(dir, entry.name);
        if (entry.isDirectory()) return walk(absolute);
        return /\.(?:ts|tsx)$/.test(entry.name) ? [absolute] : [];
      }),
    )
  ).flat();
}

test("application consumers import the WIZEN Design System public API instead of src/ui", async () => {
  const files = await walk(src);
  for (const file of files) {
    const rel = path.relative(src, file).replaceAll("\\", "/");
    if (
      rel.startsWith("ui/") ||
      rel.startsWith("design-system/") ||
      rel.endsWith(".test.ts")
    )
      continue;
    const code = await readFile(file, "utf8");
    assert.doesNotMatch(
      code,
      /from\s+["'][^"']*\/?ui["']/,
      `${rel} bypasses the Design System barrel`,
    );
  }
});

test("Button supports semantic variants and accessibility state without hardcoded action foregrounds", async () => {
  const button = await readFile(path.join(src, "ui/Button.tsx"), "utf8");
  const css = await readFile(path.join(src, "ui/ui.module.css"), "utf8");
  assert.match(button, /"outline"/);
  assert.match(button, /disabledReason/);
  assert.match(css, /\.primary\s*\{[^}]*color:\s*var\(--color-on-primary\)/s);
  assert.match(css, /\.danger\s*\{[^}]*color:\s*var\(--color-on-danger\)/s);
  assert.doesNotMatch(css, /\.primary\s*\{[^}]*color:\s*#fff/s);
  assert.doesNotMatch(css, /\.danger\s*\{[^}]*color:\s*#fff/s);
});
