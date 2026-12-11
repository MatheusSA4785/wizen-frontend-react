/**
 * Protege por teste automatizado as invariantes de arquitetura, segurança,
 * Design System, acessibilidade e modularização remediadas na auditoria WIZEN.
 *
 * @remarks
 * Cobre `ARQ-01`, `DES-01`..`DES-09`, `UX-01` e `UX-03`.
 */
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const srcRoot = fileURLToPath(new URL("./", import.meta.url));

async function walk(dir: string): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map(async (entry) => {
      const absolute = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(absolute) : [absolute];
    }),
  );
  return nested.flat();
}

async function readSrc(relative: string): Promise<string> {
  return readFile(path.join(srcRoot, relative), "utf8");
}

test("ARQ-01 & UX-01: apiClient reuses cached CSRF token, syncs with WIZEN-XSRF-TOKEN cookie, exempts public 2FA posts and captures Retry-After", async () => {
  const apiClient = await readSrc("services/apiClient.ts");
  assert.match(apiClient, /const CSRF_COOKIE_NAME = "WIZEN-XSRF-TOKEN";/);
  assert.match(apiClient, /function readCsrfCookie\(\): string \| null/);
  assert.match(
    apiClient,
    /async function resolveCsrfToken[\s\S]*?const cookieToken = readCsrfCookie\(\);[\s\S]*?return ensureCsrfToken\(false\);/,
  );
  assert.match(
    apiClient,
    /async function recoverCsrfToken[\s\S]*?const cookieToken = readCsrfCookie\(\);/,
  );
  assert.match(
    apiClient,
    /function isCsrfFailure[\s\S]*?const cookieToken = readCsrfCookie\(\);/,
  );
  assert.match(apiClient, /"\/auth\/2fa\/verify"/);
  assert.match(apiClient, /"\/auth\/2fa\/resend"/);
  assert.match(apiClient, /readonly retryAfterSeconds\?: number;/);
  assert.match(apiClient, /response\.headers\?\.get\("Retry-After"\)/);
});

test("DES-01: high-contrast mode overrides --color-text-secondary and --color-text-muted in light and dark themes", async () => {
  const semantic = await readSrc("design-system/tokens/semantic.css");
  const lightHigh = semantic.match(/:root\[data-contrast="high"\]\s*\{([^}]*)\}/s);
  const darkHigh = semantic.match(
    /:root\[data-theme="dark"\]\[data-contrast="high"\][^{]*\{([^}]*)\}/s,
  );
  assert.ok(lightHigh, "missing light high-contrast rule");
  assert.ok(darkHigh, "missing dark high-contrast rule");
  assert.match(lightHigh[1], /--color-text-secondary\s*:/);
  assert.match(lightHigh[1], /--color-text-muted\s*:/);
  assert.match(darkHigh[1], /--color-text-secondary\s*:/);
  assert.match(darkHigh[1], /--color-text-muted\s*:/);
});

test("DES-02: overlays and panel shell follow the official --layer-* z-index scale", async () => {
  const [uiCss, panelCss] = await Promise.all([
    readSrc("ui/ui.module.css"),
    readSrc("pages/painel/homePanel.module.css"),
  ]);
  assert.match(uiCss, /\.drawerOverlay\s*\{[^}]*z-index:\s*var\(--layer-drawer\);/s);
  assert.match(panelCss, /\.mobileBackdrop\s*\{[^}]*z-index:\s*var\(--layer-backdrop\);/s);
  assert.match(panelCss, /\.sidebar\s*\{[^}]*z-index:\s*var\(--layer-drawer\);/s);
  assert.match(panelCss, /\.topbar\s*\{[^}]*z-index:\s*var\(--layer-sticky\);/s);
});

test("DES-03: zero hardcoded hex colors outside src/design-system/tokens/ and compatibility.css", async () => {
  const files = (await walk(srcRoot)).filter((file) => file.endsWith(".css"));
  const violations: string[] = [];

  for (const file of files) {
    const rel = path.relative(srcRoot, file).replaceAll("\\", "/");
    if (rel.startsWith("design-system/tokens/") && rel !== "design-system/tokens/compatibility.css") {
      continue;
    }
    const content = await readFile(file, "utf8");
    const lines = content.split(/\r?\n/);
    lines.forEach((line, index) => {
      if (/#[0-9a-fA-F]{3,8}\b/.test(line)) {
        violations.push(`${rel}:${index + 1}: ${line.trim()}`);
      }
    });
  }

  assert.deepEqual(violations, []);
});

