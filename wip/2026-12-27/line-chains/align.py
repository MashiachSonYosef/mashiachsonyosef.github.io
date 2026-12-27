"""STEP's screen (THOT with its vocabulary) put on STEP's own word rows (TAHOT), by its letters in order; its tags are the second proof"""
import difflib,re,glob,sys,collections,json,unicodedata
S=sys.argv[1]; cons=lambda t:"".join(c for c in unicodedata.normalize("NFD",t) if "\u05d0"<=c<="\u05ea")
FIN=str.maketrans("ךםןףץ","כמנפצ"); L=lambda t:cons(t).translate(FIN)
codes={v:k for k,v in dict(zip("genesis exodus leviticus numbers deuteronomy joshua judges i-samuel ii-samuel i-kings ii-kings i-chronicles ii-chronicles ezra nehemiah esther job psalms proverbs ecclesiastes song-of-songs isaiah jeremiah lamentations ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi ruth".split(),"Gen Exo Lev Num Deu Jos Jdg 1Sa 2Sa 1Ki 2Ki 1Ch 2Ch Ezr Neh Est Job Psa Pro Ecc Sng Isa Jer Lam Ezk Dan Hos Jol Amo Oba Jon Mic Nam Hab Zep Hag Zec Mal Rut".split())).items()}
REF=re.compile(r"^([1-3]?[A-Z][a-z]{1,2})\.(\d+)\.(\d+)(?:\((\d+)\.(\d+)\))?#(\d+)=(\S+)$")
data=collections.OrderedDict()
for part in("Gen-Deu","Jos-Est","Job-Sng","Isa-Mal"):
    for l in open(glob.glob(f"{S}/stepsrc/files/TAHOT {part} *")[0],encoding="utf8"):
        c=l.rstrip("\n").split("\t"); m=REF.match(c[0].strip())
        if not m or m[7].startswith("X") or len(c)<6: continue
        he,tg=c[1],c[4]
        if c[3].strip()=="[ ]":
            k=re.search(r'K= .*?\(([^)]*)\) "[^"]*" \(([^=)]*)=',"\t".join(c[6:9])); he,tg=k[1],k[2]
        hs=[x.split("\\")[0] for x in he.split("/")]; ts=[re.sub(r"[{}+ ]","",x.split("\\")[0]) for x in tg.split("/")]
        ps=[(h,t) for h,t in zip(hs,ts) if t!="H9014"] if len(hs)==len(ts) else [(he,"+".join(ts))]
        data.setdefault((codes[m[1]],f"{int(m[4] or m[2])}:{int(m[5] or m[3])}"),[]).append((c[0].strip(),ps))
scr=collections.OrderedDict(); PAR=[]
for f in sorted(glob.glob(S+"/v65/step/words/*.tsv")):
    for i,l in enumerate(open(f,encoding="utf8")):
        if not i: continue
        b,v,n,t,h,vh,ve=l.rstrip("\n").split("\t")
        if t in("H9017","H9018"): PAR.append(((b,v),t,h,ve)); continue        # the scribes' open and closed paragraph, a box of its own there
        scr.setdefault((b,v),[]).append((int(n),t,h,vh,ve))
C=collections.Counter(); ex=collections.defaultdict(list); out=[]
for k in scr:
    if k not in data: C["their verse not in the data"]+=len(scr[k]); ex["verse"].append(k); continue
    a="".join(L(h) for _,ps in data[k] for h,_ in ps); b="".join(L(x[2]) for x in scr[k])
    if a!=b: C["verses whose letters differ"]+=1; ex["letters"].append((k,len(scr[k])))
    own=[]; cell_len=collections.Counter()
    for ref,ps in data[k]:
        for j,(h,x) in enumerate(ps): own+=[(ref,j,x)]*len(L(h)); cell_len[ref,j]=len(L(h))
    if a==b: C["verses, same letters"]+=1; at=list(range(len(a)))
    else:
        # a base letter alone is not enough where a verse repeats it: the pieces' tags lead, the letters fill in
        A=[(x,L(h),(ref,j,x)) for ref,ps in data[k] for j,(h,x) in enumerate(ps)]; B=[(x[1],L(x[2])) for x in scr[k]]
        at=[None]*len(b); off=[0]
        for x in A: off.append(off[-1]+len(x[1]))
        bo=[0]
        for x in B: bo.append(bo[-1]+len(x[1]))
        for o,i,j,m,n in difflib.SequenceMatcher(None,a,b,autojunk=False).get_opcodes():
            if o=="equal":
                for q in range(j-i): at[m+q]=i+q
            elif o=="replace":
                for q in range(n-m): at[m+q]=min(i+q,j-1)
    p=0
    for n,t,h,vh,ve in scr[k]:
        zz=len(L(h)); cells=[own[q] for q in at[p:p+zz] if q is not None]; p+=zz
        if not cells: C["no place found"]+=1; ex["empty"].append((k,n,t,h)); continue
        r=collections.Counter(c[0] for c in cells).most_common(1)[0][0]
        if len({c[0] for c in cells})>1: C["letters over two words"]+=1; ex["two"].append((k,n,t,h,sorted({c[0] for c in cells})))
        cells=[c for c in cells if c[0]==r]; js=sorted({c[1] for c in cells}); tags=[c[2] for c in dict.fromkeys(cells)]
        kind="same tag, one piece" if tags==[t] else "same tag, prefix kept in" if t in tags else "same number, other letter" if any(x[:5]==t[:5] for x in tags) else "other tag"
        C[kind]+=1; ex[kind].append((k,n,t,tags,ve,h)); out.append((r,js[0],js[-1],t,vh,ve,n,kind))
for k in data:
    if k not in scr: C["our data's verse not on their screen"]+=1; ex["noscr"].append(k)
print(json.dumps(C,ensure_ascii=False,indent=0))
tt=collections.Counter((e[2],"+".join(e[3])) for e in ex["other tag"]); print("other tag, by pair",len(tt),tt.most_common(40))
for k in("verse","letters","noscr","empty","two","same number, other letter","other tag","cuts elsewhere"): print(k,len(ex[k]),ex[k][:7])
print("paragraph boxes",len(PAR),collections.Counter((p[1],p[3]) for p in PAR))
json.dump(out,open(S+"/v65/placed.json","w"),ensure_ascii=False)
json.dump([list(x) for x in ex["letters"]],open(S+"/v65/letters.json","w"),ensure_ascii=False)
