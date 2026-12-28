# build-count-v1.py: 28 December 2026 AD. Corpus lane (Moses). The count of every English version of every work on the shelf, and the rows of those that pass, by RULE.md.
# usage: python -I -X utf8 build-count-v1.py <serve-gate-receipt> <works in the bridge> <N ledger> <texts.bson> <out dir>
import sys, os, re, csv, json, gzip, hashlib, unicodedata, collections, urllib.parse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from bson_v1 import each, at
GATE, WORKS, NL, TEXTS, OUT = sys.argv[1:6]; csv.field_size_limit(1 << 30)
sha = lambda s: hashlib.sha256(s.encode('utf-8', 'surrogatepass')).hexdigest()
def must(ok, why):
    if not ok: sys.exit('stop: ' + why)
g = json.load(open(GATE, encoding='utf-8')); zones = sorted(set(g['passed']) | set(g['refused'])); must(len(zones) == g['zones_on_the_shelf'] == 3481, 'the shelf')
W = collections.defaultdict(list)
for l in open(WORKS, encoding='utf-8'):
    w = l.strip()
    if w and w != 'work_id': W[w.split('/')[-1]].append(w)
N = {r['n_work_id_seed']: r for r in csv.DictReader(open(NL, encoding='utf-8-sig'))}
on_shelf = {W[z][0] for z in zones if len(W.get(z, [])) == 1}; extra = sorted(w for v in W.values() for w in v if w not in on_shelf and not any(w in W.get(z, []) for z in zones))
names = collections.Counter(w.split('/')[-1] for w in extra); entries = [(z, W.get(z, [None])[0] if len(W.get(z, [])) == 1 else None, True) for z in zones] + [((w.split('/')[-1] if names[w.split('/')[-1]] == 1 and w.split('/')[-1] not in set(zones) else w.replace('/', '--')), w, False) for w in extra]
must(len({e[0] for e in entries}) == len(entries), 'names')
meta = [(off, d) for off, d in each(TEXTS, skip=('chapter',))]; by_title = collections.defaultdict(list)
for k, (off, d) in enumerate(meta): by_title[d['title']].append((k, off, d))
titles = sorted(by_title, key=len, reverse=True); lower = collections.defaultdict(list)
for t in by_title: lower[t.lower()].append(t)
letters = lambda s: re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', unicodedata.normalize('NFKD', s.replace("'", '').replace('\u2019', '')).encode('ascii', 'ignore').decode().lower())).strip('-')
by_letters = collections.defaultdict(list)
for t in by_title: by_letters[letters(t)].append(t)
def title_of(zone, wid):
    n = N.get(wid)
    if n:
        u = n['source_url_sample']; m = re.match(r'https?://www\.sefaria\.org/api/texts/([^?]+)', u)
        if m:
            p = urllib.parse.unquote(m.group(1)).replace('_', ' ')
            for t in titles:
                if p == t or p.startswith(t + ' ') or p.startswith(t + ','): return t, 'n_ledger_address'
        s = lower.get(n['n_title_seed'].lower(), [])
        if len(s) == 1: return s[0], 'n_ledger_title'
    s = by_letters.get(zone, [])
    if len(s) == 1: return s[0], 'zone_letters'
    return None, None
WS = ''.join(map(chr, [9, 10, 11, 12, 13, 32, 0x85, 0xA0, 0x1680, *range(0x2000, 0x200B), 0x2028, 0x2029, 0x202F, 0x205F, 0x3000]))  # Unicode's White_Space, and nothing else
def leaves(x, node=(), nums=(), out=None):
    out = [] if out is None else out
    if isinstance(x, str):
        if x.strip(WS): out.append((node, nums, x))
    elif isinstance(x, list):
        for i, y in enumerate(x): leaves(y, node, nums + (i + 1,), out)
    elif isinstance(x, dict):
        for k, y in x.items(): leaves(y, node + (k,), nums, out) if k != 'default' else leaves(y, node, nums, out)
    return out
MACHINE_WORDS = re.compile(r'\bmachine\b|\bgoogle translate\b|\bchatgpt\b|\bchat gpt\b|\bgpt\b|\bclaude\b|\bllm\b|\bartificial intelligence\b', re.IGNORECASE)
MACHINE_AI = re.compile(r"(?<![\w'\u2019])AI(?![\w'\u2019])")
OPEN = {'Public Domain', 'PD', 'CC0', 'CC-BY', 'CC-BY-SA', 'CC-BY-NC', 'CC-BY-NC-SA'}
def machine(d):
    for f in ('versionTitle', 'shortVersionTitle', 'versionNotes'):
        s = d.get(f) or ''; m = MACHINE_WORDS.search(s) or MACHINE_AI.search(s)
        if m: return {'field': f, 'matched': m.group(0), 'around': s[max(0, m.start() - 60):m.end() + 60]}
    return None
