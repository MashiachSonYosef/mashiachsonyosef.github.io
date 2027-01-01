# the ISBE's printed sounds (1915, public domain; the corpus lane's sounds-v1.tsv, relay v258) into the sounds she is handed. be/isbe.py <folder of the two files> <names by spelling> <out>
# The print marks the stress with ' after its syllable and parts syllables with a hyphen; its marks over the vowels are not in the typed text, so a vowel is read by the
# print's own habit: long where it ends a stressed syllable, short where a consonant closes it. A name she already says as any of its printed sounds is left as it is.
import csv,re,json,sys,random
ON={'ch':'tʃ','sh':'ʃ','th':'θ','zh':'ʒ','j':'dʒ','g':'ɡ','y':'j','r':'ɹ','c':'k','x':'ks','qu':'kw'}
def cons(s):
    o=''
    while s:
        for k in ('ch','sh','th','zh','qu'):
            if s.startswith(k): o+=ON[k]; s=s[2:]; break
        else: o+=ON.get(s[0],s[0]); s=s[1:]
    return re.sub(r'(.)\1',r'\1',o)
def word(w,ite,name='',part2=False):   # one printed word -> phonemes, or None where it is not a sound
    w=re.sub(r"'(?=[a-z])","'-",w.replace("-'","'-")).replace('--','-'); Y=[y for y in w.split('-') if y]; P=[]; END=name.lower().endswith
    for y in Y:
        st=y.endswith("'"); m=re.fullmatch(r"([^aeiou']*)(aa|ai|au|aw|ee|oo|oi|ou|ow|[aeiouy])([^aeiou']*)'?",y) or re.fullmatch(r"([^aeiou']*)()([^aeiou']*)'?",y)
        if not m: return None
        P.append([m[1],m[2],m[3],st])
    if not P or any(not v for _,v,_,_ in P): return None
    n=len(P); S=[i for i,p in enumerate(P) if p[3]]
    if not S:
        if n>1 and not part2: return None
        S=[0]
    s=S[-1]; out=[]
    for i,(a,v,c,_) in enumerate(P):
        nxt=P[i+1] if i+1<n else None; vow=bool(nxt) and nxt[0]==''; pri=i==s; sec=(i<s and i==0 and s>=2) or (i in S and not pri); last=i==n-1; full=pri or sec; r=c[:1]=='r'
        A=cons(a); C=cons(c); tail=last and i-s>=2
        if v=='oo': x='uː'
        elif v in('oi','oy'): x='Y'
        elif v in('ou','ow'): x='aʊ'
        elif v in('ai',): x='eɪ'
        elif v in('aw','au'): x='ɔː'
        elif v in('ee',): x='iː'
        elif v=='aa': x='ɑː'
        elif v=='y': x='aɪ' if full else 'i'
        elif not c:   # open
            if full or (n==1): x={'a':'eɪ','e':'iː','i':'aɪ','o':'oʊ','u':'uː'}[v]
            elif v=='a': x='eɪ' if vow else 'ə'
            elif v=='e': x='ə' if last and END('eh') else 'i' if vow or last else 'ɪ'
            elif v=='i': x='aɪ' if last else 'i' if vow else 'ɪ'
            elif v=='o': x='oʊ' if i==0 or last or vow else 'ə'
            else: x='uː'
            if v=='u' and (A=='' or A[-1] in 'bmpkhfvɡ'): x='j'+x
        elif r:
            C=C[1:]; run=c=='r' and vow
            if v=='a': x='æɹ' if run and full else 'ɚ' if last and not full and n>2 else 'ɑːɹ'
            elif v=='o': x='ɔːɹ'
            elif v in 'ei' and run and full: x={'e':'ɛɹ','i':'ɪɹ'}[v]
            else: x='ɜː' if full else 'ɚ'
            if x=='ɚ' and vow and not C: x='əɹ'
            elif x=='ɜː' and vow and not C: x+='ɹ'
        elif ite and last and c in('t','ts','tz') and v=='i': x='aɪ'
        elif v=='e' and c=='z' and last and not full: x='iː'
        elif full: x={'a':'æ','e':'ɛ','i':'ɪ','o':'ɑː','u':'ʌ'}[v]
        elif v=='o' and last and c=='l': x='oʊ'
        elif i and c[0] in 'nml' and v in 'aeou': x='ə'
        elif v=='u' and c[0]=='s': x='ə'
        else: x={'a':'æ','e':'ɛ','i':'ɪ','o':'ɑː','u':'ʌ'}[v]
        mk='ˈ' if pri else 'ˌ' if sec or (tail and x in('æ','ɛ','ɑː','aɪ','eɪ')) else ''
        if last and c=='ns' and END('ns'): C='nz'
        out.append(A+mk+x+C)
    q=re.sub(r'([bdfhklmnpstvzɡɹʃθʒ])([ˈˌ]?)\1',r'\2\1',''.join(out)); q=re.sub(r'eɪ(ˌ?)aɪ$',r'\1aɪ',q); q=re.sub(r'oʊ(?=ɹ)','ɔː',q); return re.sub(r'eɪ(?=ɹ)','ɛ',q)   # (the print parts the last two vowels of Haggai; they are said as one)
