# build-sounds-v1.py: 29 December 2026 AD. Corpus lane (Moses). How each listed name is said, as the ISBE prints it, by RULE.md.
# usage: python -I -X utf8 build-sounds-v1.py <names-to-find.tsv> <ISBE.zip> <Smith.zip> <bsb_tables.tsv> <out dir>
import sys, os, re, json, collections
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sword_ld_v1 import read
NAMES, ISBE, SMITH, TAB, OUT = sys.argv[1:6]
L = [l.rstrip('\n').split('\t') for l in open(NAMES, encoding='utf-8', newline='\n')]; head, names = L[0], L[1:]
I = read(ISBE, 'modules/lexdict/zld/isbe/isbe', 'zLD'); S = read(SMITH, 'modules/lexdict/rawld/smith/smith', 'RawLD', 'latin-1')
proper = collections.defaultdict(lambda: [0, 0])
for l in open(TAB, encoding='utf-8-sig', newline='').read().split('\r\n')[1:]:
    r = l.split('\t')
    if len(r) < 23 or r[4] not in ('Hebrew', 'Aramaic') or not r[5]: continue
    p = 'proper' in r[8]; caps = set(re.findall(r"[A-Z][\w\-’']*", r[18]))
    for w in caps: proper[w][0 if p and len(caps) == 1 else 1] += 1
WORD = r"[a-z'`\-]+"; SOUND = re.compile(rf"{WORD}(?:(?:, ?| or ){WORD})*,?")
def said(text):
    m = re.search(r'<p>(.*?)</p>', text, re.S); p = re.sub(r'<[^>]*>', '', m.group(1)) if m else ''
    s = re.match(r'[^(:;.]*', p).group(0).strip(); first = s.split(' ')[0].rstrip(',') if s else ''
    kind = 'sound' if s and SOUND.fullmatch(s) else 'sound_and_words' if first and re.fullmatch(WORD, first) and re.search(r"['`\-]", first) else 'none'
    return s, kind, p
def index(E):
    d = collections.defaultdict(list)
    for k, t in E:
        for part in dict.fromkeys(k.split('; ')):
            m = re.fullmatch(r'(.*?)(?: \((\d+)\))?', part); d[m.group(1)].append((k, t))
    return d, dict(E)
DI, KI = index(I); DS, KS = index(S)
def look(name, D, K, module):
    out = []
    for k, t in D.get(name.upper(), []):
        s, kind, p = said(t); row = {'key': k, 'said': s, 'said_kind': kind, 'where': f'{module}, {k}, first paragraph'}
        m = re.fullmatch(r'\s*See <ref target="[^":]+:([^"]+)">[^<]*</ref>\.?\s*', re.search(r'<p>(.*?)</p>', t, re.S).group(1) if '<p>' in t else '')
        if kind == 'none' and m and m.group(1) in K:
            s2, k2, _ = said(K[m.group(1)]); row |= {'see': m.group(1), 'see_said': s2, 'see_said_kind': k2, 'see_where': f'{module}, {m.group(1)}, first paragraph'}
        out.append(row)
    return out
rows, other, C = [], [], collections.Counter()
for n, times, now in names:
    p = proper.get(n); label = 'a proper name in the Berean tables' if p and p[0] else 'never alone beside a proper name in the Berean tables' if p else 'not in the Berean tables'
    hits = [('ISBE', h) for h in look(n, DI, KI, 'ISBE')]
    if not any(h['said_kind'] != 'none' or h.get('see_said_kind', 'none') != 'none' for _, h in hits): hits += [('Smith', h) for h in look(n, DS, KS, 'Smith')]
    target = rows if label.startswith('a proper') else other
    if not hits: target.append([n, times, label, 'missing', '', '', '', '', '', '', '']); C[label, 'missing'] += 1; continue
    for src, h in hits:
        target.append([n, times, label, src, h['key'], h['said'], h['said_kind'], h['where'], h.get('see', ''), h.get('see_said', ''), h.get('see_said_kind', '')]); C[label, src + ' ' + h['said_kind']] += 1
os.makedirs(OUT, exist_ok=True); H = ['berean_name', 'times', 'berean_label', 'source', 'source_key', 'said', 'said_kind', 'where', 'see', 'see_said', 'see_said_kind']
for r in rows + other:
    for x in r: assert '\t' not in x and '\n' not in x, r
for f, R in (('sounds-v1.tsv', rows), ('sounds-not-names-v1.tsv', other)): open(os.path.join(OUT, f), 'w', encoding='utf-8', newline='\n').write(''.join('\t'.join(r) + '\n' for r in [H] + R))
names_with = lambda R, ok: len({r[0] for r in R if ok(r)})
F = {'listed': len(names), 'labelled_names': len({r[0] for r in rows}), 'not_labelled_names': len({r[0] for r in other}), 'isbe_entries': len(I), 'smith_entries': len(S),
     'names_with_a_sound': names_with(rows, lambda r: r[6] in ('sound', 'sound_and_words') or r[10] in ('sound', 'sound_and_words')), 'names_missing': names_with(rows, lambda r: r[3] == 'missing'),
     'names_with_an_entry_and_no_sound': len({r[0] for r in rows if r[3] != 'missing'} - {r[0] for r in rows if r[6] in ('sound', 'sound_and_words') or r[10] in ('sound', 'sound_and_words')}),
     'smith_entries_with_a_sound': sum(1 for k, t in S if said(t)[1] != 'none'), 'lines': {' / '.join(k): v for k, v in sorted(C.items())}}
open(os.path.join(OUT, 'figures-v1.json'), 'w', encoding='utf-8', newline='\n').write(json.dumps(F, ensure_ascii=False, indent=1) + '\n'); print(json.dumps(F, ensure_ascii=False, indent=1))
