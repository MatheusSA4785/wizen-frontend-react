/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Responsive List.layout, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function read(relative: string): string {
  return readFileSync(new URL(relative, import.meta.url), "utf8");
}

function rules(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [...css.matchAll(new RegExp(`^${escaped}\\s*\\{([\\s\\S]*?)\\}`, "gm"))]
    .map((match) => match[1])
    .join("\n");
}

test("attendance list reflows downward instead of scrolling horizontally", () => {
  const component = read("./AtendimentoTable.tsx");
  const css = read("./AtendimentoTable.module.css");

  assert.doesNotMatch(component, /className=\{styles\.attendanceViewport\}/);
  assert.match(component, /className=\{styles\.attendanceList\}/);
  assert.doesNotMatch(component, /<table[\s>]/);

  const item = rules(css, ".attendanceItem");
  assert.match(item, /display:\s*flex/);
  assert.match(item, /flex-wrap:\s*wrap/);
  assert.doesNotMatch(css, /overflow-x:\s*auto/);
});

test("wrapped fields truncate long text without forcing the card wider", () => {
  const css = read("./AtendimentoTable.module.css");
  const primary = rules(css, ".itemField > strong,\n.ownerFallback > strong");
  const secondary = rules(css, ".itemField > small,\n.ownerFallback > small");

  for (const block of [primary, secondary]) {
    assert.match(block, /white-space:\s*nowrap/);
    assert.match(block, /overflow:\s*hidden/);
    assert.match(block, /text-overflow:\s*ellipsis/);
  }
});
