src=open('/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/plan/legends-draft/probe3.py').read().split("# M5")[0]
exec(src)
byent=defaultdict(list)
for (k,rk,m,h),v in ent:
    for e in v: byent[(m,e if isinstance(e,str) else e[0])].append((k,rk,m,h))
def sq(s): return re.sub(r'[\s\ufeff]','',unicodedata.normalize('NFC',s))
def raw(e):
    s=''
    for p in e['k']:
        if isinstance(p,str): s+=printable(p)
        elif p[0]=='<': s+=' '
        else: s+=printable(p[1])
    return s
c=Counter(); ex=defaultdict(list)
for kind,E in (('M5',O),('M46',U)):
    for i,e in E.items():
        rs=byent.get((kind,i))
        if not rs: continue
        t=sq(printable(e['text']) if kind=='M5' else raw(e))
        r=sq(text[rs[0]])
        if t.endswith(r): c[kind,'suffix']+=1
        elif t.replace('<placeholder','').endswith(r): c[kind,'x']+=1
        else:
            # common suffix length
            n=0
            while n<min(len(t),len(r)) and t[-1-n]==r[-1-n]: n+=1
            c[kind,'not']+=1; ex[kind].append((i,len(r),n,t[-n-30:-n+10] if n else t[-40:],r[-n-30:-n+10] if n else r[-40:]))
print(c)
for k,x in ex.items():
    for y in x[:14]: print(k,y)
