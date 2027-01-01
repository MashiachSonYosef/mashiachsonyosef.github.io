# STEP's own spellings of names the list has in the Berean's: a name of STEP's is given the sound of the Berean's name that stands in the same verse and has the same letters, k for ch and
# c, hyphens aside; and no other. step/names.py, run in voice/ -> step/names-said.json
import json,re,glob,collections,sys
sys.path.insert(0,'be'); from isbe import agree
L=json.load(open('be/names-said.json')); spelled={w:p for w,_,p in json.load(open('be/names-by-spelling.json'))}; O=json.load(open('../v77/out.json')); known=set(L)|set(O['keep'])|set(O['dic'])
# (letters, vowels too but for k, c, ch and doubled ones)
v=lambda s: re.sub(r'(.)\1+',r'\1',s.lower().replace('-','').replace('ch','k').replace('c','k').replace('q','k').replace('ph','f').replace('tz','z')); name=re.compile(r"[A-Z][a-z]+(?:-[A-Za-z][a-z]+)*"); got=collections.defaultdict(collections.Counter); seen=collections.Counter(); low=set()
for f in glob.glob('text/*.json'):
    b=f[5:-5]; B={l:' '.join(p[2] for p in ps) for l,ps,ws in json.load(open(f'be/text/{b}.json'))['verses']}
    for l,cs in json.load(open(f))['verses']:
        t=' '.join(c[0] for c in cs); low|=set(re.findall(r'\b[a-z]+\b',t)); N=set(name.findall(B.get(l,'')))|{x for w in name.findall(B.get(l,'')) for x in w.split('-')}
        for w in set(name.findall(t)):
            if w in known or w in spelled: continue
            seen[w]+=1
            for n in N:
                if v(n)==v(w): got[w][n]+=1
out={};same=0
for w,c in got.items():
    if w.lower() in low: continue
    n=c.most_common(1)[0][0]
    if n in L: out[w]={'said':L[n]['said'],'from':f"{L[n]['from']} (the Berean's {n}, in the same verse)"}
    elif n in spelled: out[w]={'said':spelled[n],'from':f"as she says the Berean's {n}, in the same verse"}; same+=1
miss=[(w,k) for w,k in seen.most_common() if w not in out and w.lower() not in low]; json.dump(out,open('step/names-said.json','w'),ensure_ascii=False,indent=0)
print(len(out),'given,',same,'as she says it ·',{w:(x['said'],x['from'][-34:]) for w,x in list(out.items())[:25]}); print('left',len(miss),sum(k for _,k in miss),miss[:60])
