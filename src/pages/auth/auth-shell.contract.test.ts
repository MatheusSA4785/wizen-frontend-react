/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a auth shell.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function read(path: string) { return readFile(new URL(path, import.meta.url), "utf8"); }

test("auth shell keeps the visual layer inside main and uses semantic Header context", async () => {
  const [page, css] = await Promise.all([read("./AuthPage.tsx"), read("./formulario.module.css")]);
  assert.match(page, /<Header\s+variant="hero"\s*\/>/);
  assert.doesNotMatch(page, /className=\{styles\.authBackdrop\}/);
  assert.match(css, /\.authMain\s*\{[^}]*solar-panels-bg\.jpg/s);
  assert.doesNotMatch(css, /\.authBackdrop\s*\{/);
  assert.match(css, /\.formulario\s*\{[^}]*background:\s*var\(--color-surface-raised\)/s);
});

test("auth bootstrap distinguishes expected unauthenticated 401 from network/server failure", async () => {
  const page = await read("./AuthPage.tsx");
  assert.match(page, /ApiHttpError/);
  assert.match(page, /ApiNetworkError/);
  assert.match(page, /instanceof ApiHttpError[^\n]*&&[^\n]*status === 401/s);
  assert.match(page, /Servidor indisponível/);
});
