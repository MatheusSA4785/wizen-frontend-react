from __future__ import annotations

import argparse
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

IMPORT_RE = re.compile(r"(?:from\s+|import\s*\(\s*)[\"']([^\"']+)[\"']")
CONSOLE_LOG_RE = re.compile(r"\bconsole\.log\s*\(")
FETCH_RE = re.compile(r"\bfetch\s*\(")

TS_SUFFIXES = {".ts", ".tsx"}
PRODUCTION_EXCLUDES = (".test.ts", ".test.tsx", ".spec.ts", ".spec.tsx")


def is_production_source(path: Path) -> bool:
    return path.suffix in TS_SUFFIXES and not path.name.endswith(PRODUCTION_EXCLUDES)


def audit(root: Path) -> dict[str, object]:
    root = root.resolve()
    src = root / "src"
    critical: list[dict[str, object]] = []
    warnings: list[dict[str, object]] = []

    # Module resolution collisions: same directory + basename ignoring case, even
    # when one side is .ts and the other .tsx (Windows/Linux portability risk).
    basename_groups: dict[tuple[str, str], list[str]] = defaultdict(list)
    for path in src.rglob("*"):
        if path.suffix not in TS_SUFFIXES or path.name.endswith(".d.ts"):
            continue
        parent = str(path.parent.relative_to(src)).lower()
        basename_groups[(parent, path.stem.lower())].append(str(path.relative_to(src)))
    collisions = [sorted(paths) for paths in basename_groups.values() if len(paths) > 1]
    for paths in collisions:
        critical.append({"kind": "basename_collision", "files": paths})

    legacy_request = src / "res" / "ts" / "Request.ts"
    if legacy_request.exists():
        critical.append({
            "kind": "legacy_http_client",
            "file": str(legacy_request.relative_to(root)),
            "message": "Request.ts is retired; Requesitor.ts is the single raw transport owner and apiClient owns the WIZEN contract.",
        })

    production_console_logs: list[dict[str, object]] = []
    forbidden_imports: list[dict[str, object]] = []
    direct_fetches: list[dict[str, object]] = []

    for path in src.rglob("*"):
        if not is_production_source(path):
            continue
        rel = path.relative_to(root)
        text = path.read_text(encoding="utf-8", errors="replace")

        for line_no, line in enumerate(text.splitlines(), start=1):
            if CONSOLE_LOG_RE.search(line):
                item = {"file": str(rel), "line": line_no, "text": line.strip()[:180]}
                production_console_logs.append(item)
                critical.append({"kind": "console.log", **item})

        inside_design_system = "design-system" in path.relative_to(src).parts
        if not inside_design_system:
            for target in IMPORT_RE.findall(text):
                normalized = target.replace("\\", "/")
                reason = None
                if re.search(r"(?:^|/)ui(?:/|$)", normalized):
                    reason = "Application code must import the WIZEN Design System public barrel, not src/ui internals."
                elif "design-system/" in normalized:
                    reason = "Application code must not import Design System internal modules."
                if reason:
                    item = {"file": str(rel), "target": target, "reason": reason}
                    forbidden_imports.append(item)
                    critical.append({"kind": "forbidden_import", **item})

        if path.as_posix().endswith("src/services/Requesitor.ts"):
            continue
        if FETCH_RE.search(text):
            item = {"file": str(rel), "message": "Direct fetch must stay centralized in Requesitor.ts; apiClient owns WIZEN semantics, not raw transport."}
            direct_fetches.append(item)
            critical.append({"kind": "direct_fetch", **item})

        lines = text.count("\n") + 1
        if path.suffix == ".tsx" and lines > 400:
            warnings.append({"kind": "large_tsx", "file": str(rel), "lines": lines, "threshold": 400})

    for path in src.rglob("*.css"):
        lines = path.read_text(encoding="utf-8", errors="replace").count("\n") + 1
        if lines > 600:
            warnings.append({
                "kind": "large_css",
                "file": str(path.relative_to(root)),
                "lines": lines,
                "threshold": 600,
            })

    return {
        "critical": critical,
        "warnings": warnings,
        "summary": {
            "critical": len(critical),
            "warnings": len(warnings),
            "basename_collisions": len(collisions),
            "production_console_logs": len(production_console_logs),
            "forbidden_imports": len(forbidden_imports),
            "direct_fetches": len(direct_fetches),
            "legacy_request_present": legacy_request.exists(),
        },
    }


def render_text(data: dict[str, object]) -> str:
    summary = data["summary"]
    lines = ["WIZEN static architecture audit", json.dumps(summary, ensure_ascii=False)]
    critical = data["critical"]
    warnings = data["warnings"]
    if critical:
        lines.append("CRITICAL:")
        lines.extend(f"- {json.dumps(item, ensure_ascii=False)}" for item in critical)
    if warnings:
        lines.append("WARNINGS:")
        lines.extend(f"- {json.dumps(item, ensure_ascii=False)}" for item in warnings)
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description="Audit WIZEN TypeScript/CSS architecture boundaries.")
    parser.add_argument("root", nargs="?", default=".", type=Path)
    parser.add_argument("--json", type=Path)
    args = parser.parse_args()
    data = audit(args.root)
    if args.json:
        args.json.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(render_text(data))
    return 1 if data["critical"] else 0


if __name__ == "__main__":
    sys.exit(main())
