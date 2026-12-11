/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.user filter.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const panelFile = new URL("./GarantiasPanel.tsx", import.meta.url);
const serviceFile = new URL(
  "../services/guarantee.service.ts",
  import.meta.url,
);
const filtersFile = new URL(
  "./guarantees/GuaranteeFilters.tsx",
  import.meta.url,
);

test("admin warranty and coverage pages expose an intuitive user filter", async () => {
  const [panel, service, filters] = await Promise.all([
    readFile(panelFile, "utf8"),
    readFile(serviceFile, "utf8"),
    readFile(filtersFile, "utf8"),
  ]);

  assert.match(filters, /Filtrar por usuário/);
  assert.match(filters, /Localizar usuário/);
  assert.match(panel, /listarUsuarios/);
  assert.match(panel, /selectedUserId/);
  assert.match(service, /usuarioId\?: number/);
  assert.match(service, /query\.set\("usuarioId"/);
});

test("selected user is sent to warranties, offers and admin claims", async () => {
  const panel = await readFile(panelFile, "utf8");
  assert.match(panel, /const params = \{[\s\S]*usuarioId: selectedUserId/);
  assert.match(panel, /buscarGarantias\(params\)/);
  assert.match(panel, /buscarOfertasGarantia\(params\)/);
  assert.match(
    panel,
    /buscarSinistrosAdministrativos\(\{[\s\S]*usuarioId: selectedUserId/,
  );
});
