import gzip,json,collections
L=lambda p: json.loads(gzip.decompress(open(p,'rb').read()))
a=L('data/zones/isaiah.commentary.bin'); b=L('outb/isaiah.commentary.bin'); c=L('outc/isaiah.commentary.bin')
use=collections.Counter()
def walk(o):
    if isinstance(o,dict):
        if 'k' in o and 's' in o and isinstance(o['k'],str): use[o['k']]+=1
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
walk(a['units'])
tot=0;same=0
for k,n in use.most_common(60):
    print(k,n,'|',a['gloss'].get(k),'|',b['gloss'].get(k),'|',c['gloss'].get(k),'|',(c['gloss_m'].get(k) or {}).get('m','')[:28])
