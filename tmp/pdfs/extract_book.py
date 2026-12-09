import json, re
import pdfplumber
pdf=pdfplumber.open('public/book/100-Clash-Royale-Strategies.pdf')
items=[]
for index,page in enumerate(pdf.pages):
    words=page.extract_words()
    text=page.extract_text() or ''
    match=re.search(r'^STRATEGY\s+(\d+)\s*$',text,re.M)
    if not match:
        continue
    num=int(match.group(1))
    if not 1 <= num <= 100:
        continue
    lines=[line.strip() for line in text.splitlines() if line.strip()]
    header_index=next(i for i,line in enumerate(lines) if re.fullmatch(r'STRATEGY\s+'+str(num),line))
    main_end=next(i for i,line in enumerate(lines[header_index+1:],header_index+1) if line.startswith('When to use') or line.startswith('When to use Common mistake'))
    pre=lines[header_index+1:main_end]
    tag_index=next(i for i,line in enumerate(pre) if line.endswith('.') or line.endswith('!'))
    title=' '.join(pre[:tag_index]).strip()
    tag=pre[tag_index].strip()
    idea=' '.join(pre[tag_index+1:]).strip()
    header_top=min(w['top'] for w in words if w['text']=='When')
    tip_word=[w for w in words if w['text'] in ('PRO','FINAL') and w['top']>header_top]
    tip_top=min(w['top'] for w in tip_word)
    left=page.crop((40,header_top-3,215,tip_top-2)).extract_text() or ''
    right=page.crop((216,header_top-3,392,tip_top-2)).extract_text() or ''
    when=' '.join(left.splitlines()[1:]).strip()
    mistake=' '.join(right.splitlines()[1:]).strip()
    tip_text=page.crop((40,tip_top-2,392,page.height-25)).extract_text() or ''
    tips=[]
    for line in tip_text.splitlines()[1:]:
        line=line.strip()
        if not line: continue
        if line.startswith(('�','•','●','▪','-')):
            tips.append(re.sub(r'^[^A-Za-z0-9]+','',line).strip())
        elif tips and not line.startswith('BONUS SECTION'):
            tips[-1]+=' '+line
    items.append({'number':num,'page':index+1,'name':title,'tag':tag,'idea':idea,'whenToUse':when,'commonMistake':mistake,'proTip':tips})
items.sort(key=lambda a:a['number'])
print('count',len(items),'missing',[x for x in range(1,101) if x not in {v['number'] for v in items}])
for n in (1,2,52,71,100): print(json.dumps(items[n-1],ensure_ascii=False,indent=2))
with open('tmp/pdfs/book-strategies.json','w',encoding='utf-8') as f: json.dump(items,f,ensure_ascii=False,indent=2)
