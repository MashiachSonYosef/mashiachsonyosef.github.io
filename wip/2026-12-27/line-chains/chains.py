"""our page as drawn and STEP's own rows, as rows of a chain under STEP's own address: address<TAB>n<TAB>text"""
import json,gzip,glob,re,sys,os,collections
S,which=sys.argv[1],sys.argv[2:]; P=S+"/s62/reader/data/place-answers-v1/page/"; REF=re.compile(r"^([1-3]?[A-Z][a-z]{1,2}\.\d+\.\d+(?:\(\d+\.\d+\))?#\d+)=(\S+)$")
theirs=collections.OrderedDict(); unread=set(); meta={}
for f in ("Gen-Deu","Jos-Est","Job-Sng","Isa-Mal"):
    for l in open(glob.glob(f"{S}/stepsrc/files/TAHOT {f} *")[0],encoding="utf8"):
        c=l.rstrip("\n").split("\t"); m=REF.match(c[0].strip())
        if not m or m[2].startswith("X") or len(c)<5: continue
        assert c[0].strip() not in theirs,c[0]
        en,tag=c[3].split("/"),[x.split("\\")[0] for x in c[4].split("/")]
        if c[3].strip()=="[ ]":                      # not read: STEP's word stands in its column of written forms, K= ... "English"
            k=re.search(r'K= .*?"([^"]*)" \(([^)]*)=',c[6]+"\t"+c[7] if len(c)>7 else c[6]); assert k,c[0]
            en,tag=k[1].split("/"),[x.split("\\")[0] for x in k[2].split("/")]; unread.add(c[0].strip())
        assert len(en)==len(tag) or c[3].strip()=="[ ]" or not any("H9014" in x for x in tag),c[0]
        theirs[c[0].strip()]=[x.strip() for i,x in enumerate(en) if x.strip() and not (len(en)==len(tag) and tag[i]=="H9014")]   # H9014 is the maqaf
problems=collections.Counter(); show=collections.defaultdict(list); used=set()
def JOINED(ws,i,E):
    """the second word of a joined cell: its row is the row of the word before it, whose cell draws the English once"""
    k=[w[0] for w in ws].index(i); r=lambda n:{y for x in E[n]["f"] for y in (x.get("t") or {}).get("rows",[])}
    return {i} if k and r(ws[k-1][0])&r(i) else set()
def build(way):
    ours=collections.OrderedDict()
    for b in which:
        D=json.load(gzip.open(f"{S}/v64/drawn/{b}.json.gz"))[way]; ents={}
        for f in glob.glob(P+b+"/*.json.gz"):
            for v in json.load(gzip.open(f))["verses"]: ents[v["l"]]={e["i"]:e for e in v["e"] if "m" not in e}
        for l,ws in D:
            E=ents.get(l)
            if E is None: problems[way,"verse not in the card files"]+=1; show["verse"].append((b,l)); continue
            for i,p,*_ in ws:
                e=E.get(i)
                if e is None: problems[way,"word not in the card files"]+=1; show["word"].append((b,l,i,p)); continue
                fs=e["f"]; rd=[x for x in fs if x.get("r")!=2] or fs; refs=[]
                for x in rd:
                    for y in (x.get("t") or {}).get("rows",[]):
                        if y not in refs: refs.append(y)
                if not refs: problems[way,"no STEP address"]+=1; show["noaddr"].append((b,l,i,p)); continue
                if not p and e.get("i") in JOINED(ws,i,E): continue
                if not p: problems[way,"nothing drawn"]+=1; show["blank"].append((b,l,i,refs)); continue
                rest=list(p)
                for k,y in enumerate(refs):
                    n=len(theirs.get(y,[])) if k<len(refs)-1 else len(rest); ours.setdefault(y,[]).extend(rest[:n]); rest=rest[n:]
    return ours
out=S+"/v64/chain/"; os.makedirs(out,exist_ok=True)
def write(name,d):
    with open(out+name,"w",encoding="utf8",newline="\n") as f:
        for a,ps in d.items():
            for n,t in enumerate(ps,1): f.write(f"{a}\t{n}\t{t}\n")
codes={}
he,en=build("he"),build("en"); books={a.split(".")[0] for a in he}
write("step-data.tsv",collections.OrderedDict((a,p) for a,p in theirs.items() if a.split(".")[0] in books and p)); write("ours-hebrew-reader.tsv",he); write("ours-english-reader.tsv",en)
print(dict(problems)); 
for k,v in show.items(): print(k,len(v),v[:5])
for name,o in (("hebrew",he),("english",en)):
    c=collections.Counter(); d=collections.Counter(); ex=collections.defaultdict(list)
    for a,p in o.items():
        t=theirs.get(a); k="same" if p==t else "order" if t and sorted(p)==sorted(t) else "obj marker only" if t and [("<obj.>" if x=="[Obj.]" and y=="<obj.>" else x) for x,y in zip(p,t)]==t and len(p)==len(t) else "other"
        c[k]+=1; 
        if k in("order","other"): ex[k].append((a,p,t))
    print("  STEP's rows with nothing of ours:",[(a,"written, not read" if a in unread else "restored" if a.endswith("=R") else "",p) for a,p in theirs.items() if a.split(".")[0] in books and p and a not in o])
    c["STEP's row with nothing of ours"]=sum(1 for a,p in theirs.items() if a.split(".")[0] in books and p and a not in o)
    print(name,dict(c)); 
    for k in ex: print("  ",k,len(ex[k]),ex[k][:14])
    json.dump({k:v for k,v in ex.items()},open(out+name+"-differs.json","w"),ensure_ascii=False)
