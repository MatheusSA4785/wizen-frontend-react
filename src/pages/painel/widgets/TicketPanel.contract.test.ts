/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Ticket Panel.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const file = new URL("./TicketPanel.tsx", import.meta.url);

test("TicketPanel coordinates atendimento contextual actions", async () => {
  const source = await readFile(file, "utf8");
  assert.match(source, /getAtendimentoActions/);
  assert.match(source, /useContextualActions/);
  assert.match(source, /atendimentoActions=/);
  assert.match(source, /reloadAtendimentoActions=/);
  assert.match(source, /estado=\{atendimento\.estado\}/);
});
