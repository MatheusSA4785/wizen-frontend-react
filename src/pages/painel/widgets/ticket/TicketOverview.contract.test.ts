/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Ticket Overview.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const file = new URL("./TicketOverview.tsx", import.meta.url);

test("TicketOverview renders only the compact current stage indicator", async () => {
  const source = await readFile(file, "utf8");
  assert.match(source, /<AtendimentoStages[\s\S]*?compacto[\s\S]*?\/>/);
});
