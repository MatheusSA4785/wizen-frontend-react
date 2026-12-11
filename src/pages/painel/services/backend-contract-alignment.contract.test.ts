/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a backend contract alignment.
 *
 * @remarks
 * Contratos principais: `AuditOutcome`, `CredencialTecnico`, `OrigemGarantia`, `PaymentProviderName`. Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function read(path: string) {
  return readFile(new URL(path, import.meta.url), "utf8");
}

test("warranty permission catalog matches backend and does not invent PAY_OWN_WARRANTY", async () => {
  const permissions = await read("../permissions/permission.types.ts");
  assert.doesNotMatch(permissions, /PAY_OWN_WARRANTY/);
  assert.match(permissions, /ACCEPT_OWN_WARRANTY/);
  assert.match(permissions, /MANAGE_PAYMENTS/);
});

test("warranty grant origin is the exact backend WarrantyGrantType union", async () => {
  const types = await read("../types/homePanel.types.ts");
  assert.match(
    types,
    /export type OrigemGarantia\s*=\s*"PAGA"\s*\|\s*"CORTESIA"\s*;/,
  );
  assert.doesNotMatch(types, /OrigemGarantia\s*=\s*[^;]*\|\s*string/);
});

test("payment provider is narrowed to the backend PaymentProviderName enum", async () => {
  const types = await read("../types/homePanel.types.ts");
  assert.match(
    types,
    /export type PaymentProviderName\s*=\s*"SANDBOX"\s*\|\s*"MERCADO_PAGO"\s*;/,
  );
  assert.match(types, /provider:\s*PaymentProviderName;/);
  assert.doesNotMatch(types, /provider:\s*string;/);
});

test("administrative audit outcome is the exact backend AuditOutcome union", async () => {
  const types = await read("../types/homePanel.types.ts");
  assert.match(
    types,
    /export type AuditOutcome\s*=\s*"SUCCESS"\s*\|\s*"DENIED"\s*\|\s*"FAILURE"\s*;/,
  );
  assert.match(types, /outcome:\s*AuditOutcome;/);
  assert.doesNotMatch(types, /outcome:\s*[^;]*\|\s*string/);
});

test("technician credential matches TechnicianCredentialResponse and drops the legacy password alias", async () => {
  const types = await read("../types/homePanel.types.ts");
  const people = await read("../widgets/PeopleManagementPanel.tsx");
  assert.match(
    types,
    /export type CredencialTecnico\s*=\s*\{[\s\S]*id:\s*number;[\s\S]*temporaryPassword:\s*string;[\s\S]*mustChangePassword:\s*boolean;/,
  );
  assert.doesNotMatch(types, /senhaTemporaria/);
  assert.doesNotMatch(people, /senhaTemporaria/);
});
