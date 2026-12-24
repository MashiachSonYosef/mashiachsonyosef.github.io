# second-road-v1.py: 23 December 2026 AD. Corpus lane (Moses). The sources read again by another cleaner, and every line of the build held against them.
# usage: python -I -X utf8 second-road-v1.py <sources> <marks-v1.2 folder> <build>
import sys, os, re, json, collections
S, M, B = sys.argv[1:4]
wrong = checks = 0
def ck(ok, *a):
    global wrong, checks
    checks += 1
    if not ok: wrong += 1; print(*a)
def rd(*p):
    with open(os.path.join(*p), encoding='utf-8') as h: return h.read()
def jl(*p): return [json.loads(x) for x in rd(*p).splitlines()]
MACR, BREV, CIRC, ACUT = map(chr, (0x304, 0x306, 0x302, 0x301))
LETTER = {'a-ring-macr': 'å' + MACR, 'a-ring-brev': 'å' + BREV, 'a-ring-circ': 'å' + CIRC, 'a-dier-macr': 'ǟ', 'a-dier-brev': 'ä' + BREV, 'a-di-ma-ac': 'ǟ' + ACUT, 'a-macr-acut': 'ā' + ACUT}
RAISED = dict(zip('eaoi', 'ᵉᵃᵒᶦ'))
IN, OUT = chr(1), chr(2)  # a margin letter stands between these two
def parts(t, i):  # from after «{{» to its own «}}»: the parts, and where it ends
    out, cur = [], ''
    while t[i:i+2] != '}}':
        if t[i:i+2] == '{{': v, i = parts(t, i + 2); cur += say(v)
        elif t[i] == '|': out.append(cur); cur = ''; i += 1
        else: cur += t[i]; i += 1
    return out + [cur], i + 2
def say(v):
    n, a = v[0].strip(), v[1:]
    kv = {x.split('=', 1)[0].strip(): x.split('=', 1)[1] for x in a if re.match(r'\s*[a-z]+\s*=', x)}
    pl = [x for x in a if not re.match(r'\s*[a-z]+\s*=', x)]
    if n == 'GHGheb': return ' '.join(kv[k] for k in ('text', 'pron', 'translate') if kv.get(k))
    if n == 'GHGbible-ref': return kv['book'] + ' ' + ':'.join(kv[k] for k in ('chapter', 'verse') if kv.get(k))
    if n == 'GHGpar': return pl[1] if 'nonumber' in kv else ('' if 'nosign' in kv else '§§ ' if 'doublesign' in kv else '§ ') + ' '.join(pl)
    if n == 'GHGcite': return kv['title']
    if n == 'GHGtranslit': return LETTER[pl[0]]
    if n == 'GHGmargin-letter': return IN + pl[0] + ' ' + pl[1] + OUT
    if n == 'GHGpar-heading': return IN + pl[0] + OUT
    if n == 'lang': return pl[1]
    return pl[0] if pl and n in ('GHGterm', 'GHGpron', 'GHGtranslate', 'abbr', 'nowrap', 'center', 'polytonic', 'smaller', 'GHGpage', 'Hyphenated word start', 'Hyphenated word end') else ''
def plain(t):
    t = re.sub(r'(?s)<noinclude>.*?</noinclude>|<!--.*?-->|<ref group="critic">.*?</ref>', '', t).replace("'''", '').replace("''", '')
    t = re.sub(r'<sup>(.*?)</sup>', lambda m: RAISED.get(m[1], m[1]), t)
    o, i = '', 0
    while i < len(t):
        if t[i:i+2] == '{{': v, i = parts(t, i + 2); o += say(v)
        else: o += t[i]; i += 1
    return re.sub(r'<ref[^>]*/>', '', o)
MARGIN = re.compile(IN + '([^' + OUT + ']*)' + OUT)
one = lambda s: re.sub(r'\s+', ' ', MARGIN.sub('', s))
P = {}
for d in ('gkc-55', 'gkc'):
    for p in json.loads(rd(S, d, 'pages.json'))['query']['pages']: P[int(p['title'].rsplit('/', 1)[1])] = p
main, note, secs, last = {}, {}, {}, None
for n in sorted(P):
    t = plain(P[n]['revisions'][0]['slots']['main']['content'])
    note[n] = one(' '.join(re.findall(r'(?s)<ref[^>]*>(.*?)</ref>', t))); t = re.sub(r'(?s)<ref[^>]*>.*?</ref>', '', t); t = re.sub(r'<[^>]*>', '', t)
    m = [x.strip() for x in MARGIN.findall(t)]; secs[n] = ([last] if last else []) + m; last = secs[n][-1] if secs[n] else last; main[n] = t
def there(q, scan, nt=False):
    if nt: return q in note[scan]
    a, b = one(main[scan]).strip(), one(main.get(scan + 1, '')).strip()
    return q in a or q in a + ' ' + b or q in a + b
