import json,sys,glob,os,re
base=os.path.dirname(os.path.abspath(__file__))
paths=json.load(open(base+'/site/content/paths.json'))
done=[]
for f in sorted(glob.glob(base+'/plsrc/*.json')):
    d=json.load(open(f))
    for key,L in d.items():
        k=key[0];n=int(key[1:])
        errs=[]
        L['v']=2
        for f2 in ['learn','model','practice']:
            if f2 not in L: errs.append('missing '+f2)
        if k in 'WS' and not L.get('task'): errs.append('task')
        for i,x in enumerate(L.get('practice',[])):
            if not (0<=x['a']<len(x['o'])): errs.append(f'q{i} a')
            if len(x.get('wrong',[]))!=len(x['o']) or x['wrong'][x['a']]!='': errs.append(f'q{i} wrong')
            for p in x.get('ev',[]):
                if p.get('r','') not in ['','K','P','A','D','X','G']: errs.append(f'q{i} role {p}')
            x.setdefault('e',x.get('why',''))
        if len(L.get('practice',[]))<5: errs.append('few practice')
        w=len(re.findall(r'\w+',L.get('learn','')))
        if errs: print(key,'ERR',errs)
        open(base+f'/site/content/pl/{key}.json','w').write(json.dumps(L,ensure_ascii=False,separators=(',',':')))
        done.append((key,w,len(L['model']['text'].split())))
print(len(done),'lessons');print(' '.join(f'{k}:{w}/{m}' for k,w,m in done))
