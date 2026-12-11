"""Audita referências de CSS Modules, tokens, cores literais, variáveis e consistência do design system, com parser opcional tinycss2.

Efeitos observáveis: processamento de arquivos/FormData, leitura/escrita de arquivos."""

from __future__ import annotations
from pathlib import Path
import argparse, collections, json, re

try:
    import tinycss2
except ModuleNotFoundError:  # Optional: audit must run with Python stdlib only.
    tinycss2 = None

CLASS_REF_RE = re.compile(r'\b([A-Za-z_$][\w$]*)\.([A-Za-z_][A-Za-z0-9_]*)')
IMPORT_RE = re.compile(r'import\s+([A-Za-z_$][\w$]*)\s+from\s+["\']([^"\']+\.module\.css)["\']')
VAR_DEF_RE = re.compile(r'(--[A-Za-z0-9_-]+)\s*:')
VAR_USE_RE = re.compile(r'var\(\s*(--[A-Za-z0-9_-]+)')
CLASS_IN_SELECTOR_RE = re.compile(r'\.([A-Za-z_][A-Za-z0-9_-]*)')
BRACKET_CLASS_REF_RE = re.compile(r'\b([A-Za-z_$][\w$]*)\[\s*[\"\']([A-Za-z_][A-Za-z0-9_-]*)[\"\']\s*\]')
COLOR_LITERAL_RE = re.compile(r'(?i)(?<![A-Za-z0-9_-])(?:#[0-9a-f]{3,4}(?:[0-9a-f]{2}){0,2}|rgba?\([^)]*\)|hsla?\([^)]*\)|oklch\([^)]*\)|oklab\([^)]*\))')
SEVERITY_DEF_RE = re.compile(r'(--severity-[1-5]-(?:accent|fg|bg|border))\s*:\s*([^;]+);', re.I)
THEME_SELECTOR_RE = re.compile(r'(?:\[data-theme\s*=|prefers-color-scheme)', re.I)


def split_top_level_commas(text: str) -> list[str]:
    parts=[]; cur=[]; par=br=0; quote=None; esc=False
    for ch in text:
        if esc:
            cur.append(ch); esc=False; continue
        if ch=='\\':
            cur.append(ch); esc=True; continue
        if quote:
            cur.append(ch)
            if ch==quote: quote=None
            continue
        if ch in ('"', "'"):
            quote=ch; cur.append(ch); continue
        if ch=='(': par+=1
        elif ch==')': par=max(0,par-1)
        elif ch=='[': br+=1
        elif ch==']': br=max(0,br-1)
        if ch==',' and par==0 and br==0:
            parts.append(''.join(cur).strip()); cur=[]
        else: cur.append(ch)
    if cur: parts.append(''.join(cur).strip())
    return [p for p in parts if p]



def _strip_css_comments(text: str) -> str:
    """Remove CSS comments while preserving line numbers and character offsets."""
    return re.sub(
        r'/\*.*?\*/',
        lambda match: ''.join('\n' if ch == '\n' else ' ' for ch in match.group(0)),
        text,
        flags=re.S,
    )


def _find_matching_brace(text: str, opening: int) -> int | None:
    depth = 1
    quote = None
    escaped = False
    paren = 0
    bracket = 0
    i = opening + 1
    while i < len(text):
        ch = text[i]
        if escaped:
            escaped = False
            i += 1
            continue
        if ch == '\\':
            escaped = True
            i += 1
            continue
        if quote:
            if ch == quote:
                quote = None
            i += 1
            continue
        if ch in ('"', "'"):
            quote = ch
            i += 1
            continue
        if ch == '(':
            paren += 1
        elif ch == ')':
            paren = max(0, paren - 1)
        elif ch == '[':
            bracket += 1
        elif ch == ']':
            bracket = max(0, bracket - 1)
        elif paren == 0 and bracket == 0:
            if ch == '{':
                depth += 1
            elif ch == '}':
                depth -= 1
                if depth == 0:
                    return i
        i += 1
    return None