R, K, C = jl(B, 'readings-v1.jsonl'), jl(B, 'marks-v1.jsonl'), json.loads(rd(B, 'classes-v1.json'))
def quote(q, who):
    ck(there(q['text'], q['scan'], q.get('note')), who, 'not on scan', q['scan'], q['text'])
    s = q['section'][2:]; ck(s == '5 n' and q['scan'] < 60 or s in secs[q['scan']], who, 'section', s, secs[q['scan']])
for c in C:
    for q in c['said']: quote(q, c['id'])
# the lists, by the heads that stand over them in the book
whole = '\n\n'.join(main[n] for n in range(82, 88)); marg = [(m.start(), m[1].strip()) for m in MARGIN.finditer(whole)]
side = {'15 f': ('I', 'divides'), '15 g': ('I', 'joins'), '15 h': ('II', 'divides'), '15 i': ('II', 'joins')}; seen = {}
for i, (a, s) in enumerate(marg):
    if s not in side: continue
    seg = whole[a:marg[i+1][0]]; head = 'Disjunctive|Distinctiv' if side[s][1] == 'divides' else 'Conjunctiv'
    ck(re.search(head, one(whole[max(0, a - 160):a + 160])), s, 'no head', one(whole[max(0, a - 160):a + 160]))
    for m in re.finditer(r'(?m)^(?:' + IN + '[^' + OUT + ']*' + OUT + r')?\s*\[?(\d+)(?: ([ab]))?\. \(', seg): seen[f'{side[s][0]}.{m[1]}{m[2] or ""}'] = (side[s][1], int(m[1]), s)
mine = {r['id']: r for r in R if r['system']}; ck(set(mine) == set(seen), 'entries', set(mine) ^ set(seen))
for k, r in mine.items():
    if k not in seen: continue
    sd, num, sc = seen[k]; ck(r['entry']['section'] == '§ ' + sc, k, 'entry section', r['entry']['section']); ck(r['number'] == num, k, 'number'); ck(r['joins_or_divides'] == (None if k == 'II.20' else sd), k, 'side'); ck(r['rank'] == (num if sd == 'divides' and r['system'] == 'I' else None), k, 'rank')
    e = r['entry']; ck(there(e['text'], e['scan']), k, 'entry text', e['text']); ck(not r['stands'] or r['stands'] in e['text'] or r['stands'] in note[e['scan']], k, 'stands')
every = ' '.join(one(main[n]) + ' ' + note[n] for n in sorted(P))
for r in R:
    for q in (r['does'] or []) + ([r['rank_words']] if 'rank_words' in r else []): quote(q, r['id'])
    for n in r['names'] + ([r['name_means']] if r['name_means'] else []): ck(n in every, r['id'], 'name', n)
# Unicode's files and the counts
U = {}
for l in rd(S, 'unicode', 'UnicodeData.txt').splitlines():
    a = l.split(';'); c = int(a[0], 16)
    if 0x591 <= c <= 0x5C7: U[a[0]] = a
blk = re.split(r'(?m)^(?=[0-9A-F]{4,6}\t)', rd(S, 'unicode', 'NamesList.txt')); NL = {b[:4]: b.split('\n@')[0].splitlines() for b in blk if b[4:5] == '\t'}
ck([k['cp'][2:] for k in K] == sorted(U), 'the marks')
cnt = collections.defaultdict(collections.Counter); D = os.path.join(M, 'marks-v1.2'); low = [f.split('.')[0].lower() for f in os.listdir(D)]
ck(len(low) == 39 and sum(b[:2] == 'ps' or b[:4] == 'prov' or b == 'job' for b in low) == 3, 'books', low)
for f in sorted(os.listdir(D)):
    b = f.split('.')[0].lower()
    for o in jl(D, f):
        if o.get('header'): continue
        cv = tuple(map(int, o['ref'].split(':'))); s = 'II' if b[:2] == 'ps' or b[:4] == 'prov' or (b == 'job' and (3, 2) <= cv <= (42, 6)) else 'I'
        for ch in o['s']: cnt['U+%04X' % ord(ch)][s, 'all'] += 1
        for x in o['x']:
            if x['cp'] in ('U+05BC', 'U+05BD'): cnt[x['cp']][s, x['class']] += 1
for k in K:
    h = k['cp'][2:]; u = k['unicode']; a = U[h]; t = NL[h]
    ck((u['name'], u['category'], u['combining_class']) == (a[1], a[2], int(a[3])) and t[0] == h + '\t' + a[1], h, 'name')
    for f, g in (('aliases', '='), ('notes', '*'), ('see', 'x')): ck(u[f] == [x[3:] for x in t[1:] if x.startswith('\t' + g + ' ')], h, f, u[f], t)
    ck(k['readings'] == [r['id'] for r in R if k['cp'] in r['marks'] or r.get('stroke') == k['cp']], h, 'readings')
    ck({(s, c): n for s, v in (k['count'] or {}).items() for c, n in v.items()} == dict(cnt.get(k['cp'], {})) and ('count_null' in k) == (k['count'] is None), h, 'count', k['count'], cnt.get(k['cp']))
print(f'{len(R)} readings, {len(K)} marks, {checks} checks, {wrong} wrong'); sys.exit(1 if wrong else 0)
