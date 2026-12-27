# lucene_v1.py: the stored fields of one Lucene 3.0 segment, read by its published format
import struct
def docs(d, s):
    r = lambda x: open(f'{d}/{s}.{x}', 'rb').read(); fnm, fdx, fdt = r('fnm'), r('fdx'), r('fdt')
    def vint(b, i):
        n = k = 0
        while True:
            c = b[i]; i += 1; n |= (c & 127) << k; k += 7
            if c < 128: return n, i
    i = 0; f = struct.unpack_from('>i', fnm, 0)[0]
    n, i = vint(fnm, 0)
    if f < 0: i0 = 0; n, i = vint(fnm, 5) if fnm[:4] == b'\xfe\xff\xff\xff' else (n, i)
    names = []
    for _ in range(n): k, i = vint(fnm, i); names.append(fnm[i:i + k].decode()); i += k + 1
    for a in range(4, len(fdx), 8):
        p = struct.unpack_from('>q', fdx, a)[0]; c, p = vint(fdt, p); o = {}
        for _ in range(c):
            num, p = vint(fdt, p); bits = fdt[p]; k, p = vint(fdt, p + 1); v = fdt[p:p + k]; p += k
            if bits & 4: raise SystemExit('compressed')
            o.setdefault(names[num], []).append(v.decode() if not bits & 2 else v)
        yield o
