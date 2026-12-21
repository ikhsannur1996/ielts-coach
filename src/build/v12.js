/* ---------- v12: placement per skill, daily path lesson, detailed test explanations, path cards in flashcards, Speaking by microphone ---------- */
var PLC={d:null,p:null,ans:{},done:{}};
function plcLoad(){if(PLC.d)return Promise.resolve(PLC.d);if(PLC.p)return PLC.p;PLC.p=fetch("content/placement.json").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){PLC.d=d;return d;});PLC.p.catch(function(){PLC.p=null;});return PLC.p;}
var _tabOf12=tabOf;tabOf=function(r){return r&&r.v==="pplace"?"ielts":_tabOf12(r);};
function plcLevel(q,A){var by={1:[0,0],2:[0,0],3:[0,0],4:[0,0]};q.forEach(function(x,i){by[x.lv][1]++;if(A[i]===x.a)by[x.lv][0]++;});
 var lv=1;for(var l=1;l<=4;l++){if(by[l][0]>=Math.ceil(by[l][1]*2/3))lv=Math.min(4,l+1);else break;}return {lv:lv,by:by};}
function vPPlace(){
 var k=route.k;if(!PTH_NAME[k]){go({v:"ielts"});return;}
 if(!PLC.d||!PTH.d){app.innerHTML=loading("Loading the placement test…");Promise.all([plcLoad(),pthLoad()]).then(function(){if(route.v==="pplace")render();},function(){app.innerHTML=backBtn(PTH_NAME[k])+'<div class="note">The test could not load. Check your connection.</div>';on("back",function(){go({v:"spath",k:k});});});return;}
 var q=PLC.d[k],A=PLC.ans[k]=PLC.ans[k]||{},n=Object.keys(A).length;
 var h=backBtn(PTH_NAME[k]+" path")+'<h1>🧭 '+PTH_NAME[k]+' placement</h1><div class="muted">'+q.length+' questions, about 10 minutes, from easy to hard. Answer each one; your result sets the level where your path starts.</div>';
 if(PLC.done[k]){var r=plcLevel(q,A);
  h+='<div class="card hero" style="text-align:center"><div class="muted">Start at</div><div class="score">Level '+r.lv+'</div><div>'+esc(PTH.d.levels[r.lv])+'</div><div class="muted" style="margin-top:6px">'+[1,2,3,4].map(function(l){return 'L'+l+': '+r.by[l][0]+'/'+r.by[l][1];}).join(" · ")+'</div></div>';
  h+='<button class="btn" id="plcGo">Start my path at Level '+r.lv+'</button><button class="btn sec" id="plcRe">Take it again</button><h2>Your answers</h2>';}
 q.forEach(function(x,i){var a=A[i];h+='<div class="card"><div class="between"><span class="qn">'+(i+1)+' / '+q.length+'</span><span class="tag">Level '+x.lv+'</span></div>'+
  (x.say?'<button class="btn small" data-plsay="'+i+'" style="margin:6px 0">▶ Play</button>':'')+(x.text?'<div class="rpass" style="margin:6px 0"><p>'+esc(x.text)+'</p></div>':'')+
  '<div style="font-weight:600;margin:4px 0 8px">'+esc(x.q)+'</div>'+x.o.map(function(o,j){var c="opt";if(a!=null&&PLC.done[k]){if(j===x.a)c+=" ok";else if(j===a)c+=" bad";}else if(a===j)c+=" sel";return '<button class="'+c+'" data-plq="'+i+'" data-plo="'+j+'"'+(PLC.done[k]?' disabled':'')+'>'+esc(o)+'</button>';}).join("")+
  (PLC.done[k]?'<div class="expl">'+(a===x.a?'✅ ':'❌ ')+esc(x.e)+'</div>'+(x.say?'<details style="margin-top:6px"><summary class="muted" style="cursor:pointer">Script</summary><div class="script"><p>'+esc(x.say)+'</p></div></details>':''):'')+'</div>';});
 if(!PLC.done[k])h+='<button class="btn" id="plcFin"'+(n<q.length?' disabled':'')+'>'+(n<q.length?'Answer all '+q.length+' questions ('+n+' done)':'See my level')+'</button>';
 app.innerHTML=h;
 on("back",function(){stopSpeak();go({v:"spath",k:k});});
 onAll("[data-plsay]",function(e){speakScript(q[+e.getAttribute("data-plsay")].say,0.95);});
 onAll("[data-plq]",function(e){if(PLC.done[k])return;A[+e.getAttribute("data-plq")]=+e.getAttribute("data-plo");var y=window.scrollY;render();window.scrollTo(0,y);});
 on("plcFin",function(){if(Object.keys(A).length<q.length)return;stopSpeak();PLC.done[k]=true;var r=plcLevel(q,A),ps=pthS(k);ps.pl={d:today(),lv:r.lv,s:q.filter(function(x,i){return A[i]===x.a;}).length};logAct(PTH_NAME[k],"Placement test",ps.pl.s,q.length);save();render();window.scrollTo(0,0);});
 on("plcGo",function(){var ps=pthS(k);ps.start=plcLevel(q,A).lv;save();PLC.done[k]=false;PLC.ans[k]={};toast("Your path now starts at Level "+ps.start+".");go({v:"spath",k:k});});
 on("plcRe",function(){PLC.done[k]=false;PLC.ans[k]={};render();window.scrollTo(0,0);});
}

