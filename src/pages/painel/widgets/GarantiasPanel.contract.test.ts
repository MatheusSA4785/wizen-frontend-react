/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const file = new URL("./GarantiasPanel.tsx", import.meta.url);
const coverageFile = new URL("./guarantees/CoverageList.tsx", import.meta.url);
const claimFile = new URL("./guarantees/ClaimList.tsx", import.meta.url);
const offerFile = new URL("./guarantees/OfferList.tsx", import.meta.url);

test("GarantiasPanel loads per-resource contextual actions", async () => {
  const [panel, coverage, claim] = await Promise.all([
    readFile(file, "utf8"),
    readFile(coverageFile, "utf8"),
    readFile(claimFile, "utf8"),
  ]);
  assert.match(panel, /getGarantiaActions/);
  assert.match(panel, /getSinistroActions/);
  assert.match(coverage, /canOpenWarrantyClaim/);
  assert.match(claim, /canAnalyzeWarrantyClaim/);
  assert.doesNotMatch(
    coverage,
    /canOpenOwnClaim[^\n]+warranty\.status === "ATIVA"/,
  );
});

test("offer acceptance also uses atendimento contextual actions", async () => {
  const logicFile = new URL("./contextualUi.logic.ts", import.meta.url);
  const [panel, offer, logic] = await Promise.all([
    readFile(file, "utf8"),
    readFile(offerFile, "utf8"),
    readFile(logicFile, "utf8"),
  ]);
  assert.match(panel, /getAtendimentoActions/);
  assert.match(panel, /offerActionsByAtendimentoId/);
  assert.match(offer, /canAcceptWarrantyOffer\(\{/);
  assert.match(offer, /hasPermission:\s*canAcceptOwn/);
  assert.match(offer, /isOwner:\s*!canViewGlobal/);
  assert.match(
    offer,
    /offerActionsByAtendimentoId\[offer\.atendimentoId\]\s*\?\.ACEITAR_GARANTIA\s*\?\.allowed\s*===\s*true/,
  );
  assert.match(logic, /return input\.isOwner && staticAndContextual\(input\)/);
});
