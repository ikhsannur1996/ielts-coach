import re,json,glob,os,sys
out='site/content/gl';os.makedirs(out,exist_ok=True)
SECS=['rules','tables','examples','mistakes','ielts']
def parse(block):
    m=re.match(r'=== T(\d+)\s*\n',block);n=int(m.group(1));body=block[m.end():]
    parts=re.split(r'^## (rules|tables|examples|mistakes|ielts|questions)\s*$',body,flags=re.M)
    d={};i=1
    while i<len(parts): d[parts[i]]=parts[i+1].strip();i+=2
    for s in SECS: assert d.get(s),(n,s)
    qs=[]
    for line in d['questions'].splitlines():
        line=line.strip()
        if not line: continue
        f=[x.strip() for x in line.split(' | ')]
        if f[0]=='sc':
            q=f[1];opts=f[2:-1];e=f[-1];a=[j for j,o in enumerate(opts) if o.startswith('*')]
            assert len(opts)==4 and len(a)==1 and '___' in q,(n,line)
            opts=[o.lstrip('*') for o in opts];import random;rnd=random.Random(q);idx=[0,1,2,3];rnd.shuffle(idx);qs.append({'q':q,'o':[opts[j] for j in idx],'a':idx.index(a[0]),'e':e,'t':'sc'})
        elif f[0]=='we':
            q=f[1];marks=re.findall(r'\{([ABCD]):([^}]+)\}',q);assert [x[0] for x in marks]==list('ABCD'),(n,line)
            a='ABCD'.index(f[2]);qs.append({'q':q,'o':[x[1] for x in marks],'a':a,'e':f[3],'t':'we'})
        else: raise Exception((n,line))
    assert len(qs)>=12,(n,len(qs))
    return n,{'secs':{s:d[s] for s in SECS},'bank':qs,'by':'bank','v':1}
cnt=0
for fn in sorted(glob.glob('glsrc/*.txt')):
    txt=open(fn).read()
    for b in re.split(r'(?m)^(?==== T\d+)',txt):
        if not b.strip(): continue
        n,L=parse(b);json.dump(L,open(f'{out}/T{n}.json','w'),ensure_ascii=False);cnt+=1
print('lessons',cnt,sorted(int(x[1:-5]) for x in os.listdir(out)))