/* daily path lesson in Today's routine: one skill a day, in turn */
function pthDayKey(){var dn=Math.floor(Date.parse(today()+"T00:00:00Z")/864e5),ks=["L","R","W","S"].filter(function(k){return typeof focusOn!=="function"||focusOn(k);});if(!ks.length)ks=["L","R","W","S"];return ks[dn%ks.length];}
var _routine12=routine;routine=function(){var items=_routine12();try{
 if(!PTH.d){pthLoad().then(function(){if(route.v==="home")render();},function(){});return items;}
 var k=pthDayKey(),ps=pthS(k),nx=pthNext(k),doneT=["L","R","W","S"].some(function(x){return pthS(x).last===today();});
 if(!nx&&!doneT)return items;
 items.push({icon:"🪜",t:"Path lesson",kind:"",sub:doneT?"Done today. Nice work.":PTH_NAME[k]+" · Lesson "+nx.n+": "+nx.title,done:doneT,go:function(){go(nx?{v:"slesson",k:k,n:nx.n}:{v:"spath",k:k});}});
}catch(e){}return items;};

/* path mistakes also come back as flashcards */
if(typeof gfDeck==="function"){var _gfDeck12=gfDeck;gfDeck=function(pool){var deck=_gfDeck12(pool);try{var g=gfInit(),td=today(),due=[],fresh=[];
 (S.mistakes||[]).forEach(function(m){if(!/ path$/.test(m.src||"")||!m.o||m.o[m.a]==null)return;var c=g.c[hashq(m.q)],x={q:m.q,o:m.o,a:m.a,e:m.e,lab:m.src};if(c){if(c.due<=td)due.push(x);}else fresh.push(x);});
 var add=shuffle(due).concat(shuffle(fresh)).slice(0,4);if(add.length)deck=add.concat(deck).slice(0,Math.max(10,add.length));}catch(e){}return deck;};}

