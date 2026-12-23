import gzip,json,glob,re
from collections import Counter,defaultdict
exec(open('/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/plan/legends-draft/probe2.py').read().split("ab={}")[0])
D=S+'/v45/plan/legends-draft/'
ent=[(tuple(k),v) for k,v in json.load(open(D+'bdb-row-entries.tmp.json'))]
text={tuple(k):v for k,v in json.load(open(D+'bdb-row-texts.tmp.json'))}
O={};U={};H={}
tags=defaultdict(set)
for f in sorted(glob.glob(R+'t/*.json.gz')):
    F=json.load(gzip.open(f))
    O.update(F['entries'].get('openscriptures_bdb_1906',{}))
    H.update(F['unabridged'])
for f in sorted(glob.glob(R+'u/*.json.gz')): U.update(json.load(gzip.open(f))['entries'])
print('card OS entries',len(O),'card unabridged',len(U))
json.dump(O,open(D+'card-os.tmp.json','w'),ensure_ascii=False)
def ktext(e,strip=False):
    s=''
    for b in e['blocks']: pass
    for p in e['k']:
        if isinstance(p,str): s+=p
        elif p[0]=='<': s+=' '
        else: s+=''.join(x for x in p[1:] if isinstance(x,str))
    return s
# M5
c=Counter(); ex=defaultdict(list); byent=defaultdict(list)
for (k,rk,m,h),v in ent:
    for e in v: byent[(m,e if isinstance(e,str) else e[0])].append((k,rk,m,h))
print('entries in rows M5',sum(1 for x in byent if x[0]=='M5'),'M46',sum(1 for x in byent if x[0]=='M46'))
print('card OS entries with a row', sum(1 for i in O if ('M5',i) in byent),'card unabridged with a row',sum(1 for i in U if ('M46',i) in byent))
nomatch=[]
for i,e in O.items():
    rs=byent.get(('M5',i)); 
    if not rs: c['M5 no row']+=1; continue
    t=tidy(e['text']); ok=[r for r in rs if t.endswith(text[r].strip()) or text[r].strip() in t]
    tt=set(text[r] for r in rs)
    if len(tt)>1: c['M5 several texts']+=1
    if any(t.endswith(x.strip()) for x in tt): c['M5 suffix']+=1
    elif any(x.strip() in t for x in tt): c['M5 inside']+=1; ex['in'].append((i,t[:150],list(tt)[0][:150]))
    else: c['M5 not']+=1; ex['not'].append((i,t[:200],list(tt)[0][:200]))
for i,e in U.items():
    rs=byent.get(('M46',i))
    if not rs: c['M46 no row']+=1; continue
    t=re.sub(r'\s+',' ',printable(ktext(e))).strip()
    tt=set(text[r] for r in rs)
    if len(tt)>1: c['M46 several texts']+=1
    n=unicodedata.normalize
    if any(t.endswith(x.strip()) for x in tt): c['M46 suffix']+=1
    elif any(n('NFC',t).endswith(n('NFC',x.strip())) for x in tt): c['M46 suffix nfc']+=1
    elif any(re.sub(r'\s','',n('NFC',t)).endswith(re.sub(r'\s','',n('NFC',x))) for x in tt): c['M46 suffix but for spaces']+=1; ex['sp'].append((i,t[-150:],list(tt)[0][-150:]))
    else: c['M46 not']+=1; ex['Unot'].append((i,t[:300],list(tt)[0][:300],t[-100:],list(tt)[0][-100:]))
print(c)
for a,b in ex.items():
    print(a,len(b))
    for x in b[:3]: print('   ',x)
