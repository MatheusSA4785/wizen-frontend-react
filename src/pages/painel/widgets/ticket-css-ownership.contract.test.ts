/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a ticket css ownership, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const root = new URL("./", import.meta.url);

function source(relative: string) {
  return readFileSync(new URL(relative, root), "utf8");
}

test("ticket CSS follows component ownership instead of a shared ticket hotspot", () => {
  assert.equal(existsSync(new URL("./ticket.module.css", root)), false);
  const expected: Record<string, string> = {
    "./AtendimentoTable.tsx": "./AtendimentoTable.module.css",
    "./ClientOverview.tsx": "./ClientOverview.module.css",
    "./AtendimentoStages.tsx": "./AtendimentoStages.module.css",
    "./TicketPanel.tsx": "./ticket/TicketShell.module.css",
    "./ticket/TicketOverview.tsx": "./TicketOverview.module.css",
    "./ticket/TicketControls.tsx": "./TicketControls.module.css",
    "./ticket/TicketTimeline.tsx": "./TicketTimeline.module.css",
  };
  for (const [component, modulePath] of Object.entries(expected)) {
    assert.match(
      source(component),
      new RegExp(modulePath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")),
    );
  }
});

test("shared stylesheet keeps primitives while component-only styles move to their owners", () => {
  const shared = source("./shared.module.css");
  assert.doesNotMatch(shared, /\.pageHeader\b/);
  assert.doesNotMatch(shared, /\.mutedHint\b/);
  assert.match(source("./PageHeader.tsx"), /PageHeader\.module\.css/);
  assert.match(source("./ticket/TicketTimeline.tsx"), /styles\.muted/);
  assert.match(source("./guarantees/PaymentStatus.tsx"), /styles\.mutedHint/);
});