/* detailed explanations for full Listening and Reading tests (and Today's short tests, Mock) */
var XPL={c:{},busy:{},open:null};
function xplCtx(n){var r=EX.res,out=null;EX.parts.forEach(function(p,pi){p.groups.forEach(function(g){if(n<g.q[0]||n>g.q[1])return;
 var q=(g.qs||[]).filter(function(x){return x.n===n;})[0]||{},text=q.q||"";
 if(!text&&g.tpl){var line=g.tpl.split("\n").filter(function(l){return l.indexOf("{"+n+"}")>=0;})[0]||"";text=line.replace(/\{(\d+)\}/g,function(_,m){return +m===n?"___":"…";});}
 if(!text&&g.in==="multi")text=g.q2||"";
 var rv=r.rv&&r.rv[n]||{},u=EX.ans[n],opts=null,a=0,ua=-1,corr=rv.correct!=null?String(rv.correct):"";
 if(g.in==="mc"&&q.o){opts=q.o.slice();a=q.a;ua=u===undefined||u===""?-1:+u;}
 else if(g.in==="select"&&g.opts){opts=g.opts.map(function(o){return o[0]+(o[1]&&o[1]!==o[0]?" · "+o[1]:"");});a=g.opts.map(function(o){return o[0];}).indexOf(String(q.a));if(a<0)a=0;ua=u?g.opts.map(function(o){return o[0];}).indexOf(String(u)):-1;}
 else if(g.in==="multi"){opts=(g.o||[]).slice();a=(g.a||[0])[0];var mu=EX.ans["m"+g.q[0]]||[];ua=mu.length?mu[0]:-1;}
 else{var c=Array.isArray(q.a)?q.a[0]:corr||String(q.a||"");opts=[c];a=0;if(u&&!rv.ok){opts.push(String(u));ua=1;}else ua=u?0:-1;}
 out={pi:pi,g:g,q:q,text:text,opts:opts,a:a,ua:ua,ok:!!rv.ok,ev:q.ev||"",src:p.src};});});return out;}
function xplKey(n){return String(EX.test&&EX.test.id||"t")+"_"+n;}
function xplPrompt(c,n){var sk=EX.skill,src=c.src;
 return "You are an IELTS Academic "+(sk==="L"?"Listening":"Reading")+" coach for an Indonesian learner (target band 7). Explain ONE test question in a very clear, simple way.\n"+
  (sk==="L"?"Recording script":"Passage")+" (excerpt):\n\"\"\"\n"+String(src.text||"").slice(0,6000)+"\n\"\"\"\nQuestion type: "+(QT[sk]&&QT[sk][c.g.t]?QT[sk][c.g.t][0]:c.g.t)+"\nInstructions: "+(c.g.instr||"")+"\nQuestion "+n+": "+c.text+"\nOptions: "+c.opts.map(function(o,i){return "["+i+"] "+o;}).join(" | ")+"\nCorrect answer: ["+c.a+"] "+c.opts[c.a]+"\nThe answer is found near: "+c.ev+"\n"+
  'Return ONLY JSON: {"type":"question type and skill, e.g. True/False/Not Given · paraphrase","hack":"one-line rule with an arrow ->","ev":[the evidence sentence copied from the '+(sk==="L"?"script":"passage")+', split in order into pieces {"t":"text","r":"role"}; roles: K = keyword from the question, P = paraphrase or synonym, A = the words that give the answer, D = distractor, X = signal word, G = words that do not matter (cross out), \\"\\" = plain],"keys":[2 to 3 notes {"r":"K|P|A|D|X","t":"short note"}],"check":"what to check first, one line","tested":"what this question tests","why":"one-line rule that gives the answer","more":"2 to 3 simple sentences","fixed":"the answer in context, with the answer words in **bold**","trap":{"bad":"the most tempting wrong answer and why it feels right","good":"why the correct answer is right"},"wrong":[one entry per option in the same order: \\"\\" for the correct option, otherwise why it is wrong]}';}
