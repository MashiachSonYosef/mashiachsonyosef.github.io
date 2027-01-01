# new lines set into a finished recording, and not one other packet of it touched. An Opus file is a row of packets of 20 ms; a line is cut out at packets that lie in the quiet
# before and after it, the new one is packed the same way, led by quiet so the packer has settled, and its packets are laid in the gap. Everything else is the published file's own bytes.
import zlib,struct,subprocess,numpy as np
REV=bytes(int(f'{i:08b}'[::-1],2) for i in range(256)); rev32=lambda x: int(f'{x:032b}'[::-1],2)
def crc(b): return rev32(zlib.crc32(b.translate(REV),0xffffffff)^0xffffffff)
def read(data):   # an Ogg file -> its packets, its last granule, its serial
    P=[];part=[];at=0;G=0;ser=None
    while at<len(data):
        assert data[at:at+4]==b'OggS',at; fl,g,ser,_,_,n=struct.unpack_from('<BqIIIB',data,at+5); L=data[at+27:at+27+n]; q=at+27+n; s=q
        for x in L:
            q+=x
            if x<255: part.append(data[s:q]); P.append(b''.join(part)); part=[]; s=q
        if q>s: part.append(data[s:q])
        if g>=0: G=g
        at=q
    return P,G,ser
def write(P,G,ser):   # the two headers, each its page; then a page a second
    o=[];seq=0
    def page(pk,g,fl):
        nonlocal seq
        L=bytearray()
        for x in pk: L+=b'\xff'*(len(x)//255)+bytes([len(x)%255])
        assert len(L)<=255; h=b'OggS'+struct.pack('<BBqIIIB',0,fl,g,ser,seq,0,len(L))+bytes(L); b=b''.join(pk); c=crc(h+b); o.append(h[:22]+struct.pack('<I',c)+h[26:]+b); seq+=1
    page(P[:1],0,2); page(P[1:2],0,0); D=P[2:]; n=len(D)
    for i in range(0,n,50): k=min(n,i+50); page(D[i:k],G if k==n else k*960,4 if k==n else 0)
    return b''.join(o)
def toc(p): assert p[0]>>3 in (1,5,9,13,15,19,23,27,31) and p[0]&3==0,('not one frame of 20 ms',p[0])
def pack(pcm,rate):   # 24 kHz sound -> packets; led by ten of quiet, and the packer's own 312 samples of delay counted in
    x=np.concatenate([np.zeros((9600-312)//2),pcm,np.zeros(4*480)]).astype(np.float32); r=subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar','24000','-ac','1','-i','-','-c:a','libopus','-b:a',rate,'-application','voip','-f','ogg','-'],input=x.tobytes(),capture_output=True,check=True).stdout
    P,_,_=read(r); D=P[2:]; n=len(pcm)//480; assert len(D)>=10+n; return D[10:10+n]
def heard(path,a,z): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-ss',f'{max(0,a-.5):.3f}','-i',path,'-t',f'{z-a+.5:.3f}','-f','f32le','-ar','24000','-ac','1','-'],capture_output=True,check=True).stdout,dtype=np.float32)[int(min(a,.5)*24000):]
loud=lambda x: float(np.sqrt(np.mean(x[np.abs(x)>.01]**2)))
def lay(path,out,cuts,rate):
    """cuts: (last sound's end before it, its start, its end, the next sound's start, the new sound at 24 kHz), in seconds of this file, in order -> for each, (new start, new end, seconds all after it moves)"""
    P,G,ser=read(open(path,'rb').read()); H,D=P[:2],P[2:]; assert H[0][:8]==b'OpusHead' and struct.unpack_from('<H',H[0],10)[0]==312; [toc(x) for x in D[:3]+D[-3:]]
    o=[];at=0;res=[];moved=0
    for before,a,z,after,new in cuts:
        lead=min(.06,(a-before)/2); i0=int(np.ceil(((a-lead)*48000+312)/960-1e-6)); t0=(i0*960-312)/48000; assert before<=t0+.0005 and t0<=a+.0005,(path,a,before,t0)
        tail=min(.06,(after-z)/2); i1=int(np.ceil(((z+tail)*48000+312)/960-1e-6)); t1=(i1*960-312)/48000; assert z<=t1+.0005 and t1<=after+.0005,(path,z,after,t1)
        pad=np.zeros(int(round((a-t0)*24000))); x=np.concatenate([pad,new,np.zeros(int(round((t1-z)*24000)))]); k=int(np.ceil(len(x)/480)); x=np.concatenate([x,np.zeros(k*480-len(x))]); pk=pack(x,rate); assert at<=i0<i1
        s=t0+moved+len(pad)/24000; o+=D[at:i0]+pk; at=i1; moved+=(len(pk)-(i1-i0))*.02; res.append((s,s+len(new)/24000,round(moved,2)))
    o+=D[at:]; open(out,'wb').write(write(H+o,G+int(round(moved*48000)),ser)); return res
