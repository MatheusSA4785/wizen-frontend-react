/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Owner Identity.layout, evitando regressões observáveis na base de código.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const ownerCssUrl = new URL("./ownerIdentity.module.css", import.meta.url);

function ownerCss(): string {
  assert.equal(existsSync(ownerCssUrl), true, "ownerIdentity.module.css must exist");
  return readFileSync(ownerCssUrl, "utf8");
}

function rules(css: string, selector: string): string {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return [...css.matchAll(new RegExp(`^${escaped}\\s*\\{([\\s\\S]*?)\\}`, "gm"))]
    .map((match) => match[1])
    .join("\n");
}

test("admin owner identity participates in the wrapping flex row without forcing overflow", () => {
  const tableCss = readFileSync(new URL("./AtendimentoTable.module.css", import.meta.url), "utf8");
  const table = readFileSync(new URL("./AtendimentoTable.tsx", import.meta.url), "utf8");

  assert.match(table, /styles\.ownerField/);
  assert.match(table, /<OwnerIdentity[\s\S]*?owner=\{atendimento\.proprietario\}[\s\S]*?className=\{styles\.ownerCard\}/);

  const ownerField = rules(tableCss, ".ownerField");
  assert.match(ownerField, /flex:\s*2 1 220px/);
  assert.match(ownerField, /min-width:\s*180px/);

  const compactOwner = rules(tableCss, ".ownerCard");
  assert.match(compactOwner, /padding:\s*0/);
  assert.match(compactOwner, /border:\s*0/);
  assert.match(compactOwner, /background:\s*transparent/);
});

test("owner identity keeps owner data readable without character-by-character wrapping", () => {
  const css = ownerCss();
  const label = rules(css, ".ownerIdentityLabel");
  const name = rules(css, ".ownerIdentityBody strong");
  const email = rules(css, ".ownerIdentityBody span");
  const id = rules(css, ".ownerIdentityBody small");

  assert.match(label, /white-space:\s*normal/);
  assert.match(name, /word-break:\s*normal/);
  assert.match(name, /overflow-wrap:\s*break-word/);
  assert.match(email, /word-break:\s*break-word/);
  assert.match(email, /overflow-wrap:\s*break-word/);
  assert.doesNotMatch(email, /overflow-wrap:\s*anywhere/);
  assert.match(id, /white-space:\s*nowrap/);
});

test("owner card uses full available width with predictable box sizing", () => {
  const css = ownerCss();
  const owner = rules(css, ".ownerIdentity");
  const body = rules(css, ".ownerIdentityBody");
  assert.match(owner, /width:\s*100%/);
  assert.match(owner, /box-sizing:\s*border-box/);
  assert.match(owner, /grid-template-columns:\s*minmax\(0,\s*1fr\)/);
  assert.match(body, /display:\s*grid/);
  assert.match(body, /grid-template-columns:\s*minmax\(0,\s*1fr\)/);
});

test("guarantee offer cards preserve horizontal space for owner and metadata", () => {
  const guarantees = readFileSync(new URL("./guarantees.module.css", import.meta.url), "utf8");
  const shared = readFileSync(new URL("./shared.module.css", import.meta.url), "utf8");
  const card = rules(guarantees, ".dataCard");
  const cardChildren = rules(guarantees, ".dataCard > *");
  const headerBody = rules(shared, ".dataCardHeader > div");

  assert.match(card, /display:\s*grid/);
  assert.match(card, /min-width:\s*0/);
  assert.match(cardChildren, /min-width:\s*0/);
  assert.match(headerBody, /min-width:\s*0/);
});
