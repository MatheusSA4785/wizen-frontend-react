/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Protection After Service.layout, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:url`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import test from "node:test";

const cssPath = fileURLToPath(new URL("../guarantees.module.css", import.meta.url));
const cardPath = fileURLToPath(new URL("../GuaranteeCard.tsx", import.meta.url));

function rules(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [...css.matchAll(new RegExp(`^${escaped}\\s*\\{([\\s\\S]*?)\\}`, "gm"))]
    .map((match) => match[1])
    .join("\n");
}

test("protecao apos o servico owns the compact list layout", () => {
  const card = readFileSync(cardPath, "utf8");
  assert.match(card, /className=\{styles\.compactList\}/);
});

test("protecao apos o servico never places owner and metadata in competing grid columns", () => {
  const css = readFileSync(cssPath, "utf8");
  const article = rules(css, ".compactList article");

  assert.match(article, /display:\s*grid/);
  assert.match(article, /grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.doesNotMatch(article, /grid-template-columns:\s*minmax\(0,\s*1fr\)\s+auto/);
});

test("every direct child of the protection card can shrink without forcing horizontal overflow", () => {
  const css = readFileSync(cssPath, "utf8");
  const children = rules(css, ".compactList article > *");

  assert.match(children, /min-width:\s*0/);
});
