import gzip,json,hashlib,sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
D={'old':S+'/s45/reader/data/route-store','new':S+'/mo/moses-v246/v2/ledgers/all/reissue-v1/store/route-store'}
def rows(w,k):
    h=hashlib.sha256(k.encode()).hexdigest()[:2]
    return json.loads(gzip.decompress(open(D[w]+'/shards/'+h+'.bin','rb').read())).get(k) or []
if __name__=='__main__':
    k=sys.argv[2].encode().decode('unicode_escape') if '\\' in sys.argv[2] else sys.argv[2]
    ms=set(sys.argv[3].split(',')) if len(sys.argv)>3 else None
    for r in rows(sys.argv[1],k):
        if ms and r[3] not in ms: continue
        r=list(r); r[1]=r[1][:140]+('…%d'%len(r[1]) if len(r[1])>140 else ''); r[2]=(r[2] or '')[:140] if r[2]!=r[1] else '=' 
        print(json.dumps(r,ensure_ascii=False)[:900])
