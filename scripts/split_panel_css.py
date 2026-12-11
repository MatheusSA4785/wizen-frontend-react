"""Analisa e separa regras do antigo módulo agregado de widgets em módulos CSS por domínio segundo um mapa explícito de ownership.

Efeitos observáveis: leitura/escrita de arquivos."""

from __future__ import annotations
from pathlib import Path
import collections, re
import tinycss2

ROOT=Path(__file__).resolve().parents[1]
PANEL=ROOT/'src/pages/painel'
WIDGETS=PANEL/'widgets'
SOURCE=WIDGETS/'widgets.module.css'

COMPONENT_DOMAIN={
 'widgets/Sidebar.tsx':'shell','widgets/Topbar.tsx':'shell','widgets/PanelTabs.tsx':'shell',
 'widgets/PageHeader.tsx':'shared',
 'widgets/ReportsPanel.tsx':'reports',
 'widgets/AccountPanel.tsx':'account','widgets/PrivacyPanel.tsx':'account','widgets/RulesPanel.tsx':'account','widgets/SummaryPanel.tsx':'account','widgets/NewAtendimentoPanel.tsx':'account','widgets/LoadingPanel.tsx':'account',
 'widgets/TicketPanel.tsx':'ticket','widgets/ClientOverview.tsx':'ticket','widgets/AtendimentoStages.tsx':'ticket','widgets/AtendimentoTable.tsx':'ticket','widgets/ticket/TicketControls.tsx':'ticket','widgets/ticket/TicketTimeline.tsx':'ticket','widgets/ticket/TicketOverview.tsx':'ticket',
 'widgets/AttachmentsPanel.tsx':'attachments','widgets/FinancialCard.tsx':'financial','widgets/GuaranteeCard.tsx':'guarantees','widgets/GarantiasPanel.tsx':'guarantees','widgets/PeopleManagementPanel.tsx':'people','widgets/people/PeopleFilters.tsx':'people','widgets/OwnerIdentity.tsx':'owner','widgets/TechnicalFlowCards.tsx':'technical',
}
MODULE_FILE={
 'shared':'shared.module.css','ticket':'ticket.module.css','attachments':'attachments.module.css','financial':'financial.module.css',
 'guarantees':'guarantees.module.css','people':'peopleManagement.module.css','owner':'ownerIdentity.module.css','technical':'technicalFlow.module.css',
 'reports':'reports.module.css','account':'accountPrivacy.module.css','shell':'../homePanel.module.css',
}
CLASS_RE=re.compile(r'(?<![\w-])\.([A-Za-z_][A-Za-z0-9_-]*)')
REF_RE=re.compile(r'\bstyles\.([A-Za-z_][A-Za-z0-9_]*)')


def split_commas(text:str)->list[str]:
    parts=[]; cur=[]; par=br=0; quote=None; esc=False
    for ch in text:
        if esc: cur.append(ch); esc=False; continue
        if ch=='\\': cur.append(ch); esc=True; continue
        if quote:
            cur.append(ch)
            if ch==quote: quote=None
            continue
        if ch in ('"',"'"): quote=ch; cur.append(ch); continue
        if ch=='(': par+=1
        elif ch==')': par=max(0,par-1)
        elif ch=='[': br+=1
        elif ch==']': br=max(0,br-1)
        if ch==',' and par==0 and br==0:
            parts.append(''.join(cur).strip()); cur=[]
        else: cur.append(ch)
    if cur: parts.append(''.join(cur).strip())
    return [p for p in parts if p]


