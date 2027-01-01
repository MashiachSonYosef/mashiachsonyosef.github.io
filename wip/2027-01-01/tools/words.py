import json,glob,re,collections,espeakng_loader
from phonemizer.backend.espeak.wrapper import EspeakWrapper
from phonemizer import phonemize
EspeakWrapper.set_library(espeakng_loader.get_library_path()); EspeakWrapper.set_data_path(espeakng_loader.get_data_path())
P=lambda L: phonemize(L,'en-us',preserve_punctuation=True,with_stress=True)
H=r"live|lives|lived|living|midair|beautiful|beautifully|read|lead|leads|wind|winds|bow|bows|bowed|tear|tears|wound|wounds|sow|sows|close|use|house|does|minute|desert|present|content|record|refuse|object|perfect|row|bass|dove|sewer|invalid|resume|abuse|excuse|separate|deliberate|graduate|alternate|incense|entrance|contract|conduct|permit|produce|progress|project|rebel|rebels|subject|survey|transport|upset|convict|contest|console|number|moped|axes|slough|wicked|learned|blessed|aged|cursed|beloved|naked|rugged|intimate|moderate|offering|sown|bowing"
L=[]
for f in glob.glob('be/*/[0-9][0-9][0-9].json'):
    d=json.load(open(f))
    for v in d['verses']:
        for p in v['p']:
            if re.search(r'\b('+H+r')\b',p[2],re.I): L.append((d['book'],v['l'],p[2]))
print(len(L)); Q=P([x[2] for x in L]); C=collections.defaultdict(lambda: collections.defaultdict(list)); skip=0
for (b,l,t),q in zip(L,Q):
    a=re.findall(r"[A-Za-z’'\-]+",t.replace('—',' — ')); z=re.sub(r'[—]',' ',q).split()
    for w in set(re.findall(r'\b('+H+r')\b',t,re.I)):
        i=[k for k,x in enumerate(a) if x.strip("’'").lower()==w.lower()]
        if len(a)!=len(z):
            skip+=1; continue
        for k in i: C[w.lower()][re.sub(r'[^\wˈˌːæɑɐəɚɛɜɪᵻɔʊʌθðʃʒŋɡɹɾ]','',z[k])].append((b,l,' '.join(a[max(0,k-3):k+3])))
print('not lined up',skip)
for w in sorted(C): print(w,{k:(len(v),v[:3]) for k,v in C[w].items()})
json.dump({w:{k:v for k,v in C[w].items()} for w in C},open('hets.json','w'),ensure_ascii=False)
