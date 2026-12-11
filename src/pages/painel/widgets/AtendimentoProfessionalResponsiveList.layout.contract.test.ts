/**
 * Protege por teste de contrato a estrutura de estilos, layout ou design associada a Atendimento Professional Responsive List.layout, evitando regressões observáveis na base de código.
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

test("attendance list uses ordered flexible fields instead of rigid grid areas", () => {
  const css = read("./AtendimentoTable.module.css");

  assert.doesNotMatch(css, /grid-template-areas:/);
  assert.doesNotMatch(css, /grid-area:\s*(?:protocol|severity|owner|equipment|opening|status|actions)/);

  assert.match(rules(css, ".protocolField"), /flex:\s*1 1 130px/);
  assert.match(rules(css, ".severityField"), /flex:\s*0 1 110px/);
  assert.match(rules(css, ".ownerField"), /flex:\s*2 1 220px/);
  assert.match(rules(css, ".equipmentField"), /flex:\s*1 1 150px/);
  assert.match(rules(css, ".openingField"), /flex:\s*1 1 145px/);
  assert.match(rules(css, ".statusField"), /flex:\s*1 1 185px/);
});

test("attendance cards carry their own labels and keep the detached header removed", () => {
  const component = read("./AtendimentoTable.tsx");

  assert.doesNotMatch(component, /styles\.listHeader/);
  assert.match(component, /<FieldLabel>Protocolo<\/FieldLabel>/);
  assert.match(component, /<FieldLabel>Gravidade<\/FieldLabel>/);
  assert.match(component, /<FieldLabel>Equipamento<\/FieldLabel>/);
  assert.match(component, /<FieldLabel>Abertura<\/FieldLabel>/);
  assert.match(component, /<FieldLabel>Etapa<\/FieldLabel>/);
  assert.match(component, /<FieldLabel>Ações<\/FieldLabel>/);
});

test("admin owner field avoids duplicated Proprietário labels inside the same row", () => {
  const component = read("./AtendimentoTable.tsx");

  assert.match(
    component,
    /showOwner\s*\?\s*\(\s*<OwnerIdentity[\s\S]*?className=\{styles\.ownerCard\}[\s\S]*?\/>\s*\)\s*:\s*\(\s*<div className=\{styles\.ownerFallback\}>\s*<FieldLabel>\{ownerLabel\}<\/FieldLabel>/,
  );
});

test("narrow containers grow vertically instead of introducing horizontal overflow", () => {
  const css = read("./AtendimentoTable.module.css");

  assert.doesNotMatch(css, /overflow-x:\s*auto/);
  assert.match(
    css,
    /@container\s+attendance-list\s*\(max-width:\s*640px\)[\s\S]*?\.pagination\s*\{[\s\S]*?flex-direction:\s*column/,
  );
  assert.match(
    css,
    /@container\s+attendance-list\s*\(max-width:\s*640px\)[\s\S]*?\.actionsField\s*\{[\s\S]*?flex:\s*1 1 100%/,
  );
});
