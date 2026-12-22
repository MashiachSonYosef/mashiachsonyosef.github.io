# verify-lists-v1.py: 22 December 2026 AD. Corpus lane (Moses). A second reading of the lists of relay v246, apart from their builder:
# it takes nothing from the builder but the files it wrote. usage: python -I -X utf8 verify-lists-v1.py <run> <lists> <base store> <old lists> <builds> <source-cache> <out json>
import sys, os, re, json, gzip, hashlib, glob, csv, unicodedata
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
RUN, LISTS, BASE, OLD, BUILDS, CACHE, OUT = sys.argv[1:8]
wrong, seen = Counter(), Counter(); show = defaultdict(list)
def bad(what, *at):
    wrong[what] += 1
    if len(show[what]) < 5: show[what].append(at)
sha = lambda t: hashlib.sha256(t.encode('utf8')).hexdigest()[:16]
def lines(p):
    with (gzip.open(p, 'rt', encoding='utf8', newline='\n') if p.endswith('.gz') else open(p, encoding='utf8', newline='\n')) as f: return [json.loads(l) for l in f if l.strip('\n')]
def store(d):
    h, S = hashlib.sha256(), {}
    for f in sorted(os.listdir(d + '/shards')):
        b = open(d + '/shards/' + f, 'rb').read(); h.update(b); S.update(json.loads(gzip.decompress(b)))
    return h.hexdigest()[:12], S
facts = lambda r: (r[10] if len(r) > 10 else None) or {}
v, NOW = store(RUN + '/route-store'); v0, WAS = store(BASE)
if (v, v0) != ('3f355ab8a0d0', '376ef288c0d3'): bad('the stores', v, v0)
FIFTEEN = 'M4 M3 M17 M18 M9 M5 M7 M14 M23 M46 M45 M19 M33 M97 M184'.split()
rows = {(k, r[0], r[3], sha(r[1])): r for k, R in NOW.items() for r in R}; was = {}
for k, R in WAS.items():
    for r in R: was.setdefault((k, r[0], r[3], sha(r[1])), r)
made, landed, moved = defaultdict(list), set(), {}
for o in lines(RUN + '/row-ledger-v1.jsonl.gz'):
    now = [(o['k'], *n) for n in o['now']]
    if 'was' not in o: landed.update(now); continue
    moved.setdefault((o['k'], *o['was']), []).extend(now)
    if o['what'] != 'kept':
        for n in now: made[n].append((o['k'], *o['was']))

# row entries
old = {(o['k'], *r[:3]): r for o in lines(OLD + '/row-entries-v1.3/row-entries-v1.3.jsonl') for r in o['rows']}
led, order = {}, []
for o in lines(LISTS + '/row-entries-v1.4/row-entries-v1.4.jsonl'):
    if o['k'] not in NOW: bad('a line at no key', o['k']); continue
    want = [[r[0], r[3], sha(r[1])] for r in NOW[o['k']] if r[3] in FIFTEEN]
    if [r[:3] for r in o['rows']] != want: bad('a line that is not its key\'s rows, in order', o['k'])
    for r in o['rows']: led[(o['k'], *r[:3])] = r
for n in rows:
    if n[2] in FIFTEEN and n not in led: bad('a row with no line', n)
