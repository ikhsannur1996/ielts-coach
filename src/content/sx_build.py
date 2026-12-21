import json,re
d=json.load(open('/tmp/spkbak/speaking.json'));M=json.load(open('/tmp/spkbak/spm.json'))
assert len(d['p1'])==24 and len(d['p2'])==60
for blk in open('spm/x_p1.txt').read().split('## ')[1:]:
  L=[l for l in blk.strip().split('\n') if l.strip()];topic=L[0].strip();qs=[];ans=[]
  for l in L[1:]:
    if l.startswith('Q: '):qs.append(l[3:].strip())
    elif l.startswith('A: '):ans.append(l[3:].strip())
  assert len(qs)==4 and len(ans)==4,topic
  i=len(d['p1']);d['p1'].append({'topic':topic,'qs':qs});M['m']['p1-%d'%i]={'answers':ans}
for f in ['x_p2a','x_p2b','x_p2c']:
  for blk in open('spm/%s.txt'%f).read().split('## ')[1:]:
    L=[l for l in blk.strip().split('\n') if l.strip()];t=L[0].strip();o={'t':t};p=[]
    for l in L[1:]:
      k,v=l[:2],l[3:].strip()
      if k=='S:':o['say']=[x.strip() for x in v.split('|')]
      elif k=='E:':o['explain']=v
      elif k=='Q:':o['p3']=[x.strip() for x in v.split('|')]
      elif k=='T:':talk=v
      elif k=='P:':p.append(v)
    assert len(o['say'])==3 and len(o['p3'])==4 and len(p)==4 and talk,t
    i=len(d['p2']);d['p2'].append(o);M['m']['p2-%d'%i]={'talk':talk,'p3':p}
    print(i,len(talk.split()),t[:50])
json.dump(d,open('site/content/speaking.json','w'),ensure_ascii=False)
json.dump(M,open('site/content/spm.json','w'),ensure_ascii=False)
print(len(d['p1']),len(d['p2']),len(M['m']))
