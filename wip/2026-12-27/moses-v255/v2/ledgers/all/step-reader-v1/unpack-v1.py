# unpack-v1.py: the two packed files inside STEP's installer, read without running it. usage: unpack-v1.py <exe> <out>
import sys, struct, lzma
f = open(sys.argv[1], 'rb'); f.seek(447488); f.seek(0, 2); size = f.tell(); f.seek(0)
at = 447488; f.seek(at); blob = f.read(60000000); i = blob.find(b'\xe8\xe4\x13\xd5'); f.seek(at + i + 4); n = struct.unpack('>I', f.read(4))[0]; files = []
for _ in range(n):
    k = struct.unpack('>H', f.read(2))[0]; name = f.read(k).decode(); files.append([name, None])
    files[-1][1] = struct.unpack('>Q', f.read(8))[0]
print(files, f.tell())
for name, k in files:
    d = lzma.LZMADecompressor(format=lzma.FORMAT_ALONE); out = open(sys.argv[2] + '/' + name, 'wb'); got = 0; left = k
    while left:
        c = f.read(min(1 << 20, left)); left -= len(c)
        if not d.eof: b = d.decompress(c); got += len(b); out.write(b)
    out.close(); print(name, k, '->', got, 'ended', d.eof)
print('at', f.tell(), 'of', size)