def class_owners():
    usage=collections.defaultdict(set)
    explicit={}
    for rel,domain in COMPONENT_DOMAIN.items():
        txt=(PANEL/rel).read_text(encoding='utf-8')
        for cls in re.findall(r'\bstyles\.([A-Za-z_][A-Za-z0-9_]*)',txt):
            usage[cls].add(domain)
        for cls in re.findall(r'\bsharedStyles\.([A-Za-z_][A-Za-z0-9_]*)',txt):
            explicit[cls]='shared'
        for cls in re.findall(r'\bownerStyles\.([A-Za-z_][A-Za-z0-9_]*)',txt):
            explicit[cls]='owner'
    hp=(PANEL/'homePanel.tsx').read_text(encoding='utf-8')
    for cls in re.findall(r'\bwidgetStyles\.([A-Za-z_][A-Za-z0-9_]*)',hp):
        explicit[cls]='shared'
    owner={cls:(next(iter(ds)) if len(ds)==1 else 'shared') for cls,ds in usage.items()}
    owner.update(explicit)
    for c in ['sidebar','sidebarOpen','brand','rolePill','navList','navButton','navButtonActive','navIcon','navLabel','sidebarFooter','topbar','menuButton','searchBox','topActions','refreshButton','logoutButton','userArea','avatar','userInfo','mobileTabs','tabActive','topbarTitle']:
        owner[c]='shell'
    for c in ['eyebrow','modulePanel','moduleStack','domainCard','domainHeader','actionForm','actionRow','primaryButton','dangerButton','errorBox','emptyState','loadingLine','statusBadge','gravityBadge','pendingBadge','environmentBadge','detailGrid','sectionTitle','controlHint','dataCardHeader','inlineNotice','muted','mutedHint']:
        if c in owner or c in {'muted','mutedHint'}: owner[c]='shared'
    owner['ownerTableCell']='owner'
    # Explicit hooks introduced by the modular refactor.
    owner['managementFullRow']='people'
    owner['detailHeroStatusBadge']='ticket'
    return owner


def norm_media(pre:str)->str:
    pre=re.sub(r'\s+',' ',pre.strip())
    replacements={
        '(max-width: 1279px)':'(max-width: 1199px)',
        '(max-width: 1180px)':'(max-width: 1199px)',
        '(max-width: 920px)':'(max-width: 899px)',
        '(max-width: 900px)':'(max-width: 899px)',
        '(max-width: 600px)':'(max-width: 599px)',
    }
    return replacements.get(pre,pre)


def serialize_decls(content)->str:
    decls=tinycss2.parse_declaration_list(content, skip_comments=True, skip_whitespace=True)
    lines=[]
    for d in decls:
        if d.type!='declaration': continue
        value=tinycss2.serialize(d.value).strip()
        # Panel modules must not use !important as a patching mechanism.
        lines.append(f'  {d.name}: {value};')
    return '\n'.join(lines)


def routed_selector(selector:str, owner:dict[str,str]):
    classes=CLASS_RE.findall(selector)
    if not classes: return None,None
    unknown=[c for c in classes if c not in owner]
    if unknown: return None,None
    domains={owner[c] for c in classes}
    if len(domains)==1: return next(iter(domains)),selector
    # Cross-module relationships become explicit local hooks.
    if set(classes)=={'managementList','emptyState'} or set(classes)=={'managementList','loadingLine'}:
        return 'people','.managementFullRow'
    if set(classes)=={'detailHero','statusBadge'}:
        return 'ticket','.detailHeroStatusBadge'
    raise RuntimeError(f'Cross-module selector requires manual rewrite: {selector} -> {[(c,owner[c]) for c in classes]}')


def prune_overridden(entries):
    # Remove an earlier declaration only when the exact same selector in the
    # exact same context defines that exact property later. This preserves
    # source ordering/cascade while removing pure patch redundancy.
    seen=collections.defaultdict(set)
    out=[None]*len(entries)
    for i in range(len(entries)-1,-1,-1):
        e=entries[i]
        if e['kind']!='rule': out[i]=e; continue
        key=(e['context'],e['selector'])
        decl_lines=e['decls'].splitlines()
        kept=[]
        for line in reversed(decl_lines):
            m=re.match(r'\s*([A-Za-z_-][A-Za-z0-9_-]*)\s*:',line)
            if not m: kept.append(line); continue
            prop=m.group(1)
            if prop in seen[key]: continue
            seen[key].add(prop); kept.append(line)
        kept=list(reversed(kept))
        if kept:
            ne=dict(e); ne['decls']='\n'.join(kept); out[i]=ne
    return [e for e in out if e is not None]


