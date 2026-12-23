import json,gzip,hashlib,sys,collections
D=sys.argv[1]
def rows(k):
    s=hashlib.sha256(k.encode()).hexdigest()[:2]
    return json.loads(gzip.open(f'{D}/data/route-store/shards/{s}.bin').read()).get(k,[])
for k in ['\u05dc\u05d1\u05d9\u05ea','\u05d1\u05d2','\u05d0\u05e9\u05d4','\u05d7\u05d3\u05dc']:
    print('==',k)
    for r in rows(k):
        if r[3] in('M3','M4','M9','M14','M19'): print(json.dumps(r,ensure_ascii=False)[:330])
