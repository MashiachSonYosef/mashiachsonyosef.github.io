# second-road-v13.py: 23 December 2026 AD. Corpus lane (Moses). The lattice v13 worked out again from RULE.md, RULE-v1.1.md, RULE-v1.2.md and RULE-v1.3.md, in another language, and every word of it held against v12.
# usage: python -I -X utf8 second-road-v13.py <lattice v12 candidate folder> <reissue run folder> <word numbering folder> <source cache> <run folder of this build>
import sys, json, gzip, hashlib, re, unicodedata, os, collections, glob, csv, io
V12, RUN, NUM, SRC, HERE = sys.argv[1:6]; C = collections.Counter(); bad = []
def say(ok, what, x=None):
    C[what if ok else 'WRONG: ' + what] += 1
    if not ok and len(bad) < 60: bad.append((what, str(x)[:300]))
sha = lambda b: hashlib.sha256(b).hexdigest()
gz = lambda p: (json.loads(l) for l in gzip.open(p, 'rt', encoding='utf8', newline='\n') if l.strip())
here = lambda f: os.path.join(HERE, f)
# ---- the files meet their own list
man = json.load(open(here('lattice-v13.json'), encoding='utf8'))
for f, o in man['files'].items(): b = open(here(f), 'rb').read(); say(sha(b) == o['sha256'] and len(b) == o['bytes'], 'files that meet the list', f)
say(sorted(os.listdir(HERE)) == sorted([*man['files'], 'lattice-v13.json']), 'no other file in the folder', os.listdir(HERE))
# ---- the store
store = {}
for f in glob.glob(os.path.join(RUN, 'route-store', 'shards', '*.bin')): store.update(json.loads(gzip.open(f).read()))
# ---- characters. A letter with its marks, as a list of (letter, set of marks)
HEB = re.compile('[א-ת]'); VOWEL = set(map(chr, range(0x5B0, 0x5BC))); SHAPE = VOWEL | {'\u05BC', '\u05C1', '\u05C2'}
def pointing(s):
    out = []
    for c in unicodedata.normalize('NFKD', s.replace('\u034F', '')):
        if c == '\u05C7': c = '\u05B8'
        if 'א' <= c <= 'ת': out.append((c, []))
        elif c in SHAPE and out: out[-1][1].append(c)
        elif c in SHAPE: out.append(('', [c]))
    return out
def form(s, joined=False):
    p = pointing(s)
    if p and '\u05BC' in p[0][1] and (p[0][0] in 'בגדכפת' or joined and p[0][0] and p[0][0] not in 'הו'): p[0] = (p[0][0], [m for m in p[0][1] if m != '\u05BC'])
    return tuple((c, tuple(m)) for c, m in p)
def pointed(s):
    n = unicodedata.normalize('NFKD', s); return any(c in VOWEL for c in n) or 'ו\u05BC' in n
heads = {}
def H(h):
    if h not in heads: heads[h] = form(h) if pointed(h) else None
    return heads[h]
def cards(k): return store.get(k) or []
forms = {}
def of(k):
    if k not in forms: forms[k] = [{H(h) for h in (r[6] or [])} - {None} for r in cards(k)]
    return forms[k]
def grade(k, s):
    w = {form(s), form(s, True)}; return ''.join('n' if not v else 'm' if v & w else 'x' for v in of(k))
# ---- the two word-by-word sources, by the ties of the numbering
ties = collections.defaultdict(set); books = [os.path.basename(f)[:-6] for f in glob.glob(os.path.join(NUM, '*.jsonl'))]
for b in books:
    for l in open(os.path.join(NUM, b + '.jsonl'), encoding='utf8', newline='\n'):
        if l.strip():
            o = json.loads(l)
            for t in (o.get('tahot') or {}).get('tied') or []: ties[t['file'], t['line']].add((b, o['ref']))
            for x in o.get('macula_xml_ids') or []: ties[x].add((b, o['ref']))
