/**
 * Protege por teste automatizado o contrato e as invariantes observáveis associados a landing redesign.
 *
 * @remarks
 * Integrações de biblioteca: `node:assert`, `node:fs`, `node:test`. Efeitos observáveis: processamento de arquivos/FormData. O arquivo pertence à suíte de testes e não participa do bundle de produção.
 */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

async function source(url: URL) {
  return readFile(url, "utf8");
}

test("landing uses the approved brand composition instead of retail data", async () => {
  const [page, css, header, headerCss, footerCss] = await Promise.all([
    source(new URL("./HomePage.tsx", import.meta.url)),
    source(new URL("./home.module.css", import.meta.url)),
    source(new URL("../../components/Header.tsx", import.meta.url)),
    source(new URL("../../components/header.module.css", import.meta.url)),
    source(new URL("../../components/footer.module.css", import.meta.url)),
  ]);
  assert.match(header, /variant\?:\s*"hero"\s*\|\s*"surface"/);
  assert.match(page, /<Header\s+variant="hero"\s*\/>/);
  assert.match(headerCss, /\.hero\s*\{[^}]*background:\s*transparent/s);
  assert.match(
    headerCss,
    /\.surface\s*\{[^}]*background:\s*var\(--color-surface\)/s,
  );
  assert.match(css, /solar-panels-bg\.jpg/);
  assert.match(css, /fundo\.jpg/);
  assert.match(footerCss, /fundo\.jpg/);
  for (const service of [
    "Atendimento técnico",
    "Diagnóstico e manutenção",
    "Garantias e proteção",
    "Energia solar",
  ]) {
    assert.match(page, new RegExp(service));
  }
  assert.doesNotMatch(
    page,
    /R\$|avaliaç(?:ão|oes)|Smartphones e acessórios|Áudio e conectividade/,
  );
});
