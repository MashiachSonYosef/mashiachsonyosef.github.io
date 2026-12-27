# jre-v1.py: the Java that comes inside STEP's installer. usage: jre-v1.py <exe> <out>
import sys, zlib
f = open(sys.argv[1], 'rb'); f.seek(447488); b = f.read(47778726 - 447488); t = bytes(x ^ 0x88 for x in range(256)); b = b.translate(t); at = -1
while True:
    at = b.find(b'\x1f\x8b\x08', at + 1)
    if at < 0: break
    try:
        d = zlib.decompressobj(31); o = d.decompress(b[at:])
        print(at, len(o), d.eof, o[:60])
        if len(o) > 20000000: open(sys.argv[2] + '/jre.tar', 'wb').write(o); break
    except zlib.error as e: pass
