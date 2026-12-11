/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a navigation.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:test`. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { atendimentoDestination, safeReturnTo } from "./navigation.ts";

const target = "/painel?secao=novo-atendimento";

test("public attendance CTA preserves a safe returnTo for anonymous users", () => {
  assert.equal(atendimentoDestination(true), target);
  assert.equal(
    atendimentoDestination(false),
    `/auth?returnTo=${encodeURIComponent(target)}`,
  );
});

test("safeReturnTo accepts local application paths and rejects external/protocol-relative redirects", () => {
  assert.equal(safeReturnTo(target), target);
  assert.equal(safeReturnTo("//evil.example"), "/painel");
  assert.equal(safeReturnTo("https://evil.example"), "/painel");
  assert.equal(safeReturnTo("javascript:alert(1)"), "/painel");
  assert.equal(safeReturnTo(null), "/painel");
});
