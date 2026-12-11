/**
 * Protege o contrato do fluxo de pagamento real no frontend.
 *
 * @remarks
 * O provider Mercado Pago usa o checkout retornado por `ticketUrl` e não os
 * endpoints administrativos de simulação sandbox.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function read(path: string) {
  return readFile(new URL(path, import.meta.url), "utf8");
}

test("Mercado Pago checkout is exposed to the client payment section", async () => {
  const source = await read("../widgets/financial/PaymentSection.tsx");
  assert.match(source, /payment\.provider\s*===\s*"MERCADO_PAGO"/);
  assert.match(source, /payment\.ticketUrl/);
  assert.match(source, /Pagar agora/);
});

test("sandbox simulation controls remain restricted to SANDBOX", async () => {
  const source = await read("../widgets/guarantees/PaymentStatus.tsx");
  assert.match(source, /payment\.provider\s*===\s*"SANDBOX"/);
  assert.match(source, /Simular confirmação/);
});
