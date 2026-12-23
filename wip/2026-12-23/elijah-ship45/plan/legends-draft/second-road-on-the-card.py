# Runs the corpus lane's own second road (moses-v247 second-road-v1.py, its functions as they stand) over the BDB
# entries of the place card: first over those that have a row, where it must give v247's shipped pieces and doubts, then
# over those that have none. It changes no rule. Usage: python3 -I second-road-on-the-card.py [--write out.json]
import sys,re,json,gzip,glob,time,unicodedata
from collections import Counter,defaultdict
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
A=S+'/mo/moses-v247/v2/ledgers/all/legends-v1/bdb-abbreviations/'
R_=S+'/s45/reader/data/place-answers-v1/page/entries/'
D=S+'/v45/plan/legends-draft/'
src=open(A+'second-road-v1.py',encoding='utf8').read()
head,rest=src.split('LIST, STORE, CSV, LED, PIECES = sys.argv[1:6]')
rest=rest.replace('HERE = os.path.dirname(os.path.abspath(__file__))','HERE = LIST')
a,b=rest.split('records = {}\nfor l in open(CSV',1)
b='def place'+b.split('def place',1)[1]
fn,tail=b.split('    return pieces, doubts\n',1)
ns={'__name__':'road'}
exec(head+'\nLIST='+repr(A.rstrip('/'))+'\n'+a+'\nrecords={}\nentries={}\nwalked={}\n'+fn+'    return pieces, doubts\n',ns)
read,records,entries,h16=ns['read'],ns['records'],ns['entries'],ns['h16']
O={};U={}
for f in sorted(glob.glob(R_+'t/*.json.gz')): O.update(json.load(gzip.open(f))['entries'].get('openscriptures_bdb_1906',{}))
for f in sorted(glob.glob(R_+'u/*.json.gz')): U.update(json.load(gzip.open(f))['entries'])
nfc=lambda s:unicodedata.normalize('NFC',s)
def back(p):
    if isinstance(p,str): return p
    if p[0]=='<': return p[1]
    return f'<{p[0]}>{p[1]}</{p[0]}>'
for i,e in U.items():
    s=nfc(''.join(back(p) for p in e['k'])); j=s.find('</h1>')
    if j<0: j=0
    j2=s.find('</div>',max(s.find('<div class="navigation">',j),0)); records[i]=s[j2+6:] if j2>=0 else s
ent=[(tuple(k),v) for k,v in json.load(open(D+'bdb-row-entries.tmp.json'))]
text={tuple(k):v for k,v in json.load(open(D+'bdb-row-texts.tmp.json'))}
ship={}
for l in gzip.open(A+'bdb-abbreviations-in-the-rows-v1.jsonl.gz'):
    r=json.loads(l); ship[(r[0],r[1],r[2],r[3])]=r
u16=ns['u16']
def shape(t,ps,ds):
    f=lambda a,z:(u16(t[:a]),u16(t[a:z]))
    return sorted([n,t[a:z],*f(a,z),rd] for a,z,n,rd in ps),sorted([t[a:z],*f(a,z),list(w)] for a,z,w in ds)
t0=time.time(); c=Counter(); byent=defaultdict(list); bad=[]
for k,v in ent:
    for e in v: byent[(k[2],e if isinstance(e,str) else e[0])].append(k)
    entries[k]=v
for k,t in text.items():
    if k[2]=='M46' and not any(e in records for e in entries[k]): c['M46 not on the card']+=1; continue
    try: ps,ds=read(k[0],k[1],k[2],t)
    except SystemExit: c[k[2],'does not meet']+=1; bad.append(k); continue
    a_,b_=shape(t,ps,ds); r=ship[k]
    ok=a_==sorted(r[4]) and b_==sorted(r[5]); c[k[2],'agrees' if ok else 'differs']+=1
    if not ok and len(bad)<5: bad.append((k,[x for x in a_ if x not in r[4]][:4],[x for x in r[4] if x not in a_][:4]))
print('over the rows',c,round(time.time()-t0,1),'s'); print(bad[:5])
json.dump(None,open('/dev/null','w'))
# ---- the entries with no row
ED=re.compile(r'\s+')
def printable(s): return ns['unref'](s.replace('\\&','&'))
tidy=lambda s:ED.sub(' ',printable(s)).strip()
def past(t,w):
    w=(w or '').strip()
    if not w: return 0
    at=t.find(w)
    if at<0 or not re.match(r'^\s*(?:[IVX]+\.\s*)?\[?$',t[:at]): return 0
    m=re.match(r'\](?:\s*\d+)?\s+(?=\S)' if '[' in t[:at] else r'(?:\s*\d+)?\s+(?=\S)',t[at+len(w):])
    return at+len(w)+m.end() if m else 0
fill={}; cc=Counter()
for i,e in O.items():
    if ('M5',i) in byent: continue
    t=tidy(e['text']); w=(e.get('w') or [{}])[0]; t=t[past(t,tidy(w.get('t','')) if w.get('at',9)<=4 else ''):]
    ps,ds=read(re.sub(r'[^\u05d0-\u05ea]','',w.get('t','')),0,'M5',t); a_,b_=shape(t,ps,ds); fill[i]=[t,a_,b_]; cc['M5','with a piece' if a_ else 'without']+=1; cc['M5 doubts']+=len(b_)
for i,e in U.items():
    if ('M46',i) in byent: continue
    whole=ns['record'](records[i])[0].strip(); hw=((((e.get('blocks') or [{}])[0].get('head')) or {}).get('headword') or {}).get('t','')
    t=nfc(whole); t=t[past(t,nfc(tidy(hw))):]
    key=(re.sub(r'[^\u05d0-\u05ea]','',hw),0,'M46',h16(t)); entries[key]=[i]
    try: ps,ds=read(*key[:3],t)
    except SystemExit: cc['M46 does not meet']+=1; continue
    a_,b_=shape(t,ps,ds); fill[i]=[t,a_,b_]; cc['M46','with a piece' if a_ else 'without']+=1; cc['M46 doubts']+=len(b_)
print('over the entries with no row',cc)
import random; random.seed(5)
for i in random.sample([i for i in fill if fill[i][1]],14): print(i,fill[i][0][:130],[(n,s) for n,s,*_ in fill[i][1]][:9],fill[i][2])
json.dump(fill,open(D+'fill.tmp.json','w'),ensure_ascii=False)
