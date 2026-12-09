import json,re
from pathlib import Path
items=json.load(open('tmp/pdfs/book-strategies.json',encoding='utf-8'))
def category(name):
    n=name.lower()
    if 'bait' in n or 'wrong response' in n or 'surprise factor' in n or 'difficult decisions' in n: return 'Bait'
    if 'cycle' in n or 'rotation' in n: return 'Cycle'
    if any(w in n for w in ('attack','pressure','push','victory condition','weak point','weak side','threat')): return 'Beatdown'
    if any(w in n for w in ('control','trade','defen','elixir','matchup','tempo','pace','rhythm','endgame','placement','risk','resource','battlefield','information','opponent','opening','turning point')): return 'Control'
    return 'Principles'
def clean(s): return s.replace('�', "'").replace('’', "'").replace('‘', "'").strip()
lines=['import type { Strategy } from "@/lib/strategies";','','// Extracted from the 100 strategy pages in the community guide PDF.','export const BOOK_STRATEGIES: Strategy[] = [']
for item in items:
    cat=category(item['name'])
    obj={'number':item['number'],'name':clean(item['name']),'tag':clean(item['tag']),'category':cat,'badge':cat if cat!='Principles' else 'Principle','idea':clean(item['idea']),'whenToUse':clean(item['whenToUse']),'commonMistake':clean(item['commonMistake']),'proTip':[clean(s) for s in item['proTip']]}
    lines.append('  '+json.dumps(obj,ensure_ascii=False,indent=2).replace('\n','\n  ')+',')
lines.append('];')
Path('lib/book-strategies.ts').write_text('\n'.join(lines)+'\n',encoding='utf-8')
print('generated',len(items),'strategy entries; categories', {c:sum(category(x['name'])==c for x in items) for c in ('Cycle','Bait','Beatdown','Control','Principles')})
