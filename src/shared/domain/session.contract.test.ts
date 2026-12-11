/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a session.
 *
 * @remarks
 * Contratos principais: `AccountStatus`, `Cargo`, `CargoSessao`, `PerfilSessaoCompartilhado`. Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

test("session role and account status have one shared frontend source of truth", async () => {
  const [shared, auth, panel, form] = await Promise.all([
    read("./session.ts"),
    read("../../services/auth.service.ts"),
    read("../../pages/painel/types/homePanel.types.ts"),
    read("../../pages/form/types/formPage.types.ts"),
  ]);

  assert.match(
    shared,
    /export type Cargo\s*=\s*"ADMIN"\s*\|\s*"TECNICO"\s*\|\s*"USER"\s*\|\s*"CLIENTE"/,
  );
  assert.match(
    shared,
    /export type AccountStatus[\s\S]*"PENDING_PASSWORD_CHANGE"[\s\S]*"CREDENTIALS_REVOKED"/,
  );
  assert.match(shared, /export type PerfilSessaoCompartilhado/);

  assert.match(auth, /from "\.\.\/shared\/domain\/session"/);
  assert.match(panel, /from "\.\.\/\.\.\/\.\.\/shared\/domain\/session"/);
  assert.match(form, /from "\.\.\/\.\.\/\.\.\/shared\/domain\/session"/);

  assert.doesNotMatch(auth, /export type CargoSessao\s*=\s*"ADMIN"/);
  assert.doesNotMatch(panel, /export type Cargo\s*=\s*"ADMIN"/);
  assert.doesNotMatch(form, /export type CargoSessao\s*=\s*"ADMIN"/);
});
