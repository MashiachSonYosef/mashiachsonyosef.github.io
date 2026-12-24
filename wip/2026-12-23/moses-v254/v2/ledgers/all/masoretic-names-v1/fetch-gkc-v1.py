# fetch-gkc-v1.py: the sections of Gesenius' Hebrew Grammar on the signs, from English Wikisource, one request each 12 seconds
import json,time,urllib.request,urllib.parse,sys,os,re
out=sys.argv[1]; API='https://en.wikisource.org/w/api.php'
def get(**p):
    p.update(format='json',formatversion='2',maxlag='5')
    for n in range(6):
        time.sleep(12*(n+1))
        try:
            r=urllib.request.Request(API+'?'+urllib.parse.urlencode(p),headers={'User-Agent':'corpus research (github MashiachSonYosef)'})
            j=json.load(urllib.request.urlopen(r,timeout=60))
            if 'error' not in j: return j
            print(j['error'],flush=True)
        except Exception as e: print(n,e,flush=True)
    sys.exit('gave up')
pages={}
for s in (8,9,10,11,12,13,14,15,16):
    j=get(action='parse',page=f"Gesenius' Hebrew Grammar/{s}",redirects='1',prop='templates')['parse']
    l=[t['title'] for t in j['templates'] if t['title'].startswith('Page:')]
    print(s,j['title'],l,flush=True); pages[s]={'title':j['title'],'pages':l}
json.dump(pages,open(os.path.join(out,'sections.json'),'w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=1)
t=sorted({p for v in pages.values() for p in v['pages']})
j=get(action='query',titles='|'.join(t[:50]),prop='revisions|proofread',rvprop='ids|timestamp|content|sha1',rvslots='main')
json.dump(j,open(os.path.join(out,'pages.json'),'w',encoding='utf-8',newline='\n'),ensure_ascii=False,indent=1)
print(len(t),'pages')
