import json
x=json.load(open('tmp/pdfs/book-strategies.json',encoding='utf8'))
print('titles short',[(i['number'],i['name']) for i in x if len(i['name'].split())<2])
print('empty fields',[(i['number'],k) for i in x for k in ('name','tag','idea','whenToUse','commonMistake') if not i[k]])
print('tip counts', {n:sum(len(i['proTip'])==n for i in x) for n in range(5)})
print('titles containing replacement chars',[(i['number'],i['name']) for i in x if '�' in i['name']])
