# every word with two sayings, wherever she reads one, and which of the two she is handed: two.py -> two.json
import json,re,glob,collections,sys
from kokoro_onnx.tokenizer import Tokenizer
from rules import want,WORDS
T=Tokenizer()
W={'live':'l[ˈˌ]?(ɪv|aɪv)','lives':'l[ˈˌ]?(ɪvz|aɪvz)','read':'ɹ[ˈˌ]?(iːd|ɛd)','tear':'t[ˈˌ]?(ɪɹ|iəɹ|ɛɹ)','tears':'t[ˈˌ]?(ɪɹz|iəɹz|ɛɹz)','bow':'b[ˈˌ]?(aʊ|oʊ)','bows':'b[ˈˌ]?(aʊz|oʊz)','wind':'w[ˈˌ]?(ɪnd|aɪnd)','winds':'w[ˈˌ]?(ɪndz|aɪndz)','wound':'w[ˈˌ]?(uːnd|aʊnd)','lead':'l[ˈˌ]?(iːd|ɛd)','use':'j[ˈˌ]?(uːz|uːs)','close':'kl[ˈˌ]?(oʊs|oʊz)','house':'h[ˈˌ]?(aʊs|aʊz)','present':'(pɹɪz[ˈˌ]?ɛnt|pɹ[ˈˌ]?ɛzənt)','presents':'(pɹɪz[ˈˌ]?ɛnts|pɹ[ˈˌ]?ɛzənts)','produce':'(pɹ[ˈˌ]?ɑːduːs|pɹəd[ˈˌ]?uːs)','separate':'s[ˈˌ]?ɛp(ɚɹ[ˈˌ]?eɪt|ɹət|ɚɹət|ɚɹˌeɪt)','record':'(ɹᵻk[ˈˌ]?ɔːɹd|ɹ[ˈˌ]?ɛkɚd)','records':'(ɹᵻk[ˈˌ]?ɔːɹdz|ɹ[ˈˌ]?ɛkɚdz)','refuse':'(ɹᵻfj[ˈˌ]?uːz|ɹ[ˈˌ]?ɛfjuːs)','rebel':'(ɹᵻb[ˈˌ]?ɛl|ɹ[ˈˌ]?ɛbəl)','rebels':'(ɹᵻb[ˈˌ]?ɛlz|ɹ[ˈˌ]?ɛbəlz)','content':'(k[ˈˌ]?ɑːntɛnt|kənt[ˈˌ]?ɛnt)','conduct':'(k[ˈˌ]?ɑːndʌkt|kənd[ˈˌ]?ʌkt)','object':'([ˈˌ]?ɑːbdʒɛkt|əbdʒ[ˈˌ]?ɛkt)','subject':'(s[ˈˌ]?ʌbdʒɛkt|səbdʒ[ˈˌ]?ɛkt)','perfect':'(p[ˈˌ]?ɜːfɛkt|pɚf[ˈˌ]?ɛkt)','excuse':'ɛkskj[ˈˌ]?(uːs|uːz)','abuse':'(?:ə|ɐ)bj[ˈˌ]?(uːs|uːz)','desert':'(d[ˈˌ]?ɛzɚt|dɪz[ˈˌ]?ɜːt)','offspring':'(.)fspɹɪŋ','dwelt':'(dw)','sow':'s[ˈˌ]?(oʊ|aʊ)','sows':'s[ˈˌ]?(oʊz|aʊz)','does':'d[ˈˌ]?(ʌz|oʊz)','increase':'([ˈˌ]?ɪnkɹiːs|ɪnkɹ[ˈˌ]?iːs)','contest':'(k[ˈˌ]?ɑːntɛst|kənt[ˈˌ]?ɛst)','insult':'([ˈˌ]?ɪnsʌlt|ɪns[ˈˌ]?ʌlt)','insults':'([ˈˌ]?ɪnsʌlts|ɪns[ˈˌ]?ʌlts)','pervert':'(p[ˈˌ]?ɜːvɜːt|pɚv[ˈˌ]?ɜːt)','perverts':'(p[ˈˌ]?ɜːvɜːts|pɚv[ˈˌ]?ɜːts)','torment':'(t[ˈˌ]?ɔːɹmɛnt|tɔːɹm[ˈˌ]?ɛnt)','permit':'(p[ˈˌ]?ɜːmɪt|pɚm[ˈˌ]?ɪt)','progress':'(pɹ[ˈˌ]?ɑːɡɹɛs|pɹəɡɹ[ˈˌ]?ɛs)','project':'(pɹ[ˈˌ]?ɑːdʒɛkt|pɹədʒ[ˈˌ]?ɛkt)','contract':'(k[ˈˌ]?ɑːntɹækt|kəntɹ[ˈˌ]?ækt)','transgress':'(t)','convert':'(k[ˈˌ]?ɑːnvɜːt|kənv[ˈˌ]?ɜːt)','escort':'([ˈˌ]?ɛskɔːɹt|ɛsk[ˈˌ]?ɔːɹt)','ally':'([ˈˌ]?ælaɪ|ɐl[ˈˌ]?aɪ)','allies':'([ˈˌ]?ælaɪz|ɐl[ˈˌ]?aɪz)','minute':'(m[ˈˌ]?ɪnɪt|maɪn[ˈˌ]?uːt)','incense':'([ˈˌ]?ɪnsɛns|ɪns[ˈˌ]?ɛns)','entrance':'([ˈˌ]?ɛntɹəns|ɛntɹ[ˈˌ]?æns)','desolate':'d[ˈˌ]?ɛs(?:ə|o)l(ət|[ˈˌ]?eɪt)','moderate':'m[ˈˌ]?ɑːdɚɹ(ət|[ˈˌ]?eɪt)','delegate':'d[ˈˌ]?ɛlɪɡ(ət|[ˈˌ]?eɪt)','intimate':'[ˈˌ]?ɪntɪm(ət|[ˈˌ]?eɪt)','deliberate':'dᵻl[ˈˌ]?ɪbɚɹ(ət|[ˈˌ]?eɪt)','appropriate':'ɐpɹ[ˈˌ]?oʊpɹɪ(ət|[ˈˌ]?eɪt)','estimate':'[ˈˌ]?ɛstɪm(ət|[ˈˌ]?eɪt)','associate':'ɐs[ˈˌ]?oʊsɪ(ət|[ˈˌ]?eɪt)','associates':'ɐs[ˈˌ]?oʊsɪ(əts|[ˈˌ]?eɪts)','advocate':'[ˈˌ]?ædvək(ət|[ˈˌ]?eɪt)','designate':'d[ˈˌ]?ɛzɪɡn(ət|[ˈˌ]?eɪt)','consecrate':'(k)','multiply':'m[ˈˌ]?ʌltɪpl(i|aɪ|[ˈˌ]?aɪ)','row':'ɹ[ˈˌ]?(oʊ|aʊ)','dove':'d[ˈˌ]?(ʌv|oʊv)','sewed':'(s)','bass':'b[ˈˌ]?(eɪs|æs)','invalid':'(.)nv','number':'(n[ˈˌ]?ʌmbɚ|n[ˈˌ]?ʌmɚ)','axes':'[ˈˌ]?æks(ᵻz|iːz)','resent':'(ɹ)','buffet':'(b.*)','learned':'l[ˈˌ]?ɜːn(d|ɪd|ᵻd)','aged':'[ˈˌ]?eɪdʒ(d|ɪd|ᵻd)','blessed':'bl[ˈˌ]?ɛs(t|ɪd|ᵻd)','cursed':'k[ˈˌ]?ɜːs(t|ɪd|ᵻd)','beloved':'bᵻl[ˈˌ]?ʌv(d|ɪd|ᵻd)','upset':'([ˈˌ]?ʌpsɛt|ʌps[ˈˌ]?ɛt)','transport':'(t)','survey':'(s[ˈˌ]?ɜːveɪ|sɚv[ˈˌ]?eɪ)','compact':'(k.*)','frequent':'(fɹ[ˈˌ]?iːkwənt|fɹiːkw[ˈˌ]?ɛnt)','august':'(.)','slough':'(s)','putting':'p[ˈˌ]?(ʊ|ʌ)ɾɪŋ','polish':'(p)','job':'dʒ[ˈˌ]?(ɑːb|oʊb)','nice':'(n)','lied':'(l)','sin':'(s)','abstract':'(.)','attribute':'([ˈˌ]?ætɹɪbjuːt|ɐtɹ[ˈˌ]?ɪbjuːt)','discharge':'(d[ˈˌ]?ɪs|dɪs)tʃ','ravine':'(ɹ)','console':'(k[ˈˌ]?ɑːnsoʊl|kəns[ˈˌ]?oʊl)','convict':'(k[ˈˌ]?ɑːnvɪkt|kənv[ˈˌ]?ɪkt)','crooked':'kɹ[ˈˌ]?ʊk(t|ɪd|ᵻd)','naked':'n[ˈˌ]?eɪk(t|ɪd|ᵻd)','wicked':'w[ˈˌ]?ɪk(t|ɪd|ᵻd)','rugged':'(ɹ)','jagged':'(dʒ)','ragged':'(ɹ)','winged':'w[ˈˌ]?ɪŋ(d|ɪd|ᵻd)','houses':'h[ˈˌ]?aʊ(zᵻz|sᵻz)','bathed':'b[ˈˌ]?(eɪðd|æθt)','breathe':'(b)','wounded':'w[ˈˌ]?(uːnd|aʊnd)','abode':'(.)','unused':'(.)','used':'j[ˈˌ]?uː(zd|st)','midair':'(m)','beautiful':'(bj)'}
W={w:p for w,p in W.items() if p not in('(t)','(k)','(s)','(n)','(l)','(p)','(ɹ)','(b)','(dʒ)','(.)','(dw)','(b.*)')}
W={w:W[w] for w in WORDS}; W['midair']='(mˈɪdɛɹ|m[ˈˌ]?ɪd[ˈˌ]?ɛɹɹ?)'; W['beautiful']='(bj[ˈˌ]?uː[ɾt]ifəl)'; W['associates']='(ɐs[ˈˌ]?oʊsɪ[ˈˌ]?eɪts)'; W['beloved']='(bᵻl[ˈˌ]?ʌvd)'; W['tear']='t[ˈˌ]?(ɪɹ|iəɹ|ɛɹ)ɹ?'; W['present']=W['present'][:-1]+')'; W['aged']='([ˈˌ]?eɪdʒd)'
X=[]
for who,d in(('be','be/text'),('en','text')):
    for f in sorted(glob.glob(d+'/*.json')):
        b=f.split('/')[-1][:-5]
        for l,ps,*_ in json.load(open(f))['verses']:
            for j,p in enumerate(ps):
                t=p[1] if who=='be' else p[0]
                if re.search(r'\b('+'|'.join(W)+r')\b',t,re.I): X.append((who,b,l,j,t))