function xplGet(n){var key=xplKey(n);if(XPL.c[key])return Promise.resolve(XPL.c[key]);if(XPL.busy[key])return XPL.busy[key];
 var c=xplCtx(n);if(!c)return Promise.reject({code:"bad"});
 var shared=db?db.doc("xpl/"+key):null,mine=db?db.doc(PFX+"xpl_"+key):null;
 var read=function(ref){return ref?Promise.resolve().then(function(){return ref.get();}).then(function(s){var ex=s&&(typeof s.exists==="function"?s.exists():s.exists);return ex?JSON.parse(JSON.stringify(s.data())):null;},function(){return null;}):Promise.resolve(null);};
 var str=function(x,m){return String(x==null?"":x).slice(0,m);};
 XPL.busy[key]=read(shared).then(function(d){return d&&d.why?d:read(mine);}).then(function(d){if(d&&d.why)return d;if(!sample)throw {code:"no_sample"};
  return sample.json(xplPrompt(c,n),{modelTier:"default"}).then(function(x){
   var o={type:str(x&&x.type,120),hack:str(x&&x.hack,300),ev:(Array.isArray(x&&x.ev)?x.ev:[]).slice(0,40).filter(function(p){return p&&p.t;}).map(function(p){return {t:str(p.t,300),r:/^[KPADXG]$/.test(p.r)?p.r:""};}),
    keys:(Array.isArray(x&&x.keys)?x.keys:[]).slice(0,4).filter(function(k){return k&&k.t;}).map(function(k){return {r:/^[KPADX]$/.test(k.r)?k.r:"A",t:str(k.t,200)};}),
    check:str(x&&x.check,300),tested:str(x&&x.tested,300),why:str(x&&x.why,600),more:str(x&&x.more,800),fixed:str(x&&x.fixed,800),trap:{bad:str(x&&x.trap&&x.trap.bad,400),good:str(x&&x.trap&&x.trap.good,400)},wrong:(Array.isArray(x&&x.wrong)?x.wrong:[]).slice(0,c.opts.length).map(function(w){return str(w,300);})};
   if(!o.why)throw {code:"bad"};
   return (shared?Promise.resolve().then(function(){return shared.set(o);}).catch(function(){return mine?mine.set(o):null;}).catch(function(){}):Promise.resolve()).then(function(){return o;});});
 }).then(function(o){XPL.c[key]=o;delete XPL.busy[key];return o;},function(e){delete XPL.busy[key];throw e;});return XPL.busy[key];}
function xplHTML(){var r=EX&&EX.res;if(!r||!r.list||!(EX.skill==="L"||EX.skill==="R"))return "";
 var L=r.list.slice().sort(function(a,b){return (a.ok-b.ok)||(a.n-b.n);});
 var h='<div class="card" id="xplBox"><b>🔍 Detailed explanations</b><div class="muted">Tap a question for a step-by-step breakdown: keywords, paraphrase, the trap and why the other answers are wrong. Wrong answers first.</div><div class="xplq">'+
  L.map(function(x){return '<button class="pill'+(XPL.open===x.n?' on':'')+'" data-xpl="'+x.n+'" style="'+(x.ok?'':'border-color:var(--bad);color:var(--bad)')+'">'+(x.ok?'✓':'✗')+' Q'+x.n+'</button>';}).join("")+'</div><div id="xplOut"></div></div>';
 return h;}
function xplShow(n){var out=document.getElementById("xplOut");if(!out)return;XPL.open=n;onAll("[data-xpl]",function(){});
 document.querySelectorAll("[data-xpl]").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-xpl")===n);});
 var c=xplCtx(n);if(!c){out.innerHTML="";return;}
 var head='<div class="card" style="margin-top:10px"><div class="qn">Question '+n+'</div><div style="font-weight:600;margin:4px 0">'+esc(c.text)+'</div>';
 var key=xplKey(n);if(XPL.c[key]){var o=XPL.c[key],x={q:c.text,o:c.opts,a:c.a,type:o.type,hack:o.hack,ev:o.ev,keys:o.keys,check:o.check,tested:o.tested,why:o.why,more:o.more,fixed:o.fixed,trap:o.trap,wrong:o.wrong};out.innerHTML=head+pthExpl(x,c.ua)+'</div>';return;}
 out.innerHTML=head+'<div class="muted" style="margin-top:8px">⏳ Claude is writing a detailed explanation (about 20 seconds, only the first time)…</div></div>';
 xplGet(n).then(function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);},function(e){if(XPL.open!==n)return;var o2=document.getElementById("xplOut");if(o2)o2.innerHTML=head+'<div class="note">'+(e&&e.code==="no_sample"?'Detailed explanations need Claude. Open the app on claude.ai while signed in.':'The explanation could not be written this time.')+'</div><button class="btn sec small" id="xplRe">Try again</button></div>';on("xplRe",function(){xplShow(n);});});}