def _stdlib_css_rules(text: str):
    """Yield lightweight CSS rules without requiring third-party Python packages."""
    text = _strip_css_comments(text)
    i = 0
    length = len(text)
    while i < length:
        while i < length and (text[i].isspace() or text[i] == ';'):
            i += 1
        if i >= length:
            break
        start = i
        quote = None
        escaped = False
        paren = 0
        bracket = 0
        while i < length:
            ch = text[i]
            if escaped:
                escaped = False
                i += 1
                continue
            if ch == '\\':
                escaped = True
                i += 1
                continue
            if quote:
                if ch == quote:
                    quote = None
                i += 1
                continue
            if ch in ('"', "'"):
                quote = ch
                i += 1
                continue
            if ch == '(':
                paren += 1
            elif ch == ')':
                paren = max(0, paren - 1)
            elif ch == '[':
                bracket += 1
            elif ch == ']':
                bracket = max(0, bracket - 1)
            elif paren == 0 and bracket == 0 and ch == ';':
                # Declaration or body-less at-rule. Neither contributes selectors.
                i += 1
                break
            elif paren == 0 and bracket == 0 and ch == '{':
                prelude = text[start:i].strip()
                closing = _find_matching_brace(text, i)
                line = text.count('\n', 0, start) + 1
                if closing is None:
                    yield {
                        'type': 'error',
                        'line': line,
                        'message': f'unclosed block after {prelude[:80]!r}',
                    }
                    return
                body = text[i + 1:closing]
                if prelude.startswith('@'):
                    match = re.match(r'@([A-Za-z0-9_-]+)\s*(.*)', prelude, flags=re.S)
                    keyword = match.group(1).lower() if match else ''
                    at_prelude = match.group(2).strip() if match else ''
                    yield {
                        'type': 'at-rule',
                        'line': line,
                        'keyword': keyword,
                        'prelude': at_prelude,
                        'body': body,
                    }
                elif prelude:
                    yield {
                        'type': 'qualified-rule',
                        'line': line,
                        'prelude': prelude,
                        'body': body,
                    }
                i = closing + 1
                break
            i += 1
        else:
            break


def _stdlib_rule_metrics(text: str):
    selector_counts = collections.Counter()
    selector_lines = collections.defaultdict(list)
    media = []
    syntax_errors = []

    def walk(source: str, context: str = 'root'):
        for rule in _stdlib_css_rules(source):
            if rule['type'] == 'error':
                syntax_errors.append({'line': rule['line'], 'message': rule['message']})
            elif rule['type'] == 'qualified-rule':
                selector = rule['prelude'].strip()
                for part in split_top_level_commas(selector):
                    key = (context, re.sub(r'\s+', ' ', part))
                    selector_counts[key] += 1
                    selector_lines[key].append(rule['line'])
            elif rule['type'] == 'at-rule':
                pre = rule['prelude']
                ctx = f"@{rule['keyword']} {pre}".strip()
                if rule['keyword'] == 'media':
                    media.append(pre)
                walk(rule['body'], ctx)

    walk(text)
    dup = {
        f'{ctx} :: {sel}': {'count': count, 'lines': selector_lines[(ctx, sel)]}
        for (ctx, sel), count in selector_counts.items()
        if count > 1
    }
    return {'media': media, 'duplicate_selectors': dup, 'syntax_errors': syntax_errors}


def _stdlib_defined_classes(text: str) -> set[str]:
    classes = set()

    def walk(source: str):
        for rule in _stdlib_css_rules(source):
            if rule['type'] == 'qualified-rule':
                classes.update(CLASS_IN_SELECTOR_RE.findall(rule['prelude']))
            elif rule['type'] == 'at-rule':
                walk(rule['body'])

    walk(text)
    return classes


