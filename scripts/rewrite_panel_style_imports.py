"""Reescreve imports de estilos do painel conforme o mapa de ownership produzido pelo utilitário de divisão de CSS.

Efeitos observáveis: leitura/escrita de arquivos."""

from pathlib import Path
import os,re,sys
sys.path.insert(0,str(Path(__file__).resolve().parent))
from split_panel_css import PANEL,WIDGETS,COMPONENT_DOMAIN,MODULE_FILE,class_owners

owner=class_owners()

def rel_import(from_file:Path,to_file:Path)->str:
    rel=os.path.relpath(to_file,from_file.parent).replace(os.sep,'/')
    return rel if rel.startswith('.') else './'+rel

for rel,domain in COMPONENT_DOMAIN.items():
    p=PANEL/rel
    text=p.read_text(encoding='utf-8')
    old_import=re.search(r'^import styles from ["\']([^"\']*widgets\.module\.css)["\'];$',text,re.M)
    if not old_import:
        # Some components may not use CSS at all; all mapped files currently do.
        continue
    classes=set(re.findall(r'\bstyles\.([A-Za-z_][A-Za-z0-9_]*)',text))
    owners={owner.get(c) for c in classes}
    if None in owners:
        raise RuntimeError(f'{rel}: unmapped classes {sorted(c for c in classes if c not in owner)}')
    allowed={domain,'shared'} | ({'owner'} if rel=='widgets/AtendimentoTable.tsx' else set())
    if not owners <= allowed:
        raise RuntimeError(f'{rel}: unexpected class owners {owners-allowed}')

    own_file=(PANEL/'homePanel.module.css') if domain=='shell' else (WIDGETS/MODULE_FILE[domain])
    imports=[f'import styles from "{rel_import(p,own_file)}";']
    if 'shared' in owners and domain!='shared':
        imports.append(f'import sharedStyles from "{rel_import(p,WIDGETS/MODULE_FILE["shared"])}";')
    if 'owner' in owners and domain!='owner':
        imports.append(f'import ownerStyles from "{rel_import(p,WIDGETS/MODULE_FILE["owner"])}";')
    text=text[:old_import.start()]+'\n'.join(imports)+text[old_import.end():]

    for cls in sorted(classes,key=len,reverse=True):
        o=owner[cls]
        if o==domain or (domain=='shared' and o=='shared'):
            target='styles'
        elif o=='shared': target='sharedStyles'
        elif o=='owner': target='ownerStyles'
        else: raise RuntimeError(f'{rel}: no identifier for {cls}/{o}')
        text=re.sub(rf'\bstyles\.{re.escape(cls)}\b',f'{target}.{cls}',text)
    p.write_text(text,encoding='utf-8')

hp=PANEL/'homePanel.tsx'
text=hp.read_text(encoding='utf-8')
text=text.replace('import widgetStyles from "./widgets/widgets.module.css";','import widgetStyles from "./widgets/shared.module.css";')
hp.write_text(text,encoding='utf-8')
