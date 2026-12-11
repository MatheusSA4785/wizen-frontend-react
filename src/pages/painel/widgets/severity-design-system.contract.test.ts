/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a severity design system, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function read(path: string) {
  return readFile(new URL(path, import.meta.url), "utf8");
}

const owners = [
  "./shared.module.css",
  "./accountPrivacy.module.css",
  "./ticket/TicketControls.module.css",
  "./reports.module.css",
];

test("all operational gravity renderers consume central severity 1..5 tokens", async () => {
  const sources = await Promise.all(owners.map(read));
  const combined = sources.join("\n");
  for (let level = 1; level <= 5; level += 1) {
    assert.match(combined, new RegExp(`--severity-${level}-accent`));
    assert.match(combined, new RegExp(`--severity-${level}-fg`));
    assert.match(combined, new RegExp(`--severity-${level}-bg`));
    assert.match(combined, new RegExp(`--severity-${level}-border`));
  }
  for (const css of sources) {
    const blocks = [
      ...css.matchAll(/[^{}]*\[data-g="[1-5]"\][^{}]*\{([^}]*)\}/g),
    ].map((match) => match[1]);
    for (const block of blocks) {
      assert.doesNotMatch(
        block,
        /#[0-9a-fA-F]{3,8}\b/,
        "severity-specific blocks must not define a local palette",
      );
    }
  }
});