import phonemizer
print(len(X)); O=[]; odd=collections.Counter()
Q=phonemizer.phonemize([T.normalize_text(x[4]) for x in X],'en-us',preserve_punctuation=True,with_stress=True); Z='a-zɑæɐəɚɛɜɪᵻɔʊʌθðʃʒŋɡɹɾː'
import collections; json.dump(W,open('w.json','w'),ensure_ascii=False); F=[]; TR=[]; seen=collections.Counter(); odd=[]
for x,q in zip(X,Q):
    ch=[]
    for w in WORDS:
        A=[m.start() for m in re.finditer(r'\b'+w+r'\b',x[4],re.I)]
        if not A: continue
        M=list(re.finditer(rf'(?<![{Z}ˈˌ])[ˈˌ]?(?:{W[w]})(?![{Z}])',q)); okk=len(A)==len(M)
        for k,a in enumerate(A):
            s=want(w,x[0],x[1],x[2],k,x[4][:a],x[4][a:].replace(x[4][a:a+len(w)],w,1),None)
            if s is None:
                if okk and x[0]=='en': TR.append([x[1],x[2],x[3],w,k,M[k][0]])
                continue
            if x[0]=='en': TR.append([x[1],x[2],x[3],w,k,s])
            if not okk: odd.append((w,)+x); continue
            m=M[k]; n=m[0]
            if n.replace('ˌ','ˈ')!=s.replace('ˌ','ˈ') and not (not re.search('[ˈˌ]',n) and n==s.replace('ˈ','').replace('ˌ','')) : ch.append((w,k,n,s,x[4][max(0,a-26):a+24]))
            seen[(x[0],w,'kept' if not ch or ch[-1][:2]!=(w,k) else 'changed')]+=1
    if ch: F.append({'who':x[0],'b':x[1],'l':x[2],'j':x[3],'t':x[4],'ch':ch})
json.dump(F,open('fix.json','w'),ensure_ascii=False); json.dump(TR,open('truth.json','w'),ensure_ascii=False); print('lines',collections.Counter(f['who'] for f in F),'odd',len(odd),[(o[0],o[2],o[3]) for o in odd][:20])
print({k:v for k,v in sorted(seen.items()) if k[2]=='changed'})
