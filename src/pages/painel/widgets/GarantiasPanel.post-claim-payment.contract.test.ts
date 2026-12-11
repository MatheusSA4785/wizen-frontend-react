/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a Garantias Panel.post claim payment.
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
const offerFile = new URL("./guarantees/OfferList.tsx", import.meta.url);

test("GarantiasPanel uses authoritative visible-offer feed instead of attendance-page offers", async () => {
  const [panel, service] = await Promise.all([
    readFile(panelFile, "utf8"),
    readFile(serviceFile, "utf8"),
  ]);

  assert.match(service, /listarOfertasVisiveis/);
  assert.match(service, /\/garantias\/ofertas/);
  assert.match(panel, /buscarOfertasGarantia/);
  assert.doesNotMatch(
    panel,
    /entry\.ofertas\.some\(\(oferta\) => oferta\.status === "OFERECIDA"\)/,
  );
});

test("GarantiasPanel exposes warranty charge sandbox controls only to payment admins", async () => {
  const [panel, offer] = await Promise.all([
    readFile(panelFile, "utf8"),
    readFile(offerFile, "utf8"),
  ]);

  assert.match(panel, /PERMISSOES\.MANAGE_PAYMENTS/);
  assert.match(panel, /getPagamentoActions/);
  assert.match(panel, /confirmarPagamentoSandbox/);
  assert.match(panel, /expirarPagamentoSandbox/);
  assert.match(panel, /falharPagamentoSandbox/);
  assert.match(offer, /Simular confirma[cç][aã]o/);
  assert.doesNotMatch(offer, />\s*Pagar garantia\s*</);
});
