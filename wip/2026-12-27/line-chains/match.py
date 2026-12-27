import json,collections,sys,re
S=sys.argv[1]; P=json.load(open(S+"/v65/placed.json")); ours=collections.defaultdict(list)
for l in open(S+"/v64/chain/ours-hebrew-reader.tsv",encoding="utf8"):
    a,n,t=l.rstrip("\n").split("\t"); ours[a].append(t)
C=collections.Counter(); D=collections.Counter(); by=collections.defaultdict(list)
for r,i,j,t,vh,ve,n,k in P: by[r].append((i,j,t,ve))
w=collections.Counter()
for r,ps in by.items():
    o=ours.get(r); theirs=[x[3] for x in ps]; w["word same" if o==theirs else "word not ours" if o is None else "word different"]+=1
    for i,j,t,ve in ps:
        q=" + ".join((o or [])[i:j+1]); C["same" if q==ve else "different"]+=1
        if q!=ve: D[(q,ve)]+=1
print("pieces",dict(C),"words",dict(w)); print(D.most_common(30))
G={};E=collections.defaultdict(dict)
for l in open(S+"/v65/step/entries-v1.tsv",encoding="utf8"):
    c=l.rstrip("\n").split("\t"); E[c[0]].setdefault(c[2],[]).append((c[3],c[4]))
v=collections.defaultdict(collections.Counter)
for r,i,j,t,vh,ve,n,k in P: v[t][ve]+=1
c=collections.Counter(); ex=[]
for t,m in v.items():
    g=(E.get(t,{}).get("gloss") or [("",)])[0][0]; s=g.split(":",1)[1].strip() if ":" in g else g
    if len(m)>1: c["tag shows more than one English"]+=1; ex.append((t,g,dict(m)))
    elif next(iter(m))==s: c["= the entry's short English, after its colon"]+=1
    else: c["other"]+=1; ex.append((t,g,dict(m)))
print(dict(c),ex[:14]); ty=collections.Counter(e["type"][0][0] for e in E.values() if "type" in e); print(ty)
