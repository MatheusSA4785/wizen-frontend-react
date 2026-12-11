/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a pessoas css contract, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:path`, `node:url`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(entries.map(async (entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  }));
  return files.flat();
}

test("frontend uses normal CSS modules and no Tailwind dependency", async () => {
  const pkg = await readFile(new URL("../package.json", import.meta.url), "utf8");
  assert.doesNotMatch(pkg, /tailwindcss|@tailwindcss\/vite/);
  const files = await walk(fileURLToPath(new URL("./", import.meta.url)));
  assert.ok(files.some((file) => file.endsWith("homePanel.module.css")));
  assert.ok(files.some((file) => file.endsWith("formulario.module.css")));
  assert.ok(files.some((file) => file.endsWith("ui.module.css")));
});
