import json,re
from collections import Counter
D='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/v45/plan/legends-draft/'
text={tuple(k):v for k,v in json.load(open(D+'bdb-row-texts.tmp.json'))}
c=Counter();n=Counter(); ex={}
for k,t in text.items():
    n[k[2]]+=1
    for s in ['\u2020','<','>','\u2016','||','|','=','+','[','\u221a','\u05f3',"\u05c3",'\u0591','\u2021','\u00a7','\u00b0','\u2248']:
        if s in t: c[k[2],s]+=1; ex.setdefault((k[2],s),(k[0],t[max(0,t.find(s)-50):t.find(s)+40]))
print(n)
for x,v in sorted(c.items(),key=lambda x:(x[0][0],-x[1])): print(x,v,ex[x])
fill=json.load(open(D+'fill.tmp.json')); f=Counter()
for i,(t,a,b) in fill.items():
    for s in ['\u2020','||','\u2016','\u221a','=','+','[']:
        if s in t: f[s]+=1
print('no row',f)