def _stdlib_theme_literal_occurrences(path: Path, src: Path, text: str):
    rel = str(path.relative_to(src))
    out = []

    def walk(source: str, context: str = ''):
        for rule in _stdlib_css_rules(source):
            if rule['type'] == 'qualified-rule':
                selector = rule['prelude'].strip()
                if THEME_SELECTOR_RE.search(selector) or THEME_SELECTOR_RE.search(context):
                    for match in COLOR_LITERAL_RE.finditer(rule['body']):
                        out.append({
                            'file': rel,
                            'line': rule['line'],
                            'selector': selector,
                            'value': match.group(0).lower(),
                        })
            elif rule['type'] == 'at-rule':
                nested = f"{context} @{rule['keyword']} {rule['prelude']}".strip()
                walk(rule['body'], nested)

    walk(text)
    return out


def css_rule_metrics(text: str):
    if tinycss2 is None:
        return _stdlib_rule_metrics(text)
    rules=tinycss2.parse_stylesheet(text, skip_comments=True, skip_whitespace=True)
    selector_counts=collections.Counter()
    selector_lines=collections.defaultdict(list)
    media=[]
    syntax_errors=[]
    def walk(items, context='root'):
        for r in items:
            if r.type=='error':
                syntax_errors.append({'line':r.source_line,'message':r.message})
            elif r.type=='qualified-rule':
                selector=tinycss2.serialize(r.prelude).strip()
                for part in split_top_level_commas(selector):
                    key=(context, re.sub(r'\s+',' ',part))
                    selector_counts[key]+=1
                    selector_lines[key].append(r.source_line)
                decls=tinycss2.parse_declaration_list(r.content, skip_comments=True, skip_whitespace=True)
                for d in decls:
                    if d.type=='error': syntax_errors.append({'line':d.source_line,'message':d.message})
            elif r.type=='at-rule' and r.content is not None:
                pre=tinycss2.serialize(r.prelude).strip()
                ctx=f'@{r.lower_at_keyword} {pre}'
                if r.lower_at_keyword=='media': media.append(pre)
                try:
                    walk(tinycss2.parse_rule_list(r.content, skip_comments=True, skip_whitespace=True), ctx)
                except Exception:
                    pass
    walk(rules)
    dup={f'{ctx} :: {sel}': {'count':c,'lines':selector_lines[(ctx,sel)]} for (ctx,sel),c in selector_counts.items() if c>1}
    return {'media':media,'duplicate_selectors':dup,'syntax_errors':syntax_errors}



def css_defined_classes(text: str) -> set[str]:
    if tinycss2 is None:
        return _stdlib_defined_classes(text)
    classes=set()
    rules=tinycss2.parse_stylesheet(text, skip_comments=True, skip_whitespace=True)
    def walk(items):
        for rule in items:
            if rule.type=='qualified-rule':
                selector=tinycss2.serialize(rule.prelude).strip()
                classes.update(CLASS_IN_SELECTOR_RE.findall(selector))
            elif rule.type=='at-rule' and rule.content is not None:
                try:
                    walk(tinycss2.parse_rule_list(rule.content, skip_comments=True, skip_whitespace=True))
                except Exception:
                    pass
    walk(rules)
    return classes

def collect_css_module_refs(src: Path):
    missing=[]; refs=[]; referenced_by_css=collections.defaultdict(set)
    for p in src.rglob('*'):
        if p.suffix not in {'.ts','.tsx'} or p.name.endswith(('.test.ts','.test.tsx','.spec.ts','.spec.tsx')): continue
        txt=p.read_text(encoding='utf-8',errors='replace')
        imports={name:path for name,path in IMPORT_RE.findall(txt)}
        for ident, rel in imports.items():
            css_path=(p.parent/rel).resolve()
            if not css_path.exists():
                missing.append({'source':str(p.relative_to(src)),'identifier':ident,'css':rel,'reason':'missing module'})
                continue
            css=css_path.read_text(encoding='utf-8',errors='replace')
            classes=css_defined_classes(css)
            found=set()
            for m in re.finditer(rf'\b{re.escape(ident)}\.([A-Za-z_][A-Za-z0-9_]*)',txt):
                found.add(m.group(1))
            for owner, cls in BRACKET_CLASS_REF_RE.findall(txt):
                if owner == ident:
                    found.add(cls)
            for cls in found:
                refs.append((p,ident,css_path,cls)); referenced_by_css[css_path].add(cls)
                if cls not in classes:
                    missing.append({'source':str(p.relative_to(src)),'identifier':ident,'css':str(css_path.relative_to(src)),'class':cls,'reason':'class not found'})
    return refs,missing,referenced_by_css


