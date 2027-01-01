import sys,re,os,urllib.parse,concurrent.futures as cf,importlib.util
s=importlib.util.spec_from_file_location('ls',os.path.join(os.path.dirname(__file__),'ls.py')); m=importlib.util.module_from_spec(s); s.loader.exec_module(m)
def keys(p):
    o=[];t=None
    while True:
        q=(f'continuation-token={urllib.parse.quote(t,safe="")}&' if t else '')+'list-type=2&max-keys=1000&prefix='+urllib.parse.quote(p,safe=''); r=m.get('',q).read().decode(); o+=[(k,int(z)) for k,z in re.findall(r'<Key>(.*?)</Key>.*?<Size>(\d+)</Size>',r,re.S)]; x=re.search(r'<NextContinuationToken>(.*?)</NextContinuationToken>',r)
        if not x: return o
        t=x[1]
def one(k):
    f='store/'+k[0]
    if os.path.exists(f) and os.path.getsize(f)==k[1]: return
    os.makedirs(os.path.dirname(f),exist_ok=True); open(f,'wb').write(m.get(k[0].replace('&amp;','&')).read())
K=[k for p in sys.argv[2:] for k in keys(p)]; print(len(K),'files',round(sum(z for _,z in K)/1e6,1),'MB'); print([k[0].replace('v2/sources/received/','') for k in K[:3]])
if sys.argv[1]=='get':
    with cf.ThreadPoolExecutor(12) as x: list(x.map(one,K))
