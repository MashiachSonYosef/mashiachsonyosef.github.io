"""STEP's saved screen of a chapter, put under STEP's own addresses by the tags alone, in order"""
import json,sys,glob,re,collections
S,saved,part,pre=sys.argv[1:5]; scr=json.load(open(saved)); rows=[]
for l in open(glob.glob(f"{S}/stepsrc/files/TAHOT {part} *")[0],encoding="utf8"):
    c=l.rstrip("\n").split("\t")
    if c[0].startswith(pre) and "#" in c[0] and len(c)>5:
        for t in re.split(r"[/\\]+",c[4]):
            t=re.sub(r"[{}+ ]","",t)
            if t and not re.match(r"H901[4-9]|H902",t) : rows.append((c[0].strip(),t))
s=[(x[0].split()[0],x[2][-1] if x[2] else None) for x in scr if not re.match(r"H901[4-9]|H902",x[0])]
import difflib
sm=difflib.SequenceMatcher(None,[r[1] for r in rows],[x[0] for x in s],autojunk=False); out=collections.OrderedDict(); left=[]
for op,a,b,c,d in sm.get_opcodes():
    if op=="equal":
        for k in range(b-a): out.setdefault(rows[a+k][0],[]).append(s[c+k][1])
    else: left.append((op,rows[a:b],s[c:d]))
print(len(rows),"pieces in STEP's file,",len(s),"on STEP's screen,",sum(map(len,out.values())),"at the same tag in the same order; left:",left[:12])
ours=collections.OrderedDict()
for l in open(S+"/v64/chain/ours-hebrew-reader.tsv",encoding="utf8"):
    a,n,t=l.rstrip("\n").split("\t")
    if a in out: ours.setdefault(a,[]).append(t)
c=collections.Counter(); ex=[]
for a,p in out.items():
    for i,t in enumerate(p):
        o=(ours.get(a) or [])[i:i+1]; same=o==[t]; c["same" if same else "different"]+=1
        if not same: ex.append((a,o[0] if o else None,t))
print("our page against STEP's screen, by piece:",dict(c)); print(ex[:40])