os.makedirs(os.path.join(OUT, 'rows'), exist_ok=True); works, versions, delivered, not_english = [], [], [], 0
def slug(s, k): return (letters(s)[:60].strip('-') or 'version') + '-' + hashlib.sha256(s.encode()).hexdigest()[:8]
for z, wid, shelf in entries:
    ids = W.get(z, []) if shelf else [wid]; t, tby = title_of(z, wid) if wid else (None, None); n = N.get(wid) or {}
    host = (n.get('source_url_sample', '').split('/')[2] if '://' in n.get('source_url_sample', '') else '')
    row = {'zone': z, 'on_the_shelf': shelf, 'work_id': wid, 'work_ids_with_that_name': ids if len(ids) != 1 else None, 'sefaria_title': t, 'title_by': tby, 'source_our_records_name': host}
    if not t: works.append(row | {'english_versions': 0, 'why_none': 'no Sefaria title on our records'}); continue
    V = by_title[t]; he = [v for v in V if v[2]['language'] == 'he' and v[2].get('actualLanguage') == 'he']; en = [v for v in V if v[2].get('actualLanguage') == 'en']
    not_english += sum(1 for v in V if v[2]['language'] == 'en' and v[2].get('actualLanguage') != 'en')
    named = n.get('source_he_version_title', ''); H = [v for v in he if v[2]['versionTitle'] == named]
    if H: hv, hby = H[0], 'n_ledger'
    elif he: hv, hby = sorted(he, key=lambda v: (-(v[2].get('priority') or 0), v[0]))[0], 'dump_first_ranked'
    else: hv, hby = None, None
    row |= {'hebrew_version': hv[2]['versionTitle'] if hv else None, 'hebrew_by': hby, 'english_versions': len(en)}
    if not en: works.append(row | {'why_none': 'the dump has no English version of this title'}); continue
    if not hv: works.append(row | {'why_none': 'the dump has no Hebrew version of this title'}); continue
    HL = leaves(at(TEXTS, hv[1])['chapter']); hk = {(a, b): s for a, b, s in HL}
    for k, off, d in en:
        EL = leaves(at(TEXTS, off)['chapter']); ek = {(a, b): s for a, b, s in EL}
        parts = len(hk); eng = sum(1 for x in hk if x in ek); outside = sum(1 for x in ek if x not in hk)
        lic = d.get('license'); mach = machine(d); why = []
        if lic in (None, '', 'unknown'): why.append('no_licence_stated')
        elif lic not in OPEN: why.append('licence_not_open')
        if not (parts and eng == parts): why.append('not_whole')
        if mach: why.append('made_by_a_machine')
        v = {'zone': z, 'on_the_shelf': shelf, 'work_id': wid, 'sefaria_title': t, 'version': d['versionTitle'], 'licence': lic if 'license' in d else None, 'licence_present': 'license' in d, 'link': d.get('versionSource'), 'parts': parts, 'english': eng, 'english_outside': outside, 'hebrew_version': hv[2]['versionTitle'], 'hebrew_by': hby,
             'made_by': {f: d[f] for f in ('method', 'digitizedBySefaria', 'purchaseInformationURL', 'status') if f in d}, 'machine_words': mach, 'passes': not why, 'kept_out': why, 'dump_place': k}
        if not why:
            name = slug(d['versionTitle'], k); rows = []
            for a, b, s in EL + [x for x in HL if (x[0], x[1]) not in ek]:
                h = hk.get((a, b)); e = ek.get((a, b)); rows.append({'node': list(a), 'n': list(b), 'he_sha256': sha(h) if h is not None else '', 'en': e if e is not None else '', 'en_sha256': sha(e) if e is not None else ''})
            p = os.path.join(OUT, 'rows', z); os.makedirs(p, exist_ok=True)
            with open(os.path.join(p, name + '.jsonl'), 'w', encoding='utf-8', newline='\n') as f:
                for r in rows: f.write(json.dumps(r, ensure_ascii=False) + '\n')
            about = {'title': t, 'version': d['versionTitle'], 'short_title': d.get('shortVersionTitle'), 'licence': lic, 'link': d.get('versionSource'), 'notes': d.get('versionNotes'), 'digitized_by_sefaria': d.get('digitizedBySefaria'), 'hebrew_version': hv[2]['versionTitle'], 'hebrew_link': hv[2].get('versionSource'), 'hebrew_licence': hv[2].get('license'),
                     'source': 'Sefaria dump of 14 July 2026, texts.bson', 'parts': parts, 'rows': len(rows)}
            with open(os.path.join(p, name + '.about.json'), 'w', encoding='utf-8', newline='\n') as f: f.write(json.dumps(about, ensure_ascii=False, indent=1) + '\n')
            v['file'] = f'{z}/{name}.jsonl'
        versions.append(v)
    works.append(row | {'passing_versions': sum(1 for v in versions if v['zone'] == z and v['passes'])})
J = lambda f, L: open(os.path.join(OUT, f), 'w', encoding='utf-8', newline='\n').write(''.join(json.dumps(x, ensure_ascii=False) + '\n' for x in L))
J('works-v1.jsonl', works); J('versions-v1.jsonl', versions)
C = collections.Counter; byw = collections.defaultdict(list); [byw[v['zone']].append(v) for v in versions]
T = {'shelf': len(zones), 'works_of_the_bridge_off_the_shelf': len(extra), 'entries': len(entries), 'with_a_sefaria_title': sum(1 for w in works if w['sefaria_title']), 'with_no_english': sum(1 for w in works if not w.get('english_versions')), 'english_versions': len(versions),
     'versions_marked_en_in_another_language': not_english, 'works_with_a_whole_english': sum(1 for z, L in byw.items() if any(v['parts'] and v['english'] == v['parts'] for v in L)), 'works_with_a_passing_english': sum(1 for z, L in byw.items() if any(v['passes'] for v in L)),
     'versions_passing': sum(v['passes'] for v in versions), 'kept_out_by_reason': dict(C(r for v in versions for r in v['kept_out'])), 'versions_by_licence': dict(C(str(v['licence']) for v in versions)), 'whole_by_licence': dict(C(str(v['licence']) for v in versions if v['parts'] and v['english'] == v['parts'])),
     'works_why_none': dict(C(w.get('why_none') for w in works if w.get('why_none'))), 'title_by': dict(C(str(w.get('title_by')) for w in works)), 'hebrew_by': dict(C(str(w.get('hebrew_by')) for w in works if w.get('hebrew_by')))}
open(os.path.join(OUT, 'totals-v1.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(T, ensure_ascii=False, indent=1) + '\n'); print(json.dumps(T, ensure_ascii=False, indent=1))
