/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Owner Identity.
 *
 * @remarks
 * Contratos principais: `ProprietarioReferencia`. Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const types = readFileSync(
  new URL("../../../shared/domain/owner.ts", import.meta.url),
  "utf8",
);
const panelTypes = readFileSync(
  new URL("../types/homePanel.types.ts", import.meta.url),
  "utf8",
);
const componentUrl = new URL("./OwnerIdentity.tsx", import.meta.url);

function readOwnerComponent(): string {
  return readFileSync(componentUrl, "utf8");
}

test("frontend declares the standardized owner reference once in shared domain without CPF", () => {
  assert.match(types, /export type ProprietarioReferencia\s*=\s*\{/);
  assert.match(panelTypes, /shared\/domain\/owner/);
  assert.match(types, /id:\s*number/);
  assert.match(types, /nomeCompleto:\s*string/);
  assert.match(types, /email:\s*string/);
  const ownerBlock =
    types.match(
      /export type ProprietarioReferencia\s*=\s*\{[\s\S]*?\};/,
    )?.[0] ?? "";
  assert.doesNotMatch(ownerBlock, /cpf/i);
});

test("OwnerIdentity is explicit, admin-gated and renders name email and id", () => {
  const component = readOwnerComponent();
  assert.match(component, /visible/);
  assert.match(
    component,
    /if\s*\(\s*!visible\s*\|\|\s*!owner\s*\)\s*return null/,
  );
  assert.match(component, /Proprietário/);
  assert.match(component, /owner\.nomeCompleto/);
  assert.match(component, /owner\.email/);
  assert.match(component, /ID #\{owner\.id\}/);
});
