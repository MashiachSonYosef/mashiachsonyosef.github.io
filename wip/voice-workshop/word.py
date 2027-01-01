# the word by word mix reads small pieces, so each is looked at by itself: the right sound of every two-way word of STEP's (truth.json) against what she is handed for the piece alone. -> wfix.json
import json,re,gzip,collections
from kokoro_onnx.tokenizer import Tokenizer
src=open('say.py').read(); T=Tokenizer(); missed=[]; exec(src[src.index("src=open('be/again.py')"):src.index("def voiced")])
D='../site/reader/data/'; gz=lambda p: json.loads(gzip.open(p).read()); by=collections.defaultdict(lambda: collections.defaultdict(list))
for b,l,j,w,k,s in json.load(open('truth.json')): by[b][l].append((j,w,k,s))
sp=lambda t: re.sub(r'\s+',' ',re.sub(r'<[^>]*>|[\[\]\u200b~\u00bf]','',' '.join(x.strip() for x in str(t).split(' + ') if x.strip() not in('[the]','<obj.>')))).strip()
I={b['id']:b for b in json.load(open('rec/audiomix/index.json'))['books']}; G={};bad=[];n=0;HC={}; bare=lambda x: re.sub('ˌ','ˈ',x)
def hs(t):
    if t not in HC: HC[t]=HS(aloud(t))
    return HC[t]
for b,ls in by.items():
    en={str(l):{y[0]:y[2] for y in x} for l,x in gz(f'{D}resting-lines/{b}.json.gz')['sections']}; X=dict(json.load(open(f'text/{b}.json'))['verses']); root='rec/audiomix/' if not I[b].get('at') else 'rec/'+I[b]['at'].strip('/')+'/'; docs={}
    for l,ws in ls.items():
        c=int(l.split(':')[0]); docs.setdefault(c,None) or docs.update({c:{v['l']:v for v in json.load(open(f'{root}{b}/{c:03d}.json'))['verses']}}) if docs.get(c) is None else None
        v=docs[c][l]; P=[' '.join(filter(None,(sp(en[l][w]) if en[l].get(w) else '' for w in p[3]))) for p in v['p']]
        for j,w,k,s in ws:
            rx=re.compile(r'\b'+w+r'\b',re.I); g=sum(len(rx.findall(x[0])) for x in X[l][:j])+k; seen=0; hit=None
            for i,t in enumerate(P):
                m=len(rx.findall(t)); hit=(i,g-seen) if seen<=g<seen+m else hit; seen+=m
            if seen!=sum(len(rx.findall(x[0])) for x in X[l]) or not hit: bad.append((b,l,w)); continue
            i,kk=hit; last=i==len(P)-1; t=P[i]; t=t if t[-1] in '?!' else t+('.' if last else ','); h=hs(t); M=list(re.finditer(rf'(?<![{Z}ˈˌ])[ˈˌ]?(?:{W[w]})(?![{Z}])',h)); n+=1
            if len(M)<=kk: bad.append((b,l,w,t,h)); continue
            a=M[kk][0]; a2=a[:-1] if a.endswith('ɹɹ') else a
            if bare(a2)==bare(s) or bare(a)==bare(s) or (not re.search('[ˈˌ]',a) and a==s.replace('ˈ','').replace('ˌ','')) or (not re.search('[ˈˌ]',s) and s==a.replace('ˈ','').replace('ˌ','')): continue
            G.setdefault((b,l,i),{'b':b,'l':l,'i':i,'t':t,'ch':[]})['ch'].append([w,kk,a,s,t])
json.dump(list(G.values()),open('wfix.json','w'),ensure_ascii=False); print(n,'looked at ·',len(G),'pieces to read anew; not placed',len(bad),bad[:6]); C=collections.Counter((x[0],x[2],x[3]) for g in G.values() for x in g['ch']); print(C.most_common(60)); print(collections.Counter(g['t'] for g in G.values() if g['ch'][0][0] in('live','read','bow','lead','tears')).most_common(40))
