# second-road-v1.py: 27 December 2026 AD. Corpus lane (Moses). The same rows from the program's raw files, with no help from the program, held against the build.
# usage: python -X utf8 second-road-v1.py <taken files> <TIPNR> <build>
import sys, os, re, json, zlib, struct, collections, html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lucene_v1 import docs
TAKEN, TIPNR, B = sys.argv[1:4]
wrong = checks = 0
def ck(ok, *a):
    global wrong, checks
    checks += 1
    if not ok:
        wrong += 1
        if wrong < 40: print(*[str(x)[:300] for x in a])
def raw(*p):
    with open(os.path.join(TAKEN, *p), 'rb') as h: return h.read()
def tsv(f):
    with open(os.path.join(B, f), encoding='utf-8', newline='') as h: return [l.split('\t') for l in h.read().split('\n')[:-1]][1:]
# the letters file: one Java object of twelve arrays, written in the order of their names
NAMES = ['defaultAugmentNTGreek', 'defaultAugmentOTGreek', 'defaultAugmentOTHebrew', 'greekAugStrong', 'hebrewAugStrong', 'ordinalNT', 'ordinalOTGreek', 'ordinalOTHebrewOHB', 'ordinalOTHebrewRSV', 'strongsWithAugmentsNTGreek', 'strongsWithAugmentsOTGreek', 'strongsWithAugmentsOTHebrew']
b = raw('homes/jsword/step/ordinal_strongs.dat'); i = 4; kinds, A = [], []
def utf(i): k = struct.unpack_from('>H', b, i)[0]; return b[i + 2:i + 2 + k].decode(), i + 2 + k
def cls(i):  # a class description: new or one met before
    if b[i] == 0x71: return kinds[struct.unpack_from('>I', b, i + 1)[0]], i + 5
    assert b[i] == 0x72; n, i = utf(i + 1); i += 8; h = len(handles); handles.append(n); kinds_at(h, n); i += 1; k = struct.unpack_from('>H', b, i)[0]; i += 2; fields = []
    for _ in range(k):
        t = chr(b[i]); f, i = utf(i + 1); fields.append(f)
        if t in '[L':
            if b[i] == 0x74: s, i = utf(i + 1); handles.append(s); kinds_at(len(handles) - 1, s)
            else: i += 5
    assert b[i] == 0x78 and b[i + 1] == 0x70; return (n, fields), i + 2
handles = []; kinds = collections.defaultdict(lambda: None)
def kinds_at(h, n): kinds[0x7E0000 + h] = (n, [])
assert b[:4] == b'\xac\xed\x00\x05' and b[4] == 0x73; (n, fields), i = cls(5); assert fields == NAMES; handles.append('object')
for f in NAMES:
    assert b[i] == 0x75; (n, _), i = cls(i + 1); handles.append(f); k = struct.unpack_from('>I', b, i)[0]; i += 4; c, w = {'[B': ('b', 1), '[S': ('h', 2), '[I': ('i', 4)}[n]; A.append(struct.unpack_from(f'>{k}{c}', b, i)); i += k * w
assert i == len(b); J = dict(zip(NAMES, A)); LETTER = {s: chr(c) for s, c in zip(J['strongsWithAugmentsOTHebrew'], J['defaultAugmentOTHebrew'])}
def spoken(index):  # the numbers of a verse that take another letter than the usual one, and at which of their places
    at = J['ordinalOTHebrewOHB'][index]; out = []
    if at <= 0: return out
    n = J['hebrewAugStrong'][at]; p = J['hebrewAugStrong'][at + 1:at + 1 + n]; i = 0
    while i < len(p):
        s = struct.unpack('>h', struct.pack('bb', p[i], p[i + 1]))[0]; c = p[i + 2]; i += 3
        if s < -1:
            m = p[i] & 255; i += 1
            if c < 1: c = -c; m |= 256
            out.append([-s, chr(c), m, 0])
        else: out.append([s, chr(c), None, 0])
    return out
# the entries
E = {d['strongNumber'][0]: {k: v[0] for k, v in d.items()} for d in docs(os.path.join(TAKEN, 'homes/jsword/step/entities/definition'), '_8w8') if d.get('strongNumber', [''])[0][:1] in ('H', 'G')}
def entry(tag):
    for t in (tag, tag.rstrip('ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz')[:0] or (tag[:-1] if not tag[-1].isdigit() else tag) + 'A', (tag[:-1] if not tag[-1].isdigit() else tag) + 'G'):
        if t in E: return E[t]