def sounds(said,name):   # every whole sound printed for the name, in the print's order
    said=re.split(r"\s*[^\s,]*`|[\"=&(]",said)[0]; said=re.split(r'\b(?:sometimes|the uncontracted|written|or probably|perhaps|the King)\b',said)[0]; o=[]; hy=name.count('-'); ite=bool(re.search('ites?$',name))
    for part in re.split(r',| or ',said):
        part=part.strip().lower().replace("a-'dar","a'-dar")
        if not part or part.startswith('-') or "'" not in part and '-' in part and not hy: continue
        T=re.sub(r" '.*$",'',part).split()
        if not hy: T=T[:1]
        q=[word(t,ite,name,hy and len(T)>1 and j<len(T)-1) for j,t in enumerate(T) if re.fullmatch(r"[a-z'\-]+",t)]
        if q and all(q): o.append((''.join(q if len(q)<2 else [x.replace('ˈ','ˌ') for x in q[:-1]]+q[-1:]),' '.join(T)))
    if re.search('[ai]ns$',name) and any(x[1].endswith(('anz','ans')) for x in o): o=[x for x in o if x[1].endswith(('anz','ans'))]
    if name[-1]=='i': o.sort(key=lambda x: not x[0].endswith('aɪ'))
    if ite: k=[x for x in o if re.search(r"-?its?z?'?$",x[1])]; o=k or []
    return o
def agree(name,said):   # the letters of the name and of its sound, vowels and h aside: a sound printed for another name under a joined heading does not pass
    one=lambda s: re.sub(r'(.)\1+',r'\1',s); a=name.lower().replace('-','')
    for x,y in(('ts','s'),('tz','s'),('ck','k'),('ph','f'),('ch','k'),('sh','s'),('th','t'),('qu','k'),('q','k'),('x','ks'),('z','s'),('c','k'),('j','g'),('d','d')): a=a.replace(x,y)
    b=said
    for x,y in(('dʒ','g'),('tʃ','k'),('ʃ','s'),('ʒ','s'),('θ','t'),('ð','t'),('ɡ','g'),('ɚ','r'),('ɜː','r'),('ɹ','r'),('z','s')): b=b.replace(x,y)
    return one(re.sub('[^bdfgklmnprstv]','',a))==one(re.sub('[^bdfgklmnprstv]','',b))
V=re.compile(r'eɪ|aɪ|oʊ|aʊ|ɔɪ|Y|[iuɑɔɜ]ː|[aeiouæɑɐəɚɛɜɪᵻɔʊʌ]')
RED={**{x:'ə' for x in 'əɐʌɪᵻɛi'},'æ':'ə','ɑː':'ə','ɑ':'ə','ɚ':'əɹ','ɜː':'əɹ','iː':'ə'}
def key(p):   # what makes it that name to the ear: its consonants, how many syllables, which is stressed and with what vowel
    p=p.replace('ɹɹ','ɹ').replace('ɾ','t').replace('dʒ','ʤ').replace('tʃ','ʧ').replace('ɔɹ','ɔːɹ').replace('ɛɹ','æɹ').replace('ɪɹ','iːɹ').replace('ɔɪ','Y').replace('oːɹ','ɔːɹ').replace('ˌ','').replace('iə','i.ə').replace('ɪə','ɪ.ə').replace('iəɹ','iːɹ'); i=p.find('ˈ'); i=i if i>=0 else 0
    sk=[];n=0;st=None;j=0;q=p.replace('.','')
    for m in re.finditer(V.pattern+r'|ˈ|.',q):
        x=m[0]
        if x=='ˈ': pend=True; st=('next',); continue
        if V.fullmatch(x):
            n+=1
            if st==('next',): st=(n,x.replace('ː','').replace('ᵻ','ɪ')); sk.append('V')
            else: sk.append('əɹ' if x in('ɚ',) else 'ə' if x in RED else x if x in('Y','aɪ') else 'ə')
        elif x not in ' j': sk.append(x)
    return ''.join(sk).replace('ɜɹ','ɜ'),n,st