def literal_color_occurrences(path: Path, src: Path, text: str):
    rel=str(path.relative_to(src))
    out=[]
    for line_no,line in enumerate(text.splitlines(), start=1):
        # Heuristic report only: token declarations are intentionally literal and
        # are therefore excluded from runtime-component findings.
        for match in COLOR_LITERAL_RE.finditer(line):
            out.append({'file':rel,'line':line_no,'value':match.group(0).lower(),'text':line.strip()[:220]})
    return out


def theme_literal_occurrences(path: Path, src: Path, text: str):
    if tinycss2 is None:
        return _stdlib_theme_literal_occurrences(path, src, text)
    rel=str(path.relative_to(src)); out=[]
    rules=tinycss2.parse_stylesheet(text, skip_comments=True, skip_whitespace=True)
    def walk(items, context=''):
        for rule in items:
            if rule.type=='qualified-rule':
                selector=tinycss2.serialize(rule.prelude).strip()
                if THEME_SELECTOR_RE.search(selector) or THEME_SELECTOR_RE.search(context):
                    body=tinycss2.serialize(rule.content)
                    for match in COLOR_LITERAL_RE.finditer(body):
                        out.append({'file':rel,'line':rule.source_line,'selector':selector,'value':match.group(0).lower()})
            elif rule.type=='at-rule' and rule.content is not None:
                pre=tinycss2.serialize(rule.prelude).strip()
                nested=f'{context} @{rule.lower_at_keyword} {pre}'.strip()
                try:
                    walk(tinycss2.parse_rule_list(rule.content, skip_comments=True, skip_whitespace=True), nested)
                except Exception:
                    pass
    walk(rules)
    return out


def audit(root: Path):
    root=root.resolve()
    src=(root/'src').resolve()
    css_files=sorted(src.rglob('*.css'))
    definitions=collections.defaultdict(set); uses=collections.defaultdict(set)
    rows=[]; all_dups={}; all_errors={}; breakpoint_counter=collections.Counter()
    severity_literals=set()
    for p in css_files:
        if 'design-system/tokens' not in p.relative_to(src).as_posix():
            continue
        text=p.read_text(encoding='utf-8',errors='replace')
        for _,value in SEVERITY_DEF_RE.findall(text):
            severity_literals.update(m.group(0).lower() for m in COLOR_LITERAL_RE.finditer(value))

    hardcoded=[]; severity_occurrences=[]; theme_literals=[]
    for p in css_files:
        text=p.read_text(encoding='utf-8',errors='replace')
        rel=str(p.relative_to(src))
        for v in VAR_DEF_RE.findall(text): definitions[v].add(rel)
        for v in VAR_USE_RE.findall(text): uses[v].add(rel)
        metrics=css_rule_metrics(text)
        for q in metrics['media']: breakpoint_counter[q]+=1
        if metrics['duplicate_selectors']: all_dups[rel]=metrics['duplicate_selectors']
        if metrics['syntax_errors']: all_errors[rel]=metrics['syntax_errors']
        rows.append({
            'file':rel,'lines':text.count('\n')+1,'bytes':len(text.encode()),
            'important':text.count('!important'),'media_count':len(metrics['media']),
            'media':sorted(set(metrics['media'])),'duplicates':len(metrics['duplicate_selectors']),
        })
        is_token_file='design-system/tokens' in p.relative_to(src).as_posix()
        if not is_token_file:
            occurrences=literal_color_occurrences(p,src,text)
            hardcoded.extend(occurrences)
            severity_occurrences.extend(item for item in occurrences if item['value'] in severity_literals)
            theme_literals.extend(theme_literal_occurrences(p,src,text))

    undefined={v:sorted(fs) for v,fs in uses.items() if v not in definitions}
    refs,missing,referenced_by_css=collect_css_module_refs(src)
    orphan=[]
    for p in css_files:
        if not p.name.endswith('.module.css'):
            continue
        classes=css_defined_classes(p.read_text(encoding='utf-8',errors='replace'))
        referenced=referenced_by_css.get(p.resolve(),set())
        for cls in sorted(classes-referenced):
            orphan.append({'file':str(p.relative_to(src)),'class':cls})
    large=[{'file':r['file'],'lines':r['lines']} for r in rows if r['lines']>600]
    return {
        'css_files':rows,
        'totals':{
            'files':len(rows),'lines':sum(r['lines'] for r in rows),'bytes':sum(r['bytes'] for r in rows),
            'important':sum(r['important'] for r in rows),'duplicate_selector_contexts':sum(r['duplicates'] for r in rows),
            'css_module_refs':len(refs),'missing_css_module_refs':len(missing),
            'hardcoded_runtime_colors':len(hardcoded),'severity_literal_occurrences':len(severity_occurrences),
            'orphan_css_module_classes':len(orphan),'theme_literal_occurrences':len(theme_literals),
            'large_css_files':len(large),
        },
        'undefined_custom_properties':undefined,
        'breakpoints':dict(sorted(breakpoint_counter.items())),
        'duplicates':all_dups,'syntax_errors':all_errors,'missing_css_module_refs':missing,
        'hardcoded_runtime_colors':hardcoded,
        'severity_literal_occurrences':severity_occurrences,
        'orphan_css_module_classes':orphan,
        'theme_literal_occurrences':theme_literals,
        'large_css_files':large,
    }


