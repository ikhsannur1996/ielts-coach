import json,re
d=json.load(open('site/content/speaking.json'));M=json.load(open('site/content/spm.json'))['m']
def p3type(q):
  l=q.lower()
  if 'advantage' in l or 'disadvantage' in l or 'benefit' in l or 'pros and cons' in l: return 'Advantages and disadvantages'
  if l.startswith('will ') or 'future' in l or 'will ' in l: return 'Future and prediction'
  if re.match(r'^(how (can|could|should)|what (can|could|should) be done|what can)',l) or 'improve' in l or 'be protected' in l or 'be encouraged' in l or 'reduce' in l: return 'Solutions'
  if 'changed' in l or 'than in the past' in l or 'than before' in l or 'now than' in l or ' today' in l or 'different' in l or 'in the past' in l or ' or ' in l or 'compare' in l or ' more ' in l and ' than' in l: return 'Comparing'
  if l.startswith('why'): return 'Reasons'
  if re.match(r'^(should|do you think|is it|is |are |do |does |can |would |must )',l): return 'Opinion'
  return 'Explaining'
def p2cat(t):
  l=t.lower()
  if re.search(r'\b(toy|borrowed)\b',l): return 'Object'
  if re.search(r'\bstory\b',l): return 'Media'
  if re.search(r'\bhobby\b',l): return 'Activity, skill or goal'
  if re.search(r'\b(a time|journey|celebration|festival|long walk|lesson you learned|event|wedding|trip)\b',l): return 'Experience or event'
  if re.search(r'\b(habit|challenge|new sport|keep healthy|volunteer)\b',l): return 'Activity, skill or goal'
  if 'gift' in l: return 'Object'
  if re.search(r'\b(person|teacher|friend|family member|old person|someone|child|neighbour)\b',l): return 'Person'
  if re.search(r'\b(place|park|garden|building|city|house or flat|river|historical place|café|restaurant|shop|museum|stadium|venue)\b',l): return 'Place'
  if re.search(r'\b(a time|event|journey|celebration|festival|walk|experience|lesson you learned)\b',l): return 'Experience or event'
  if re.search(r'\b(book|film|website|app|news|advertisement|song|music|television|programme|magazine|podcast|documentary|social media|story)\b',l): return 'Media'
  if re.search(r'\b(skill|hobby|sport|activity|goal|job|habit)\b',l): return 'Activity, skill or goal'
  return 'Object'
cats=[p2cat(c['t']) for c in d['p2']]
p3=[[p3type(q) for q in c['p3']] for c in d['p2']]
from collections import Counter
print(Counter(cats));print(Counter(x for r in p3 for x in r))
for cat in set(cats): print(cat,[c['t'][9:50] for c,k in zip(d['p2'],cats) if k==cat])
lad={}
for blk in open('wsrc/slad.txt').read().split('## ')[1:]:
  lines=blk.strip('\n').split('\n');key,part,typ=[x.strip() for x in lines[0].split('|')]
  r={};cur=None
  for l in lines[1:]:
    m=re.match(r'^([BN])([6-9]):\s*(.*)$',l)
    if m: cur=m.group(1)+m.group(2);r[cur]=[m.group(3)] if m.group(3) else []
    elif cur and l.strip(): r[cur].append(l.strip())
  o={'part':part,'type':typ}
  for k,v in r.items():
    if k[0]=='N': o[k]=' '.join(v)
    elif part=='Part 1': o[k]=[x[2:] for x in v]
    else: o[k]='\n\n'.join(v)
  if part=='Part 1': o['B8']=M[key]['answers']; o['q']=d['p1'][int(key.split('-')[1])]['qs']; o['topic']=d['p1'][int(key.split('-')[1])]['topic']
  elif part=='Part 2': o['B8']=M[key]['talk']; o['card']=int(key.split('-')[1])
  else:
    c,j=key.split(':');ci=int(c.split('-')[1]);o['B8']=M[c]['p3'][int(j)];o['q']=d['p2'][ci]['p3'][int(j)];o['card']=ci
  assert all(x in o for x in ['B6','N6','B7','N7','B8','N8','B9','N9']),key
  lad[key]=o
for k,o in lad.items():
  wc=lambda x:len((' '.join(x) if isinstance(x,list) else x).split())
  print(k,o['type'],[wc(o['B%d'%b]) for b in (6,7,8,9)], o.get('q','')[:60] if isinstance(o.get('q'),str) else '')
json.dump({'cats':cats,'p3t':p3,'lad':lad},open('site/content/sbank.json','w'),ensure_ascii=False)