opening = {(o['k'], o['rank'], o['m'], o['sha']): o['entry'] for o in lines(RUN + '/bdb-openings-v1.1.jsonl')}
for n, l in led.items():
    r, m, F = rows[n], n[2], facts(rows[n]); seen['entry rows'] += 1; road, e, nums = l[3:]
    if not e: bad('no entry', n)
    if nums != ([] if m == 'M23' else F.get('n', [])): bad('numbers are not the row\'s', n)
    if m == 'M18': ok = road == 'meaning' and e == [u[0] for u in F['ubs']]
    elif m == 'M46': ok = road == 'whole entry' and e == [opening[n]]
    elif n in made or m == 'M97' and n in landed:
        ok = road == 'carried' or m == 'M97'; pool = [x for w in made.get(n, []) for x in old[w][4]] if m != 'M97' else [x for w in old for x in old[w][4] if w[0] == n[0] and w[2] == 'M97'] or None
        if pool is not None: ok = ok and all(x in pool for x in e) and (m == 'M97' or all(x in e for x in pool))
    elif n in landed:
        ok = road == 'landing'
        if m in ('M14', 'M7'): ok = ok and [int(x[1:]) for x in e] == [int(x[1:]) for x in F['n']]
        elif m == 'M19': ok = ok and e == F['senses']
        elif m == 'M4': ok = ok and [x for x, _ in e] == F.get('t', F.get('n')) and all(p is None for _, p in e)
        elif m == 'M3':
            c = Counter()
            for s, p in F['senses']:
                for t in s.split('|'): c[re.sub(r'\..*', '', t.lstrip('H'))] += p
            ok = ok and dict(map(tuple, e)) == dict(c)
    else: ok = l == old.get(n)
    if not ok: bad('a line that breaks its rule: ' + m, n, l, old.get(n))
    seen['road ' + road] += 1
T = open(LISTS + '/row-entries-v1.4/facts-slot-v1.4.tsv', encoding='utf8', newline='\n').read().split('\n')[1:-1]; cut = lambda F: {q: F[q] for q in 'ntb' if F.get(q)}; tsv = {}
for t in T:
    c = t.split('\t'); tsv[(c[0], int(c[1]), c[2], sha(c[3]))] = (json.loads(c[4]), json.loads(c[5]))
for n, r in rows.items():
    if n[2] not in FIFTEEN: continue
    w = was.get(n) or next((was[x] for x in made.get(n, []) if x[1] == n[1]), None)
    if w is None: continue
    a, b = cut(facts(w)), cut(facts(r))
    if (a != b) != (n in tsv) or a != b and tsv[n] != (a, b): bad('facts-slot', n, a, b, tsv.get(n))
seen['facts-slot lines'] = len(T)

# name rows
G = BUILDS + '/moses-names-gate-v1/'; two = {(o['k'], o['m'], o['sha']) for f in ('names-landed-v1/name-rows-landed-v1.jsonl', 'places-at-bridge-v1/name-rows-tables-v1.jsonl') for o in lines(G + f)}
v3 = {(o['k'], o['rank'], o['m'], o['sha']): o for o in lines(OLD + '/names-v3/name-rows-v3.jsonl')}; v4 = {(o['k'], o['rank'], o['m'], o['sha']): o for o in lines(LISTS + '/names-v4/name-rows-v4.jsonl')}
marked = {n for n, r in rows.items() if facts(r).get('name')}; pair = {n for n in marked if (n[0], n[2], n[3]) in two}
if set(v4) | pair != marked or set(v4) & pair: bad('the lists are not the marks of the store', len(set(v4) - marked), len(marked - set(v4) - pair))
x = '{http://openscriptures.github.com/morphhb/namespace}'; strong = {}
for e in ET.parse(CACHE + '/openscriptures-hebrewlexicon-2026-07-14/HebrewStrong.xml').getroot().iter(x + 'entry'): strong[e.get('id')] = [w.get('pos') or '' for w in e.findall(x + 'w')]
ubs = {}
for o in lines(BUILDS + '/moses-legends-v1/stage-v239/v2/ledgers/all/legends-v1/ubs/ubs-meanings-v0.9.2.jsonl.gz'):
    for q in o['meanings']: ubs[q['id']] = q.get('part_of_speech')
csv.field_size_limit(10 ** 9); bdb = {}
with open(CACHE + '/unabridged-bdb-2026-07-14/unabridged-BDB-Hebrew-lexicon.csv', encoding='utf8', newline='') as f: raw = f.read()
macula = {}
with open(CACHE + '/macula-hebrew-2026-07-15/macula-hebrew.tsv', encoding='utf8') as f:
    h = f.readline().rstrip('\r\n').split('\t'); at = {q: i for i, q in enumerate(h)}
    for l in f: c = l.rstrip('\r\n').split('\t'); macula[c[0]] = c
