/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a atendimento.
 *
 * @remarks
 * Contratos principais: `EstadoAtendimento`, `Gravidade`, `ProprietarioReferencia`. Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

test("attendance enums shared by form and panel have one frontend source of truth", async () => {
  const [shared, panel, form] = await Promise.all([
    read("./atendimento.ts"),
    read("../../pages/painel/types/homePanel.types.ts"),
    read("../../pages/form/types/formPage.types.ts"),
  ]);

  assert.match(
    shared,
    /export type Gravidade[\s\S]*"MUITO_BAIXO"[\s\S]*"MUITO_ALTO"/,
  );
  assert.match(
    shared,
    /export type EstadoAtendimento[\s\S]*"ABERTO"[\s\S]*"ENCERRADO_INVIABILIDADE_TECNICA_REPARO"/,
  );
  assert.match(panel, /shared\/domain\/atendimento/);
  assert.match(form, /shared\/domain\/atendimento/);
  assert.doesNotMatch(panel, /export type Gravidade\s*=/);
  assert.doesNotMatch(panel, /export type EstadoAtendimento\s*=/);
});

test("new attendance response uses the actual backend DTO instead of open string/index contracts", async () => {
  const form = await read("../../pages/form/types/formPage.types.ts");
  assert.match(form, /gravidade:\s*Gravidade\s*\|\s*null/);
  assert.match(form, /estado:\s*EstadoAtendimento/);
  assert.doesNotMatch(form, /\[chave:\s*string\]:\s*unknown/);
});

test("owner reference is shared and attendance creation keeps backend ownership metadata", async () => {
  const [owner, panel, form] = await Promise.all([
    read("./owner.ts"),
    read("../../pages/painel/types/homePanel.types.ts"),
    read("../../pages/form/types/formPage.types.ts"),
  ]);
  assert.match(owner, /export type ProprietarioReferencia\s*=\s*\{/);
  assert.match(panel, /shared\/domain\/owner/);
  assert.match(form, /proprietario:\s*ProprietarioReferencia\s*\|\s*null/);
});
