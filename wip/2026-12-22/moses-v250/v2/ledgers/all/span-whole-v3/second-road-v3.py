# second-road-v3.py: 22 December 2026 AD. Corpus lane (Moses). The span store v3 again, by another road: the places by looking for each run in each verse, the texts by looking for them in the reissued store.
# usage: python -I -X utf8 second-road-v3.py <the span store as served> <word numbering folder> <reissue run folder> <run folder of this build> <source cache> <legends folder>
import sys, html, json, gzip, hashlib, re, unicodedata, os, collections
OLD, NUM, RUN, HERE, SRC, LEG = sys.argv[1:7]; C = collections.Counter(); bad = []
MQ = '־'; TWELVE = {'M5', 'M7', 'M9', 'M14', 'M17', 'M18', 'M19', 'M33', 'M45', 'M46'}
letters = lambda s: ''.join(c for c in unicodedata.normalize('NFD', s) if 'א' <= c <= 'ת')
h16 = lambda s: hashlib.sha256(s.encode()).hexdigest()[:16]
load = lambda *p: json.load(open(os.path.join(*p), encoding='utf8'))
lines = lambda *p: [json.loads(l) for l in open(os.path.join(*p), encoding='utf8')]
run_of = lambda h: ' '.join(w for w in (letters(x) for x in re.split(r'[\s־]+', h)) if w)
def say(ok, what, x=None):
    C[what if ok else 'WRONG: ' + what] += 1
    if not ok: bad.append((what, x))
books = sorted(f[:-5] for f in os.listdir(OLD) if f.endswith('.json') and f != 'index.json')
was = {b: load(OLD, b + '.json') for b in books}; V3 = os.path.join(HERE, 'span-store-v3'); now = {b: load(V3, b + '.json') for b in books}; idx = load(V3, 'index.json')
for b in books:
    raw = open(os.path.join(V3, b + '.json'), 'rb').read(); say(hashlib.sha256(raw).hexdigest() == idx['books'][b]['sha256'] and len(raw) == idx['books'][b]['bytes'], 'book files that meet the index', b)
# ---- the verses as strings: every word closed by its gap, a word with a written and a read form as a wall
words = collections.defaultdict(list)
for b in books:
    for o in lines(NUM, b + '.jsonl'): words[b, o['ref']].append(o)
STR = {}
for at, q in words.items():
    s, first, last = ' ', {}, {}
    for o in q:
        first[len(s)] = o['word_number']; s += '#' if o.get('kq_sides') else letters(o['s']); last[len(s)] = o['word_number']; s += MQ if o['s'].endswith(MQ) else ' '
    STR[at] = (s, first, last)
runs, rows = {}, {}
for b in books:
    for k, q in now[b]['keys'].items():
        r = k.replace(MQ, ' '); ids = [x['row_id'] for x in q]; say(runs.setdefault(r, ids) == ids, 'keys whose list is the list of their run', k)
        for x in q:
            say(x['keys'] == [k], 'records that name their key', x['row_id']); y = {a: c for a, c in x.items() if a != 'keys'}; say(rows.setdefault((r, x['row_id']), y) == y, 'records alike in every book', x['row_id'])
GAP = '[ ' + MQ + ']'; pat = {r: re.compile('(?<=' + GAP + ')(' + r.replace(' ', GAP) + ')(?=' + GAP + ')') for r in runs}; found = collections.defaultdict(dict)
for (b, ref), (s, first, last) in STR.items():
    for r, p in pat.items():
        if r.split(' ')[0] not in s: continue
        i = 0
        while (m := p.search(s, i)): found[b][ref, first[m.start()], last[m.end()]] = (m[1], r); i = m.start() + 1
old_runs = {k.replace(MQ, ' ') for b in books for k in was[b]['keys']}
for b in books:
    P = {(p['ref'], p['first'], p['last']): p for p in now[b]['placesList']}; say(len(P) == len(now[b]['placesList']) == now[b]['places'], 'books with no place twice', b)
    mine = found[b]; say(set(mine) == set(P), 'books whose places are the places found', (b, list(set(mine) ^ set(P))[:5]))
    old = {(p['ref'], p['first'], p['last'], p['key']) for p in was[b]['placesList']}; say(old == {(*a, p['key']) for a, p in P.items() if p['key'].replace(MQ, ' ') in old_runs}, 'books whose old runs have the old places and no other', b)
    for a, p in P.items():
        k, r = mine.get(a, (None, None)); say(k == p['key'] and p['row_ids'] == runs.get(r), 'places with their key and records', a)
        near = [(q, x) for q, x in P.items() if q[0] == a[0] and q != a]; wide = [(q, x) for q, x in near if q[1] <= a[1] and q[2] >= a[2]]
        big = max(wide, key=lambda t: t[0][2] - t[0][1])[1]['key'] if wide else None
        inn = [x['key'] for q, x in near if q[1] >= a[1] and q[2] <= a[2]]; cross = [x['key'] for q, x in near if q[1] < a[1] <= q[2] < a[2] or a[1] < q[1] <= a[2] < q[2]]
        say(p['inside_of'] == big and sorted(p['contains']) == sorted(inn) and sorted(p['overlaps']) == sorted(cross), 'places with their neighbours', (b, a))
