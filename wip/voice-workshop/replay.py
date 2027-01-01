import json,re,subprocess,os,glob
S='/tmp/claude-0/s/459129401240/scratchpad'; O='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad'; C=[c for _,c in json.load(open(S+'/old.json'))['cmds']]; V=S+'/voice'
fix=lambda t: t.replace(O,S); py=S+'/ve/bin/python'
for f in glob.glob(S+'/be/*/001.json'):
    b=f.split('/')[-2]; X=[]
    for g in sorted(glob.glob(f'{S}/be/{b}/[0-9][0-9][0-9].json')):
        for v in json.load(open(g))['verses']: X.append([v['l'],[[p[4],p[2],p[2]] for p in v['p']],v['p'][0][3] if v['p'] else []])
    json.dump({'verses':X},open(f'{V}/be/text/{b}.json','w'),ensure_ascii=False); X=[]
    for g in sorted(glob.glob(f'{S}/en/{b}/[0-9][0-9][0-9].json')):
        for v in json.load(open(g))['verses']: X.append([v['l'],[[p[2],p[3]] for p in v['p']]])
    json.dump({'verses':X},open(f'{V}/text/{b}.json','w'),ensure_ascii=False)
def docs(i): return [(m[1],m[2]) for m in re.finditer(r"([^\n]*)<<'E'[^\n]*\n(.*?)\nE(?=\n|$)",C[i],re.S)]
def put(i,k,path): open(path,'w').write(fix(docs(i)[k][1])+'\n')
def edit(i,k,cwd=V): r=subprocess.run(['python3','-I','-'],input=fix(docs(i)[k][1]),text=True,cwd=cwd,capture_output=True); print('edit',i,k,r.returncode,(r.stdout+r.stderr)[-200:])
def run(a,cwd=V): r=subprocess.run(a,cwd=cwd,text=True,capture_output=True); print(a[1:3],r.returncode,(r.stdout+r.stderr)[-500:])
put(95,0,S+'/v75/names.py'); put(102,0,S+'/v75/cmu.py'); run([py,S+'/v75/names.py',S+'/v75/dl',S+'/v75/names.json'])
R=json.load(open(S+'/v75/names.json')); H={r[0]:r for r in R}; old=[l.rstrip('\n').split('\t') for l in open(S+'/v77/names-to-find.tsv')][1:]
dif=[(w,c,H[w][1]) for w,c,p in old if w in H and int(c)!=H[w][1]]; add=[[w,int(c),p] for w,c,p in old if w not in H]; print('names now',len(R),'asked for then',len(old),'not among them now',[x[0] for x in add],'counts differ',len(dif),dif[:5]); json.dump(R+add,open(S+'/v75/names.json','w'),ensure_ascii=False)
import shutil; shutil.copy(S+'/v75/cmu.py',V+'/be/cmu.py'); shutil.copy(S+'/v75/names.json',V+'/be/names-by-spelling.json')
put(103,0,S+'/v75/lex.py'); put(103,1,V+'/be/again.py'); run([py,S+'/v75/lex.py',V])
edit(104,0); edit(105,0); put(125,0,V+'/be/isbe.py'); edit(126,0); edit(127,0); edit(128,0)
t=open(V+'/be/again.py').read().replace("'(?=ᵻz)'","'(?=[ᵻɪ]z)'"); open(V+'/be/again.py','w').write(t)
run([py,'be/isbe.py',S+'/v77',S+'/v75/names.json',S+'/v77/out.json','be/names-said.json'])
put(131,0,V+'/step/names.py'); run([py,'step/names.py'])
L=json.load(open(V+'/be/names-said.json')); L.update(json.load(open(V+'/step/names-said.json'))); L.update({w.replace('-',' '):x for w,x in list(L.items()) if '-' in w}); json.dump(L,open(V+'/step/list.json','w'),ensure_ascii=False,indent=0); print(len(L))
