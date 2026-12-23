import json,sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/'
OLD=S+'s45/reader/data/span-store/'
W=S+'mo/moses-v250/v2/ledgers/all/span-whole-v3/'
NEW=W+'span-store-v3/'
def load(p): return json.load(open(p))
def books(): return [f[:-5] for f in sorted(__import__('os').listdir(NEW)) if f!='index.json']
