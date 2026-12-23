import gzip,json,glob,re
from collections import Counter
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
E=S+'/mo-earlier/'
A=json.load(open(E+'moses-v237/v2/ledgers/all/legends-v1/strongs/legends/openscriptures_strongs.json'))['the_dictionary_itself']['front_matter']['abbreviations']['entries']
print(' | '.join(f"{a['abbreviation']}={'; '.join(a['meanings'])}" for a in A))
R=S+'/s45/reader/data/place-answers-v1/page/entries/'
ubs={};uw={};li={};tb={}
for f in sorted(glob.glob(R+'t/*.json.gz')):
    F=json.load(gzip.open(f))['entries']
    ubs.update(F['ubs_sdbh_hebrew_v0_9_2']); uw.update(F['unfoldingword_uhal']); li.update(F['openscriptures_lexical_index']); tb.update(F['stepbible_tbesh_gloss'])
U=json.load(open(S+'/s45/reader/data/legends/ubs_sdbh_hebrew_v0_9_2.json'))['the_dictionary_itself']['abbreviations']
c=Counter(); cc=Counter(); plain=Counter(); ex={}
for i,e in ubs.items():
    for b in e.get('BaseForms') or []:
        for m in b.get('LEXMeanings') or []:
            s=(m.get('LEXSenses') or [{}])[0]
            d=s.get('DefinitionShort') or ''; k=s.get('Comments') or ''; g=' '.join(s.get('Glosses') or [])
            for a in re.findall(r'\{A:([^}]*)\}',d): c['def',a]+=1; ex.setdefault(('def',a),(i,d))
            for a in re.findall(r'\{A:([^}]*)\}',k): cc[a]+=1; ex.setdefault(('com',a),(i,k[:150]))
            for a in U:
                if re.search(r'(?<![A-Za-z:-])'+re.escape(a)+r'(?![A-Za-z-])',re.sub(r'\{A:[^}]*\}','',d+' '+k+' '+g)): plain[a]+=1; ex.setdefault(('plain',a),(i,(d+'|'+k+'|'+g)[:150]))
print('UBS {A:} in definitions',c.most_common(40)); print('in comments',cc.most_common(40)); print('plain',plain); print([a for a in set(list(cc)+[x[1] for x in c]) if a not in U])
for k,v in list(ex.items())[:14]: print(k,v)
print('lexical index tails', sum(1 for e in li.values() if re.search(r'(Compare|See)( also)?\.?$',(e.get('def')or'').strip())), len(li)); 
sg=Counter()
for e in tb.values():
    for s in ':/[]<>`~¿?()': 
        if s in e['Gloss']: sg[s]+=1
print('TBESH gloss signs',sg,len(tb))
sg=Counter()
for f in glob.glob(S+'/s45/reader/data/place-answers-v1/page/*/*.json.gz'):
    if '/entries/' in f: continue
    for v in json.load(gzip.open(f))['verses']:
        for e in v['e']:
            for fm in e.get('f') or []:
                for x in fm.get('m') or fm.get('mo') or []:
                    for s in '~()/[]X': 
                        if s in (x[1] or ''): sg['english',s]+=1
                        if s in (x[0] or ''): sg['gloss',s]+=1
                for p in ((fm.get('t') or {}).get('p')) or []:
                    for s in '<[/?!¿+':
                        if s in (p[0] or ''): sg['step',s]+=1
print('at the word',sg)
# Davidson rows
D=[json.loads(l) for l in open(E+'moses-v242/v2/ledgers/all/legends-v1/lexical/davidson-rows-v1.jsonl')]
V=S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store/shards/*.bin'
rows=[];m45=[];m33=[];m17=[];m14=Counter();m14n=0
ST=[a['abbreviation'] for a in A]
for f in glob.glob(V):
    for k,rs in json.loads(gzip.decompress(open(f,'rb').read())).items():
        for r in rs:
            if r[3]=='M97': rows.append((k,r))
            if r[3]=='M45': m45.append(r)
            if r[3]=='M17': m17.append((k,r))
            if r[3]=='M14':
                m14n+=1
                for a in ST:
                    if re.search(r'(?<![A-Za-z])'+re.escape(a)+r'(?!\.)',r[1]): m14[a]+=1
print('M97',len(rows)); 
for k,r in rows[:60]: print('  ',k,json.dumps(r[1:3],ensure_ascii=False)[:160],json.dumps(r[10],ensure_ascii=False)[:120])
print('M17',m17); print('M14',m14n,m14.most_common(60))
sg=Counter()
for r in m45:
    for s in '()[]/\'"<>:;~': 
        if s in r[1]: sg[s]+=1
print('M45',sg)
