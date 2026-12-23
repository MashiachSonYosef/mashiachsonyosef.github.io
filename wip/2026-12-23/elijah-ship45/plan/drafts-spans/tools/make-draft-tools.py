# makes the two patched tools in drafts-spans/tools from the tree's own, so they can be run on the draft store without writing the tree
import re,sys
S='/tmp/claude-0/-home-user-mashiachsonyosef-github-io/c72302ec-11e7-5b6d-a5ab-47bb077585fe/scratchpad/'
T=S+'s45/reader/tools/'; D=S+'v45/plan/drafts-spans/tools/'
def rep(s,a,b,n=1):
    assert s.count(a)==n,(s.count(a),a[:80]); return s.replace(a,b)
s=open(T+'apply-span-grade-v1.mjs').read()
s=rep(s,'const out0 = (laneReceipt.outputs || [])[0] || {};','const out0 = (laneReceipt.outputs || [])[0] || laneReceipt.output || {};\n  // since v250 the lane writes its second count inside the receipt (verifier), of the list the receipt names\n  if (!laneVerify && laneReceipt.verifier) laneVerify = { verdict: laneReceipt.verifier.verdict, checked: { list: { sha256: (laneReceipt.verifier.places || {}).agree === pin.list.lines ? out0.sha256 : null } } };')
open(D+'apply-span-grade-v1.mjs','w').write(re.sub(r'from "\./',f'from "{T}',s))