# ---- the records that stood
old = {(k.replace(MQ, ' '), x['row_id']): x for b in books for k, q in was[b]['keys'].items() for x in q}
folded = {(r, f): i for (r, i), x in rows.items() for f in x.get('folded', [])}
for (r, i), x in old.items():
    y = rows.get((r, i))
    if x['slots'][3] in TWELVE:
        say((y is not None) != ((r, i) in folded), 'old records of the twelve that stand or are folded, not both', i)
        z = y or rows[r, folded[r, i]]; say({letters(h) for h in x['slots'][6]} <= {letters(h) for h in z['slots'][6]}, 'old records of the twelve with their headwords', i)
        say(z['slots'][3] == ('M18' if x['slots'][3] == 'M17' else x['slots'][3]), 'old records of the twelve with their source', i)
    else: say(y is not None and y['slots'][1:] == x['slots'][1:] and all(y.get(a) == x.get(a) for a in ('gap', 'order_kind', 'kind', 'form_of')), 'records of other sources, letter for letter', i)
lab = lambda x: x[11] if len(x) > 11 else None
fact = lambda x, a: (x[10] or {}).get(a) if len(x) > 10 else None
for r, ids in runs.items():
    q = [rows[r, i] for i in ids]; say([x['slots'][0] for x in q] == list(range(1, len(q) + 1)), 'runs numbered from 1', r)
    n = [x['order_kind'] == 'NAME' for x in q]; say(n == sorted(n, reverse=True), 'runs with the names first', r)
    t = [(x['slots'][3], x['slots'][1], lab(x['slots'])) for x in q if 'units' in x]; say(len(t) == len(set(t)), 'runs with one record for one text', r)
    u = [(x['slots'][3], v) for x in q if 'units' in x for v in x['units']]; say(len(u) == len(set(u)), 'runs with no unit twice', r)
    for i, x in zip(ids, q):
        if 'units' in x and (r, i) not in old: say(i == h16(x['slots'][3] + '|' + x['units'][0]), 'new records named by their unit', i)
# ---- the texts, against the reissued store and its list of what had no key
store = collections.defaultdict(list); heads = []
for f in sorted(os.listdir(os.path.join(RUN, 'route-store/shards'))):
    for k, q in json.loads(gzip.open(os.path.join(RUN, 'route-store/shards', f)).read()).items():
        for x in q:
            if x[3] in TWELVE:
                store[x[3], x[1]].append(x); heads += [(run_of(h), x) for h in x[6] or [] if ' ' in run_of(h) and not re.search(r'[(),;/]', h)]
nokey = lines(RUN, 'no-key-in-the-store-v1.jsonl'); nk = collections.defaultdict(list)
for o in nokey: nk[o['m'], o['text']].append(o)
# the source's own file, for the entries that the word store never took: the text, its letters and figures alone, must stand in the entry that the unit names
nfc = lambda *p: unicodedata.normalize('NFC', open(os.path.join(*p), encoding='utf8').read()); OS = os.path.join(SRC, 'openscriptures-hebrewlexicon-2026-07-14'); raw = {}
for m, f in (('M9', 'HebrewStrong.xml'), ('M5', 'BrownDriverBriggs.xml'), ('M33', 'LexicalIndex.xml')):
    for t in re.split(r'<entry ', nfc(OS, f))[1:]: raw[m, re.search(r'id="([^"]+)"', t)[1]] = t.split('</entry>')[0]
T = os.path.join(SRC, 'stepbible-data-2026-07-14', 'Lexicons')
for f in sorted(f for f in os.listdir(T) if f.startswith('TBESH')):
    for i, l in enumerate(nfc(T, f).split('\n')): raw['M19', f'line:{i + 1}'] = l