BIDI = re.compile('[\u200e\u200f\u202a-\u202e\u2066-\u2069]'); clean = lambda s: re.sub(r'\s+', ' ', BIDI.sub('', s)).strip()
MARK = re.compile('[\u0591-\u05bd\u05bf\u05c0-\u05c5\u05c7]'); keyof = lambda s: unicodedata.normalize('NFC', re.sub(r'\s+', ' ', BIDI.sub('', MARK.sub('', unicodedata.normalize('NFD', s.strip()))))).strip()
EMPTY = {'no gloss', 'unknown', 'tbd', 'n/a'}; english = lambda t, n: 0 < len(t.encode('utf-16-le')) // 2 <= n and re.search('[A-Za-z]', t) and t.lower() not in EMPTY
says = collections.defaultdict(set); whole = set()   # (book, ref), key -> (english, source)
for f in glob.glob(os.path.join(SRC, 'stepbible-data-2026-07-14', '**', 'TAHOT*.txt'), recursive=True):
    name = re.match(r'TAHOT [A-Za-z]+-[A-Za-z]+', os.path.basename(f))[0]
    for n, l in enumerate(open(f, encoding='utf8', newline='').read().split('\n'), 1):
        at = ties.get((name, n)); c = l.rstrip('\r').split('\t')
        if not at or len(c) < 6: continue
        h, e = c[1].strip().split('/'), c[3].strip().split('/')
        if len(h) != len(e): C['TAHOT words whose parts and English parts differ in number'] += 1; continue
        q = []                       # each part: its place, its letters, and a maqaf written after it
        for i, x in enumerate(h):
            base, *rest = x.split('\\')
            if HEB.search(base): q.append((i, base))
            q += [(None, '־') for z in rest for y in z if y == '־']
        real = [i for i, _ in q if i is not None]; seen = set()
        for a in range(len(q)):
            for z in range(a, len(q)):
                part = [i for i, _ in q[a:z + 1] if i is not None]
                if not part: continue
                t = clean('/'.join(e[part[0]:part[-1] + 1])); k = keyof(''.join(x for _, x in q[a:z + 1]))
                if not HEB.search(k) or not english(t, 1200) or (re.sub(r'\s', '', k), t) in seen: continue
                seen.add((re.sub(r'\s', '', k), t))
                for v in at:
                    says[v, k].add((t, 'M4'))
                    if part == real: whole.add((v, k, t))
ODD = re.compile("[^\u0590-\u05ff'\"\u2018\u2019\u201c\u201d\u2010-\u2015-]"); LATIN = re.compile('[^\u0020-\u007e\u00a0-\u024f\u2010-\u2027\u2030-\u205e]'); NONE = re.compile(r'(?:unknown|no gloss|n/?a|tbd|null|nil|\?+|[-\u2013\u2014]+)', re.I)
rows = open(os.path.join(SRC, 'macula-hebrew-2026-07-15', 'macula-hebrew.tsv'), encoding='utf8', newline='').read().split('\n'); col = rows[0].rstrip('\r').split('\t'); I = {c: i for i, c in enumerate(col)}
for l in rows[1:]:
    c = l.split('\t')
    if len(c) < 5: continue
    at = ties.get(clean(c[I['xml:id']])); h, t = clean(c[I['text']]), clean(c[I['english']])
    if not at or not HEB.search(h) or ODD.search(h) or clean(c[I['class']]) == 'x' or not english(t, 400) or LATIN.search(t) or NONE.fullmatch(t): continue
    for v in at: says[v, keyof(h)].add((t, 'M3'))
C['(verse, key) pairs the two sources read'] = len(says)
asked = set()
def names(k, v):
    asked.add((v, k)); a = says.get((v, k))
    if not a: return []
    return [i for i, r in enumerate(cards(k)) if any((r[1], m) in a for m in [r[3]] + [x[0] for x in ((r[10] or {}) if len(r) > 10 else {}).get('also', [])])]
# ---- the score of the lemma, from its description
STOP = set('to the a an of in and or i me my you your he him his she her it its we us our they them their is are am was were be been being will shall would should may might must can could do does did has have had let not no so that this which who whom as at by for from on with into unto upon over under before after up out off'.split())
def norm(s):
    s = unicodedata.normalize('NFKD', s.lower()); depth = -1
    while depth != len(s): depth = len(s); s = re.sub(r'\([^()]*\)', '', s)
    s = ' '.join(re.sub('[^a-z ]', ' ', re.sub(r'[<>\[\]~]', '', s)).split(' ')); s = re.sub(' +', ' ', s).strip(' ')
    return s[3:] if s.startswith('to ') else s
def stem(w):
    if w.endswith('ies') and len(w) > 4: w = w[:-3] + 'y'
    elif len(w) > 4 and w.endswith(('ses', 'xes', 'zes', 'ches', 'shes')): w = w[:-2]
    elif w.endswith('s') and len(w) > 3 and not w.endswith('ss'): w = w[:-1]
    return w[:-3] if w.endswith('ing') and len(w) > 5 else w
