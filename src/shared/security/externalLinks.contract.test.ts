import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { safeExternalUrl } from "./safeExternalUrl.ts";

test("safeExternalUrl accepts https URLs and rejects http, javascript, data and invalid inputs", () => {
  assert.equal(
    safeExternalUrl("https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=123"),
    "https://www.mercadopago.com.br/checkout/v1/redirect?pref_id=123",
  );
  assert.equal(safeExternalUrl("http://insecure.example.com/pay"), null);
  assert.equal(safeExternalUrl("javascript:alert(1)"), null);
  assert.equal(safeExternalUrl("data:text/html,<script>alert(1)</script>"), null);
  assert.equal(safeExternalUrl("/relative/path"), null);
  assert.equal(safeExternalUrl(""), null);
  assert.equal(safeExternalUrl(null), null);
});

const SRC_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

function collectTsxFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...collectTsxFiles(full));
    } else if (entry.name.endsWith(".tsx")) {
      results.push(full);
    }
  }
  return results;
}

test("all target=_blank anchors enforce rel=noopener noreferrer", () => {
  const offenders: string[] = [];
  for (const file of collectTsxFiles(SRC_DIR)) {
    const content = fs.readFileSync(file, "utf8");
    const anchorRegex = /<a\b[\s\S]*?>/g;
    for (const match of content.matchAll(anchorRegex)) {
      const tag = match[0];
      if (/target\s*=\s*["']_blank["']/.test(tag)) {
        const hasSafeRel = /rel\s*=\s*["'][^"']*\bnoopener\b[^"']*\bnoreferrer\b[^"']*["']/.test(tag)
          || /rel\s*=\s*["'][^"']*\bnoreferrer\b[^"']*\bnoopener\b[^"']*["']/.test(tag);
        if (!hasSafeRel) {
          offenders.push(path.relative(SRC_DIR, file));
        }
      }
    }
  }
  assert.deepEqual(offenders, [], `Links target="_blank" sem rel="noopener noreferrer": ${offenders.join(", ")}`);
});

test("external payment and map links sanitize URLs through shared https-only safeExternalUrl helper", () => {
  const helperPath = path.join(SRC_DIR, "shared", "security", "safeExternalUrl.ts");
  assert.ok(fs.existsSync(helperPath), "Helper src/shared/security/safeExternalUrl.ts deve existir");

  const filesRequiringSanitizer = [
    path.join(SRC_DIR, "config", "physicalLocation.ts"),
    path.join(SRC_DIR, "pages", "painel", "widgets", "financial", "PaymentSection.tsx"),
    path.join(SRC_DIR, "pages", "painel", "widgets", "guarantees", "OfferList.tsx"),
    path.join(SRC_DIR, "pages", "painel", "widgets", "guarantees", "PaymentStatus.tsx"),
  ];

  for (const file of filesRequiringSanitizer) {
    const content = fs.readFileSync(file, "utf8");
    assert.ok(
      content.includes("safeExternalUrl"),
      `${path.relative(SRC_DIR, file)} deve sanitizar URLs externas via safeExternalUrl`,
    );
  }
});
