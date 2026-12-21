# Text of a simple PDF (standard library only): each page's content streams, its fonts' ToUnicode maps applied to hex strings.
import re, sys, zlib
b = open(sys.argv[1], 'rb').read()
objs = {int(m.group(1)): m.group(2) for m in re.finditer(rb'(\d+) 0 obj(.*?)endobj', b, re.S)}
def stream(o):
    m = re.search(rb'stream\r?\n(.*?)\r?\nendstream', o, re.S)
    if not m: return b''
    try: return zlib.decompress(m.group(1))
    except Exception: return m.group(1)
def ref(o, key):
    m = re.search(rb'/' + key + rb'\s+(\d+) 0 R', o)
    return int(m.group(1)) if m else None
def cmap(n):
    d = stream(objs[n]); mp = {}
    for blk in re.findall(rb'beginbfchar(.*?)endbfchar', d, re.S):
        for a, u in re.findall(rb'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>', blk):
            mp[a.decode().upper()] = bytes.fromhex(u.decode()).decode('utf-16-be', 'replace')
    for blk in re.findall(rb'beginbfrange(.*?)endbfrange', d, re.S):
        for a, z, u in re.findall(rb'<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>\s*<([0-9A-Fa-f]+)>', blk):
            w = len(a); s0 = int(a, 16); s1 = int(z, 16); u0 = int(u, 16)
            for k in range(s0, s1 + 1): mp[format(k, '0%dX' % w)] = chr(u0 + k - s0)
    return mp
def fonts_of(page):
    res = page
    r = ref(page, b'Resources')
    if r is not None: res = objs[r]
    m = re.search(rb'/Font\s*(<<.*?>>|\d+ 0 R)', res, re.S)
    if not m: return {}
    fd = m.group(1)
    if fd.endswith(b'R'): fd = objs[int(fd.split()[0])]
    out = {}
    for name, n in re.findall(rb'/(\w+)\s+(\d+) 0 R', fd):
        t = ref(objs[int(n)], b'ToUnicode')
        out[name.decode()] = cmap(t) if t is not None else {}
    return out
TOK = re.compile(rb'/(\w+)\s+[\d.]+\s+Tf|\[(.*?)\]\s*TJ|<([0-9A-Fa-f]*)>\s*Tj|(T\*|ET|Td|TD)', re.S)
pages = [n for n, o in sorted(objs.items()) if re.search(rb'/Type\s*/Page\b', o)]
text = []
for n in pages:
    page = objs[n]; fonts = fonts_of(page)
    cs = re.search(rb'/Contents\s*(\[.*?\]|\d+ 0 R)', page, re.S)
    ids = [int(x) for x in re.findall(rb'(\d+) 0 R', cs.group(1))] if cs else []
    cur = {}; line = []
    for i in ids:
        for t in TOK.finditer(stream(objs[i])):
            if t.group(1): cur = fonts.get(t.group(1).decode(), {}); continue
            if t.group(4): line.append('\n' if t.group(4) in (b'ET', b'T*') else ''); continue
            hexes = re.findall(rb'<([0-9A-Fa-f]*)>', t.group(2)) if t.group(2) is not None else [t.group(3)]
            for h in hexes:
                h = h.decode().upper(); w = 4 if any(len(k) == 4 for k in cur) else 2
                line.append(''.join(cur.get(h[k:k + w], '') for k in range(0, len(h), w)))
    text.append(''.join(line))
sys.stdout.reconfigure(encoding='utf-8'); sys.stdout.write('\n\f\n'.join(text))