for l in nfc(SRC, 'unabridged-bdb-2026-07-14', 'unabridged-BDB-Hebrew-lexicon.csv').split('\n'): raw['M46', l.split('\t')[0]] = l
for e in json.loads(nfc(SRC, 'biblicaltools-2026-07-12-hebrew-word-of-day.json'))['lexicon']: raw['M45', re.search(r'H\d+', json.dumps(e))[0]] = json.dumps(e, ensure_ascii=False)
for m, f in (('M7', 'stage-v240/v2/ledgers/all/legends-v1/uhal/uhal-senses-v1.jsonl.gz'), ('M18', 'stage-v239/v2/ledgers/all/legends-v1/ubs/ubs-meanings-v0.9.2.jsonl.gz')):
    for l in gzip.open(os.path.join(LEG, f), 'rt', encoding='utf8'):
        e = json.loads(l)
        for x in e.get('senses' if m == 'M7' else 'meanings', []): raw[m, e['n'] + '.' + x['sense'] if m == 'M7' else x['id']] = json.dumps(x, ensure_ascii=False)
bare = lambda t: re.sub(r'[^\w]|_', '', html.unescape(re.sub(r'<[^>]*>', ' ', t)))
in_source = lambda m, us, t: any(bare(t) in bare(raw.get((m, re.sub(r' King James$| alternate \d+$', '', u)), '')) for u in us)
where = collections.Counter(); left = []
for (r, i), x in rows.items():
    if 'units' not in x: continue
    s = x['slots']; m = s[3]; n = set(fact(s, 'n') or [])
    if any(lab(y) == lab(s) and y[2] == s[2] and y[4] == s[4] and (not n or n & set(fact(y, 'n') or [])) for y in store[m, s[1]]): where[m, 'a row of the store says it'] += 1; continue
    z = nk[m, s[2] if m == 'M14' else s[1]]
    if any(not n or n & set(o['n']) for o in z): where[m, 'the list of what had no key has it'] += 1; continue
    if in_source(m, x['units'], s[1]): where[m, 'the entry in the source says it'] += 1; continue
    where[m, 'neither'] += 1; left.append((r, i, m, x['units'], s[1][:80]))
# ---- a row of the store, and a line of the list, whose headword is a run of the text has its record at that run
have = collections.defaultdict(set); units = collections.defaultdict(set)
for (r, i), x in rows.items():
    if 'units' in x: have[r].add((x['slots'][3], x['slots'][1])); units[x['slots'][3]].update(x['units'])
npl = lines(HERE, 'entries-with-no-place-v3.jsonl'); gone = {(o['m'], u) for o in npl for u in o.get('units', [])} | {(o['m'], o['entry']) for o in npl}
whole = '\n'.join(s for s, _, _ in STR.values()); stands = lambda r: 2 <= len(r.split()) <= 6 and re.search(GAP + r.replace(' ', GAP) + GAP, whole) is not None; seen = {}
for r, x in heads:
    if r not in seen: seen[r] = stands(r)
    if seen[r]: say((x[3], x[1]) in have.get(r, ()), 'rows of the store with a headword of two words, here too', (r, x[3], x[1][:60]))
for o in nokey: say((o['m'], o['id']) in gone or o['id'] in units[o['m']], 'lines of the list with no key, here or listed as with no place', (o['m'], o['id'], o['word']))
for o in npl:
    if 'why' not in o: say(not stands(run_of(o['word'])), 'entries listed as with no place that have none', o)
led = lines(HERE, 'record-ledger-v3.jsonl'); say(sorted((o['run'], o['row_id']) for o in led) == sorted(a for a, x in rows.items() if 'units' in x), 'the ledger names every record of the twelve')
say(idx['counts'] == {'places': sum(len(now[b]['placesList']) for b in books), 'keys': len({k for b in books for k in now[b]['keys']}), 'runs': len(runs), 'records': len(rows)}, 'the counts of the index', idx['counts'])
say(not left, 'every text is met', left[:5])
out = {'checked': dict(sorted(C.items())), 'where_a_text_is_met': {f'{m}, {w}': n for (m, w), n in sorted(where.items())}, 'met_nowhere': left}
json.dump(out, open(os.path.join(HERE, 'second-road-v3.json'), 'w', encoding='utf8', newline='\n'), ensure_ascii=False, indent=1); print(json.dumps(out, ensure_ascii=False, indent=1)); print(bad[:12]); sys.exit(1 if bad else 0)