if __name__=='__main__':
    D,NS,OUT=sys.argv[1:4]; R=[]
    for f in('sounds-v1.tsv','sounds-not-names-v1.tsv'): R+=list(csv.DictReader(open(f'{D}/{f}'),delimiter='\t',quoting=csv.QUOTE_NONE))
    now={w:(c,p) for w,c,p in json.load(open(NS))}; have=json.load(open('be/names-said.json')); exec(open('be/cmu.py').read().split("if __name__")[0].replace("glob.glob('dl/*.whl')","glob.glob('../v75/dl/*.whl')")); said={}; none=[]
    # left as she says them, each for its reason; and what the typed print has wrong
    LEAVE={'Philistines':'said so every day, and printed two ways','Tyre':'one syllable','Hushai':'the print is torn (hut-shi)','Moreover':'no name','Almighty':'no name','Jews':'one syllable','Naomi':'the dictionary','Immanuel':'said so every day'}
    SLIP={'Balak':"ba'-lak"}   # typed ba'-ak
    rows={}; torn=[]
    for r in R: rows.setdefault(r['berean_name'],[]).append(r)
    for w,rs in rows.items():
        if w in LEAVE: continue
        o=[];k=None
        for r in rs:
            if r['said_kind']=='none' or not r['said'] or (re.search('uncontracted|abbreviated',r['said']) and not w.startswith('Jeho')): continue
            q=sounds(SLIP.get(w,r['said']),w)
            if q and not o: k=r['source_key']
            o+=q
        o=[x for x in o if len(re.findall("[-' ]",x[1]))]   # one syllable: the typed print does not show whether it is long
        bad=[x for x in o if not agree(w,x[0])]; o=[x for x in o if agree(w,x[0])]
        if o: said[w]=(o,k)
        elif bad: torn.append((w,bad[0][1]))
        elif any(r['said'] for r in rs): none.append((w,rs[0]['said'][:50]))
    keep=[];chg={};dic=[]
    for w,(o,k) in said.items():
        c,p=now[w]
        if w in have: continue
        if w.lower() in C and norm(p) in [norm(ipa(q)) for q in C[w.lower()]]: dic.append(w); continue
        if any(key(x[0])==key(p) for x in o): keep.append(w); continue
        chg[w]={'said':o[0][0],'from':f'ISBE 1915, {k}: {o[0][1]}','n':c,'was':p}
    for w in('Ephraimite','Ephraimites'):
        if w in now: chg[w]={'said':have['Ephraim']['said']+('ˌaɪts' if w[-1]=='s' else 'ˌaɪt'),'from':have['Ephraim']['from']+', Ephraim, with its ending','n':now[w][0],'was':now[w][1]}
    print('printed for another name, or torn',len(torn),torn[:120])
    # a name the source has only in its other number, or only in its parts
    for w,(c,p) in now.items():
        if w in chg or w in said or w in have or w.lower() in C: continue
        for v,e in ((w[:-1] if w[-1]=='s' else None,'+'),(w+'s','-')):
            if v in chg: q=chg[v]['said']; chg[w]={'said':q+('s' if q[-1] in 'ptkfθ' else 'z') if e=='+' else re.sub('[sz]$','',q),'from':f"{chg[v]['from']} ({v})",'n':c,'was':p}; break
        else:
            T=w.split('-'); T=[x[0].upper()+x[1:] for x in T]
            if len(T)>1 and any(x in chg or x in have for x in T) and all(x in now or x in have for x in T):
                f=lambda x: chg[x]['said'] if x in chg else have[x]['said'] if x in have else now[x][1]; chg[w]={'said':''.join(f(x) if i==len(T)-1 else f(x).replace('ˈ','ˌ') for i,x in enumerate(T)),'from':'its parts: '+', '.join(chg[x]['from'] if x in chg else x for x in T),'n':c,'was':p}
    chg['Obed']={'said':'ˈoʊbɛd','from':"ISBE 1915, OBED-EDOM: o'-bed-e'-dom, its first word",'n':now['Obed'][0],'was':now['Obed'][1]}; chg.pop('Likhi',None)
    json.dump({'chg':chg,'keep':keep,'dic':dic,'none':none,'said':{w:o[0][0] for w,(o,k) in said.items()}},open(OUT,'w'),ensure_ascii=False)
    print('sounds read',len(said),'not read',len(none),none[:20]); print('as the dictionary',len(dic),'· already as printed',len(keep),'· to change',len(chg),sum(x['n'] for x in chg.values()))
    0 and print('  '.join(f"{w}: {x['was']} > {x['said']}" for w,x in random.Random(11).sample(list(chg.items()),150)))
    if len(sys.argv)>4: L={**have,**{w:{'said':x['said'],'from':x['from']} for w,x in chg.items()}}; json.dump(L,open(sys.argv[4],'w'),ensure_ascii=False,indent=0); print('in the list',len(L))
