import pdfplumber
p = pdfplumber.open('public/book/100-Clash-Royale-Strategies.pdf').pages[11]
w=p.extract_words()
y=min(x['top'] for x in w if x['text'] in ('PRO','FINAL'))
print(y, repr(p.crop((40,y,390,610)).extract_text()))
