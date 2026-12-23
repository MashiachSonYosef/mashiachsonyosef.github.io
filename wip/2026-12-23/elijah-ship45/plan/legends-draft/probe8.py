src=open('/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/plan/legends-draft/probe3.py').read().split("# M5")[0]
exec(src)
import statistics as st
byent=defaultdict(list)
for (k,rk,m,h),v in ent:
    for e in v: byent[(m,e if isinstance(e,str) else e[0])].append((k,rk,m,h))
ab={}
for l in gzip.open(A+'bdb-abbreviations-in-the-rows-v1.jsonl.gz'):
    r=json.loads(l); ab[(r[0],r[1],r[2],r[3])]=r
L={o['n']:o for o in json.load(open(A+'bdb-abbreviations-v1.json'))['lines']}
DROP=re.compile(r'[\s\ufeff\\]')
def sq(s): return DROP.sub('',unicodedata.normalize('NFC',s))
def u16(s): return s.encode('utf-16-le')
def cut(s,n): return u16(s)[:2*n].decode('utf-16-le')
def run(p): return printable(p) if isinstance(p,str) else (' ' if p[0]=='<' else printable(p[1]))
c=Counter(); out={'M5':{},'M46':{}}; nx=lambda s:re.sub(r'\s','',s)
forms={n:{nx((b or '')+(rz or '')) for b,rz in o['forms']} for n,o in L.items()}
tot=Counter(); lines_o=[];lines_w=[];lines5=[]
import itertools
def items(ps,ds):
    seen={}
    for p in ps:
        key=(p[0], None if nx(p[1]) in forms[p[0]] else p[1]); seen.setdefault(key,1)
    d={(x[0],tuple(x[3])) for x in ds}
    return sorted(seen,key=lambda k:(k[0],k[1] or '')), sorted(d)
for kind,E in (('M5',O),('M46',U)):
    for i,e in E.items():
        rs=byent.get((kind,i))
        if not rs: continue
        rt=text[rs[0]]; r=sq(rt); row=ab[rs[0]]
        if kind=='M5':
            t=sq(printable(e['text'])); oe=len(t)
        else:
            parts=[sq(run(p)) for p in e['k']]; t=''.join(parts)
            hk=(((e.get('blocks') or [{}])[0].get('head')) or {}).get('k')
            oe=sum(len(x) for x in parts[:hk[1]+1]) if hk else 0
        if not t.endswith(r):
            t2=unicodedata.normalize('NFC',t); 
            if t2.endswith(r): t=t2
            else: c[kind,'not']+=1; print(kind,i); continue
        c[kind,'met']+=1; off=len(t)-len(r)
        def pos(start): return off+len(sq(cut(rt,start)))
        inop=[p for p in row[4] if pos(p[2])<oe]; dop=[d for d in row[5] if pos(d[1])<oe]
        # each piece's letters stand at that place in the card's own text
        for p in row[4]:
            q=pos(p[2]); w=sq(p[1])
            if t[q:q+len(w)]!=w: c[kind,'letters not there']+=1
        w=items(row[4],row[5]); o=items(inop,dop)
        out[kind][i]=[o,w]
        if kind=='M5': lines5.append(len(w[0])+len(w[1]))
        else: lines_o.append(len(o[0])+len(o[1])); lines_w.append(len(w[0])+len(w[1]))
print(c)
q=lambda x:(round(st.mean(x),1),st.quantiles(x,n=10),max(x),sum(1 for y in x if y>12))
print('M5',q(lines5)); print('M46 opening',q(lines_o)); print('M46 whole',q(lines_w))
def enc(x):
    a=[n if s is None else [n,s] for (n,s) in x[0]]+[[s,list(l)] for s,l in x[1]]
    return a
one={'os':{i:enc(w) for i,(o,w) in out['M5'].items() if enc(w)},'un':{i:([enc(w)] if enc(o)==enc(w) else [enc(w),enc(o)]) for i,(o,w) in out['M46'].items() if enc(w)}}
b=json.dumps(one,ensure_ascii=False,separators=(',',':')).encode(); print('one file',len(b),len(gzip.compress(b,9)))
def printline(o):
    s=o.get('reading') or o['line']
    s=re.sub(r'[;,]$','',s)
    return s
lst={n:printline(o) for n,o in L.items()}
b=json.dumps(lst,ensure_ascii=False,separators=(',',':')).encode(); print('list file',len(b),len(gzip.compress(b,9)))
met={n for k in out for o,w in out[k].values() for n,_ in w[0]}|{n for k in out for o,w in out[k].values() for _,l in w[1] for n in l}
print('lines the cards meet',len(met))
json.dump(one,open(D+'one.tmp.json','w'),ensure_ascii=False)
# print the longest keys
chars=lambda w:sum(len(lst[n]) for n,_ in w[0])
big=sorted(out['M5'].items(),key=lambda x:-len(x[1][1][0]))[:3]
for i,(o,w) in big: print(i,len(w[0]),'chars',chars(w))
import collections
print('doubts in card entries',sum(len([1 for d in ab[byent[(k,i)][0]][5]]) for k in out for i in out[k]))