def render_md(data):
    out=['# CSS Audit Raw Metrics','', '## Totals','']
    for k,v in data['totals'].items(): out.append(f'- **{k}:** {v}')
    out += ['', '## Files','', '| File | Lines | !important | Media | Duplicate selector contexts |','|---|---:|---:|---:|---:|']
    for r in data['css_files']:
        out.append(f"| `{r['file']}` | {r['lines']} | {r['important']} | {r['media_count']} | {r['duplicates']} |")
    out += ['', '## Breakpoints / media conditions','']
    for k,v in data['breakpoints'].items(): out.append(f'- `{k}`: {v} occurrence(s)')
    out += ['', '## Undefined custom properties','']
    if data['undefined_custom_properties']:
        for k,v in data['undefined_custom_properties'].items(): out.append(f'- `{k}`: {", ".join(v)}')
    else: out.append('- None detected.')
    out += ['', '## Missing CSS Module references','']
    if data['missing_css_module_refs']:
        for item in data['missing_css_module_refs']: out.append(f'- `{item}`')
    else: out.append('- None detected.')
    out += ['', '## Duplicate selectors in identical context','']
    if data['duplicates']:
        for file,items in data['duplicates'].items():
            out.append(f'### `{file}`')
            for sel,meta in items.items(): out.append(f"- `{sel}`: {meta['count']} definitions, lines {meta['lines']}")
    else: out.append('- None detected.')
    for key,title in [
        ('hardcoded_runtime_colors','Hardcoded runtime colors'),
        ('severity_literal_occurrences','Severity literal duplication'),
        ('orphan_css_module_classes','Potential orphan CSS Module classes'),
        ('theme_literal_occurrences','Theme-scoped literal colors'),
        ('large_css_files','Large CSS files (>600 lines)'),
    ]:
        out += ['', f'## {title}', '']
        items=data[key]
        if items:
            for item in items: out.append(f'- `{item}`')
        else: out.append('- None detected.')
    return '\n'.join(out)+'\n'

if __name__=='__main__':
    ap=argparse.ArgumentParser(); ap.add_argument('root',type=Path); ap.add_argument('--json',type=Path); ap.add_argument('--md',type=Path)
    args=ap.parse_args(); data=audit(args.root)
    if args.json: args.json.write_text(json.dumps(data,indent=2,ensure_ascii=False),encoding='utf-8')
    if args.md: args.md.write_text(render_md(data),encoding='utf-8')
    print(json.dumps(data['totals'],ensure_ascii=False))