def collect():
    owner=class_owners(); css=SOURCE.read_text(encoding='utf-8')
    rules=tinycss2.parse_stylesheet(css, skip_comments=True, skip_whitespace=True)
    entries=collections.defaultdict(list); order=0
    keyframes={}
    def add(domain,selector,decls,context='root'):
        nonlocal order
        entries[domain].append({'kind':'rule','selector':selector,'decls':decls,'context':context,'order':order}); order+=1
    def walk(items,context='root'):
        nonlocal order
        for r in items:
            if r.type=='qualified-rule':
                decls=serialize_decls(r.content)
                if not decls: continue
                for selector in split_commas(tinycss2.serialize(r.prelude).strip()):
                    domain,rewritten=routed_selector(selector,owner)
                    if domain: add(domain,rewritten,decls,context)
            elif r.type=='at-rule' and r.content is not None:
                if r.lower_at_keyword=='media':
                    pre=norm_media(tinycss2.serialize(r.prelude).strip())
                    walk(tinycss2.parse_rule_list(r.content,skip_comments=True,skip_whitespace=True),f'@media {pre}')
                elif r.lower_at_keyword=='keyframes':
                    name=tinycss2.serialize(r.prelude).strip()
                    keyframes[name]=tinycss2.serialize([r]).strip()
    walk(rules)
    # only keyframes referenced by retained declarations
    all_text='\n'.join(e['decls'] for es in entries.values() for e in es)
    if 'shimmer' in all_text and 'shimmer' in keyframes:
        entries['ticket'].append({'kind':'raw','text':keyframes['shimmer'],'context':'root','order':10**9+1})
    if 'spin' in all_text and 'spin' in keyframes:
        entries['account'].append({'kind':'raw','text':keyframes['spin'],'context':'root','order':10**9+2})
    return owner,{k:prune_overridden(v) for k,v in entries.items()}


def render(domain,entries):
    # Rejoin selectors that were split from one original grouped rule and are
    # still adjacent in this module. This avoids declaration duplication while
    # preserving the module-local cascade order.
    ordered=sorted(entries,key=lambda x:x['order'])
    grouped=[]
    for e in ordered:
        if (grouped and e.get('kind')=='rule' and grouped[-1].get('kind')=='rule'
                and e.get('context')==grouped[-1].get('context')
                and e.get('decls')==grouped[-1].get('decls')):
            grouped[-1]=dict(grouped[-1])
            grouped[-1]['selector']=grouped[-1]['selector']+', '+e['selector']
        else:
            grouped.append(e)
    entries=grouped
    title={
      'shared':'Shared panel primitives','ticket':'Tickets, queue and ticket detail','attachments':'Attachments','financial':'Financial and budgets',
      'guarantees':'Warranties and coverage','people':'People management','owner':'Explicit owner identity','technical':'Technical flow',
      'reports':'Reports and charts','account':'Account, privacy and general account panels','shell':'Panel shell and navigation',
    }[domain]
    out=[f'/* WIZEN - {title}.', '   Generated from the approved modular refactor; each selector belongs to this responsibility only. */','']
    current_context='root'; opened=False
    for e in entries:
        if e['kind']=='raw':
            if opened: out.append('}'); out.append(''); opened=False; current_context='root'
            out.append(e['text']); out.append(''); continue
        ctx=e['context']
        if ctx!=current_context:
            if opened: out.append('}'); out.append(''); opened=False
            current_context=ctx
            if ctx!='root': out.append(ctx+' {'); opened=True
        indent='  ' if opened else ''
        decls='\n'.join(indent+line if line else line for line in e['decls'].splitlines())
        out.append(f'{indent}{e["selector"]} {{')
        out.append(decls)
        out.append(f'{indent}}}')
        out.append('')
    if opened: out.append('}')
    return '\n'.join(out).rstrip()+'\n'


def write_modules():
    owner,entries=collect()
    # Shell is appended after base layout rules; other domains become focused modules.
    shell=render('shell',entries['shell'])
    hp=PANEL/'homePanel.module.css'
    base=hp.read_text(encoding='utf-8')
    marker='/* WIZEN - Panel shell and navigation.'
    if marker in base: base=base.split(marker)[0].rstrip()+'\n\n'
    hp.write_text(base+shell,encoding='utf-8')
    for domain,file in MODULE_FILE.items():
        if domain=='shell': continue
        (WIDGETS/file).write_text(render(domain,entries.get(domain,[])),encoding='utf-8')
    return owner

if __name__=='__main__':
    owner=write_modules()
    counts=collections.Counter(owner.values())
    print('class ownership:',dict(sorted(counts.items())))
