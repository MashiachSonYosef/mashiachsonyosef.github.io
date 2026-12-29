# sword_ld_v1.py: SWORD dictionary modules (RawLD and zLD), read by their published layout, from the module's zip as it came.
import struct, zlib, zipfile
def _key(b, enc='utf-8'):
    j = b.index(b'\n'); return b[:j].rstrip(b'\r').decode('utf-8'), j + 1
def rawld(z, base, enc='utf-8'):
    idx, dat = z.read(base + '.idx'), z.read(base + '.dat'); out = []
    for i in range(0, len(idx), 6):
        o, n = struct.unpack_from('<IH', idx, i); k, j = _key(dat[o:o + n]); out.append((k, dat[o + j:o + n].decode(enc)))
    return out
def zld(z, base):
    idx, dat, zdx, zdt = (z.read(base + x) for x in ('.idx', '.dat', '.zdx', '.zdt')); cache = {}; out = []
    def block(b):
        if b not in cache:
            o, n = struct.unpack_from('<II', zdx, b * 8); cache[b] = zlib.decompress(zdt[o:o + n])
        return cache[b]
    for i in range(0, len(idx), 8):
        o, n = struct.unpack_from('<II', idx, i); k, j = _key(dat[o:o + n]); b, e = struct.unpack_from('<II', dat, o + j); x = block(b)
        eo, en = struct.unpack_from('<II', x, 4 + e * 8); out.append((k, x[eo:eo + en].rstrip(b'\x00').decode('utf-8')))
    return out
def read(path, base, drv, enc='utf-8'):
    z = zipfile.ZipFile(path); return zld(z, base) if drv == 'zLD' else rawld(z, base, enc)
