# second-road-v1.py - 22 December 2026 AD. Corpus lane (Moses). Reads strongs-notes-v1.json against the two editions' files by a road of its own.
# usage: python -I -X utf8 second-road-v1.py <999 footsteps> <this folder>
import json, re, sys, os, xml.etree.ElementTree as ET
foot, here = sys.argv[1:3]; c = os.path.join(foot, 'ledgers/work/ldmprs/source-cache')
doc = json.load(open(os.path.join(here, 'strongs-notes-v1.json'), encoding='utf-8')); E = doc['entries']
root = ET.parse(os.path.join(c, 'openscriptures-hebrewlexicon-2026-07-14/HebrewStrong.xml')).getroot()
use = {}
for e in root.iter():
    if e.tag.endswith('entry'):
        u = [x for x in e if x.tag.endswith('usage')]; use[e.get('id')] = ''.join(u[0].itertext()) if u else ''
wiki = {}
for i in range(9):
    t = open(os.path.join(c, f'wikisource-strongs-2026-07-12/SRCEXP-0037-H{i}-strongs.wikitext.txt'), encoding='utf-8').read(); num = None
    for line in t.split('\n'):
        m = re.fullmatch(r'==\s*(\d+)\s*==\s*', line)
        if m: num = 'H' + m[1]; wiki[num] = []
        elif num: wiki[num].append(line)
show = lambda s: re.sub(r'\[\[[^|\]]*\|([^\]]*)\]\]', r'\1', s); wiki = {k: show('\n'.join(v)) for k, v in wiki.items()}
bare = lambda s: re.sub(r'[^a-z]', '', re.sub(r'(^|(?<=[\s(,;:]))[X×](?=\s)', ' ', s).lower())
bad = []; signs = 0; gap = set(doc['counts']['places_found_by_the_wide_spaces'])
for k, v in E.items():
    p = v.get('plus')
    if p:
        if p['open_scriptures_list'] != use[k]: bad.append((k, 'M9 list'))
        if p['strongs_list'] not in wiki[k]: bad.append((k, 'M14 list'))
        if p['plus_at'] is not None:
            s = p['open_scriptures_list']; vis = p['strongs_list']
            for w in p.get('links', []): vis = vis.replace(w['word'], ' ', 1)
            parts = vis.split('+'); signs += len(parts) - 1
            if len(p['plus_at']) != len(parts) - 1: bad.append((k, 'number of places'))
            for i, a in enumerate(p['plus_at']):
                if k in gap: ok = s[a - 2:a] == '  ' and s[a:a + 2] == parts[i + 1].strip()[:2]
                else: ok = bare(s[:a]) == bare('+'.join(parts[:i + 1]))
                if not ok or not s[a].isalpha(): bad.append((k, 'place', a))
    d = v.get('definition')
    if d and d['quoted_from'].startswith('Hebrew') and d['strongs_definition'] not in wiki[k]: bad.append((k, 'definition'))
lost = [k for k in use if use[k] and wiki.get(k) and '+' in wiki[k].split('\n\n')[0] and '+' not in use[k]]
print(json.dumps({'entries': len(E), 'signs_with_places': signs, 'wrong': bad, 'entries_with_a_plus_in_M14_and_none_in_M9_not_in_the_list': [k for k in lost if k not in E or 'plus' not in E[k]]}))
