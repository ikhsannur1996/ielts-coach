import json,re,os,glob,random,hashlib
B='site/content/'
g=json.load(open(B+'grammar.json'))['topics'];st=json.load(open(B+'structure.json'))['topics'];pw=json.load(open(B+'pw.json'))
def norm(x):
    o=[str(s) for s in x['o']];a=int(x['a'])
    if not (0<=a<len(o)) or len(o)<2: return None
    t='we' if (x.get('t')=='we' or '{A:' in x['q']) else 'sc'
    return {'q':x['q'],'o':o,'a':a,'e':x.get('e',''),'t':t}
# old topics from level md
old={}
for f in sorted(glob.glob(B+'level*.md')):
    for t in re.split(r'^## ',open(f).read(),flags=re.M)[1:]:
        n=int(re.match(r'T(\d+)',t).group(1))
        m=re.search(r'^### practice.*?(?=^### |\Z)',t,flags=re.M|re.S);items=[]
        if m:
            for blk in re.split(r'\n\s*\n',m.group(0)):
                q=re.search(r'^Q:\s*(.+)$',blk,flags=re.M)
                if not q: continue
                opts=re.findall(r'^([-*])\s+(.+)$',blk,flags=re.M);e=re.search(r'^E:\s*(.+)$',blk,flags=re.M)
                if len(opts)<2 or sum(1 for s,_ in opts if s=='*')!=1: continue
                items.append({'q':q.group(1).strip(),'o':[o for _,o in opts],'a':[s for s,_ in opts].index('*'),'e':e.group(1).strip() if e else ''})
        old[n]=items
# hand-written extra questions: gqsrc/*.txt  (=== T<n> then lines like gl_build: sc | q ___ | opt | *opt | opt | opt | expl  /  we | {A:..}{B:..}{C:..}{D:..} | B | expl ; optional prefix d=hard|)
extra={}
for f in sorted(glob.glob('gqsrc/*.txt')):
    cur=None
    for ln in open(f):
        ln=ln.rstrip('\n')
        if ln.startswith('=== T'): cur=int(ln[5:].strip());extra.setdefault(cur,[]);continue
        if not ln.strip() or cur is None: continue
        d=None
        if ln.startswith('d='): d,ln=ln[2:].split('|',1);d=d.strip();ln=ln.strip()
        p=[s.strip() for s in ln.split(' | ')]
        if p[0]=='sc':
            q,opts,ex=p[1],p[2:-1],p[-1];assert '___' in q,(cur,ln);assert len(opts)==4 and sum(o.startswith('*') for o in opts)==1,(cur,ln)
            a=[i for i,o in enumerate(opts) if o.startswith('*')][0];opts=[o.lstrip('*') for o in opts]
            r=random.Random(q);idx=list(range(4));r.shuffle(idx);opts2=[opts[i] for i in idx];a=idx.index(a)
            it={'q':q,'o':opts2,'a':a,'e':ex,'t':'sc'}
        elif p[0]=='we':
            q,L,ex=p[1],p[2],p[3];parts=re.findall(r'\{([ABCD]):([^}]*)\}',q);assert [x for x,_ in parts]==list('ABCD'),(cur,ln)
            it={'q':q,'o':[y for _,y in parts],'a':'ABCD'.index(L),'e':ex,'t':'we'}
        else: raise Exception(ln)
        if d: it['d']=d
        extra[cur].append(it)
lvd={1:'easy',2:'easy',3:'exam',4:'exam',5:'hard',6:'hard'}
os.makedirs(B+'gq',exist_ok=True);tot=0;stats={}
for t in g:
    n=t['n'];src=[]
    if t.get('old'): src+=old.get(t['old'],[])
    for k in ([t['toefl']] if t.get('toefl') else [])+t.get('tx',[]):
        x=st[k-1];src+=x.get('drills',[])+x.get('quiz',[])
    for k in t.get('pw',[]): src+=[q for q in pw['q'] if q.get('pw')==k]
    if os.path.exists(B+'gl/T%d.json'%n): src+=json.load(open(B+'gl/T%d.json'%n))['bank']
    out=[];seen=set()
    for x in src+extra.get(n,[]):
        y=norm(x)
        if not y: continue
        h=y['q'].strip().lower()
        if h in seen: continue
        seen.add(h);y['d']=x.get('d') or lvd.get(t['lv'],'exam');out.append(y)
    json.dump({'q':out,'v':1},open(B+'gq/T%d.json'%n,'w'),ensure_ascii=False,separators=(',',':'))
    tot+=len(out);stats[n]=len(out)
print('total',tot,'min',min(stats.values()),'thin',[n for n,c in stats.items() if c<12])
