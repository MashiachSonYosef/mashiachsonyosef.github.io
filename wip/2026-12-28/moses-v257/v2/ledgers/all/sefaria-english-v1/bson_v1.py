# bson_v1.py: a small reader of MongoDB's BSON, by its published format. Only what the Sefaria dump uses.
import struct
def _cstr(b, i):
    j = b.index(0, i); return b[i:j].decode('utf-8'), j + 1
def doc(b, i=0, top=None, skip=()):
    n = struct.unpack_from('<i', b, i)[0]; end = i + n - 1; i += 4; o = {}
    while i < end:
        t = b[i]; k, i = _cstr(b, i + 1)
        if t in (3, 4):
            m = struct.unpack_from('<i', b, i)[0]
            if k in skip: o[k] = ('SKIPPED', i, m); i += m; continue
            v = doc(b, i)[0]; i += m
            if t == 4: v = [v[x] for x in v]
        elif t == 2: m = struct.unpack_from('<i', b, i)[0]; v = b[i + 4:i + 3 + m].decode('utf-8', 'surrogatepass'); i += 4 + m
        elif t == 1: v = struct.unpack_from('<d', b, i)[0]; i += 8
        elif t == 7: v = b[i:i + 12].hex(); i += 12
        elif t == 8: v = b[i] == 1; i += 1
        elif t == 9: v = ('date', struct.unpack_from('<q', b, i)[0]); i += 8
        elif t == 10: v = None
        elif t == 16: v = struct.unpack_from('<i', b, i)[0]; i += 4
        elif t == 18: v = struct.unpack_from('<q', b, i)[0]; i += 8
        elif t == 17: v = ('ts', struct.unpack_from('<Q', b, i)[0]); i += 8
        else: raise ValueError(f'BSON type {t} at {i}')
        o[k] = v
    return o, end + 1
def each(path, skip=()):
    with open(path, 'rb') as f:
        at = 0
        while True:
            h = f.read(4)
            if len(h) < 4: return
            n = struct.unpack('<i', h)[0]; b = h + f.read(n - 4); yield at, doc(b, 0, skip=skip)[0]; at += n
def at(path, off):
    with open(path, 'rb') as f:
        f.seek(off); h = f.read(4); n = struct.unpack('<i', h)[0]; return doc(h + f.read(n - 4))[0]
