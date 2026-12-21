import json,re,sys
TFNG=[["TRUE","TRUE"],["FALSE","FALSE"],["NOT GIVEN","NOT GIVEN"]]
YNNG=[["YES","YES"],["NO","NO"],["NOT GIVEN","NOT GIVEN"]]
def ABC(names): return [[chr(65+i),n] for i,n in enumerate(names)]
def gap(t,a,b,instr,lim,tpl,ans,title=None):
    g={"t":t,"in":"gap","q":[a,b],"instr":instr,"lim":lim,"tpl":tpl,"qs":[{"n":a+i,"a":x[0],"ev":x[1]} for i,x in enumerate(ans)]}
    if title:g["title"]=title
    return g
def sel(t,a,b,instr,opts,ans,**kw):
    g={"t":t,"in":"select","q":[a,b],"instr":instr,"opts":opts,"qs":[{"n":a+i,"q":x[0],"a":x[1],"ev":x[2]} for i,x in enumerate(ans)]}
    g.update(kw)
    if "tpl" in kw:
        for q in g["qs"]:q.pop("q",None)
    return g
def mc(a,b,instr,ans):
    return {"t":"mc","in":"mc","q":[a,b],"instr":instr,"qs":[{"n":a+i,"q":x[0],"o":x[1],"a":x[2],"ev":x[3]} for i,x in enumerate(ans)]}
def multi(t,a,q2,o,ans,ev,instr="Choose TWO letters, A–E."):
    return {"t":t,"in":"multi","q":[a,a+1],"instr":instr,"pick":2,"q2":q2,"o":o,"a":ans,"ev":ev}
def norm(s): return re.sub(r"\s+"," ",s)
def check(test):
    errs=[];seen=[]
    for p in test["parts"]:
        txt=norm(p["text"])
        for g in p["groups"]:
            a,b=g["q"];seen+=list(range(a,b+1))
            evs=[]
            if g["in"]=="multi":
                evs=g["ev"].split("|")
                if len(g["a"])!=2 or max(g["a"])>=len(g["o"]):errs.append(("multi a",a))
            else:
                if [q["n"] for q in g["qs"]]!=list(range(a,b+1)):errs.append(("nums",a,b))
                for q in g["qs"]:
                    evs.append(q["ev"])
                    if g["in"]=="gap":
                        if "{%d}"%q["n"] not in g["tpl"]:errs.append(("tpl",q["n"]))
                        for x in q["a"][:1]:
                            if len(x.split())>g["lim"] and not re.match(r"^[\d .%]+$",x):errs.append(("lim",q["n"],x))
                            if x!=x.lower():errs.append(("lower",q["n"],x))
                    elif g["in"]=="select":
                        if q["a"] not in [o[0] for o in g["opts"]]:errs.append(("sel",q["n"]))
                    elif g["in"]=="mc":
                        if not(0<=q["a"]<len(q["o"])):errs.append(("mc",q["n"]))
            for e in evs:
                if e and norm(e) not in txt:errs.append(("ev",a,e))
    if sorted(seen)!=list(range(1,41)):errs.append(("count",len(seen)))
    return errs
def out(test,path):
    e=check(test)
    for x in e:print("ERR",test["id"],x)
    json.dump(test,open(path,"w"),ensure_ascii=False,separators=(",",":"))
    print(test["id"],"ok" if not e else "FAIL",sum(len(p["text"].split()) for p in test["parts"]),"words")
