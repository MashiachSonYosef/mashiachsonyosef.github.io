import gzip,json,sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'
b,ref,n=sys.argv[1],sys.argv[2],int(sys.argv[3])
def rows(p):
    for l in gzip.open(p,'rt',encoding='utf8'):
        yield json.loads(l)
A=[r for r in rows(f'{S}/v42/lattice-v12/positions-{b}-v12.jsonl.gz') if r['ref']==ref]
B=[r for r in rows(f'{S}/mo/moses-v251/v2/ledgers/all/lattice-v13/positions-{b}-v13.jsonl.gz') if r['ref']==ref]
print(len(A),len(B))
print('V12',json.dumps(A[n],ensure_ascii=False)); print(); print('V13',json.dumps(B[n],ensure_ascii=False))