var _vExamResult12=vExamResult;vExamResult=function(){_vExamResult12();try{var h=xplHTML();if(!h)return;var rev=[].filter.call(app.querySelectorAll("h2"),function(x){return x.textContent==="Review";})[0];var d=document.createElement("div");d.innerHTML=h;var box=d.firstChild;if(rev)rev.parentNode.insertBefore(box,rev);else app.appendChild(box);
 onAll("[data-xpl]",function(e){xplShow(+e.getAttribute("data-xpl"));});if(XPL.open!=null&&xplCtx(XPL.open))xplShow(XPL.open);}catch(e){}};
var _finishExam12=finishExam;finishExam=function(){XPL.open=null;return _finishExam12.apply(this,arguments);};

/* Speaking by microphone: dictation fills the answer box */
var MIC={d:null,t:null,on:false,base:""};
try{if(window.claude&&claude.use)claude.use("dictation").then(function(d){MIC.d=d||null;if(d){try{d.onFinal(function(e){var t=MIC.t;if(!t||!e||!e.text)return;MIC.base=(MIC.base?MIC.base.replace(/\s+$/,"")+" ":"")+e.text;t.value=MIC.base;t.dispatchEvent(new Event("input",{bubbles:true}));});
 d.onPartial(function(e){var t=MIC.t;if(!t||!e)return;t.value=(MIC.base?MIC.base.replace(/\s+$/,"")+" ":"")+(e.text||"");});
 d.onState(function(e){MIC.on=e&&e.state==="listening";micPaint();});}catch(er){}micScan();}},function(){});}catch(e){}
function micTargets(){var v=route&&route.v,sel=[];if(v==="slesson"&&route.k==="S")sel.push("#pthIn");if(/^(task|sp|spk|speak)/i.test(v)||route&&route.k==="S")sel.push("#ans");sel.push("textarea[data-ai]");return sel.join(",");}
function micPaint(){document.querySelectorAll(".micb").forEach(function(b){var me=MIC.on&&MIC.t&&b.getAttribute("data-for")===MIC.t.getAttribute("data-micid");b.textContent=me?"⏹ Stop":"🎙️ Speak";b.classList.toggle("on",!!me);});}
var MICN=0;
function micScan(){if(!MIC.d)return;var s=micTargets();if(!s)return;document.querySelectorAll(s).forEach(function(t){if(t.getAttribute("data-micid"))return;var id="m"+(++MICN);t.setAttribute("data-micid",id);
 var b=document.createElement("button");b.type="button";b.className="btn sec small micb";b.setAttribute("data-for",id);b.textContent="🎙️ Speak";b.style.margin="6px 0";
 b.onclick=function(){var d=MIC.d;if(!d)return;if(MIC.on&&MIC.t===t){d.stop().catch(function(){});return;}if(MIC.on){try{d.stop();}catch(e){}}MIC.t=t;MIC.base=t.value||"";
  var p;try{p=d.start();}catch(e){toast("The microphone could not start.");return;}if(p&&p.catch)p.catch(function(e){var c=e&&(e.code||e.message||e);toast(/not_granted/.test(String(c))?"Microphone permission was refused. You can still type.":"The microphone could not start. Try again.");});MIC.on=true;micPaint();};
 t.parentNode.insertBefore(b,t.nextSibling);});}