said = {}
def phrase(n):
    if n not in said: said[n] = (n, [x for x in map(stem, (w for w in n.split(' ') if w and w not in STOP)) if len(x) > 2])
    return said[n]
def meet(a, b): return 3 if a[0] == b[0] else 0 if not a[1] or not b[1] else 2 if a[1][0] == b[1][0] else 1 if set(a[1]) & set(b[1]) else 0
parts = {}
def of_text(t):
    if t not in parts: q = [x for x in re.split('[/;,:]', t)]; parts[t] = ([phrase(n) for n in map(norm, q) if n], len(t.split()))
    return parts[t]
def order(L):
    vf = form(L['macula']); w = [phrase(x) for m in ('macula', 'tahot') for x in (L['witnesses'].get(m) or [])]; q = []
    for i, r in enumerate(cards(L['key'])):
        v = of(L['key'])[i]; alts, n = of_text(r[1]); m = max([meet(a, b) for a in alts for b in w] or [0]); q.append((0 if vf in v else 2 if v else 1, -m, n if m else 0, i))
    return [x[3] for x in sorted(q)], ''.join(str(x[0]) for x in q), ''.join(str(-x[1]) for x in q)
# ---- the shared files
table = {o['key']: o for o in gz(here('cards-v13.jsonl.gz'))}
for k, o in table.items(): say(o['rows'] == [[r[0], r[3], sha(r[1].encode())[:16]] for r in cards(k)], 'keys whose cards are the rows of the store', k)
G = {(o['key'], o['surface']): o['grades'] for o in gz(here('grades-v13.jsonl.gz'))}
for (k, s), g in G.items(): say(g == grade(k, s), 'grade lines that come out the same', (k, s))
S = list(gz(here('lemma-sorts-v13.jsonl.gz')))
for o in S: q, t, s = order({'key': o['key'], 'macula': o['lemma'], 'witnesses': o['witnesses']}); say((q, t, s) == (o['order'], o['tier'], o['score']), 'orders of a lemma that come out the same', (o['key'], o['lemma']))
# ---- every word, against v12
used, usedS, usedK = set(), set(), set(); lost = 0
def lemma(a, b, v):
    if not a: return say(a == b, 'words with no lemma', v)
    drop = ('sorted_route_index', 'score_of_index', 'tier_of_index', 'top_score', 'in_routes', 'key_cards_in_book'); usedK.add(a['key'])
    say({x: y for x, y in a.items() if x not in drop} == {x: y for x, y in b.items() if x not in ('key_cards', 'in_routes', 'sort')}, 'lemmas with every fact of v12', v)
    n = len(cards(a['key'])); has = not a['same_as_form'] and n > 0; say(b['key_cards'] == n and b['in_routes'] == has and ('sort' in b) == has, 'lemmas with the right count of cards', (v, a['key']))
    if has: o = S[b['sort']]; usedS.add(b['sort']); say((o['key'], o['lemma'], o['witnesses']) == (a['key'], a['macula'], a['witnesses']), 'lemmas that name their own order', v)
