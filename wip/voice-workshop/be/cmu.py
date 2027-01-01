import json,re,glob,zipfile
z=zipfile.ZipFile(glob.glob('dl/*.whl')[0]); n=[x for x in z.namelist() if x.endswith('cmudict.dict')][0]; C={}
for l in z.read(n).decode('utf8','replace').splitlines():
    l=l.split('#')[0].split()
    if l: C.setdefault(re.sub(r'\(\d\)','',l[0]),[]).append(l[1:])
M=dict(AA='ɑː',AE='æ',AH='ʌ',AO='ɔː',AW='aʊ',AY='aɪ',B='b',CH='tʃ',D='d',DH='ð',EH='ɛ',ER='ɜː',EY='eɪ',F='f',G='ɡ',HH='h',IH='ɪ',IY='iː',JH='dʒ',K='k',L='l',M='m',N='n',NG='ŋ',OW='oʊ',OY='Y',P='p',R='ɹ',S='s',SH='ʃ',T='t',TH='θ',UH='ʊ',UW='uː',V='v',W='w',Y='j',Z='z',ZH='ʒ')
def ipa(p):
    o=''
    for x in p:
        a=x.rstrip('012'); s=x[-1] if x[-1].isdigit() else ''; v=M[a]
        if s=='0': v={'AH':'ə','ER':'ɚ','IY':'i','IH':'ɪ'}.get(a,v)
        o+=({'1':'ˈ','2':'ˌ'}.get(s,''))+v
    return o
def norm(p):   # what is left when the lightest differences are taken away
    p=re.sub('[ˈˌː ]','',p); p=p.replace('ᵻ','ɪ').replace('ɐ','ə').replace('ʌ','ə').replace('ɚ','əɹ').replace('ɜ','ə').replace('ɾ','t').replace('ɔɹ','oɹ').replace('ɔ','ɑ').replace('i','ɪ').replace('ɹɹ','ɹ').replace('ɪə','ɪ@').replace('ɛɹ','eɹ'); return re.sub('[əɪɛ](?![ɪʊ])','ə',p.replace('ɪ@','I@')) .replace('ʊə','uə')
if __name__=='__main__':
    R=json.load(open('names.json')); D=[(w,c,p,[ipa(q) for q in C[w.lower()]]) for w,c,p in R if w.lower() in C]; print(sum(c for _,c,_,_ in D),'of',sum(c for _,c,_ in R),'times')
    B=[d for d in D if norm(d[2]) not in [norm(q) for q in d[3]]]; print(len(B),sum(b[1] for b in B))
    for w,c,p,q in B: print(w,c,p,'|',' / '.join(q),end='  ·  ')
