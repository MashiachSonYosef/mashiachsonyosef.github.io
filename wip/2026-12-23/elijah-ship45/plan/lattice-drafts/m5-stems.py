# how many of the store's rows still have a known stem once v246 lands, and by which road a row's stems can follow
import json,gzip,glob,hashlib
from collections import Counter,defaultdict
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
h=lambda t: hashlib.sha256(t.encode()).hexdigest()[:16]
def store(d):
    out={}
    for f in glob.glob(d+'/shards/*'):
        for k,q in json.load(gzip.open(f)).items():
            for r in q: out[(k,r[3],r[0],r[1])]=r
    return out
stems={}; ext=0
for l in open(S+'/v42/stems/row-stems-v2.jsonl',encoding='utf8'):
    x=json.loads(l)
    if x['stems']: stems[(x['key'],x['m'],x['rank'],x['route'])]=x['stems']
n1=len(stems)
for l in open(S+'/v42/ext/row-stems-extension-v1.jsonl',encoding='utf8'):
    x=json.loads(l); s=x['stems']; b=x.get('branch')
    if b:
        v=b.get(b['name'].lower()) if b['name'].lower() in b else b.get(b['name'])
        if v: s=v['stems']
    if s: stems[(x['key'],x['m'],x['rank'],x['route'])]=s; ext+=1
print('ids with stems: file 2',n1,'extension',ext)
rec=json.load(open(S+'/s45/reader/data/row-strikes-v1.json'))['rounds']
def rnd(p):
    j=json.load(gzip.open(p)); return j['round']
r27=rnd(S+'/mo-earlier/moses-v236/v2/ledgers/all/whole-entries-v1/store/row-strikes-round-27-v1.json.gz'); r28=rnd(S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/row-strikes-round-28-v1.json.gz')
more=sorted(glob.glob(S+'/mo-earlier/**/row-strikes-round-2[56]*',recursive=True)); print('rounds 25/26 files',more)
def follow(st,rounds,fold):
    # st: id -> stems; retext followed, a fold (when asked) gives the stems to the row it folded into
    st=dict(st); c=Counter()
    for r in rounds:
        for x in r['rows']:
            if x['action']!='retext': continue
            a=(x['key'],x['m'],x['rank'],x['route'])
            if a not in st: continue
            if x.get('folded_into'):
                c['fold']+=1; continue
            if x.get('to_text'): st[(x['key'],x['m'],x['rank'],x['to_text'])]=st.pop(a); c['retext']+=1
    return st,c
old=store(S+'/s45/reader/data/route-store'); new=store(S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store')
a,c=follow(stems,rec,False); print('through the 24 rounds',c)
def cov(name,st,sto):
    b=Counter(); t=Counter()
    for i in sto:
        t[i[1]]+=1
        if i in st: b[i[1]]+=1
    print(name,'rows with a known stem',sum(b.values()),'of',len(sto),dict(b.most_common(12)))
    return b
o=cov('old store',a,old)
n0=cov('new store, record as the 24 rounds',a,new)
b,c=follow(a,([rnd(p) for p in more] if more else [])+[r27,r28],False); print('through 25..28',c); n1=cov('new store, rounds 25-28 followed (retexts)',b,new)
print('M4 rows new', sum(1 for i in new if i[1]=='M4' and i not in old), 'M4 rows with stems lost', o['M4']-n1['M4'])
for m in ('M4','M3','M14','M9','M18','M17','M46','M5','M19','M7'):
    print(m,'old',sum(1 for i in old if i[1]==m),'known',o[m],'| new',sum(1 for i in new if i[1]==m),'known',n1[m],'| same id in both',sum(1 for i in new if i[1]==m and i in old))
