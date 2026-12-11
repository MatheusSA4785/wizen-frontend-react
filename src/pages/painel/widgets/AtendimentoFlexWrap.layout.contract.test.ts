/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Flex Wrap.layout, evitando regressões observáveis na base de código.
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

test("attendance rows wrap downward with flexbox instead of creating horizontal scroll", () => {
  const component = read("./AtendimentoTable.tsx");
  const css = read("./AtendimentoTable.module.css");

  assert.doesNotMatch(component, /styles\.attendanceViewport/);
  assert.doesNotMatch(css, /overflow-x:\s*auto/);
  assert.doesNotMatch(css, /min-width:\s*1060px/);
  assert.doesNotMatch(css, /min-width:\s*820px/);

  const item = rules(css, ".attendanceItem");
  assert.match(item, /display:\s*flex/);
  assert.match(item, /flex-wrap:\s*wrap/);
  assert.match(item, /align-items:\s*center/);

  const owner = rules(css, ".ownerField");
  assert.match(owner, /flex:\s*2 1 220px/);

  const actions = rules(css, ".actionsField");
  assert.match(actions, /margin-left:\s*auto/);
  assert.match(actions, /flex:\s*0 0 auto/);
});

test("very narrow attendance cards push actions to a full-width lower row", () => {
  const css = read("./AtendimentoTable.module.css");

  assert.match(
    css,
    /@container\s+attendance-list\s*\(max-width:\s*640px\)[\s\S]*?\.actionsField\s*\{[\s\S]*?flex:\s*1 1 100%[\s\S]*?margin-left:\s*0/,
  );
  assert.match(
    css,
    /@container\s+attendance-list\s*\(max-width:\s*640px\)[\s\S]*?\.detailsButton\s*\{[\s\S]*?width:\s*100%/,
  );
});