for b in sorted(books):
    old, new = list(gz(os.path.join(V12, 'positions-%s-v12.jsonl.gz' % b))), list(gz(here('positions-%s-v13.jsonl.gz' % b))); say(len(old) == len(new), 'books with as many lines', b)
    for p, q in zip(old, new):
        v = (b, p['ref']); w = lambda o: {x: y for x, y in o.items() if x not in ('megacompspan', 'lemma', 'span_megacompspans', 'pieces')}
        say(w(p) == w(q) and list(p) == list(q), 'words with every fact of v12', (v, p['i']))
        if p.get('pieces') != q.get('pieces'): lost += 1; t = q['pieces'][0]; say((b, p['ref'], p['i'], t['tag'], t['english_tahot']) == ('genesis', '14:17', 4253, 'H3540', 'Kedor-laomer') and p['pieces'][1:] == q['pieces'][1:], 'the piece that gets its tag back', (v, t))
        if 'lemma' in p: lemma(p['lemma'], q['lemma'], v)
        say(len(p['megacompspan']) == len(q['megacompspan']), 'words with as many readings', v)
        for m, n in zip(p['megacompspan'], q['megacompspan']):
            k = m['key']; cut = lambda o: {x: y for x, y in o.items() if x not in ('route_grades', 'names_this_verse', 'whole_route_count', 'components', 'lemma', 'gaps')}; say(cut(m) == cut(n), 'readings of a word with every fact of v12', (v, k))
            num = len(cards(k)); usedK.add(k); say(n['whole_route_count'] == num, 'readings of a word with the right count of cards', (v, k)); say(n['names_this_verse'] == names(k, v), 'readings of a word that name the right cards', (v, k, n['names_this_verse'], names(k, v)))
            say([{**c, 'route_count': len(cards(c['surface']))} for c in m['components']] == n['components'], 'readings whose components have the right counts', (v, k)); usedK.update(c['surface'] for c in m['components'])
            none = not num and not any(cards(c['surface']) for c in m['components']); say(n['gaps'] == [g for g in m['gaps'] if g != 'NO_ROUTE_ANYWHERE'] + (['NO_ROUTE_ANYWHERE'] if none else []), 'readings with the right gaps', (v, k))
            if num: used.add((k, m['surface'])); say((k, m['surface']) in G, 'readings that have their grade line', (v, k))
            if 'lemma' in m: lemma(m['lemma'], n['lemma'], v)
        for m, n in zip(p.get('span_megacompspans') or [], q.get('span_megacompspans') or []):
            cut = lambda o: {x: y for x, y in o.items() if x not in ('cards_by_key', 'combined_route_count', 'gaps')}; ks = list(dict.fromkeys(m['keys'].values())); usedK.update(ks); has = [k for k in ks if cards(k)]
            for k in has: used.add((k, m['source_token'])); say((k, m['source_token']) in G, 'spans that have their grade line', (v, k))
            say(cut(m) == cut(n) and n['cards_by_key'] == [{'key': k, 'route_count': len(cards(k)), 'names_this_verse': names(k, v)} for k in has] and n['combined_route_count'] == sum(len(cards(k)) for k in has), 'spans with every fact of v12 and the right cards', (v, ks))
            gap = [] if has else ['NO_CARD_AT_THIS_SPELLING'] if not m['is_scribal_spelling'] else ['NO_COMPOUND_SOURCE'] if m['compound_corpus_occurrences'] >= 10 else ['NOT_LEXICALISED_NO_COMPOUND_EXPECTED']; say(n['gaps'] == gap, 'spans with the right gap', (v, ks))
say(lost == 1, 'one piece changed and no other', lost); say(used == set(G), 'the grade lines are those the text asks, no more', len(used ^ set(G))); say(usedS == set(range(len(S))), 'the orders are those the text asks, no more', len(S)); say({k for k in usedK if cards(k)} == set(table), 'the keys with cards are those the text names, no more', len(table))
# ---- rule 12, amended
gone = set()
for (v, k), a in says.items():
    if (v, k) not in asked: continue
    for t, m in a:
        if any(r[1] == t and m in [r[3]] + [x[0] for x in ((r[10] or {}) if len(r) > 10 else {}).get('also', [])] for r in cards(k)): C['readings with a card'] += 1
        else: say(m == 'M4' and (v, k, t) not in whole, 'readings with no card that are only a part of a TAHOT word', (v, k, t, m)); gone.add((v[0], v[1], k, t))
listed = {(o['book'], o['ref'], o['key'], o['english']) for o in map(json.loads, open(here('parts-with-no-card-v13.jsonl'), encoding='utf8'))}; say(listed == gone, 'the list of parts with no card is the same', len(listed ^ gone))
# ---- the Hebrew in English letters, against v12's own marks
mark = {}
for b in sorted(books):
    for o in gz(os.path.join(V12, 'routes-%s-v12.jsonl.gz' % b)):
        if o['key'] in table:
            for r in o.get('routes') or []: mark[o['key'], r['text'], tuple(sorted(set(r['headwords'])))] = r['is_transliteration']
for k, o in table.items():
    t = set(o.get('translit') or [])
    for i, r in enumerate(cards(k)):
        m = mark.get((k, r[1], tuple(sorted(set(r[6] or [])))))
        if m is None: C['cards that v12 did not have with these words and headwords' + (', marked' if i in t else '')] += 1
        else: say(m == (i in t), 'cards marked as v12 marked them', (k, r[1][:60]))
print(json.dumps(dict(C), indent=1, ensure_ascii=False)); print('WRONG', sum(n for x, n in C.items() if x.startswith('WRONG')))
for x in bad: print(x)
json.dump({'checked': '23 December 2026 AD', 'wrong': sum(n for x, n in C.items() if x.startswith('WRONG')), 'counts': dict(C)}, open(os.path.join(os.path.dirname(os.path.abspath(HERE)), 'second-road-v13.json'), 'w', encoding='utf8', newline='\n'), indent=1, ensure_ascii=False)
