import os,sys,hashlib,hmac,datetime,urllib.request,urllib.parse,re
E=os.environ['endpoint'].rstrip('/'); B=os.environ['R2_BUCKET']; A=os.environ['access_key_id']; K=os.environ['secret_access_key']; H=urllib.parse.urlparse(E if '//' in E else 'https://'+E).netloc
def get(path,q=''):
    t=datetime.datetime.now(datetime.timezone.utc); d=t.strftime('%Y%m%d'); z=t.strftime('%Y%m%dT%H%M%SZ'); e=hashlib.sha256(b'').hexdigest(); u='/'+B+('/'+urllib.parse.quote(path) if path else '')
    c=f'GET\n{u}\n{q}\nhost:{H}\nx-amz-content-sha256:{e}\nx-amz-date:{z}\n\nhost;x-amz-content-sha256;x-amz-date\n{e}'; k=('AWS4'+K).encode()
    for x in(d,'auto','s3','aws4_request'): k=hmac.new(k,x.encode(),hashlib.sha256).digest()
    s=f'{d}/auto/s3/aws4_request'; g=hmac.new(k,f"AWS4-HMAC-SHA256\n{z}\n{s}\n{hashlib.sha256(c.encode()).hexdigest()}".encode(),hashlib.sha256).hexdigest()
    return urllib.request.urlopen(urllib.request.Request(f'https://{H}{u}'+('?'+q if q else ''),headers={'x-amz-date':z,'x-amz-content-sha256':e,'Authorization':f'AWS4-HMAC-SHA256 Credential={A}/{s}, SignedHeaders=host;x-amz-content-sha256;x-amz-date, Signature={g}'}),timeout=40)
if __name__=='__main__':
    if sys.argv[1]=='ls':
        r=get('','delimiter=%2F&list-type=2&max-keys=1000&prefix='+urllib.parse.quote(sys.argv[2],safe='')).read().decode()
        for k in re.findall(r'<Prefix>(.*?)</Prefix>',r)[1:]: print('dir',k)
        for k,z in re.findall(r'<Key>(.*?)</Key>.*?<Size>(\d+)</Size>',r,re.S): print(z,k)
    else: open(sys.argv[3],'wb').write(get(sys.argv[2]).read())
