# second-road-v1.py — 22 December 2026 AD. Corpus lane (Moses). A second reading of the UBS files, written apart from build-ubs-v1.mjs: it walks each
# definition letter by letter, meets the served rows by their headword and Strong's numbers (not by row entries), and names every difference.
# usage: python -I -X utf8 second-road-v1.py <v0.9.2 json> <v0.9.4 json> <v236 route-store dir> <the builder's out dir>
import sys, json, gzip, hashlib, os, unicodedata, collections
V2, V4, STORE, OUT = sys.argv[1:5]
SIGNS = {'=': ('Description', 'Description'), '\u25ba': ('Function', 'Social role/status'), '\u25c4': ('Source', 'Lineage/ancestry'), '\u2248': ('Association', 'Association')}
BOOK = 'Genesis|Exodus|Leviticus|Numbers|Deuteronomy|Joshua|Judges|Ruth|1 Samuel|2 Samuel|1 Kings|2 Kings|1 Chronicles|2 Chronicles|Ezra|Nehemiah|Esther|Job|Psalms|Proverbs|Ecclesiastes|Song of Songs|Isaiah|Jeremiah|Lamentations|Ezekiel|Daniel|Hosea|Joel|Amos|Obadiah|Jonah|Micah|Nahum|Habakkuk|Zephaniah|Haggai|Zechariah|Malachi'.split('|')
def opened(s, places=True):
    s = s.replace('&lt;', '<').replace('&gt;', '>').replace('\u200e', ''); out = ''; i = 0
    while i < len(s):
        if s[i] == '{' and s[i + 2:i + 3] == ':':
            j = s.index('}', i); kind, body = s[i + 1], s[i + 3:j]; i = j + 1
            if kind in 'LA': out += body.split('<')[0]
            elif kind == 'S' and places: out += '%s %d:%d' % (BOOK[int(body[:3]) - 1], int(body[3:6]), int(body[6:9]))
            continue
        out += s[i]; i += 1
    return ' '.join(out.split())
def tight(s): return ''.join(c for c in s if not c.isspace() and unicodedata.category(c) != 'Cf')
bad = []; mean = {}; byhead = collections.defaultdict(list); tot = {}
for v, p in (('0.9.2', V2), ('0.9.4', V4)):
    J = json.load(open(p, encoding='utf-8-sig')); L = [json.loads(x) for x in open(os.path.join(OUT, f'ubs-meanings-v{v}.jsonl'), encoding='utf8')]; n = 0
    if [e['MainId'] for e in J] != [e['id'] for e in L]: bad.append([v, 'the entries differ'])
    for e, l in zip(J, L):
        M = [m for b in e['BaseForms'] for m in (b.get('LEXMeanings') or [])]
        if [m['LEXID'] for m in M] != [m['id'] for m in l['meanings']]: bad.append([v, e['MainId'], 'the meanings differ'])
        for m, g in zip(M, l['meanings']):
            n += 1; sense = m['LEXSenses'][0]; d = sense['DefinitionShort']; dom = [x['Domain'] if isinstance(x, dict) else x for x in m.get('LEXDomains') or []]; people = len(dom) == 1 and 'Names of People' in dom[0]
            runs = [['', '']]
            for c in d:
                if c in SIGNS: runs.append([SIGNS[c][1 if people else 0], ''])
                else: runs[-1][1] += c
            runs = [[a, opened(b).rstrip('; ')] for a, b in runs]
            want = dict(before=runs[0][1], parts=[r for r in runs[1:] if r[1]], glosses=sense['Glosses'], gloss_line=', '.join(opened(x) for x in sense['Glosses']), definition=d, domains=dom)
            have = dict(before=g.get('before', ''), parts=g['parts'], glosses=g['glosses'], gloss_line=g['gloss_line'], definition=g['def'], domains=g['domains'])
            if want != have: bad.append([v, m['LEXID'], want, have])
            if v == '0.9.2':
                t = tight(opened(d, False)); mean[m['LEXID']] = ({t[1:] if t.startswith('=') else t}, {tight(opened(x, False)) for x in sense['Glosses']})
                for w in [e['Lemma']] + list(e.get('AlternateLemmas') or []): byhead[tight(unicodedata.normalize('NFC', w))].append(m['LEXID'])
    tot[v] = n
# the served rows
R = {}
for x in open(os.path.join(OUT, 'ubs-row-meanings-v1.jsonl'), encoding='utf8'): o = json.loads(x); R[o['k']] = {(r[0], r[1]): r for r in o['rows']}
c = collections.Counter(); apart = []
for f in sorted(os.listdir(os.path.join(STORE, 'shards'))):
    if not f.endswith('.bin'): continue
    for k, rows in json.loads(gzip.open(os.path.join(STORE, 'shards', f)).read()).items():
        mine = [r for r in rows if r[3] == 'M18']
        if len(mine) != len(R.get(k, {})): bad.append([k, 'the number of rows differs'])
        for r in mine:
            c['rows'] += 1; line = R[k].get((r[0], hashlib.sha256(r[1].encode()).hexdigest()[:16])); t = tight(opened(r[1], False))
            if not line or not line[3]: bad.append([k, r[0], 'no line, or no meaning']); continue
            d = any(t in mean[i][0] for i in line[3]); g = any(t in mean[i][1] for i in line[3])
            if not all(t in mean[i][0] or t in mean[i][1] for i in line[3]) or line[2] != ('both' if d and g else 'definition' if d else 'gloss'): bad.append([k, r[0], 'the text is not in the meaning named'])
            mineIds = {i for w in (r[6] or []) for i in byhead.get(tight(unicodedata.normalize('NFC', w)), []) if t in mean[i][0] or t in mean[i][1]}
            if not mineIds: c['headword leads to no entry holding the text'] += 1
            elif mineIds == set(line[3]): c['the headword road names the same meanings'] += 1
            elif mineIds > set(line[3]): c['the headword road names more (another entry with the same headword and words)'] += 1
            else: c['apart'] += 1; apart.append([k, r[0], r[1][:80], r[6], line[3], sorted(mineIds)])
print(json.dumps({'meanings read again': tot, 'differences': len(bad), 'first': bad[:4], 'rows': c, 'apart': apart[:5]}, ensure_ascii=False, indent=1))
