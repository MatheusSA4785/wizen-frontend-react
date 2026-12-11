/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Details Button.layout, evitando regressões observáveis na base de código.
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

test("Detalhes stays independent and moves to the next flex row when needed", () => {
  const component = read("./AtendimentoTable.tsx");
  const css = read("./AtendimentoTable.module.css");

  assert.match(component, /styles\.statusField/);
  assert.match(component, /styles\.actionsField/);
  assert.match(component, /className=\{styles\.detailsButton\}/);

  const actions = rules(css, ".actionsField");
  assert.match(actions, /flex:\s*0 0 auto/);
  assert.match(actions, /margin-left:\s*auto/);

  const button = rules(css, ".detailsButton");
  assert.match(button, /min-width:\s*10(?:0|2|4|6|8)px/);
  assert.match(button, /min-height:\s*3(?:4|6|8)px/);
  assert.match(button, /white-space:\s*nowrap/);

  assert.match(
    css,
    /@container\s+attendance-list\s*\(max-width:\s*640px\)[\s\S]*?\.detailsButton\s*\{[\s\S]*?width:\s*100%/,
  );
});
