# take-v1.py: only the parts that are needed. usage: take-v1.py <96.dat> <out>
import sys, zipfile, os, re
z = zipfile.ZipFile(sys.argv[1]); want = re.compile(r'mods\.d/THOT\.conf$|ztext/THOT/ot\.|entities/(definition|versionInfo)/_|entities/(definition|versionInfo)/segments|ordinal_strongs|WEB-INF/lib/(step-core|jsword|lucene-core)|copyrights/(THOT|OHB|OSHB)|js/step\.[0-9.]+js$|html/.*(licen|abbrev|lexicon)[^/]*$', re.I)
for i in z.infolist():
    n = i.filename.replace(chr(92), '/').replace('//', '/')
    if n.endswith('/') or not want.search(n): continue
    p = os.path.join(sys.argv[2], os.path.basename(n) if False else n); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'wb').write(z.read(i)); print(i.file_size, n)
