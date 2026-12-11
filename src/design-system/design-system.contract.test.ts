/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a design system, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`, `node:url`, `node:path`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = fileURLToPath(new URL("./", import.meta.url));

async function read(relative: string) {
  return readFile(path.join(root, relative), "utf8");
}

test("Design System 3 exposes separated semantic token families", async () => {
  for (const file of [
    "tokens/foundation.css",
    "tokens/semantic.css",
    "tokens/light.css",
    "tokens/dark.css",
    "tokens/severity.css",
    "tokens/brand-surfaces.css",
    "tokens/compatibility.css",
  ]) {
    assert.equal(existsSync(path.join(root, file)), true, `missing ${file}`);
  }

  const semantic = await read("tokens/semantic.css");
  assert.match(semantic, /--color-on-primary\s*:/);
  assert.match(semantic, /--color-on-danger\s*:/);

  const severity = await read("tokens/severity.css");
  for (let level = 1; level <= 5; level += 1) {
    for (const role of ["accent", "fg", "bg", "border"]) {
      assert.match(severity, new RegExp(`--severity-${level}-${role}\\s*:`));
    }
  }
});

test("Design System public barrel owns the visual component API", async () => {
  const barrel = await read("index.ts");
  for (const symbol of [
    "Button",
    "IconButton",
    "Text",
    "Heading",
    "PageTitle",
    "SectionTitle",
    "Badge",
    "SeverityBadge",
    "Surface",
    "Card",
    "Spinner",
    "Skeleton",
    "TextField",
    "PasswordField",
    "Modal",
    "Drawer",
  ]) {
    assert.match(
      barrel,
      new RegExp(`\\b${symbol}\\b`),
      `missing public export ${symbol}`,
    );
  }
});