# the words
D = 'homes/sword/modules/texts/ztext/THOT/'; z = raw(D + 'ot.bzz'); BL = [zlib.decompress(z[a:a + n]) for a, n, u in struct.iter_unpack('<III', raw(D + 'ot.bzs'))]; V = [BL[k][o:o + n].decode() if n else '' for k, o, n in struct.iter_unpack('<IIH', raw(D + 'ot.bzv'))]
SLUG = dict(zip('Gen Exod Lev Num Deut Josh Judg 1Sam 2Sam 1Kgs 2Kgs Isa Jer Ezek Hos Joel Amos Obad Jonah Mic Nah Hab Zeph Hag Zech Mal Ps Prov Job Song Ruth Lam Eccl Esth Dan Ezra Neh 1Chr 2Chr'.split(), 'genesis exodus leviticus numbers deuteronomy joshua judges i-samuel ii-samuel i-kings ii-kings isaiah jeremiah ezekiel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi psalms proverbs job song-of-songs ruth lamentations ecclesiastes esther daniel ezra nehemiah i-chronicles ii-chronicles'.split()))
NOTES = []; mine, chap, start, used, other = collections.defaultdict(list), None, 0, collections.Counter(), collections.Counter()
for i, v in enumerate(V):
    m = re.search(r'<chapter osisID="(\w+)\.(\d+)" sID', v)
    if m: chap, start = (m[1], int(m[2])), i; v = v[m.end():]
    if not chap or i == start: ck('<w ' not in v, i, 'words before the first verse', v); continue
    special = spoken(i); n = 0; k = 0
    for t in re.findall(r'<note [^>]*>(.*?)</note>', v, re.S): k += 1; NOTES.append([SLUG[chap[0]], f'{chap[1]}:{i - start}', str(k), 'english_ref' if t.startswith('English') else 'ketiv_qere', html.unescape(t)])
    v = re.sub(r'<note .*?</note>', '', v, flags=re.S)
    for w in re.finditer(r'<w ([^>]*?)(/?)>(?:(.*?)</w>)?', v, re.S):
        a = dict(re.findall(r'(\w+)="([^"]*)"', w[1])); text = re.sub(r'<[^>]*>', '', w[3] or ''); tags = []
        for l in a.get('lemma', '').split():
            q = re.match(r'(?:strong:)?H(\d+)', l); s = int(q[1]); got = None
            for x in special:
                if x[0] == s:
                    x[3] += 1
                    if x[2] is None or x[2] >> (x[3] - 1) & 1: got = x[1]
            if got is None: got = LETTER.get(s, '')
            tags.append(f'H{s:04d}{got}')
        if s in (9014, 9015, 9016, 9019): other[f'H{s}'] += 1; continue
        n += 1; tag = ' '.join(tags); used[tag] += 1; e = entry(tag); g = e['stepGloss'] if e else 'strong:' + tag
        mine[SLUG[chap[0]]].append([SLUG[chap[0]], f'{chap[1]}:{i - start}', str(n), tag, html.unescape(text), e['accentedUnicode'] if e else g, g.split(':', 1)[1].strip() if e and ':' in g else g])
    rest = re.sub(r'<w [^>]*>.*?</w>|<[^>]*>', '', v, flags=re.S).strip()
    if rest: other['text outside a piece: ' + rest[:20]] += 1
for b_ in SLUG.values():
    t = tsv(f'words/{b_}.tsv'); ck(len(t) == len(mine[b_]), b_, 'pieces', len(t), len(mine[b_]))
    for x, y in zip(t, mine[b_]):
        ck(x[:4] == y[:4], 'place or tag', x, y); ck(x[4].replace(' ', ' ').split() == y[4].split() and x[4].endswith('  '), 'hebrew', x, y); ck(x[5] == y[5], 'vocab hebrew', x, y); ck(x[6] == y[6] or not entry(x[3]) and x[6] == 'strong:' + x[3], 'vocab english', x, y)
t = tsv('notes-v1.tsv'); ck(sorted(t) == sorted(NOTES), 'notes', len(t), len(NOTES), [x for x in t if x not in NOTES][:3], [x for x in NOTES if x not in t][:3])
# the entries again
bare = lambda s: ''.join(c for c in re.sub(r'<[^>]*>', '', s) if c.isalnum() or __import__('unicodedata').category(c)[0] in 'LN').lower()
T = open(TIPNR, encoding='utf-8').read(); REC = collections.defaultdict(str)
for r in T.split('\n$'):
    k = bare(r)
    for s in set(re.findall(r'[HG][0-9]{4}[A-Za-z]?', r)): REC[s] += '|' + k
