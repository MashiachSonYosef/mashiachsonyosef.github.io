# joins v247's pieces to the place card's own BDB entries (entries/t M5, entries/u M46) by the row-entries list of v246
import gzip,json,hashlib,glob,re,sys,html,unicodedata
from collections import Counter
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
R=S+'/s45/reader/data/place-answers-v1/page/entries/'
A=S+'/mo/moses-v247/v2/ledgers/all/legends-v1/bdb-abbreviations/'
V=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/'
sha=lambda t:hashlib.sha256(t.encode()).hexdigest()[:16]
NAMED={'amp':'&','lt':'<','gt':'>','quot':'"','apos':"'",'emsp':'\u2003','nbsp':'\u00a0'}
def printable(s):
    def f(m):
        r=m.group(1)
        if r[0]=='#': return chr(int(r[2:],16) if r[1]=='x' else int(r[1:]))
        return NAMED[r]
    return re.sub(r'\\?&(#x[0-9A-Fa-f]+|#[0-9]+|amp|lt|gt|quot|apos|emsp|nbsp);',f,s)
tidy=lambda s:re.sub(r'\s+',' ',printable(s)).strip()
ab={}
for l in gzip.open(A+'bdb-abbreviations-in-the-rows-v1.jsonl.gz'):
    r=json.loads(l); ab[(r[0],r[1],r[2],r[3])]=r
need={(k[0]) for k in ab}
ent={}  # row -> entries
for l in open(V+'lists/row-entries-v1.4/row-entries-v1.4.jsonl',encoding='utf8'):
    o=json.loads(l)
    for r in o['rows']:
        if r[1] in('M5','M46'): ent[(o['k'],r[0],r[1],r[2])]=r[4]
print('rows with entries',len(ent),'rows of v247',len(ab), 'v247 rows missing in row-entries', sum(1 for k in ab if k not in ent))
json.dump([[list(k),v] for k,v in ent.items()],open(S+'/v45/plan/legends-draft/bdb-row-entries.tmp.json','w'),ensure_ascii=False)
print(Counter(len(v) for v in ent.values())); print(list(ent.items())[:4])
text={}
for f in sorted(glob.glob(V+'store/route-store/shards/*.bin')):
    d=json.loads(gzip.decompress(open(f,'rb').read()))
    for k,rows in d.items():
        for r in rows:
            if r[3] in('M5','M46'): text[(k,r[0],r[3],sha(r[1]))]=r[1]
print('texts',len(text), 'met', sum(1 for k in ab if k in text))
json.dump([[list(k),v] for k,v in text.items()],open(S+'/v45/plan/legends-draft/bdb-row-texts.tmp.json','w'),ensure_ascii=False)
