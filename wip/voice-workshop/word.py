# the same places in the word by word mix: which of its little pieces hold the word. word.py -> wfix.json
import json,re,gzip,collections
D='../site/reader/data/'; gz=lambda p: json.loads(gzip.open(p).read()); F=[f for f in json.load(open('fix.json')) if f['who']=='en']; by=collections.defaultdict(list)
for f in F: by[f['b']].append(f)
sp=lambda t: re.sub(r'\s+',' ',re.sub(r'<[^>]*>|[\[\]\u200b~\u00bf]','',' '.join(x.strip() for x in str(t).split(' + ') if x.strip() not in('[the]','<obj.>')))).strip()
I={b['id']:b for b in json.load(open('rec/audiomix/index.json'))['books']}; at=lambda b: 'rec/audiomix/' if not I[b].get('at') else 'rec/'+I[b]['at'].strip('/')+'/'
out=[];bad=[]
for b,fs in by.items():
    en={str(l):{y[0]:y[2] for y in x} for l,x in gz(f'{D}resting-lines/{b}.json.gz')['sections']}; T=json.load(open(f'text/{b}.json'))['verses']; T=dict(T)
    for f in fs:
        l=f['l']; d=json.load(open(f"{at(b)}{b}/{int(l.split(':')[0]):03d}.json")); v=next(x for x in d['verses'] if x['l']==l); P=[(i,' '.join(filter(None,(sp(en[l][w]) if en[l].get(w) else '' for w in p[3])))) for i,p in enumerate(v['p'])]
        for w,k,n,s,c in f['ch']:
            rx=re.compile(r'\b'+w+r'\b',re.I); g=sum(len(rx.findall(x[0])) for x in T[l][:f['j']])+k; seen=0; hit=None; tot=sum(len(rx.findall(t)) for _,t in P); full=sum(len(rx.findall(x[0])) for x in T[l])
            for i,t in P:
                m=len(rx.findall(t))
                if seen<=g<seen+m: hit=(i,t,g-seen)
                seen+=m
            if tot!=full or not hit: bad.append((b,l,w,tot,full)); continue
            out.append({'b':b,'l':l,'i':hit[0],'last':hit[0]==len(P)-1,'t':hit[1],'ch':[[w,hit[2],n,s,hit[1]]]})
G={}
for o in out:
    q=(o['b'],o['l'],o['i']); G.setdefault(q,{**o,'ch':[]})['ch']+=o['ch']
json.dump(list(G.values()),open('wfix.json','w'),ensure_ascii=False); print(len(G),'pieces; not placed',bad[:10]); print([(x['l'],x['t'],x['ch'][0][3]) for x in list(G.values())[::18]])
