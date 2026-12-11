/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.search.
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

test("Garantias page has hybrid warranty and offer search", async () => {
  const [panel, service, filters] = await Promise.all([
    readFile(panelFile, "utf8"),
    readFile(serviceFile, "utf8"),
    readFile(filtersFile, "utf8"),
  ]);
  assert.match(filters, /Buscar garantias e ofertas/);
  assert.match(panel, /useHybridSearch/);
  assert.match(service, /buscarGarantias/);
  assert.match(service, /buscarOfertasGarantia/);
  assert.match(service, /search/);
});

test("Admin coverage requests use global searchable claim endpoint", async () => {
  const [service, filters] = await Promise.all([
    readFile(serviceFile, "utf8"),
    readFile(filtersFile, "utf8"),
  ]);
  assert.match(filters, /Buscar pedidos de cobertura/);
  assert.match(service, /buscarSinistrosAdministrativos/);
  assert.match(service, /\/garantias\/sinistros/);
});
