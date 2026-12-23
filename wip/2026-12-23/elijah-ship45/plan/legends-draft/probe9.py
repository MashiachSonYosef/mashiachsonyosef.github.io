import gzip,json,glob,re
from collections import Counter
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
E=S+'/mo-earlier/'
L=json.load(open(E+'moses-v237/v2/ledgers/all/legends-v1/strongs/legends/openscriptures_strongs.json'))['the_dictionary_itself']['front_matter']
A=L['abbreviations']['entries']
print(json.dumps(A[:3],ensure_ascii=False)); print(' | '.join(f"{a.get('abbreviation',a.get('abbr'))}={a.get('meaning',a.get('means'))}" if isinstance(a,dict) else str(a) for a in A))
print(L['signs']['lines'])
R=S+'/s45/reader/data/place-answers-v1/page/entries/'
en={};tb={};li={}
for f in sorted(glob.glob(R+'t/*.json.gz')):
    F=json.load(gzip.open(f))['entries']
    en.update(F['openscriptures_strongs']); tb.update(F['stepbible_tbesh_gloss']); li.update(F['openscriptures_lexical_index'])
print(len(en)); x=en.get('H376') or list(en.values())[0]; print(json.dumps(x,ensure_ascii=False)[:1500])
key='abbreviation' if 'abbreviation' in A[0] else list(A[0])[0]
c=Counter(); cu=Counter(); ex={}
def has(t,a): return re.search(r'(?<![A-Za-z])'+re.escape(a)+(r'(?![A-Za-z])' if not a.endswith('.') else ''),t)
for i,e in en.items():
    for fld in('meaning','source'):
        t=(e.get(fld) or {}).get('t','')
        for a in A:
            if has(t,a[key]): c[(fld,a[key])]+=1; ex.setdefault((fld,a[key]),(i,t[:120]))
    u=e.get('usage') or {}
    for r in u.get('renderings') or []:
        for a in A:
            if has(r.get('t',''),a[key]): cu[a[key]]+=1; ex.setdefault(('u',a[key]),(i,r['t'][:80]))
        if r.get('sign'): cu[('sign',r['sign'])]+=1
print(c.most_common(60)); print(cu.most_common(60))
for k,v in list(ex.items())[:40]: print(k,v)
br=Counter()
for i,e in en.items():
    t=(e.get('meaning')or{}).get('t','')
    for s in '+×X°()[]': 
        if s in t: br['meaning',s]+=1
    for r in (e.get('usage')or{}).get('renderings')or[]:
        for s in '+×°()[]':
            if s in r['t']: br['usage',s]+=1
print(br)