(function(){try{var mo=new MutationObserver(function(){if(MIC.d)micScan();});mo.observe(app,{childList:true,subtree:true});}catch(e){}})();
(function(){var st=document.createElement("style");st.textContent='.xplq{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.xplq .pill{padding:5px 10px;font-size:13px}.micb.on{background:var(--bad-soft);color:var(--bad);border-color:var(--bad)}';document.head.appendChild(st);})();
try{if(window.__ieltsTest)window.__ieltsTest.x12={start:function(sk){var run=function(){var t=J(TESTS[sk][0]);startExam({test:t,parts:[0],mode:"practice",title:"Test "+sk,back:{v:"home"}});};if(ensureJSON(TESTS[sk],run))run();},ans:function(n,v){EX.ans[n]=v;},finish:function(){finishExam();},ctx:function(n){var c=xplCtx(n);return c?{o:c.opts,a:c.a,ua:c.ua,t:c.text}:null;}};}catch(e){}

/* Grammar: detailed sentence breakdown after each answer (same look as the path explanations) */
var GX_ROLES={S:["Subject","#3b82f6","S"],V:["Verb","#16a34a","V"],O:["Object","#8a5cf5","O"],C:["Complement","#0891b2","C"],CONJ:["Connector","#64748b","CONJ",0],PREP:["Preposition","#64748b","PREP",0],ADV:["Adverb","#64748b","ADV",0],ADJ:["Adjective","#64748b","ADJ",0],REL:["Relative clause","#db2777","REL"],PH:["Phrase","#64748b","PHRASE",0]};
var GXP={c:{},busy:{}};
function gxIsGrammar(it){var cfg=quiz&&quiz.cfg||{};return it&&it.o&&it.o.length>1&&(it.gt!=null||it.s==="G"||/grammar|structure|preposition|pattern/i.test(String(cfg.src||"")+" "+String(cfg.title||"")+" "+String(it.src||"")));}
function gxKey(it){return "g"+hashq(it.q+"|"+it.o.join("|"));}
function gxPrompt(it){var we=/\{[A-D]:/.test(it.q),plain=it.q.replace(/\{([A-D]):([^}]*)\}/g,"[$1: $2]");
 return "You explain ONE English grammar question to an Indonesian learner preparing for IELTS Academic, in very simple, clear English.\n"+(we?"Error-spotting question. The underlined parts are marked [A: ...] to [D: ...]; one of them is wrong.\n":"Fill-the-blank question (___ is the blank).\n")+"Question: "+plain+"\nOptions: "+it.o.map(function(o,i){return "["+i+"] "+o;}).join(" | ")+"\nCorrect: ["+it.a+"] "+it.o[it.a]+"\nExplanation we already have: "+(it.e||"")+"\n"+
 'Return ONLY JSON: {"type":"grammar point, e.g. Tense · present perfect with since","hack":"one-line rule with an arrow ->, e.g. since + past point -> has been (present perfect)","ev":[the CORRECT full sentence split in order into pieces {"t":"text","r":"role","x":true only on the piece the question tests}; roles: S subject, V verb, O object, C complement, CONJ connector, PREP prepositional phrase, ADV adverb or time phrase, ADJ adjective, REL relative clause, G = words that do not matter for this question (the learner can cross them out), \\"\\" plain],"keys":[2 to 3 notes {"r":"S|V|O|C|CONJ|PREP|ADV|ADJ|REL","t":"short note, e.g. coffee: singular noun","x":true on the note about the tested piece}],"check":"what to check first, a few words","table":"Markdown: a small table of the word forms or signal words for this point, with a \'| --- |\' line under the header","why":"one-line rule with an example in brackets","more":"2 to 3 simple sentences","fixed":"the corrected full sentence, with the answer words in **bold**","trap":{"bad":"the most tempting wrong option: why it sounds natural","good":"the correct option: why it is right"},"wrong":[one entry per option in the same order: \\"\\" for the correct option, otherwise \\"option = what it is, why it does not fit\\"]}';}
