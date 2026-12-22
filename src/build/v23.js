/* ================= v23: one explanation card for the whole app ================= */
/* Layout: Section, your answer, correct answer, Identification (key idea, sentence map, notes, check first, more), Word signals, Other options, then Rule card / Show details.
   xcard(d) draws it. pthExpl, xcItem, xplShow, gxFill and fxCards all feed it, and words.js uses window.__xc. */
var XC={n:0,reg:{}};
var XC_CRIT={ta:"Task Achievement / Response",cc:"Coherence and Cohesion",lr:"Lexical Resource",gra:"Grammatical Range and Accuracy"};
function xcClean(s){return String(s==null?"":s).replace(/\s*\|\s*$/,"").trim();}
function xcEnd(s){s=xcClean(s);return s&&!/[.!?…"”')*]$/.test(s)?s+".":s;}
function xcBox(cls,title,body){return '<div class="xcb '+cls+'">'+(title?'<b class="xct">'+title+'</b>':'')+body+'</div>';}
function xcChip(t,color,label,tested,cut){return '<span class="xcw'+(tested?' t':'')+(cut?' cut':'')+(color||tested?'':' p')+'"'+(color?' style="--c:'+color+'"':'')+'><span>'+esc(t)+'</span>'+(label?'<small>'+(tested?'🎯 ':'')+esc(label)+'</small>':'')+'</span>';}
function xcJoin(ev){var out=[];ev.forEach(function(p){var t=String(p.t||"").trim();if(!t)return;if(out.length&&!/[A-Za-z0-9]/.test(t)&&t!=="…")out[out.length-1].t+=(/^[-–—(]/.test(t)?" ":"")+t;else out.push({t:t,r:p.r,x:p.x});});return out;}
function xcMap(ev,RO){ev=xcJoin(ev);var used=[],tst=false,cut=false,h=ev.map(function(p){var t=String(p.t||"").trim();if(!t)return "";if(p.r==="G"){cut=true;return xcChip(t,"","",false,true);}var ro=RO[p.r];if(!ro)return p.x?(tst=true,xcChip(t,"","Tested",true)):xcChip(t);
  var x=p.x||p.r==="A";if(x)tst=true;else if(used.indexOf(p.r)<0)used.push(p.r);return xcChip(t,x?"":ro[1],p.r==="A"?"Answer":ro[0],x);}).join("");
 var leg=used.map(function(r){return '<span><i style="background:'+RO[r][1]+'"></i>'+RO[r][0]+'</span>';}).join("")+(tst?'<span><i class="t"></i>🎯 Tested</span>':'')+(cut?'<span><s>grey</s> = cross out</span>':'');
 return '<div class="xcm">'+h+'</div>'+(leg&&(used.length||cut)?'<div class="xcl">'+leg+'</div>':'');}
/* d: {sec, st:"r"|"w"|"n", you, ans, hack, ev, RO, map, keys:[{b,c,t,x}], check, table (html), signals (html), noT, no:[html], rule (html), more (html), moreT, foot} */
function xcard(d){var id="xc"+(++XC.n),h='<div class="xc">';
 if(d.sec)h+='<div class="xcs"><span class="muted">Section</span><b>'+esc(d.sec)+'</b></div>';
 if(d.you)h+='<div class="xcy '+(d.st==="r"?"r":"w")+'">'+(d.st==="r"?"✅":"❌")+' '+d.you+'</div>';
 if(d.ans)h+='<div class="xca">'+(d.st==="r"?"":"✅ ")+d.ans+'</div>';
 var map=d.map||(d.ev&&d.ev.length?xcMap(d.ev,d.RO||PTH_ROLES):""),idn="";
 if(d.hack)idn+='<div class="xck">💡 '+d.hack+'</div>';idn+=map;
 if(d.keys&&d.keys.length)idn+='<div class="xcn">'+d.keys.map(function(k){return '<b class="'+(k.x?'t':'')+'" style="--c:'+(k.c||"var(--accent)")+'">'+(k.x?"🎯":esc(k.b))+'</b><span>'+k.t+'</span>';}).join("")+'</div>';
 if(d.check)idn+='<div class="xcc">✅ <b>Check first:</b> '+d.check+'</div>';
 if(d.table)idn+='<details class="xcd"><summary>'+(d.tableT||'More: word table and signal words')+'</summary><div class="lesson">'+d.table+'</div></details>';
 if(idn)h+='<div class="xch">🧭 Identification</div>'+idn;
 if(d.signals)h+=xcBox("sg","🚦 Word signals",d.signals);
 if(d.no&&d.no.length)h+=xcBox("",'❌ '+(d.noT||"Other options"),'<ul>'+d.no.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>');
 if(d.rule||d.more){h+='<div class="xcbt">'+(d.rule?'<button type="button" class="pill" data-xcb="'+id+'r" aria-expanded="false">📇 Rule card</button>':'')+(d.more?'<button type="button" class="pill" data-xcb="'+id+'d" aria-expanded="false">'+(d.moreT||"Show details")+'</button>':'')+'</div>';
  if(d.rule)h+='<div class="xcb" id="'+id+'r" hidden><b class="xct">📇 Rule card</b>'+d.rule+'</div>';if(d.more)h+='<div class="xcb" id="'+id+'d" hidden>'+d.more+'</div>';}
 return h+(d.foot||"")+'</div>';}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-xcb]");if(!b)return;e.stopPropagation();var p=document.getElementById(b.getAttribute("data-xcb"));if(!p)return;p.hidden=!p.hidden;b.setAttribute("aria-expanded",String(!p.hidden));b.classList.toggle("on",!p.hidden);b.textContent=b.textContent.replace(/^(Show|Hide)/,p.hidden?"Show":"Hide");});

/* question-type strategy as the rule card */
function xcStrat(type){var n=String(type||"").split(" · ")[0].toLowerCase().replace(/^tfng$/,"true / false / not given").replace(/^ynng$/,"yes / no / not given"),r="";if(n.length<4)return "";
 ["R","L"].forEach(function(k){Object.keys(QT[k]).forEach(function(t){if(!r&&QT[k][t][0].toLowerCase().indexOf(n)===0)r=xcSteps(QT[k][t]);});});return r;}
function xcSteps(q){return '<b>'+esc(q[0])+'</b><ol>'+q[2].split("|").map(function(s){return '<li>'+esc(s)+'</li>';}).join("")+'</ol>';}
function xcOpt(x,i){var o=esc(x.o[i]);return x.nl?o:"ABCDEFG"[i]+(String(x.o[i]).length<=60?" ("+o.replace(/\.$/,"")+")":"");}
function xcCap(s){return /^[a-z]/.test(s)&&!/^(http|e\.g)/.test(s)?s.charAt(0).toUpperCase()+s.slice(1):s;}
function xcYou(x,a,ok){return a==null||a<0?"You did not answer this question.":"Your answer: "+(x.youT!=null?esc(x.youT):xcOpt(x,a))+(ok?" is correct.":" is not correct.");}

/* full explanation (path lessons, tests, grammar): same name, new look */
pthExpl=function(x,a,RO){RO=RO||PTH_ROLES;var gr=RO!==PTH_ROLES,ok=x.ok!=null?x.ok:a===x.a,L="ABCDEFG",corr=x.corrT!=null?esc(x.corrT):xcOpt(x,x.a),why=xcClean(x.why||x.e);
 var d={sec:xcClean(x.sec||x.type),st:ok?"r":"w",you:x.rev?"":xcYou(x,a,ok),ans:ok&&!x.rev&&why?pthIn(xcCap(xcEnd(why))):corr+(why?(/[.!?]$/.test(corr)?" ":". ")+pthIn(xcCap(xcEnd(why))):""),hack:x.hack?pthIn(xcEnd(x.hack)):"",ev:x.ev,RO:RO,check:x.check?pthIn(xcClean(x.check)):"",foot:x.foot||""};
 var sigP=(x.ev||[]).filter(function(p){return !gr&&p.r==="X";}),sigK=(x.keys||[]).filter(function(k){return !gr&&k.r==="X";});
 if(x.signal&&x.signal.length)d.signals=x.signal.map(function(s){return '<div><mark>'+esc(s.w)+'</mark> → '+pthIn(s.t)+'</div>';}).join("");
 else if(sigP.length&&sigK.length)d.signals=sigP.map(function(p,i){var k=sigK[i]||(i?null:sigK[0]);return k?'<div><mark>'+esc(p.t)+'</mark> → '+pthIn(xcClean(k.t).replace(/^[^:]{1,40}:\s+/,""))+'</div>':"";}).join("");
 d.keys=(x.keys||[]).filter(function(k){return !(d.signals&&k.r==="X"&&!gr);}).map(function(k){var ro=RO[k.r]||["Note","var(--accent)"];return {b:gr?(ro[2]||ro[0]):ro[0],c:ro[1],t:pthIn(xcClean(k.t)),x:!!(k.x||k.r==="A")};});
 if(x.table)d.table=md(x.table);else if(x.pairs&&x.pairs.length)d.table='<table><tr><th>'+esc(x.pairH?x.pairH[0]:"The question says")+'</th><th>'+esc(x.pairH?x.pairH[1]:"The text says")+'</th></tr>'+x.pairs.map(function(p){return '<tr><td>'+esc(p[0])+'</td><td>'+esc(p[1])+'</td></tr>';}).join("")+'</table>';
 if(d.table&&!x.table)d.tableT="More: paraphrase table";
 d.no=(x.wrong||[]).map(function(w,j){w=xcClean(w);return j!==x.a&&w&&x.o[j]!=null?'<b>'+(x.nl?esc(x.o[j]):L[j])+':</b> '+pthIn(w)+(j===a&&!ok?' <span class="muted">(your answer)</span>':''):"";}).filter(Boolean);
 if(x.nl&&!x.sel)d.noT="Common wrong answers";
 var st=x.rule||xcStrat(x.type);d.rule=(x.tested&&st?'<div style="margin-bottom:6px">🎯 '+pthIn(xcEnd(x.tested))+'</div>':'')+(st||(x.tested&&x.hack?'<div><b>'+pthIn(xcEnd(x.hack))+'</b></div><div style="margin-top:4px">🎯 This question tests: '+pthIn(xcEnd(x.tested))+'</div>':''));
 d.more=(x.more?'<div>'+pthIn(xcEnd(x.more))+'</div>':'')+(x.fixed?'<div class="xcf"><b>'+(gr?"Correct sentence":"Answer in context")+':</b> '+pthIn(x.fixed)+'</div>':'')+(x.trap&&x.trap.bad?'<div class="xcf"><b>🪤 The trap:</b> '+pthIn(xcEnd(x.trap.bad))+'</div>':'')+(x.trap&&x.trap.good?'<div class="xcf"><b>Why the answer is right:</b> '+pthIn(xcEnd(x.trap.good))+'</div>':'')+(x.moreH||"");
 return xcard(d);};

/* short explanation: built from the question itself, so it needs no Claude */
function xcSentence(q,ans){q=String(q||"");var m=q.match(/_{2,}/g);if(!m||m.length!==1)return null;var p=q.split(/_{2,}/);return [{t:p[0],r:""},{t:/^(-|–|no (word|article)|nothing|\(?no )/i.test(ans)?"("+ans.replace(/^\(|\)$/g,"")+")":ans,r:"",x:true},{t:p[1],r:""}];}
function xcRule(gt){try{var t=gt&&GR&&GR.list&&GR.list[gt-1];if(!t)return "";var s=t.toefl&&GR.toefl&&GR.toefl.topics&&GR.toefl.topics[t.toefl-1];return '<b>'+esc(t.title)+'</b>'+(s&&s.rule?'<div>'+esc(s.rule)+'</div>':'');}catch(e){return "";}}
function xcSec(it,src){if(it.gt&&typeof GR!=="undefined"&&GR&&GR.list&&GR.list[it.gt-1])return "Grammar · "+GR.list[it.gt-1].title;return ({G:"Grammar",V:"Vocabulary",L:"Listening",W:"Writing",S:"Speaking"}[it.s]||"")+(it.s&&{G:1,V:1,L:1,W:1,S:1}[it.s]&&src?" · ":"")+(src||"")||"Practice question";}
function xcBasic(it,a,o){o=o||{};var x={q:it.q,o:it.o,a:it.a,sec:o.sec||xcSec(it,o.src),why:it.e,foot:o.foot||"",rev:o.rev,rule:it.gt?xcRule(it.gt):"",ok:o.ok};
 var v=/^"(.+?)"\s*(?:\((.+?)\))?:\s*(.*?)\.?\s*Example:\s*(.+)$/.exec(String(it.e||""));
 if(v){x.sec="Vocabulary"+(v[2]?" · "+v[2].replace(/\s*\/.*$/,""):"");x.why="";x.hack=v[1]+" = "+v[3];var i=v[4].toLowerCase().indexOf(v[1].toLowerCase().slice(0,Math.max(4,v[1].length-2)));
  if(i>=0){var j=i;while(j<v[4].length&&/[\w' -]/.test(v[4][j])&&(j<i+v[1].length||/[\w']/.test(v[4][j])))j++;x.ev=[{t:v[4].slice(0,i),r:""},{t:v[4].slice(i,j),r:"",x:true},{t:v[4].slice(j),r:""}];}}
 else if(it.t==="we"||/\{[A-D]:/.test(it.q)){x.ev=String(it.q).split(/(\{[A-D]:[^}]*\})/).map(function(p){var m=/^\{([A-D]):([^}]*)\}$/.exec(p);return m?{t:m[2],r:"",x:"ABCD".indexOf(m[1])===it.a}:{t:p,r:""};});}
 else x.ev=xcSentence(it.q,String(it.o[it.a]));
 return pthExpl(x,a,GX_ROLES);}

/* full breakdown for any other question, written once by Claude and cached (same store as the grammar breakdowns) */
var XC_EXTRA=' Also add "pairs": 1 to 3 rows [question words, matching words in the text] that show the paraphrase, and "signal": 0 to 2 entries {"w":"signal word copied from the text","t":"what it tells you"}.';
function xcExtra(x,o){o.pairs=(Array.isArray(x&&x.pairs)?x.pairs:[]).filter(function(p){return Array.isArray(p)&&p[0]&&p[1];}).slice(0,4).map(function(p){return [String(p[0]).slice(0,160),String(p[1]).slice(0,160)];});
 o.pairs=o.pairs.map(function(p){return {q:p[0],t:p[1]};});o.signal=(Array.isArray(x&&x.signal)?x.signal:[]).filter(function(s){return s&&s.w&&s.t;}).slice(0,3).map(function(s){return {w:String(s.w).slice(0,80),t:String(s.t).slice(0,200)};});return o;}
function xcPairs(o){return (o.pairs||[]).map(function(p){return [p.q,p.t];});}
function xcQKey(it,ctx){return "q"+hashq(it.q+"|"+it.o.join("|")+"|"+String(ctx||"").slice(0,200));}
function xcQGet(it,ctx){var key=xcQKey(it,ctx);if(GXP.c[key])return Promise.resolve(GXP.c[key]);if(GXP.busy[key])return GXP.busy[key];
 var shared=db?db.doc("gxpl/"+key):null,mine=db?db.doc(PFX+"gx_"+key):null,str=function(x,m){return String(x==null?"":x).slice(0,m);};
 var read=function(ref){return ref?Promise.resolve().then(function(){return ref.get();}).then(function(s){var ex=s&&(typeof s.exists==="function"?s.exists():s.exists);return ex?JSON.parse(JSON.stringify(s.data())):null;},function(){return null;}):Promise.resolve(null);};
 GXP.busy[key]=read(shared).then(function(d){return d&&d.why?d:read(mine);}).then(function(d){if(d&&d.why)return d;if(!sample)throw {code:"no_sample"};
  return sample.json("You explain ONE IELTS practice question to an Indonesian learner (target band 7) in very simple, clear English.\n"+(ctx?"Text or script:\n\"\"\"\n"+String(ctx).slice(0,5000)+"\n\"\"\"\n":"")+"Question: "+it.q+"\nOptions: "+it.o.map(function(o,i){return "["+i+"] "+o;}).join(" | ")+"\nCorrect: ["+it.a+"] "+it.o[it.a]+"\nExplanation we already have: "+(it.e||"")+"\n"+
   'Return ONLY JSON: {"type":"skill and question type, e.g. Vocabulary · word choice","hack":"one-line rule","ev":['+(ctx?"the sentence from the text that proves the answer":"the sentence or phrase that shows the answer")+', split in order into pieces {"t":"text","r":"role"}; roles: K keyword, P paraphrase, A the words that give the answer, D distractor, X signal word, G words that do not matter, \\"\\" plain],"keys":[2 to 3 notes {"r":"K|P|A|D|X","t":"short note"}],"check":"what to check first, one short question","tested":"what this question tests","why":"one-line reason for the answer","more":"2 to 3 simple sentences","fixed":"the answer in context, answer words in **bold**","trap":{"bad":"the most tempting wrong option and why","good":"why the answer is right"},"wrong":[one entry per option in the same order: \\"\\" for the correct option, otherwise why it is wrong]}.'+(ctx?XC_EXTRA:""),{modelTier:"default"}).then(function(x){
   var o=xcExtra(ctx?x:null,{type:str(x&&x.type,120),hack:str(x&&x.hack,300),ev:(Array.isArray(x&&x.ev)?x.ev:[]).slice(0,40).filter(function(p){return p&&p.t;}).map(function(p){return {t:str(p.t,300),r:/^[KPADXG]$/.test(p.r)?p.r:""};}),
    keys:(Array.isArray(x&&x.keys)?x.keys:[]).slice(0,4).filter(function(k){return k&&k.t;}).map(function(k){return {r:/^[KPADX]$/.test(k.r)?k.r:"A",t:str(k.t,200)};}),
    check:str(x&&x.check,300),tested:str(x&&x.tested,300),why:str(x&&x.why,600),more:str(x&&x.more,800),fixed:str(x&&x.fixed,800),trap:{bad:str(x&&x.trap&&x.trap.bad,400),good:str(x&&x.trap&&x.trap.good,400)},wrong:(Array.isArray(x&&x.wrong)?x.wrong:[]).slice(0,it.o.length).map(function(w){return str(w,300);})});
   if(!o.why)throw {code:"bad"};
   return (shared?Promise.resolve().then(function(){return shared.set(o);}).catch(function(){return mine?mine.set(o):null;}).catch(function(){}):Promise.resolve()).then(function(){return o;});});
 }).then(function(o){GXP.c[key]=o;delete GXP.busy[key];return o;},function(e){delete GXP.busy[key];throw e;});return GXP.busy[key];}

/* a question's card anywhere in the app: short card at once, full breakdown on tap (or at once when it is already loaded) */
function xcIsG(it,src){return !!(it.gt||it.s==="G"||/grammar|structure|preposition|pattern/i.test(String(src||"")+" "+String(it.src||"")));}
function xcFull(it,a,o,D,g){return pthExpl({q:it.q,o:it.o,a:it.a,rev:o.rev,sec:o.sec||D.type||xcSec(it,o.src),type:D.type,hack:D.hack,ev:D.ev,keys:D.keys,check:D.check,tested:D.tested,table:D.table,pairs:xcPairs(D),signal:D.signal,why:D.why,more:D.more,fixed:D.fixed,trap:D.trap,wrong:D.wrong,rule:it.gt?xcRule(it.gt):""},a,g?GX_ROLES:PTH_ROLES);}
function xcBody(id){var r=XC.reg[id],it=r.it,o=r.o,D=GXP.c[r.key];if(D)return xcFull(it,r.a,o,D,r.g);
 var foot=r.st==="busy"?'<div class="muted xcw8">⏳ Claude is writing the full breakdown (about 15 seconds, only the first time)…</div>':
  (r.st==="err"?'<div class="note" style="margin-top:10px">The full breakdown could not be written this time.</div>':'')+(sample||db?'<button type="button" class="btn sec small" data-xcg="'+id+'" style="margin-top:10px">'+(r.st==="err"?'Try again':'🔍 Show the full breakdown')+'</button>':'');
 if(r.st==="none")foot='<div class="note" style="margin-top:10px">The full breakdown needs Claude. Open the app on claude.ai while signed in.</div>';
 return xcBasic(it,r.a,{sec:o.sec,src:o.src,ok:o.ok,rev:o.rev,foot:foot});}
function xcItem(it,a,o){if(!it||!it.o||it.o[it.a]==null)return '<div class="xc"><div class="xca">'+esc(it&&it.e||"")+'</div></div>';o=o||{};var id="x"+(++XC.n),g=o.g!=null?o.g:xcIsG(it,o.src),ctx=g?"":(o.ctx||it.ctx||it.say||"");
 if(XC.n%400===0)Object.keys(XC.reg).forEach(function(k){if(!document.getElementById(k))delete XC.reg[k];});
 XC.reg[id]={it:it,a:a,o:o,g:g,ctx:ctx,key:g?gxKey(it):xcQKey(it,ctx)};return '<div class="xcz" id="'+id+'">'+xcBody(id)+'</div>';}
function xcLoad(id){var r=XC.reg[id];if(!r||r.st==="busy")return;var paint=function(){var e=document.getElementById(id);if(e)e.innerHTML=xcBody(id);};r.st="busy";paint();
 (r.g?gxGet(r.it):xcQGet(r.it,r.ctx)).then(function(){r.st="";paint();},function(e){r.st=e&&e.code==="no_sample"?"none":"err";paint();});}
document.addEventListener("click",function(e){var b=e.target&&e.target.closest&&e.target.closest("[data-xcg]");if(b){e.stopPropagation();xcLoad(b.getAttribute("data-xcg"));}});

/* quizzes: a wrong grammar answer opens the full breakdown by itself, like before */
function xcQuiz(it,picked){var cfg=quiz.cfg||{},g=gxIsGrammar(it),pass=it.p>=0&&quiz.passages?quiz.passages[it.p]:null,src=it.gt?"":String(cfg.title||"");
 var h=xcItem(it,picked,{src:src,g:g,ctx:pass||it.ctx||it.say||""});quiz.xc=/id="(x\d+)"/.exec(h);quiz.xc=quiz.xc&&quiz.xc[1];quiz.xcAuto=g&&picked!==it.a;return h;}
quizExtras=function(){_quizExtras12.apply(this,arguments);try{if(!quiz||quiz.done||quiz.loading||quiz.ans[quiz.i]==null)return;var r=XC.reg[quiz.xc];if(quiz.xcAuto&&r&&!GXP.c[r.key]&&(sample||db))xcLoad(quiz.xc);}catch(e){}};

/* Listening and Reading tests: the card opens at once from the answer key, then Claude's breakdown fills it in */
function xcEvMap(text,ev,lt){var parts=String(ev||"").split("|").map(function(s){return s.trim();}).filter(Boolean);if(!parts.length)return [];var line=evLine(text,ev),f0=lt?(line=line.replace(/^[A-H] (?=\S)/,"")):0,f=line.indexOf(parts[0]);
 if(f<0)return parts.map(function(p){return {t:p,r:"A"};});
 var out=[{t:line.slice(0,f),r:""},{t:parts[0],r:"A"},{t:line.slice(f+parts[0].length),r:""}];
 parts.slice(1).forEach(function(p){var z=out[out.length-1],i=z.r===""?z.t.indexOf(p):-1;if(i>=0){var s=z.t;z.t=s.slice(0,i);out.push({t:p,r:"A"},{t:s.slice(i+p.length),r:""});}else out.push({t:p,r:"A"});});return out;}
function xcExam(c,n,D,foot){var sk=EX.skill,g=c.g,q=QT[sk]&&QT[sk][g.t],txt=sk==="L"?"The speaker says":"The passage says",LT="ABCDEFG",rv=EX.res&&EX.res.rv&&EX.res.rv[n]||{};
 var x={q:c.text,o:c.opts,a:c.a,ok:c.ok,sec:SKILLS[sk].name+" · "+(q?q[0]:g.t),nl:g.in!=="mc"&&g.in!=="multi",sel:g.in==="select",foot:foot||""};
 if(g.in==="gap"){var cr=String(rv.correct!=null?rv.correct:c.opts[0]),low=function(t){var i=String(t||"").toLowerCase().indexOf(cr.toLowerCase());return i<0?"":String(t).slice(i,i+cr.length);};x.corrT=low(c.ev)||low(c.src.text)||cr;var mine=c.opts[1];x.o=[x.corrT];
  if(mine!=null)x.youT=mine;if(D&&D.u&&D.wrong&&D.wrong[1])x.o.push(D.u);c.ua=c.ok?0:mine==null?-1:D&&D.u===mine?1:99;}
 if(g.in==="multi"){x.corrT=(g.a||[]).map(function(i){return LT[i];}).join(" and ");var mu=EX.ans["m"+g.q[0]]||[];if(mu.length)x.youT=mu.map(function(i){return LT[i];}).join(" and ");x.moreH='<div class="xcf"><b>Correct options:</b><ul>'+(g.a||[]).map(function(i){return '<li>'+LT[i]+'. '+esc(g.o[i])+'</li>';}).join("")+'</ul></div>';}
 x.rule=q?xcSteps(q):"";x.pairH=["The question says",txt];
 if(D){["type","hack","ev","keys","check","tested","why","more","fixed","trap","wrong","signal"].forEach(function(k){x[k]=D[k];});x.pairs=xcPairs(D);if(g.in==="gap"&&!D.u)x.wrong=[];if(!x.ev||!x.ev.length)x.ev=xcEvMap(c.src.text,c.ev,c.src.letters);}
 else{x.ev=xcEvMap(c.src.text,c.ev,c.src.letters);
  if(!c.ev){if(g.t==="tfng"||g.t==="ynng")x.why="The passage gives no information that decides this statement";}
  if(q)x.check=q[2].split("|")[0];if(c.text&&c.ev)x.pairs=[[c.text,String(c.ev).replace(/\|/g," … ")]];}
 return pthExpl(x,g.in==="multi"?(x.youT?c.ua:-1):c.ua);}
xplShow=function(n,err){var out=document.getElementById("xplOut");if(!out)return;XPL.open=n;
 document.querySelectorAll("[data-xpl]").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-xpl")===n);});
 var c=xplCtx(n);if(!c){out.innerHTML="";return;}
 var head='<div class="card" style="margin-top:10px"><div class="qn">Question '+n+'</div><div style="font-weight:600;margin:4px 0">'+esc(c.text)+'</div>'+(c.g.in==="mc"||c.g.in==="multi"?'<div class="xco">'+c.opts.map(function(o,i){return '<div>'+"ABCDEFG"[i]+'. '+esc(o)+'</div>';}).join("")+'</div>':''),key=xplKey(n);
 if(XPL.c[key]){out.innerHTML=head+xcExam(c,n,XPL.c[key])+'</div>';return;}
 var foot=err?'<div class="note" style="margin-top:10px">'+(err==="no_sample"?'The full breakdown needs Claude. Open the app on claude.ai while signed in.':'The full breakdown could not be written this time.')+'</div>'+(err==="no_sample"?'':'<button class="btn sec small" id="xplRe">Try again</button>'):'<div class="muted xcw8">⏳ Claude is adding the full breakdown (about 20 seconds, only the first time)…</div>';
 out.innerHTML=head+xcExam(c,n,null,foot)+'</div>';if(err){on("xplRe",function(){xplShow(n);});return;}
 xplGet(n).then(function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);},function(e){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n,e&&e.code||"err");});};
