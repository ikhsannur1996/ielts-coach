import json,os,re,glob
os.makedirs('site/content/b',exist_ok=True)
for f in glob.glob('site/content/b/*.json'):os.remove(f)
B={}
for d in ['gl','gq']:
  for f in glob.glob('unbundled/%s/T*.json'%d):
    n=int(re.search(r'T(\d+)',f).group(1));B.setdefault('%s-%d'%(d,(n-1)//16+1),{})['T%d'%n]=json.load(open(f))
for f in glob.glob('unbundled/pl/*.json'):
  m=re.search(r'/([LRWS])(\d+)\.json',f);k,n=m.group(1),int(m.group(2));B.setdefault('pl-%s%d'%(k,(n-1)//8+1),{})['%s%d'%(k,n)]=json.load(open(f))
for k,v in B.items():json.dump(v,open('site/content/b/%s.json'%k,'w'),ensure_ascii=False,separators=(',',':'))
print(len(B),sorted(B))
