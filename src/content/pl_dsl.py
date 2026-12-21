import re,json,glob,os
def parse_ev(s):
    out=[]
    for m in re.finditer(r'\[([KPADXG]?)\]([^\[]*)',s):
        t=m.group(2).strip()
        if t: out.append({'t':t,'r':m.group(1)})
    return out
def lesson(block):
    m=re.match(r'=== ([LRWS]\d+)\s*\n',block);key=m.group(1);body=block[m.end():]
    parts=re.split(r'^## (learn|model|task|practice)\s*$',body,flags=re.M)
    d={};i=1
    while i<len(parts): d[parts[i]]=parts[i+1].strip('\n');i+=2
    L={'learn':d['learn'].strip()}
    mm=re.match(r'title:\s*(.*)\ntext:\n([\s\S]*?)\nnotes:\n([\s\S]*)',d['model'].strip())
    L['model']={'title':mm.group(1).strip(),'text':mm.group(2).strip(),'notes':mm.group(3).strip()}
    if 'task' in d: L['task']=d['task'].strip()
    P=[]
    for qb in re.split(r'(?m)^Q: ',d['practice'])[1:]:
        lines=('Q: '+qb).strip().splitlines();x={}
        for ln in lines:
            k,_,v=ln.partition(': ');x[k]=v.strip()
        opts=[o.strip() for o in x['O'].split(' | ')];a=[j for j,o in enumerate(opts) if o.startswith('*')];assert len(a)==1,(key,x['Q'])
        opts=[o.lstrip('*') for o in opts]
        wr=[w.strip() for w in x.get('WR','').split(' | ')]
        while len(wr)<len(opts): wr.append('')
        wr=wr[:len(opts)];wr[a[0]]=''
        it={'q':x['Q'],'o':opts,'a':a[0],'type':x.get('T',''),'hack':x.get('H',''),'ev':parse_ev(x.get('EV','')),
            'keys':[{'r':kk.split('=',1)[0].strip(),'t':kk.split('=',1)[1].strip()} for kk in x.get('K','').split(' ;; ') if '=' in kk],
            'check':x.get('C',''),'tested':x.get('TS',''),'why':x.get('W',''),'more':x.get('M',''),'fixed':x.get('F',''),'wrong':wr}
        if x.get('TR'):
            b,_,g=x['TR'].partition(' || ');it['trap']={'bad':b.strip(),'good':g.strip()}
        if x.get('TB'): it['table']=x['TB'].replace(' // ','\n')
        if x.get('SAY'): it['say']=x['SAY']
        P.append(it)
    L['practice']=P
    return key,L
for fn in sorted(glob.glob('pldsl/*.txt')):
    out={}
    for b in re.split(r'(?m)^(?==== [LRWS]\d+)',open(fn).read()):
        if b.strip(): k,L=lesson(b);out[k]=L
    name=os.path.basename(fn)[:-4]
    json.dump(out,open('plsrc/'+name+'.json','w'),ensure_ascii=False,indent=0)
    print(name,list(out))