test("DES-04 & DES-05: CSS modules enforce minimum 12px (0.75rem) typography and standard font weights", async () => {
  const files = (await walk(srcRoot)).filter((file) => file.endsWith(".module.css"));
  const fontViolations: string[] = [];
  const weightViolations: string[] = [];

  for (const file of files) {
    const rel = path.relative(srcRoot, file).replaceAll("\\", "/");
    const content = await readFile(file, "utf8");
    const lines = content.split(/\r?\n/);
    lines.forEach((line, index) => {
      const sizeMatch = line.match(/font-size\s*:\s*([0-9]*\.?[0-9]+)(px|rem)\b/);
      if (sizeMatch) {
        const value = Number.parseFloat(sizeMatch[1]);
        const unit = sizeMatch[2];
        if ((unit === "px" && value < 12) || (unit === "rem" && value < 0.75)) {
          fontViolations.push(`${rel}:${index + 1}: ${line.trim()}`);
        }
      }

      const weightMatch = line.match(/font-weight\s*:\s*([0-9]+)\b/);
      if (weightMatch) {
        const weight = Number.parseInt(weightMatch[1], 10);
        if (![400, 500, 600, 700].includes(weight)) {
          weightViolations.push(`${rel}:${index + 1}: ${line.trim()}`);
        }
      }
    });
  }

  assert.deepEqual(fontViolations, []);
  assert.deepEqual(weightViolations, []);
});

test("DES-06 & DES-07: search box preserves visible focus and Header uses official WIZEN logo asset", async () => {
  const [panelCss, headerCss, headerTsx, lightCss] = await Promise.all([
    readSrc("pages/painel/homePanel.module.css"),
    readSrc("components/header.module.css"),
    readSrc("components/Header.tsx"),
    readSrc("design-system/tokens/light.css"),
  ]);
  assert.match(panelCss, /\.searchBox:focus-within\s*\{[^}]*box-shadow:\s*var\(--focus-ring\);/s);
  assert.match(panelCss, /@media\s*\(forced-colors:\s*active\)\s*\{[\s\S]*?\.searchBox:focus-within/);
  assert.doesNotMatch(headerCss, /brightness\(0\.18\)/);
  assert.doesNotMatch(lightCss, /brightness\(0\.18\)/);
  assert.match(headerTsx, /wizen-atendimento-logo-crop\.png/);
  assert.equal(existsSync(path.join(srcRoot, "assets/wizen-atendimento-logo-crop.png")), true);
});

test("DES-09 & UX-01: orphan files are removed and auth pages expose 429 countdown and 2FA resend UX", async () => {
  for (const orphan of [
    "pages/auth/TwoFactorPage.module.css",
    "assets/react.svg",
    "assets/vite.svg",
  ]) {
    assert.equal(existsSync(path.join(srcRoot, orphan)), false, `orphan still exists: ${orphan}`);
  }

  const [loginPage, twoFactorPage, authService] = await Promise.all([
    readSrc("pages/auth/LoginPage.tsx"),
    readSrc("pages/auth/TwoFactorPage.tsx"),
    readSrc("services/auth.service.ts"),
  ]);
  assert.doesNotMatch(loginPage, /console\.error\(/);
  assert.doesNotMatch(twoFactorPage, /console\.error\(/);
  assert.doesNotMatch(twoFactorPage, /\binitialCode\b/);
  assert.match(loginPage, /retryAfterSeconds/);
  assert.match(twoFactorPage, /resendTwoFactorCode/);
  assert.match(twoFactorPage, /Reenviar código/);
  assert.match(twoFactorPage, /maskedEmail/);
  assert.match(twoFactorPage, /remainingAttempts/);
  assert.match(authService, /export async function resendTwoFactorCode/);
});

test("UX-03: every .tsx component file in src/ stays at or below 400 lines", async () => {
  const tsxFiles = (await walk(srcRoot)).filter((file) => file.endsWith(".tsx"));
  const oversized: string[] = [];

  for (const file of tsxFiles) {
    const content = await readFile(file, "utf8");
    const lineCount = content.replace(/\r?\n$/, "").split(/\r?\n/).length;
    if (lineCount > 400) {
      oversized.push(`${path.relative(srcRoot, file).replaceAll("\\", "/")}: ${lineCount} lines`);
    }
  }

  assert.deepEqual(oversized, []);
});
