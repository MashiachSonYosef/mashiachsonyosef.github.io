# second-road-v1.py: 28 December 2026 AD. Corpus lane (Moses). The tables read again, every row and count built again and held against the build.
# usage: python -I -X utf8 second-road-v1.py <bsb_tables.tsv> <bsb.txt> <build>
import sys, os, re, json, hashlib, collections
T, X, B = sys.argv[1:4]; wrong = checks = 0
def ck(ok, *a):
    global wrong, checks
    checks += 1
    if not ok:
        wrong += 1
        if wrong < 30: print(*[str(x)[:300] for x in a])
def text(p):
    with open(p, 'rb') as h: s = h.read().decode('utf-8')
    return s[1:] if s[:1] == '﻿' else s
NAMES = ['Genesis', 'Exodus', 'Leviticus', 'Numbers', 'Deuteronomy', 'Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel', '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Ezra', 'Nehemiah', 'Esther', 'Job', 'Psalm', 'Proverbs', 'Ecclesiastes', 'Song of Solomon', 'Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos', 'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi']
SLUGS = 'genesis exodus leviticus numbers deuteronomy joshua judges ruth i-samuel ii-samuel i-kings ii-kings i-chronicles ii-chronicles ezra nehemiah esther job psalms proverbs ecclesiastes song-of-songs isaiah jeremiah lamentations ezekiel daniel hosea joel amos obadiah jonah micah nahum habakkuk zephaniah haggai zechariah malachi'.split()
SLUG = dict(zip(NAMES, SLUGS)); NAME = dict(zip(SLUGS, NAMES))
R = [l.split('\t') for l in text(T).split('\r\n')[1:] if l]; mine, other, verses, ref, kinds = [], [], collections.defaultdict(set), None, collections.Counter()
for r in R:
    if r[12]: ref = r[12]
    if r[4] not in ('Hebrew', 'Aramaic'): continue
    book, cv = ref.rsplit(' ', 1); s = SLUG[book]
    if r[5] == '':
        if any(r[5:]): other.append([s, cv] + r)
        continue
    e = r[18]; k = 'empty' if not e else 'dash' if e.strip() == '-' else 'vvv' if e.strip() == 'vvv' else 'text'; kinds[k] += 1; verses[s].add(cv)
    mine.append([s, cv, r[3], r[0], r[2], r[4], r[5], r[10], r[17], e, r[19], r[20], hashlib.sha256(e.encode()).hexdigest(), k])
def tsv(f): return [l.split('\t') for l in open(os.path.join(B, f), encoding='utf-8', newline='').read().split('\n')[1:-1]]
got = tsv('words-v1.tsv'); ck(len(got) == len(mine), 'rows', len(got), len(mine))
for a, b in zip(got, mine): ck(a == b, a, b)
ck(tsv('rows-without-hebrew-v1.tsv') == other, 'rows without hebrew')
F = json.load(open(os.path.join(B, 'figures-v1.json'), encoding='utf-8'))
ck(F['words'] == len(mine) and F['english'] == dict(kinds) and {k: v['verses_with_words'] for k, v in F['books'].items()} == {k: len(v) for k, v in verses.items()}, 'figures')
# the text file: the same verses, and the tables' English, in the English order, reads as the text once their brackets, braces, «. . .» and verse-number marks are taken off
txt = {}
for l in text(X).split('\n')[3:]:
    if '\t' in l: a, b = l.rstrip('\r').split('\t', 1); txt[a] = b
ot = {a for a in txt if a.rsplit(' ', 1)[0] in SLUG}; tv = {f'{NAME[s]} {cv}' for s in verses for cv in verses[s]} | {f'{NAME[o[0]]} {o[1]}' for o in other if o[2 + 18].strip()}
ck(ot == tv, 'the text has other verses than the tables', sorted(ot ^ tv)[:5])
by = collections.defaultdict(list)
for r in mine: by[f'{NAME[r[0]]} {r[1]}'].append(r)
plain = lambda s: re.sub(r'\s+', '', re.sub(r'\. \. \.|[\[\]{}]', '', re.sub(r'<[^>]*>', '', re.sub(r'<span class=\|reftext\|>.*?</span>', '', s))))
diff = [k for k, v in by.items() if plain(''.join(x[8] + (x[9] if x[13] == 'text' else '') + x[10] + x[11] for x in sorted(v, key=lambda x: int(x[4])))) != plain(txt[k])]
if len(sys.argv) > 4: [print(k, '|', ''.join(x[8] + (x[9] if x[13] == 'text' else '') + x[10] + x[11] for x in sorted(by[k], key=lambda x: int(x[4])))[:220], '|', txt[k][:220]) for k in diff[:: max(1, len(diff) // 12)]]
same = sum(plain(''.join(x[8] + (x[9] if x[13] == 'text' else '') + x[10] + x[11] for x in sorted(v, key=lambda x: int(x[4])))) == plain(txt[k]) for k, v in by.items())
print(f"{len(mine)} words, {len(by)} verses, {len(ot)} verses of the 39 books in the text, {same} of {len(by)} verses whose English in the tables reads as the text, {checks} checks, {wrong} wrong")
sys.exit(1 if wrong else 0)
