/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a theme hotspots, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const files = [
  "./peopleManagement.module.css",
  "./ClientOverview.module.css",
  "./AtendimentoTable.module.css",
  "./AtendimentoStages.module.css",
  "./ticket/TicketShell.module.css",
];

test("critical operational surfaces do not embed Light-only palette literals", async () => {
  for (const file of files) {
    const css = await readFile(new URL(file, import.meta.url), "utf8");
    assert.doesNotMatch(
      css,
      /#[0-9a-fA-F]{3,8}\b/,
      `${file} contains a fixed color instead of a theme/semantic token`,
    );
    assert.doesNotMatch(
      css,
      /rgba?\s*\(/,
      `${file} contains a fixed rgba surface/shadow instead of a semantic token`,
    );
  }
});