function gxGet(it){var key=gxKey(it);if(GXP.c[key])return Promise.resolve(GXP.c[key]);if(GXP.busy[key])return GXP.busy[key];
 var shared=db?db.doc("gxpl/"+key):null,mine=db?db.doc(PFX+"gx_"+key):null,str=function(x,m){return String(x==null?"":x).slice(0,m);};
 var read=function(ref){return ref?Promise.resolve().then(function(){return ref.get();}).then(function(s){var ex=s&&(typeof s.exists==="function"?s.exists():s.exists);return ex?JSON.parse(JSON.stringify(s.data())):null;},function(){return null;}):Promise.resolve(null);};
 GXP.busy[key]=read(shared).then(function(d){return d&&d.why?d:read(mine);}).then(function(d){if(d&&d.why)return d;if(!sample)throw {code:"no_sample"};
  return sample.json(gxPrompt(it),{modelTier:"default"}).then(function(x){var okR=function(r){return r==="G"||GX_ROLES[r]?r:"";};
   var o={type:str(x&&x.type,120),hack:str(x&&x.hack,300),ev:(Array.isArray(x&&x.ev)?x.ev:[]).slice(0,40).filter(function(p){return p&&p.t;}).map(function(p){return {t:str(p.t,300),r:okR(p.r),x:!!p.x};}),
    keys:(Array.isArray(x&&x.keys)?x.keys:[]).slice(0,4).filter(function(k){return k&&k.t;}).map(function(k){return {r:GX_ROLES[k.r]?k.r:"S",t:str(k.t,200),x:!!k.x};}),
    check:str(x&&x.check,300),table:str(x&&x.table,2000),why:str(x&&x.why,600),more:str(x&&x.more,800),fixed:str(x&&x.fixed,800),trap:{bad:str(x&&x.trap&&x.trap.bad,400),good:str(x&&x.trap&&x.trap.good,400)},wrong:(Array.isArray(x&&x.wrong)?x.wrong:[]).slice(0,it.o.length).map(function(w){return str(w,300);})};
   if(!o.why)throw {code:"bad"};
   return (shared?Promise.resolve().then(function(){return shared.set(o);}).catch(function(){return mine?mine.set(o):null;}).catch(function(){}):Promise.resolve()).then(function(){return o;});});
 }).then(function(o){GXP.c[key]=o;delete GXP.busy[key];return o;},function(e){delete GXP.busy[key];throw e;});return GXP.busy[key];}
function gxFill(box,it,picked){var key=gxKey(it),o=GXP.c[key];
 if(o){box.innerHTML=pthExpl({q:it.q,o:it.o,a:it.a,type:o.type,hack:o.hack,ev:o.ev,keys:o.keys,check:o.check,table:o.table,why:o.why,more:o.more,fixed:o.fixed,trap:o.trap,wrong:o.wrong},picked,GX_ROLES);return;}
 box.innerHTML='<div class="muted" style="margin-top:10px">⏳ Claude is breaking this sentence down (about 15 seconds, only the first time)…</div>';
 gxGet(it).then(function(){if(box.isConnected)gxFill(box,it,picked);},function(e){if(!box.isConnected)return;box.innerHTML='<div class="note" style="margin-top:10px">'+(e&&e.code==="no_sample"?'The detailed breakdown needs Claude. Open the app on claude.ai while signed in.':'The breakdown could not be written this time.')+'</div><button class="btn sec small" id="gxRe">Try again</button>';on("gxRe",function(){gxFill(box,it,picked);});});}
var _quizExtras12=quizExtras;quizExtras=function(){_quizExtras12.apply(this,arguments);try{if(!quiz||quiz.done||quiz.loading)return;var it=quiz.items[quiz.i],picked=quiz.ans[quiz.i];if(picked==null||!gxIsGrammar(it))return;
 var ex=app.querySelector(".expl");if(!ex)return;var box=document.createElement("div");box.className="gxbox";ex.parentNode.insertBefore(box,ex.nextSibling);
 if(picked===it.a&&!GXP.c[gxKey(it)]){box.innerHTML='<button class="btn sec small" id="gxShow" style="margin-top:8px">🔍 Show the full breakdown</button>';on("gxShow",function(){gxFill(box,it,picked);});}
 else gxFill(box,it,picked);}catch(e){}};
