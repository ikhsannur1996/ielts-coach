import json,re,glob
W='wsrc/'
STD={'map':"Summarise the information by selecting and reporting the main features, and make comparisons where relevant.",}
INS="Summarise the information by selecting and reporting the main features, and make comparisons where relevant.\nWrite at least 150 words."
t1=[];cnt={}
for f in sorted(glob.glob(W+'t1?.txt')):
  for blk in open(f).read().split('## ')[1:]:
    lines=blk.strip('\n').split('\n'); typ=lines[0].strip()
    q=None;d=[];m=[];mode=None
    for l in lines[1:]:
      if l.startswith('Q: '): q=l[3:].strip()
      elif l.startswith('D: '): d.append(l[3:].strip())
      elif l.startswith('M: '): m.append(l[3:].strip());mode='m'
      elif mode=='m' and l.strip(): m.append(l.strip())
    cnt[typ]=cnt.get(typ,0)+1
    model='\n\n'.join(m)
    assert q and d and model,(f,typ)
    t1.append({'id':'t1-%s-%d'%(typ,cnt[typ]),'type':typ,'q':q,'d':d,'model':model,'wc':len(model.split())})
print(cnt,len(t1))
json.dump(t1,open(W+'t1.json','w'),ensure_ascii=False)
ES=json.load(open('wsrc/essays96.json'))
assert len(ES)==96
new=[]
for l in open(W+'t2new.txt'):
  if not l.strip(): continue
  p=[x.strip() for x in l.split(' | ')]; assert len(p)==6,l
  new.append(p)
assert len(new)==48
plans={}
for l in open(W+'t2plans.txt'):
  if not l.strip(): continue
  p=[x.strip() for x in l.split(' | ')]; assert len(p)==4,l
  plans[int(p[0])]=p[1:]
assert sorted(plans)==list(range(96))
for i,p in enumerate(new):
  ES.append({'topic':p[0],'type':p[1],'q':p[2]}); plans[96+i]=p[3:]
def lad(f):
  out={}
  for blk in open(W+f).read().split('## ')[1:]:
    lines=blk.strip('\n').split('\n'); key=lines[0].strip()
    cur=None;r={}
    for l in lines[1:]:
      mm=re.match(r'^([BN])([6-9]):\s*(.*)$',l)
      if mm:
        cur=mm.group(1)+mm.group(2); r[cur]=[mm.group(3)] if mm.group(3) else []
      elif cur and l.strip(): r[cur].append(l.strip())
    out[key]={k:('\n\n'.join(v) if k[0]=='B' else ' '.join(v)) for k,v in r.items()}
  return out
L={}
for f in ['lad1a.txt','lad1b.txt']:
  for k,v in lad(f).items():
    it=[x for x in t1 if x['id']==k][0]; v['B8']=it['model']
    assert all(x in v for x in ['B6','N6','B7','N7','B8','N8','B9','N9']),(k,v.keys()); L[k]=v
for f in ['lad2a.txt','lad2b.txt','lad2c.txt']:
  for k,v in lad(f).items():
    assert all(x in v for x in ['B6','N6','B7','N7','B8','N8','B9','N9']),(k,v.keys()); L['e'+k]=v
for k,v in L.items(): print(k,[len(v['B%d'%b].split()) for b in (6,7,8,9)])
print(sorted(set(e['type'] for e in ES)))
json.dump({'t1':t1,'plans':[plans[i] for i in range(len(ES))],'lad':L},open('site/content/wbank.json','w'),ensure_ascii=False)
json.dump(ES,open('site/content/essays.json','w'),ensure_ascii=False)
print(len(ES))
# ---- padding pass (Task 1 texts to 150+ words)
import importlib.util,sys
sys.path.insert(0,W); from pad import P
B=json.load(open('site/content/wbank.json'))
def app(txt,i,s):
  ps=txt.split('\n\n'); assert i<len(ps),(i,len(ps)); ps[i]=ps[i].rstrip()+' '+s; return '\n\n'.join(ps)
for k,f,i,s in P:
  if f=='model':
    it=[x for x in B['t1'] if x['id']==k][0]; it['model']=app(it['model'],i,s); it['wc']=len(it['model'].split())
  else: B['lad'][k][f]=app(B['lad'][k][f],i,s)
for k in B['lad']:
  if k.startswith('t1'): B['lad'][k]['B8']=[x for x in B['t1'] if x['id']==k][0]['model']
short=[(x['id'],x['wc']) for x in B['t1'] if x['wc']<150]
short+=[(k,b,len(v[b].split())) for k,v in B['lad'].items() for b in ('B6','B7','B8','B9') if len(v[b].split())<(150 if k.startswith('t1') else 252)]
print('SHORT',short)
json.dump(B,open('site/content/wbank.json','w'),ensure_ascii=False)
