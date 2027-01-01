import json,sys,collections
O=json.load(open('two.json')); sh={}
for a in sys.argv[1:]:
    w,v,*rest=a.split(':'); G=collections.OrderedDict()
    for o in O:
        if o[0]==w and o[1]==v:
            t=o[7]; i=t.lower().find(w,max(0,min(38,len(t)-34)-3)); i=i if i>=0 else t.lower().find(w); n=int(rest[0]) if rest else 20; c=t[max(0,i-n):i+len(w)+n-4]; G.setdefault(c,[]).append(f"{o[2][0]}:{o[3]} {o[4]}#{o[5]}.{o[6]}")
    print(f'## {w} {v} ({sum(map(len,G.values()))})'); print(' | '.join(f"{c} [{x[0].split('#')[0]}{'+'+str(len(x)-1) if len(x)>1 else ''}]" for c,x in G.items()))
