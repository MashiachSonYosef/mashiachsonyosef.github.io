import sys,json,numpy as np,soundfile as sf,onnxruntime as ort,subprocess,time
from kokoro_onnx import Kokoro
o=ort.SessionOptions(); o.intra_op_num_threads=1; o.inter_op_num_threads=1
k=Kokoro.from_session(ort.InferenceSession('m/kokoro-v1.0.onnx',o,providers=['CPUExecutionProvider']),'m/voices-v1.0.bin')
EN=["In beginning, he created, God, the heavens and the earth.","And the earth was formlessness and emptiness, and darkness was over the surface of the deep.","And the spirit of God was hovering over the surface of the waters.","And he said, God: let it be light! And there was light."]
HE=["beʁeʃˈit baʁˈa elohˈim, ˈet haʃamˈajim veˈet haˈaʁets.","vehaˈaʁets hajetˈa tˈohu vavˈohu, veχˈoʃeχ al penˈej tehˈom.","veʁˈuaχ elohˈim, meʁaχˈefet al penˈej hamˈajim.","vajˈomeʁ elohˈim, jehˈi ˈoʁ. vajehi ˈoʁ."]
def mix(s):
    w=[(x.split('*')[0],float(x.split('*')[1])) for x in s.split('+')]; return sum(k.get_voice_style(n)*f for n,f in w)
for job in sys.argv[1:]:
    lang,v,sp,name,lift=job.split(':'); v=mix(v) if '*' in v else v; t=time.time(); parts=[]
    H2=[["beʁeʃˈit, baʁˈa elohˈim,","ˈet haʃamˈajim, veˈet haˈaʁets."],["vehaˈaʁets, hajetˈa tˈohu, vavˈohu; veχˈoʃeχ, al penˈej tehˈom,","veʁˈuaχ elohˈim; meʁaχˈefet, al penˈej hamˈajim."],["vajˈomeʁ elohˈim, jehˈi ˈoʁ,","vajehi ˈoʁ."]]
    flow=[(c,.75 if i==len(v_)-1 else .4) for v_ in (json.load(open('phrases.json')) if lang=='en' else H2) for i,c in enumerate(v_)]
    for x,gap in flow:
        a,sr=k.create(x,voice=v,speed=float(sp),lang='en-us',is_phonemes=lang=='he'); parts+= [a,np.zeros(int(sr*gap),dtype=np.float32)]
    a=np.concatenate(parts); n=f'out/{lang}-{name}'; sf.write(n+'.wav',a,sr)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-i',n+'.wav','-af',f'asetrate={int(24000*float(lift))},aresample=24000,atempo={1/float(lift):.4f}','-ac','1','-b:a','64k',n+'.mp3'],check=True)
    print(n,round(len(a)/sr,1),'s audio in',round(time.time()-t,1),'peak',round(float(abs(a).max()),2),flush=True)