rows = collections.defaultdict(list); [rows[r[0]].append(r[1:]) for r in tsv('entries-v1.tsv')]
H = sorted(s for s in E if s[0] == 'H'); ck(sorted(rows) == H, 'entries', len(rows), len(H)); P = 'ONLINE_BIBLE_PERMISSION'; leaks = 0; opened = {}
for s in H:
    d = E[s]; y = [(k, d[f], '') for k, f in (('hebrew', 'accentedUnicode'), ('transliteration', 'stepTransliteration'), ('gloss', 'stepGloss'), ('short', 'shortDefinition')) if d.get(f)]; med = d.get('mediumDefinition', ''); out = kept = 0
    if med.strip():
        if d['STEP_Type'] in ('word', 'verb'): y.append(('meaning', '', P)); out = 1
        else:
            for p in re.split(r'<[Bb][Rr]>|(?=§)', med):
                q = bare(p)
                if not q: continue
                if p[0] != '§' and q in REC[s]: y.append(('meaning', p.rstrip('\t\r\n'), '')); kept += 1
                else: y.append(('meaning', '', P if p[0] == '§' else 'NOT_IN_STEPS_NAMES_FILE')); out += 1
    if d.get('briefDefinition'): y.append(('brief', d['briefDefinition'], ''))
    y.append(('type', d['STEP_Type'], '')); x = [tuple(r[1:]) for r in rows[s]]; ck(x == y, s, x, y); ck([r[0] for r in rows[s]] == [str(k + 1) for k in range(len(x))], s, 'n')
    if out: opened[s] = [s, str(used[s]), str(out), str(kept), 'yes' if d.get('shortDefinition') else 'no']
ck({r[0]: r for r in tsv('left-out-v1.tsv')} == opened, 'the list of what is left out')
# no text of a left-out Meaning stands in any file of the build
every = '\n'.join(open(os.path.join(B, f), encoding='utf-8').read() for f in ('entries-v1.tsv', 'related-v1.tsv', 'legend-v1.tsv', 'left-out-v1.tsv')); lines = set(re.split(r'[\t\n]', every)); seen = 0
for s in H:
    if E[s]['STEP_Type'] in ('word', 'verb'):
        for p in re.split(r'<[Bb][Rr]>', E[s].get('mediumDefinition', '')):
            if len(p) >= 25: seen += 1; ck(p not in lines and p.strip() not in lines, s, 'a left-out line stands in the build', p[:60])
# the related words. Eleven numbers stand twice, with a small and with a capital letter, and are two entries. The program looks a related number up with no regard to that and may show the other of the two.
LOW = collections.defaultdict(list); [LOW[k.lower()].append(k) for k in E]; pairs = sorted(k for v in LOW.values() if len(v) > 1 for k in v); swapped = 0
R = collections.defaultdict(list); [R[r[0]].append(r[1:]) for r in tsv('related-v1.tsv')]
for s in H:
    d = E[s]; got = [r[2:] for r in R[s] if r[1] == 'related']; ask = {k.lower(): k for k in re.split(r'[ ,]+', d.get('relatedNumbers', '')) if k}; want = {k for k in ask if any(E[e].get('stopWord') != 'true' and E[e].get('popularity') != '0' for e in LOW.get(k, []))}
    ck({g[0].lower() for g in got} == want, s, 'related', {g[0].lower() for g in got} ^ want)
    for g in got: e = E[g[0]]; swapped += g[0] != ask[g[0].lower()]; ck(g == [g[0], e['stepGloss'], e.get('stepTransliteration', ''), e['accentedUnicode']], s, 'related', g)
    ck([r[1:] for r in R[s] if r[1] != 'related'] == [['table: ' + t[0], t[1], t[2] or '', t[5] or '', t[4] or ''] for t in json.loads(d.get('STEP_DetailLexicalTag') or '[]')], s, 'table')
F = json.load(open(os.path.join(B, 'figures-v1.json'), encoding='utf-8')); ck(F['pieces'] == sum(map(len, mine.values())) and F['tags_in_the_text'] == len(used), 'figures')
print(f"{F['pieces']} pieces, {len(H)} entries, {seen} left-out lines looked for, {checks} checks, {wrong} wrong"); print('in the raw text and not on the vocabulary page:', dict(other)); print(f'{len(pairs)} entries whose numbers part only by a small or capital letter, {swapped} related rows show the other of the two:', ' '.join(pairs)); sys.exit(1 if wrong else 0)
