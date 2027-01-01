# the joined books set into their two homes: rec/audiomix-berean, and what is past its room in rec/audioberean/mix; then the index
import json,os,shutil,sys
S=os.path.dirname(os.path.abspath(__file__))+'/'; N=S+'rec/audiomix-berean/'; O=S+'rec/audioberean/mix/'; I=json.load(open(S+'rec/audioberean/index.json')); order=[b['id'] for b in I['books']]
B={b:json.load(open(f'{S}mixbe/{b}/.one')) for b in order}; size=lambda b: sum(os.path.getsize(f'{S}mixbe/{b}/{f}') for f in os.listdir(f'{S}mixbe/{b}')); big=sum(map(size,order)); away=[];n=0
for b in reversed(order):   # (the last of the shelf go to the other house, until this one is under 800 MB)
    if big-n<=800e6: break
    away.append(b); n+=size(b)
for d in (N,O): os.makedirs(d,exist_ok=True)
for b in order:
    to=(O if b in away else N)+b; shutil.rmtree(to,ignore_errors=True); shutil.copytree(f'{S}mixbe/{b}',to,ignore=shutil.ignore_patterns('.one'))
    if b in away: B[b]={'id':b,'title':B[b]['title'],'of':B[b]['of'],'at':'/audioberean/mix/',**{k:v for k,v in B[b].items() if k not in ('id','title','of')}}
json.dump({'schema':'AUDIO_INDEX_V1','language':'Hebrew and English','edition':'berean','turns':'verse','voice':'Kokoro v1.0 (Apache 2.0): am_michael in Hebrew; af_heart and af_bella, 80 to 20, in English','words':"His: STEP Bible's transliteration, word by word (CC BY 4.0). Hers: The Holy Bible, Berean Standard Bible, BSB, public domain, https://berean.bible/",'fingerprints':"sha256: a whole book's one sound file; reads_sha256: a line a verse read, its reference, a blank and its words",'books':[B[b] for b in order]},open(N+'index.json','w'),ensure_ascii=False,indent=1)
print('here',round((big-n)/1e6),'MB · in audioberean/mix',round(n/1e6),'MB',away)