var _xplCtx23=xplCtx;xplCtx=function(n){var c=_xplCtx23(n);if(c&&c.g.in==="multi"&&!c.ev)c.ev=c.g.ev||"";return c;};
var _xplPrompt23=xplPrompt;xplPrompt=function(c,n){return _xplPrompt23(c,n)+XC_EXTRA;};
/* one saved test answer (archive, bookmarks) */
function xcSaved(q,skill){var t=(QT[skill]||{})[q.t||q.qt];return xcard({sec:SKILLS[skill]?SKILLS[skill].name+(t?" · "+t[0]:""):"",st:q.ok?"r":"w",you:q.ok==null?"":(q.u?"Your answer: "+esc(q.u)+(q.ok?" is correct.":" is not correct."):"You did not answer this question."),ans:q.ok&&q.u?"":esc(q.c||""),
 ev:q.ev?String(q.ev).split("|").map(function(e){return {t:e,r:"A"};}):[],rule:t?xcSteps(t):""});}

/* Writing and Speaking corrections */
function xcDiff(w,r){var tk=function(s){return String(s||"").trim().split(/\s+/).filter(Boolean);},A=tk(w),B=tk(r),n=A.length,m=B.length;if(!n||!m||n>40||m>40)return null;var nm=function(s){return s.toLowerCase().replace(/[^\w']/g,"");},T=[],i,j;
 for(i=n;i>=0;i--){T[i]=[];for(j=m;j>=0;j--)T[i][j]=i===n||j===m?0:(nm(A[i])===nm(B[j])?T[i+1][j+1]+1:Math.max(T[i+1][j],T[i][j+1]));}
 if(!T[0][0])return null;var out=[],add=function(k,t){var z=out[out.length-1];if(z&&z.k===k)z.t+=" "+t;else out.push({k:k,t:t});};i=j=0;
 while(i<n||j<m){if(i<n&&j<m&&nm(A[i])===nm(B[j])){if(A[i]===B[j])add("",B[j]);else{add("x",A[i]);add("o",B[j]);}i++;j++;}else if(i<n&&(j>=m||T[i+1][j]>=T[i][j+1]))add("x",A[i++]);else add("o",B[j++]);}
 return out.length>14?null:out;}
function xcDiffMap(w,r){var d=xcDiff(w,r);if(!d||!d.some(function(p){return p.k;}))return "";return '<div class="xcm">'+d.map(function(p){return p.k==="x"?xcChip(p.t,"var(--bad)","Wrong",false,true):p.k==="o"?xcChip(p.t,"","Right",true):xcChip(p.t);}).join("")+'</div>';}
/* o: {sp:1 for Speaking, sec, yl, rl, extra(f)} */
function fxCard(f,o){o=o||{};var c=fxCrit(f),sec=o.sec||(o.sp?"Speaking · "+(c==="lr"||c==="gra"?XC_CRIT[c]:"Fluency and Coherence"):"Writing · "+XC_CRIT[c]);
 return '<div class="xcfx"><div class="xcp bad"><small>✗ '+(o.yl||(o.sp?"You said":"You wrote"))+'</small>'+esc(f.wrong)+'</div><div class="xcp ok"><small>✓ '+(o.rl||"Better")+'</small>'+esc(f.right)+'</div>'+
  xcard({sec:sec,hack:pthIn(xcEnd(f.why)),map:xcDiffMap(f.wrong,f.right),check:f.check?pthIn(xcClean(f.check)):"",rule:f.rule?pthIn(xcEnd(f.rule)):"",foot:o.extra?o.extra(f):""})+'</div>';}
function fxCards(fx,o){return (fx||[]).filter(function(f){return f&&(f.wrong||f.right);}).map(function(f){return fxCard(f,o);}).join("");}

window.__xc={card:function(it,a,o){return xcItem(it,a,o);}};
(function(){var st=document.createElement("style");st.textContent=
'.xc{--xw:#b45309;margin-top:14px;border-top:1px solid var(--line);padding-top:12px;font-size:15px;line-height:1.5;font-weight:400;text-align:left}.xcs .muted{display:block;font-size:13px}.xcs{margin-bottom:8px}'+
'.xcy{font-weight:600;overflow-wrap:anywhere}.xcy.r{color:var(--ok)}.xcy.w{color:var(--bad)}.xca{font-weight:600;margin:4px 0;overflow-wrap:anywhere}.xch{font-weight:700;margin-top:14px}'+
'.xck{margin:8px 0;padding:10px 12px;border-radius:10px;background:var(--warn-soft);font-weight:600}'+
'.xcm{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.xcw{display:inline-flex;flex-direction:column;align-items:center;text-align:center;max-width:100%;padding:4px 8px;border-radius:8px;line-height:1.4;overflow-wrap:anywhere;background:color-mix(in srgb,var(--c,var(--muted)) 14%,var(--card))}.xcw.p{text-align:left;align-items:flex-start;background:color-mix(in srgb,var(--muted) 10%,var(--card))}.xcw small{font-size:12.5px;font-weight:700;color:color-mix(in srgb,var(--c,var(--muted)) 75%,var(--text))}.xcw.t{background:var(--warn-soft);box-shadow:inset 0 0 0 2px var(--warn)}.xcw.t small{color:var(--warn)}.xcw.cut>span{text-decoration:line-through;color:var(--muted)}'+
'.xcl{display:flex;flex-wrap:wrap;gap:4px 12px;font-size:13px;color:var(--muted)}.xcl i{display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:4px}.xcl i.t{box-shadow:inset 0 0 0 2px var(--warn)}'+
'.xcn{display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px 10px;align-items:start;margin:10px 0}.xcn b{padding:1px 8px;border-radius:7px;text-align:center;font-size:13px;line-height:1.6;color:color-mix(in srgb,var(--c) 75%,var(--text));background:color-mix(in srgb,var(--c) 14%,var(--card))}.xcn b.t{background:var(--warn-soft)}'+
'.xcc{margin-top:8px}.xcd{margin-top:4px}.xcd summary{cursor:pointer;color:var(--accent);font-weight:600;padding:8px 0}.xcd table{width:100%;border-collapse:collapse}.xcd td,.xcd th{border-bottom:1px solid var(--line);padding:6px 8px 6px 0;text-align:left;vertical-align:top;overflow-wrap:anywhere}'+
'.xcb{margin-top:10px;padding:10px 12px;border-radius:10px;background:color-mix(in srgb,var(--muted) 10%,var(--card));overflow-wrap:anywhere}.xcb.sg{background:var(--accent-soft)}.xct{display:block;margin-bottom:3px}.xcb ul,.xcb ol{margin:2px 0;padding-left:20px}.xcb li{margin:3px 0}.xcb mark{background:var(--warn-soft);color:inherit;border-radius:4px;padding:0 4px;font-weight:600}'+
'.xcbt{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.xcbt .pill{min-height:40px;margin:0}.xcf{margin-top:6px}.xcw8{margin-top:10px}.xc [hidden]{display:none}.xco{font-size:15px;margin-top:4px}'+
'.expl.xcx{background:none!important;padding:0!important}.xcfx{margin:12px 0 18px}.xcfx .xc{border-top:0;padding-top:0;margin-top:10px}.xcp{border:1.5px solid var(--line);border-radius:12px;padding:9px 12px;margin:7px 0;overflow-wrap:anywhere;font-size:15px}.xcp small{display:block;font-size:13px;font-weight:700}.xcp.bad{border-color:var(--bad);background:var(--bad-soft)}.xcp.bad small{color:var(--bad)}.xcp.ok{border-color:var(--ok);background:var(--ok-soft)}.xcp.ok small{color:var(--ok)}';
document.head.appendChild(st);})();