tahot = {re.match(r'TAHOT \S+', os.path.basename(p))[0]: open(p, encoding='utf8', newline='').read().split('\n') for p in glob.glob(CACHE + '/stepbible-data-5de0a47f-2026-11-27/Translators Amalgamated OT+NT/TAHOT *.txt')}
low = lambda t: ' '.join(t.split()).lower(); letters = lambda t: re.sub(r'[^א-ת]', '', unicodedata.normalize('NFD', t))
for n, o in v4.items():
    if n in v3 and n[2] != 'M18':
        seen['names standing'] += 1
        if o != v3[n]: bad('a standing name line is not v3\'s', n)
        continue
    seen['names read again ' + n[2]] += 1; m, e, r = n[2], o['entries'], rows[n]
    if m == 'M18': ok = all(ubs[i] == 'name' for i in e) and e == led[n][4]
    elif m == 'M14': ok = all(any(re.match(r'n-pr|a-gent', p) or 'pr' in p for p in strong[i]) for i in e)
    elif m == 'M46': ok = e == led[n][4] and len(e) == 1 and all(re.match(r'pos .*(proper name|n\.pr)', q) for q in o['marks'])
    elif m == 'M3': ok = all(letters(macula[i][at['text']]) == n[0] and macula[i][at['type']] == 'proper' for i in e)
    elif m == 'M4':
        ok = True
        for i in e:
            q = re.fullmatch(r'(TAHOT \S+) line (\d+) span (\d+)-\3', i); c = tahot[q[1]][int(q[2]) - 1].split('\t'); g = re.sub(r'^[HA]', '', c[5]).split('/')[int(q[3])]
            ok = ok and g.startswith('Np') and n[0] in letters(c[1])
    elif m == 'M97': ok = facts(r).get('sense') is not None or bool(o['marks'])
    else: ok = bool(e and o['marks'])
    if not ok: bad('a new name line: ' + m, n, o)
if any(facts(r).get('name') and n not in v4 and n not in pair for n, r in rows.items()): bad('a mark with no line')

# the pointer map
P = BUILDS + '/moses-pointer-entries-v1/'; M = lines(P + 'pointer-entries-v1/zone-pills-v1.3.jsonl')
for f in (P + 'pointer-map-v1.4/zone-pills-v1.4.changed.jsonl', OLD + '/pointer-map-v1.5/zone-pills-v1.5.changed.jsonl'):
    for o in lines(f): n = o.pop('line'); M[n - 1] = o
ch = {o.pop('line'): o for o in lines(LISTS + '/pointer-map-v1.6/zone-pills-v1.6.changed.jsonl')}
def slots(l):
    f = l.get('form_of')
    if not f: return
    for s in [f] + (f['also'] if isinstance(f.get('also'), list) else []):
        for r in (s.get('resolved'), ((s.get('several_branch') or {}).get('first_in_the_sources_order') or {}).get('resolved')):
            if r and r.get('key'): yield r
