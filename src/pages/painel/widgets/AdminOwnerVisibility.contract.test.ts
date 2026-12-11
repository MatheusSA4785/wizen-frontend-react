/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Admin Owner Visibility.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

function source(relative: string) {
  return readFileSync(new URL(relative, import.meta.url), "utf8");
}

test("home panel explicitly gates owner identity by ADMIN role", () => {
  const home = source("../homePanel.tsx");
  assert.match(
    home,
    /const showOwner\s*=\s*perfil\.cargo\s*===\s*["']ADMIN["']/,
  );
  assert.match(home, /<AtendimentoTable[\s\S]*?showOwner=\{showOwner\}/);
  assert.match(home, /<GarantiasPanel[\s\S]*?showOwner=\{showOwner\}/);
});

test("ticket details propagate admin-only owner visibility to operational widgets", () => {
  const ticket = source("./TicketPanel.tsx");
  assert.match(
    ticket,
    /const showOwner\s*=\s*perfil\.cargo\s*===\s*["']ADMIN["']/,
  );
  for (const component of [
    "TicketOverview",
    "AttachmentsPanel",
    "TechnicalFlowCards",
    "FinancialCard",
    "GuaranteeCard",
    "TicketTimeline",
  ]) {
    assert.match(
      ticket,
      new RegExp(`<${component}[\\s\\S]*?showOwner=\\{showOwner\\}`),
      `${component} deve receber showOwner`,
    );
  }
});

test("owner identity is rendered in every admin-facing operational resource family", () => {
  const files = [
    "./AtendimentoTable.tsx",
    "./ticket/TicketOverview.tsx",
    "./AttachmentsPanel.tsx",
    "./TechnicalFlowCards.tsx",
    "./financial/BudgetSection.tsx",
    "./financial/PaymentSection.tsx",
    "./guarantees/CoverageActions.tsx",
    "./guarantees/GuaranteeSummary.tsx",
    "./guarantees/OfferList.tsx",
    "./guarantees/CoverageList.tsx",
    "./guarantees/ClaimList.tsx",
    "./ticket/TicketTimeline.tsx",
  ];
  for (const file of files) {
    const content = source(file);
    assert.match(content, /OwnerIdentity/, `${file} deve usar OwnerIdentity`);
    assert.match(content, /showOwner/, `${file} deve respeitar showOwner`);
  }
});

test("administrative sessions and audit keep the selected account owner explicit", () => {
  const sessions = source("./people/PeopleSessions.tsx");
  const audit = source("./people/PeopleAudit.tsx");
  assert.match(sessions, /OwnerIdentity/);
  assert.match(sessions, /session\.proprietario/);
  assert.match(audit, /OwnerIdentity/);
  assert.match(audit, /event\.proprietario/);
});