V13 = lines(P + 'pointer-entries-v1/zone-pills-v1.3.jsonl'); U = {e['MainId']: e for e in json.loads(open(CACHE + '/ubs-sdbh-hebrew-2026-07-15/UBSHebrewDic-v0.9.2-en.JSON', encoding='utf-8-sig').read())}
like = next(o for o in lines(P + 'pointer-map-v1.4/zone-pills-v1.4.changed.jsonl') if o['line'] == 2702)['form_of']['ruled_print']; home = {}
for i, l in enumerate(M, 1):
    new = ch.get(i, l); rp = (new.get('form_of') or {}).get('ruled_print')
    for q in slots(new):
        if (q['key'], q['m'], q['text']) == (l['key'], l['m_id'], l['text']): bad('a slot that names its own row', i)
    if i in ch and rp and rp != (l.get('form_of') or {}).get('ruled_print'):
        seen['map slots in their own row now'] += 1; home[i] = l; p = l['form_of']['resolved']; g = moved[(p['key'], p['rank'], p['m'], sha(p['text']))]; e = U[p['entry']]
        if [z[0] == l['key'] and z[2] == l['m_id'] and z[3] == sha(l['text']) for z in g] != [True]: bad('a print whose row is not its own', i, g)
        if {q: w for q, w in new['form_of'].items() if q != 'ruled_print'} != V13[i - 1]['form_of']: bad('a slot not as v1.3 has it', i)
        gl = e['BaseForms'][0]['LEXMeanings'][0]; f = rp['file']
        if list(rp) != list(like) or list(f) != list(like['file']) or f['sha256'] != like['file']['sha256'] or (rp['text'], rp['entry'], rp['headword'], f['LEXID']) != (p['text'], e['MainId'], e['Lemma'], gl['LEXID']) or gl['LEXSenses'][0]['Glosses'][0] != rp['text']: bad('a ruled print', i, rp)
        for k in rp['looked_at']:
            if any(r[3] in ('M17', 'M18') and r[1] == rp['text'] for r in NOW.get(k, [])): bad('a ruled print a row serves', i, k)
        if {q: w for q, w in l.items() if q != 'form_of'} != {q: w for q, w in new.items() if q != 'form_of'}: bad('the map changed elsewhere', i)
        continue
    a, b = list(slots(l)), list(slots(new)); diff = False
    if {q: w for q, w in l.items() if q != 'form_of'} != {q: w for q, w in new.items() if q != 'form_of'} or len(a) != len(b): bad('the map changed elsewhere', i)
    for p, q in zip(a, b):
        w, z = (p['key'], p['rank'], p['m'], sha(p['text'])), (q['key'], q['rank'], q['m'], sha(q['text'])); seen['map slots'] += 1
        if w in rows: ok = p == q
        elif w in was: ok = moved[w] == [z] and z in rows; diff = True; seen['map slots moved'] += 1
        else: ok = p == q; seen['map slots left'] += 1
        if not ok: bad('a map slot', i, p, q)
    if (i in ch) != diff: bad('a changed line with no change', i)
R = json.load(open(LISTS + '/pointer-map-v1.6/receipt-v1.6.json', encoding='utf8')); t = R['the_458']; n = len(home); pl = sum(l['places'] for l in home.values())
if [x['line'] for x in R['in_their_own_row_now']] != sorted(home) or [(t['v1_6'][k]['lines'] - t['v1_4'][k]['lines'], t['v1_6'][k]['places'] - t['v1_4'][k]['places']) for k in ('served', 'ruled_print', 'unresolved')] != [(-n, -pl), (n, pl), (0, 0)]: bad('the tally of the 458')
if R['hard_stop_rows']['rows_named'] != sum(1 for i, l in enumerate(M, 1) for _ in slots(ch.get(i, l))): bad('the rows named')
R = R['assembled']; whole = '\n'.join(json.dumps(ch.get(i, l), ensure_ascii=False, separators=(',', ':')) for i, l in enumerate(M, 1)) + '\n'
if (len(whole.encode('utf8')), hashlib.sha256(whole.encode('utf8')).hexdigest()) != (R['bytes'], R['sha256']): bad('the map laid together')
res = {'what': 'a second reading of the lists of relay v246, written apart from their builder', 'wrong': sum(wrong.values()), 'wrong_by_kind': dict(wrong), 'shown': {k: v for k, v in show.items()}, 'counted': dict(sorted(seen.items())), 'name_marks_in_the_store': len(marked), 'on_the_two_later_lists': len(pair)}
open(OUT, 'w', encoding='utf8', newline='\n').write(json.dumps(res, ensure_ascii=False, indent=1) + '\n'); print(json.dumps(res, ensure_ascii=False, indent=1)[:6000])
