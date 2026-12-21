/* ---------- v20: 13 improvements for Listening, Reading, Writing and Speaking ---------- */
var X20="content/x20.json";
(function(){var st=document.createElement("style");st.textContent=
'.sprint{text-align:center}.sprint .big{font-size:30px;font-weight:700;margin:6px 0}.sprint input{font-size:20px;text-align:center}'+
'.pbar{height:6px;border-radius:3px;background:var(--line);overflow:hidden;margin:6px 0}.pbar>i{display:block;height:100%;background:var(--accent)}'+
'.ptimer{position:sticky;top:0;z-index:5;display:flex;justify-content:space-between;gap:8px;align-items:center;font-size:13px;padding:6px 10px;border-radius:10px;background:var(--card,#fff);border:1px solid var(--line);margin:6px 0}'+
'.ptimer.warn{border-color:#d97706;background:#fff7ed}.ptimer.bad{border-color:#dc2626;background:#fef2f2}'+
'[data-theme="dark"] .ptimer.warn{background:#3a2a10}[data-theme="dark"] .ptimer.bad{background:#3a1515}'+
'.wkplan li{display:flex;gap:10px;align-items:flex-start}.wkplan .ck{flex:0 0 auto;width:26px;height:26px;border-radius:50%;border:2px solid var(--accent);display:flex;align-items:center;justify-content:center;font-size:14px;background:none;padding:0;min-height:0;margin:0}'+
'.wkplan .ck.on{background:var(--accent);color:#fff}.wkplan .dn{opacity:.55;text-decoration:line-through}'+
'.sbsheet{border:1px solid var(--line);border-radius:12px;padding:8px;margin:8px 0;max-height:300px;overflow:auto;background:var(--card,#fff)}'+
'.sbsheet .sbs{display:block;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;padding:8px 4px;font:inherit;font-size:14px;color:inherit;cursor:pointer}'+
'.rwgrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin:8px 0}.rwgrid>div{text-align:center;border:1px solid var(--line);border-radius:10px;padding:6px 2px;min-width:0}.rwgrid b{display:block;font-size:16px}.rwgrid span{font-size:11px;color:var(--muted,#6b7280)}';
document.head.appendChild(st);})();

/* ===== 3 + 6. Tests 5 and 6 ===== */
["L","R"].forEach(function(k){[5,6].forEach(function(n){var u="content/exam-"+k.toLowerCase()+n+".json";if(FULLT[k].indexOf(u)<0)FULLT[k].push(u);if(TESTS[k].indexOf(u)<0)TESTS[k].push(u);if(PRE_CORE.indexOf(u)<0)PRE_CORE.push(u);});});

/* ===== 1. Listening and Reading hubs: same layout as Writing and Speaking ===== */
HUB2GO.lSprint=function(){go({v:"lsprint"});};HUB2GO.rSprint=function(){go({v:"psprint"});};HUB2GO.arc=function(){go({v:"archive"});};
HUB2GO.rCoach=function(){go({v:"rcoach"});};HUB2GO.wPhr=function(){go({v:"wphr"});};HUB2GO.sStory=function(){go({v:"story"});};HUB2GO.sPronRep=function(){go({v:"pronrep"});};
function tag20(t){return t?'<span class="tag">'+t+'</span> ›':'';}
vListening=function(){p2Init();var lf=lastFull("L"),done=FULLT.L.filter(function(u,ix){return S.exams&&S.exams["L"+(ix+1)];}).length;
 var h='<div class="hub2">'+hub2Head("L",[["4 parts","40 questions"],["30 min","+ answer time"],["Once","you hear it once"]]);
 h+='<div id="hubPath"></div>';
 h+=hub2Sec("Learn","Understand each part and question type.",[["lLearn","📘 Listening course","The four parts, question types, distractors, accents and paraphrase"],["basic","🌱 Basic skills","Easy first steps if you are new to IELTS"]]);
 h+=hub2Sec("Practise","Short sets you can finish in minutes.",[["lTypes","🧩 Question types","Form, note, table, map, matching, multiple choice and more"],["lPrac","🎧 Recordings by part","Practice recordings with questions and scripts"],["lSprint","⚡ Numbers sprint","2 minutes of names, numbers, dates and prices",S.lsBest?tag20("Best "+S.lsBest):""],["lSpell","🔢 Spelling and numbers","Names, dates, phone numbers and prices at your own pace"],["build","🧱 Skill builders","Distractors, collocations, word forms and more"]]);
 h+=hub2Sec("Test","40 questions, heard once, like the real test.",[["lTest","📝 Full Listening test",FULLT.L.length+" tests · 4 parts · 40 questions",lf?tag20(fb(lf.band)):(done?tag20(done+" done"):"")],["mock","🏁 Full mock test","All four skills with an overall band"]]);
 h+='<h2>Your progress</h2>'+hubList([["arc","🗂️ Test archive","Every test you took, with answers and replay"],["wWeak","🎯 Weakness map","What to practise next, by question type"]]);
 h+=tipsCard(["Use the reading time to predict the answer type: a number, a name, a noun, a plural.","Expect distractors: speakers often correct themselves with but, actually or sorry.","Answers come in the same order as the questions. If you miss one, move on.","Spelling counts. Check the word limit: ONE WORD means one word.","In Part 4, follow signpost words such as a second factor and however."]);
 app.innerHTML=h+'</div>';hub2Bind();var hp=document.getElementById("hubPath");if(hp)pthInsert("L",function(){return hp;});};
vReading=function(){p2Init();var rf=lastFull("R"),done=FULLT.R.filter(function(u,ix){return S.exams&&S.exams["R"+(ix+1)];}).length;
 var h='<div class="hub2">'+hub2Head("R",[["3 passages","40 questions"],["60 min","no extra time"],["~20 min","per passage"]]);
 h+='<div id="hubPath"></div>';
 h+=hub2Sec("Learn","Understand each question type and how to find answers fast.",[["rLearn","📘 Reading course","Skimming, scanning, paraphrase, True/False/Not Given and more"],["basic","🌱 Basic skills","Easy first steps if you are new to IELTS"]]);
 h+=hub2Sec("Practise","Short sets you can finish in minutes.",[["rTypes","🧩 Question types","T/F/NG, Y/N/NG, headings, matching, completion, diagrams"],["rPrac","📄 Academic passages","Practice passages with questions and evidence"],["rSprint","⚡ Paraphrase sprint","60 seconds: match words to their paraphrases",S.psBest?tag20("Best "+S.psBest):""],["rSkim","⏱️ Skimming and scanning","Find main ideas and details fast"],["rCoach","📚 Reading Coach","Daily articles at your level; tap words to save them"]]);
 h+=hub2Sec("Test","3 passages in 60 minutes, with a timer for each passage.",[["rTest","📝 Full Reading test",FULLT.R.length+" tests · 3 passages · 40 questions",rf?tag20(fb(rf.band)):(done?tag20(done+" done"):"")],["mock","🏁 Full mock test","All four skills with an overall band"]]);
 h+='<h2>Your progress</h2>'+hubList([["arc","🗂️ Test archive","Every test you took, with answers and evidence"],["wWeak","🎯 Weakness map","What to practise next, by question type"]]);
 h+=tipsCard(["Skim the whole passage in 2 to 3 minutes before the questions.","Questions are paraphrased: low-cost airlines in the question may be cheap airlines in the text.","Spend about 20 minutes per passage; the third is usually the hardest.","Never leave a blank. There is no penalty for a wrong answer.","False means the text says the opposite; Not Given means it says nothing on that point."]);
 app.innerHTML=h+'</div>';hub2Bind();var hp=document.getElementById("hubPath");if(hp)pthInsert("R",function(){return hp;});};
/* add the new rows to the Writing and Speaking hubs */
var _vWriting20=vWriting;vWriting=function(){_vWriting20();if(route.v!=="writing")return;try{var li=app.querySelector('[data-hub="wCourse"]');if(li){var n=document.createElement("li");n.className="tap";n.setAttribute("data-hub","wPhr");n.innerHTML='<div class="between"><div><b>🧱 Sentence bank</b><div class="muted">Ready-made sentences for every part of Task 1 and Task 2</div></div><span>›</span></div>';li.parentNode.appendChild(n);hub2Bind();}}catch(e){}};
var _vSpeaking20=vSpeaking;vSpeaking=function(){_vSpeaking20();if(route.v!=="speaking")return;try{
 var a=app.querySelector('[data-hub="sLearn"]');if(a){var n=document.createElement("li");n.className="tap";n.setAttribute("data-hub","sStory");var sc=Object.keys(S.stories||{}).filter(function(k){return S.stories[k];}).length;n.innerHTML='<div class="between"><div><b>📖 Story bank</b><div class="muted">Prepare 8 stories that answer almost every Part 2 card</div></div><span>'+(sc?'<span class="tag">'+sc+'/8</span> ':'')+'›</span></div>';a.parentNode.appendChild(n);}
 var b=app.querySelector('[data-hub="sHist"]');if(b){var m=document.createElement("li");m.className="tap";m.setAttribute("data-hub","sPronRep");m.innerHTML='<div class="between"><div><b>🔊 Pronunciation report</b><div class="muted">Words you often say unclearly, from your shadowing</div></div><span>›</span></div>';b.parentNode.insertBefore(m,b.nextSibling);}
 hub2Bind();}catch(e){}};

/* ===== 2. Weekly plan from the weakness map ===== */
function wkKey(){var d=new Date(today()+"T00:00:00Z"),wd=(d.getUTCDay()+6)%7;return addDays(today(),-wd);}
function wkBuild(){exInit();p2Init();var items=[],rows=qtRows().filter(function(r){return r.n>=3;}).sort(function(a,b){return a.p-b.p;}).slice(0,3),reps=[3,2,1];
 rows.forEach(function(r,ix){items.push({l:reps[ix]+"× "+QT[r.k][r.t][0]+" ("+SKILLS[r.k].name+")",n:reps[ix],go:{v:"extype",k:r.k,t:r.t},c:0});});
 if(rows.length<2){items.push({l:"2× Listening question types you have not tried",n:2,go:{v:"extypes",k:"L"},c:0});items.push({l:"2× Reading question types you have not tried",n:2,go:{v:"extypes",k:"R"},c:0});}
 var wc=weakAvg((S.wCrit||[]).slice(-5),["ta","cc","lr","gra"]);if(wc.n){var wk=["ta","cc","lr","gra"].filter(function(k){return wc[k]!=null;}).sort(function(a,b){return wc[a]-wc[b];})[0];items.push({l:"2× Writing answers, focus on "+WEAK_WC[wk][0],n:2,go:{v:"wbank"},c:0});items.push({l:"1× Writing lesson: "+glossLessonTitle("W",WEAK_WC[wk][1]),n:1,go:{v:"slesson",k:"W",n:WEAK_WC[wk][1],sec:"learn"},c:0});}
 else items.push({l:"2× Writing answers marked (Task 1 and Task 2)",n:2,go:{v:"wbank"},c:0});
 items.push({l:"3× Speaking: Part 2 card + Part 3 questions",n:3,go:{v:"sbank",tab:"p2"},c:0});
 var lastF=(S.exHist||[]).filter(function(x){return x.full;}).map(function(x){return x.date;}).sort().pop();if(!lastF||lastF<addDays(today(),-7))items.push({l:"1× Full Listening or Reading test",n:1,go:{v:"extest",k:(lastFull("L")||{}).date>(lastFull("R")||{}).date?"R":"L"},c:0});
 return {key:wkKey(),items:items};}
function wkGet(){if(!S.wk||S.wk.key!==wkKey()){S.wk=wkBuild();save();}return S.wk;}
function wkCard(){var w=wkGet(),dn=w.items.filter(function(x){return x.c>=x.n;}).length;
 return '<div class="card wkplan" id="wkCard"><div class="between"><b>📅 This week\'s plan</b><span class="tag">'+dn+'/'+w.items.length+'</span></div><div class="muted" style="font-size:13px">Built from your weakest areas. It renews every Monday. Tap a task to start; tap ○ when you finish one.</div><ul class="list">'+w.items.map(function(x,ix){var ok=x.c>=x.n;return '<li><button class="ck'+(ok?' on':'')+'" data-wkc="'+ix+'" aria-label="Mark one done">'+(ok?'✓':x.c?x.c:'○')+'</button><div class="tap'+(ok?' dn':'')+'" data-wkg="'+ix+'" style="flex:1">'+esc(x.l)+(x.n>1&&!ok?' <span class="muted" style="font-size:12px">'+x.c+'/'+x.n+'</span>':'')+'</div></li>';}).join("")+'</ul><button class="btn ghost small" id="wkNew">↻ Rebuild from my latest results</button></div>';}
function wkBind(rer){onAll("[data-wkc]",function(e){var w=wkGet(),x=w.items[+e.getAttribute("data-wkc")];x.c=x.c>=x.n?0:x.c+1;save();rer();});
 onAll("[data-wkg]",function(e){var x=wkGet().items[+e.getAttribute("data-wkg")];if(x.go.v==="extest"||x.go.v==="sbank")EX=null;go(x.go);});
 on("wkNew",function(){S.wk=wkBuild();save();rer();toast("Plan rebuilt from your latest results");});}
function wkInsert(after){try{var d=document.createElement("div");d.innerHTML=wkCard();var c=d.firstChild;if(after&&after.parentNode)after.parentNode.insertBefore(c,after.nextSibling);else app.insertBefore(c,app.firstChild);wkBind(function(){var y=window.scrollY;render();window.scrollTo(0,y);});}catch(e){}}
var _vWeak20=vWeak;vWeak=function(){_vWeak20();if(route.v!=="weak"||!PTH.d)return;var m=app.querySelector("h1");wkInsert(m&&m.nextElementSibling);};
var _vIelts20=vIelts;vIelts=function(){_vIelts20();if(route.v!=="ielts")return;var hero=app.querySelector(".card.hero");wkInsert(hero);};

/* ===== 4. Replay each Listening answer ===== */
function evLine(text,ev){var lines=String(text||"").split("\n"),e=String(ev||"").split("|")[0];for(var i=0;i<lines.length;i++)if(lines[i].indexOf(e)>=0){var l=lines[i].replace(/^[A-Z][A-Za-z .']{0,20}:\s*/,"");var ss=l.match(/[^.!?]+[.!?]*/g)||[l],out=[];for(var j=0;j<ss.length;j++){if(ss[j].indexOf(e)>=0||e.indexOf(ss[j].trim())>=0){if(j>0)out.push(ss[j-1]);out.push(ss[j]);break;}}return (out.join("")||l).trim();}return e;}
var _vExamResult20=vExamResult;vExamResult=function(){_vExamResult20();try{if(!EX||EX.skill!=="L"||!EX.res)return;var r=EX.res,list=r.list.filter(function(x){return x.ev;});if(!list.length)return;
 var h='<h2>🔁 Replay each answer</h2><div class="muted">Tap ▶ to hear the part of the recording that gives each answer. Listen for the words that paraphrase the question.</div><div class="card"><ul class="list">'+list.map(function(x,ix){var p=EX.parts[x.pi],ln=evLine(p&&p.src.text,x.ev);return '<li><div class="between"><div style="min-width:0"><span class="tag'+(x.ok?' ok':' warn')+'">Q'+x.n+(x.ok?' ✓':' ✗')+'</span> <span class="muted" style="font-size:13px">'+esc(ln)+'</span></div><button class="say" data-rp="'+ix+'" style="flex:0 0 auto">▶</button></div></li>';}).join("")+'</ul></div>';
 var d=document.createElement("div");d.innerHTML=h;var hs=app.querySelectorAll("h2"),rv=null;hs.forEach(function(x){if(/^Review/.test(x.textContent))rv=x;});if(rv)rv.parentNode.insertBefore(d,rv);else app.appendChild(d);
 onAll("[data-rp]",function(b){var x=list[+b.getAttribute("data-rp")],p=EX.parts[x.pi];speak(evLine(p.src.text,x.ev),0.92);});}catch(e){}};

/* ===== 5. Numbers sprint (Listening Part 1) ===== */
var NUMW=["zero","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"],TENS=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
function n2w(n){if(n<20)return NUMW[n];if(n<100)return TENS[Math.floor(n/10)]+(n%10?"-"+NUMW[n%10]:"");return NUMW[Math.floor(n/100)]+" hundred"+(n%100?" and "+n2w(n%100):"");}
var MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"],ORD=function(d){return d+(d%10===1&&d!==11?"st":d%10===2&&d!==12?"nd":d%10===3&&d!==13?"rd":"th");};
var SURN=["Thompson","Fairley","Okonkwo","Whitfield","Brennan","Castell","Merriman","Ashdown","Kowalski","Pryce","Haddon","Lindqvist","Gallagher","Rutherford","Bellamy","Duncombe","Ferreira","Hollis","Jardine","Kirkwood"],STREETS=["Harcourt","Wellesley","Mabledon","Cheriton","Ravensbourne","Tilbury","Pennington","Ashworth"];
function rnd(n){return Math.floor(Math.random()*n);}
function lsItem(){var t=rnd(7),o;
 if(t===0){var s=SURN[rnd(SURN.length)];o={k:"Surname",say:"My surname is "+s+". That's "+s.toUpperCase().split("").join(", ")+".",a:[s.toLowerCase()]};}
 else if(t===1){var dg="07"+(100000000+rnd(899999999));o={k:"Phone number",say:"My number is "+dg.split("").map(function(c){return c==="0"?"oh":c;}).join(" ").replace(/(\d) \1/g,"double $1")+".",a:[dg]};}
 else if(t===2){var p=5+rnd(95),c=[0,25,50,75,99][rnd(5)];o={k:"Price",say:"It costs "+n2w(p)+" pounds"+(c?" "+n2w(c):"")+".",a:[p+(c?"."+(c<10?"0"+c:c):""),"£"+p+(c?"."+(c<10?"0"+c:c):""),p+(c?"."+c:".00")]};}
 else if(t===3){var d=1+rnd(28),m=rnd(12);o={k:"Date",say:"It's on the "+ORD(d)+" of "+MONTHS[m]+".",a:[d+" "+MONTHS[m],ORD(d)+" "+MONTHS[m],MONTHS[m]+" "+d,MONTHS[m]+" "+ORD(d),d+"/"+(m+1)]};}
 else if(t===4){var hh=1+rnd(11),q=[["quarter past",15],["half past",30],["quarter to",45],["",0]][rnd(4)],H=q[1]===45?hh-1||12:hh,mm=q[1];o={k:"Time",say:"The class starts at "+(q[0]?q[0]+" "+(q[1]===45?n2w(hh):n2w(hh)):n2w(hh)+" o'clock")+".",a:[H+"."+(mm<10?"0"+mm:mm),H+":"+(mm<10?"0"+mm:mm)].concat(mm?[]:[String(H),H+" o'clock"])};}
 else if(t===5){var L="ABCDEFGHJKLMNPRSTWXY",pc=L[rnd(20)]+L[rnd(20)]+(1+rnd(19))+" "+(1+rnd(9))+L[rnd(20)]+L[rnd(20)];o={k:"Postcode",say:"The postcode is "+pc.split(" ").map(function(x){return x.split("").join(" ");}).join(", ")+".",a:[pc]};}
 else{var no=1+rnd(250),st=STREETS[rnd(STREETS.length)];o={k:"Address",say:"I live at "+no+" "+st+" Road. That's "+st.toUpperCase().split("").join(", ")+".",a:[no+" "+st+" Road",no+" "+st+" Rd",no+" "+st]};}
 return o;}
function lsNorm(s){return String(s||"").toLowerCase().replace(/£/g,"").replace(/(\d)(st|nd|rd|th)\b/g,"$1").replace(/:/g,".").replace(/[^a-z0-9.\/ ]/g," ").replace(/\b0(\d)\b/g,"$1").replace(/\s+/g,"").replace(/\.00$/,"");}
var LS=null;
function vLSprint(){
 var h=backBtn("Listening")+'<h1>⚡ Numbers sprint</h1><div class="muted">Part 1 always tests names, numbers, dates, times and addresses. Listen, type what you hear, press Enter. Answer as many as you can in 2 minutes.</div>';
 if(!LS||LS.over){h+='<div class="card sprint">'+(LS&&LS.over?'<div class="muted">Your score</div><div class="big">'+LS.ok+' correct</div><div class="muted">'+LS.n+' answered · best '+(S.lsBest||LS.ok)+'</div>'+(LS.miss.length?'<div style="text-align:left;margin-top:8px"><b>To check</b><ul class="list">'+LS.miss.slice(0,8).map(function(m){return '<li><span class="tag warn">'+esc(m.k)+'</span> You wrote <s>'+esc(m.u||"(blank)")+'</s> → <b>'+esc(m.a)+'</b></li>';}).join("")+'</ul></div>':''):'<div class="big">2:00</div><div class="muted">Turn your sound on.</div>')+'<button class="btn" id="lsGo">'+(LS?'Go again':'Start')+'</button></div>';
  app.innerHTML=h;on("back",function(){LS=null;go({v:"listening"});});on("lsGo",function(){LS={ok:0,n:0,end:Date.now()+120000,it:lsItem(),miss:[]};render();});return;}
 var left=Math.max(0,Math.ceil((LS.end-Date.now())/1000));
 h+='<div class="card sprint"><div class="between"><span class="tag">'+esc(LS.it.k)+'</span><b id="lsClock">'+Math.floor(left/60)+':'+("0"+left%60).slice(-2)+'</b><span class="tag ok">'+LS.ok+' ✓</span></div><button class="btn sec" id="lsPlay" style="margin-top:10px">🔊 Play again</button><input id="lsIn" autocomplete="off" autocapitalize="off" placeholder="Type what you hear"><button class="btn" id="lsOk">Check ↵</button><div id="lsFb" class="muted" style="min-height:22px"></div></div>';
 app.innerHTML=h;on("back",function(){LS=null;go({v:"listening"});});
 var inp=document.getElementById("lsIn");setTimeout(function(){speak(LS.it.say,0.9);if(inp)inp.focus();},250);
 on("lsPlay",function(){speak(LS.it.say,0.85);inp.focus();});
 var chk=function(){var u=inp.value,ok=LS.it.a.some(function(a){return lsNorm(a)===lsNorm(u);});LS.n++;if(ok)LS.ok++;else LS.miss.push({k:LS.it.k,u:u,a:LS.it.a[0]});
  var fb=document.getElementById("lsFb");fb.innerHTML=ok?'<b class="okc">✓ Correct</b>':'<b class="badc">✗ '+esc(LS.it.a[0])+'</b>';LS.it=lsItem();setTimeout(function(){if(route.v==="lsprint"&&LS&&!LS.over)render();},ok?500:1400);};
 on("lsOk",chk);inp.onkeydown=function(e){if(e.key==="Enter")chk();};
 clearInterval(vLSprint.t);vLSprint.t=setInterval(function(){if(route.v!=="lsprint"||!LS||LS.over){clearInterval(vLSprint.t);return;}var l=Math.max(0,Math.ceil((LS.end-Date.now())/1000)),c=document.getElementById("lsClock");if(c)c.textContent=Math.floor(l/60)+':'+("0"+l%60).slice(-2);
  if(l<=0){clearInterval(vLSprint.t);LS.over=true;if(LS.ok>(S.lsBest||0))S.lsBest=LS.ok;logAct("Listening","Numbers sprint",LS.ok,LS.n);save();render();}},500);}

/* ===== 7. Reading: timer per passage ===== */
var PT_TGT=[17,20,23];
function ptTick(){if(route.v!=="exam"||!EX||EX.skill!=="R"||EX.done||!EX.end||EX.parts.length<3)return;var now=Date.now();EX.pt=EX.pt||[0,0,0];
 if(EX.ptCur!==EX.cur||!EX.ptAt){EX.ptCur=EX.cur;EX.ptAt=now;EX.lastAns=EX.lastAns||now;}EX.pt[EX.cur]+=(now-EX.ptAt);EX.ptAt=now;
 var el=document.getElementById("ptBar");if(!el){var bar=app.querySelector(".exbar");if(!bar)return;el=document.createElement("div");el.id="ptBar";el.className="ptimer";bar.parentNode.insertBefore(el,bar.nextSibling);}
 var used=Math.floor(EX.pt[EX.cur]/1000),tg=PT_TGT[EX.cur]*60,idle=Math.floor((now-(EX.lastAns||now))/1000),cls=used>tg?"bad":used>tg-180?"warn":"";
 el.className="ptimer "+cls;el.innerHTML='<span>📄 Passage '+(EX.cur+1)+' · target '+PT_TGT[EX.cur]+' min</span><b>'+Math.floor(used/60)+':'+("0"+used%60).slice(-2)+'</b>'+(idle>150?'<span class="badc">⏳ Stuck? Guess and move on.</span>':used>tg?'<span class="badc">Move to the next passage</span>':'');}
setInterval(ptTick,1000);
document.addEventListener("input",function(){if(EX&&route.v==="exam")EX.lastAns=Date.now();},true);
document.addEventListener("change",function(){if(EX&&route.v==="exam")EX.lastAns=Date.now();},true);
document.addEventListener("click",function(e){if(EX&&route.v==="exam"&&e.target&&e.target.closest&&e.target.closest("button,label"))EX.lastAns=Date.now();},true);

/* ===== 8. Paraphrase sprint ===== */
var PS=null;
function vPSprint(){if(!ensureJSON([X20],render))return;var P=J(X20).para;
 var h=backBtn("Reading")+'<h1>⚡ Paraphrase sprint</h1><div class="muted">IELTS questions rarely use the words in the passage. Match each word to its paraphrase. 60 seconds: go!</div>';
 if(!PS||PS.over){h+='<div class="card sprint">'+(PS&&PS.over?'<div class="muted">Your score</div><div class="big">'+PS.ok+' correct</div><div class="muted">'+PS.n+' answered · best '+(S.psBest||PS.ok)+'</div>'+(PS.miss.length?'<div style="text-align:left;margin-top:8px"><b>Learn these pairs</b><ul class="list">'+PS.miss.slice(0,10).map(function(m){return '<li>'+esc(m[0])+' = <b>'+esc(m[1])+'</b></li>';}).join("")+'</ul></div>':''):'<div class="big">0:60</div>')+'<button class="btn" id="psGo">'+(PS?'Go again':'Start')+'</button></div>';
  app.innerHTML=h;on("back",function(){PS=null;go({v:"reading"});});on("psGo",function(){PS={ok:0,n:0,end:Date.now()+60000,miss:[]};psNext(P);render();});return;}
 var left=Math.max(0,Math.ceil((PS.end-Date.now())/1000)),it=PS.it;
 h+='<div class="card sprint"><div class="between"><span class="tag ok">'+PS.ok+' ✓</span><b id="psClock">0:'+("0"+left).slice(-2)+'</b><span class="tag">'+PS.n+'</span></div><div class="muted" style="margin-top:10px">Same meaning as</div><div class="big">'+esc(it.w)+'</div>'+it.o.map(function(o,ix){return '<button class="btn sec" data-pso="'+ix+'">'+esc(o)+'</button>';}).join("")+'<div id="psFb" class="muted" style="min-height:22px"></div></div>';
 app.innerHTML=h;on("back",function(){PS=null;go({v:"reading"});});
 onAll("[data-pso]",function(b){if(PS.lock)return;PS.lock=1;var ix=+b.getAttribute("data-pso"),ok=ix===it.a;PS.n++;if(ok)PS.ok++;else PS.miss.push([it.w,it.o[it.a]]);b.style.outline="3px solid "+(ok?"var(--ok)":"var(--bad)");if(!ok){var c=app.querySelector('[data-pso="'+it.a+'"]');if(c)c.style.outline="3px solid var(--ok)";}
  setTimeout(function(){PS.lock=0;psNext(P);if(route.v==="psprint"&&!PS.over)render();},ok?350:1100);});
 clearInterval(vPSprint.t);vPSprint.t=setInterval(function(){if(route.v!=="psprint"||!PS||PS.over){clearInterval(vPSprint.t);return;}var l=Math.max(0,Math.ceil((PS.end-Date.now())/1000)),c=document.getElementById("psClock");if(c)c.textContent="0:"+("0"+l).slice(-2);
  if(l<=0){clearInterval(vPSprint.t);PS.over=true;if(PS.ok>(S.psBest||0))S.psBest=PS.ok;logAct("Reading","Paraphrase sprint",PS.ok,PS.n);save();render();}},500);}
function psNext(P){var p=P[rnd(P.length)],rev=Math.random()<0.5,w=rev?p[1]:p[0],r=rev?p[0]:p[1],wr=shuffle(P.filter(function(x){return x!==p;})).slice(0,3).map(function(x){return rev?x[0]:x[1];}),o=shuffle([r].concat(wr));PS.it={w:w,o:o,a:o.indexOf(r)};}

/* ===== 9. Writing: rewrite one paragraph ===== */
var RW={};
var _markHTML20=markHTML;markHTML=function(r,t2){var h=_markHTML20(r,t2);try{if(!r||!r.text||r.ta==null)return h;var id=r._wid||(r._wid="w"+(++WUP.n));WUP.r[id]=r;var ps=String(r.text).split(/\n\s*\n|\n/).map(function(x){return x.trim();}).filter(function(x){return x.split(/\s+/).length>=8;});if(!ps.length)return h;
 r.rw=r.rw||{};var k=RW[id]||0;if(k>=ps.length)k=0;
 h+='<div class="card" id="rw_'+id+'"><b>✏️ Rewrite one paragraph</b><div class="muted" style="font-size:13px">Pick one paragraph, improve it using the corrections above, and see if your band goes up. Small rewrites teach more than new essays.</div><div class="pills">'+ps.map(function(p,ix){return '<button class="pill'+(ix===k?' on':'')+'" data-rwp="'+id+':'+ix+'">¶ '+(ix+1)+'</button>';}).join("")+'</div>';
 var res=r.rw[k];
 h+='<textarea id="rwT_'+id+'" rows="7" style="width:100%">'+esc(res?res.text:ps[k])+'</textarea>';
 if(res&&res.after)h+='<div class="rwgrid">'+[["ta","Task"],["cc","Coherence"],["lr","Vocabulary"],["gra","Grammar"]].map(function(c){var b=res.before[c[0]],a=res.after[c[0]],up=a>b;return '<div><span>'+c[1]+'</span><b class="'+(up?'okc':a<b?'badc':'')+'">'+fb(b)+' → '+fb(a)+'</b></div>';}).join("")+'</div>'+(res.better&&res.better.length?'<div class="expl"><b>What got better:</b><ul>'+res.better.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div>':'')+(res.next?'<div class="note"><b>Next step:</b> '+esc(res.next)+'</div>':'');
 h+=(sample?'<button class="btn sec" data-rwc="'+id+'">'+(res?'Check again':'Check my rewrite')+'</button>':'<div class="note">Checking needs Claude, which is not available here.</div>')+'</div>';
 r._ps=ps;}catch(e){}return h;};
var _bindMark20=bindMark;bindMark=function(){_bindMark20();
 onAll("[data-rwp]",function(e){var p=e.getAttribute("data-rwp").split(":");RW[p[0]]=+p[1];var r=WUP.r[p[0]],box=document.getElementById("rw_"+p[0]);if(!r||!box)return;var d=document.createElement("div");d.innerHTML=markHTML(r,/Task 2/.test(r.task||""));var nb=d.querySelector("#rw_"+p[0]);if(nb){box.parentNode.replaceChild(nb,box);bindMark();}});
 onAll("[data-rwc]",function(e){var id=e.getAttribute("data-rwc"),r=WUP.r[id];if(!r)return;var k=RW[id]||0,orig=r._ps[k],t=document.getElementById("rwT_"+id).value.trim();if(t.split(/\s+/).length<8){toast("Write at least one full sentence.");return;}
  var slot=document.createElement("div");slot.innerHTML=loading("Claude is comparing your two versions…");e.parentNode.replaceChild(slot,e);
  sjson("You are an IELTS Academic Writing examiner. A learner rewrote ONE paragraph of their "+r.task+" answer. Judge only this paragraph. Give band estimates (0-9 in steps of 0.5) for the ORIGINAL and the REWRITE on the four criteria: ta (Task Response/Achievement), cc (Coherence and Cohesion), lr (Lexical Resource), gra (Grammatical Range and Accuracy). Then list 2 to 4 specific things that improved (quote short phrases), and one next step in simple English.\nQuestion: "+r.q+"\nOriginal paragraph:\n\"\"\"\n"+orig+"\n\"\"\"\nRewritten paragraph:\n\"\"\"\n"+t+"\n\"\"\"\nReturn JSON only: {\"before\":{\"ta\":n,\"cc\":n,\"lr\":n,\"gra\":n},\"after\":{\"ta\":n,\"cc\":n,\"lr\":n,\"gra\":n},\"better\":[\"...\"],\"next\":\"...\"}").then(function(o){
   var cl=function(x){x=+x;return isNaN(x)?null:Math.max(0,Math.min(9,Math.round(x*2)/2));},bb={},aa={};["ta","cc","lr","gra"].forEach(function(c){bb[c]=cl(o&&o.before&&o.before[c]);aa[c]=cl(o&&o.after&&o.after[c]);});
   if(!Object.keys(aa).some(function(c){return aa[c]!=null;})){slot.innerHTML='<div class="note">Claude could not score this rewrite. Try again.</div>';return;}
   r.rw[k]={text:t,before:bb,after:aa,better:(Array.isArray(o&&o.better)?o.better:[]).slice(0,4).map(function(x){return String(x).slice(0,240);}),next:String(o&&o.next||"").slice(0,300)};save();
   var box=document.getElementById("rw_"+id),d=document.createElement("div");d.innerHTML=markHTML(r,/Task 2/.test(r.task||""));var nb=d.querySelector("#rw_"+id);if(box&&nb){box.parentNode.replaceChild(nb,box);bindMark();}
  },function(err){slot.innerHTML=errNote(err);});});};

/* ===== 10. Sentence bank ===== */
function sbHTML(sel,ins){var d=J(X20);if(!d)return '';var k=sel||"t1";
 return '<div class="pills">'+[["t1","Task 1"],["t2","Task 2"]].map(function(x){return '<button class="pill'+(x[0]===k?' on':'')+'" data-sbk="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>'+d.sb.filter(function(g){return g[0]===k;}).map(function(g){return '<details class="card"'+(ins?'':' open')+'><summary><b>'+esc(g[1].replace(/^Task \d · /,""))+'</b></summary>'+g[2].map(function(s){return '<button class="sbs" data-sbs="'+esc(s)+'">'+esc(s).replace(/\[([^\]]+)\]/g,'<span style="color:var(--accent);font-weight:600">[$1]</span>')+'</button>';}).join("")+'</details>';}).join("");}
function vWPhr(){if(!ensureJSON([X20],render))return;var k=route.k||"t1";
 var h=backBtn("Writing")+'<h1>🧱 Sentence bank</h1><div class="muted">Ready-made sentence frames for each job in Task 1 and Task 2. Tap one to copy it, then replace the [brackets] with your own words. In the exam editor, tap 📋 Sentences to insert them directly.</div>'+sbHTML(k,false);
 app.innerHTML=h;on("back",function(){go({v:"writing"});});onAll("[data-sbk]",function(e){go({v:"wphr",k:e.getAttribute("data-sbk")});});
 onAll("[data-sbs]",function(e){var s=e.getAttribute("data-sbs");try{navigator.clipboard.writeText(s).then(function(){toast("Copied: replace the [brackets]");},function(){toast("Hold to select and copy");});}catch(x){toast("Hold to select and copy");}});}
var WF_LAST=null;document.addEventListener("focusin",function(e){var t=e.target;if(route.v==="wfocus"&&t&&t.tagName==="TEXTAREA")WF_LAST=t;});
var _vWFocus20=vWFocus;vWFocus=function(){_vWFocus20();if(route.v!=="wfocus")return;if(!J(X20)){loadJSON(X20).then(function(){},function(){});}try{
 var ta0=document.getElementById("wfA")||app.querySelector(".bldbox")||app.querySelector("textarea");if(!ta0)return;var b=document.createElement("div");b.innerHTML='<button class="btn ghost small" id="wfSB" style="width:auto;margin:6px 0">📋 Sentences</button><div id="wfSBp" style="display:none" class="sbsheet"></div>';ta0.parentNode.insertBefore(b,ta0);
 var k=(route.k==="t2"?"t2":"t1");on("wfSB",function(){var p=document.getElementById("wfSBp");if(p.style.display==="none"){if(!J(X20)){toast("Loading…");return;}p.innerHTML=sbHTML(k,true);p.style.display="block";bindSB();}else p.style.display="none";});
 function bindSB(){onAll("#wfSBp [data-sbk]",function(e){k=e.getAttribute("data-sbk");document.getElementById("wfSBp").innerHTML=sbHTML(k,true);bindSB();});
  onAll("#wfSBp [data-sbs]",function(e){var s=e.getAttribute("data-sbs"),t=WF_LAST&&document.body.contains(WF_LAST)?WF_LAST:document.getElementById("wfA")||app.querySelector("textarea");if(!t)return;var a=t.selectionStart!=null?t.selectionStart:t.value.length,z=t.selectionEnd!=null?t.selectionEnd:a,pre=t.value.slice(0,a),add=(pre&&!/\s$/.test(pre)?" ":"")+s+" ";t.value=pre+add+t.value.slice(z);var m=add.indexOf("[");t.focus();if(m>=0){var q=add.indexOf("]",m);t.setSelectionRange(a+m,a+q+1);}t.dispatchEvent(new Event("input",{bubbles:true}));toast("Inserted: type over the [brackets]");});}
}catch(e){}};

/* ===== 12. Story bank for Part 2 ===== */
function vStory(){if(!ensureJSON([X20,SPK,SB],render))return;var d=J(X20),sp=J(SPK),cats=J(SB).cats;S.stories=S.stories||{};var open=route.id;
 var h=backBtn("Speaking")+'<h1>📖 Story bank</h1><div class="muted">Prepare 8 real stories from your life. Each one can answer many Part 2 cards, so in the exam you adapt a story you know instead of inventing one in a minute. Write keywords, not full sentences.</div>';
 var fit=function(st){var n=[];cats.forEach(function(c,i){if(st[2].indexOf(c)>=0)n.push(i);});return n;};
 h+='<div class="card"><ul class="list">'+d.stories.map(function(st){var nf=fit(st).length,has=!!(S.stories[st[0]]||"").trim();return '<li class="tap" data-sto="'+st[0]+'"><div class="between"><div><b>'+(has?'✅ ':'⬜ ')+esc(st[1])+'</b><div class="muted" style="font-size:13px">Fits about '+nf+' of '+cats.length+' cards</div></div><span>'+(open===st[0]?'▾':'›')+'</span></div></li>'+(open===st[0]?'<li><div class="muted" style="font-size:13px">Answer these in a few words each:</div><ol style="margin:6px 0 8px 18px;font-size:14px">'+st[3].split("|").map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ol><textarea id="stT" rows="6" style="width:100%" placeholder="Keywords for your story…">'+esc(S.stories[st[0]]||"")+'</textarea><button class="btn" id="stSave">Save story</button><details><summary class="muted" style="font-size:13px">Cards this story can answer</summary><ul class="list">'+fit(st).map(function(i){return '<li class="tap" data-stc="'+i+'">'+esc(sp.p2[i].t)+'</li>';}).join("")+'</ul></details></li>':'');}).join("")+'</ul></div>';
 app.innerHTML=h;on("back",function(){go({v:"speaking"});});
 onAll("[data-sto]",function(e){var id=e.getAttribute("data-sto");go({v:"story",id:open===id?null:id});});
 on("stSave",function(){S.stories[open]=document.getElementById("stT").value.slice(0,1500);save();toast("Story saved");go({v:"story"});});
 onAll("[data-stc]",function(e){go({v:"sp2",i:+e.getAttribute("data-stc")});});}
var _vSP2_20=vSP2;vSP2=function(){_vSP2_20();if(route.v!=="sp2")return;try{var d=J(X20),sb=J(SB);if(!d||!sb){Promise.all([X20,SB].filter(function(u){return !J(u);}).map(loadJSON)).then(function(){if(route.v==="sp2"&&!quiz)render();},function(){});return;}
 var c=sb.cats[route.i],st=d.stories.filter(function(s){return s[2].indexOf(c)>=0;});if(!st.length)return;S.stories=S.stories||{};
 var h='<details class="card"><summary><b>📖 Stories you could use</b> <span class="muted" style="font-size:13px">· '+esc(c)+'</span></summary><ul class="list">'+st.map(function(s){var t=(S.stories[s[0]]||"").trim();return '<li class="tap" data-sto2="'+s[0]+'"><b>'+esc(s[1])+'</b><div class="muted" style="font-size:13px">'+(t?esc(t.slice(0,140))+(t.length>140?'…':''):'Not prepared yet: tap to prepare it')+'</div></li>';}).join("")+'</ul></details>';
 var x=document.createElement("div");x.innerHTML=h;var h1=app.querySelector("h1");(h1&&h1.parentNode===app?h1:app.firstChild).insertAdjacentElement("afterend",x.firstChild);
 onAll("[data-sto2]",function(e){go({v:"story",id:e.getAttribute("data-sto2")});});}catch(e){}};

/* ===== 13. Pronunciation report (from shadowing) ===== */
function pronLog(want,got){S.pron=S.pron||{};var g=got.slice();want.forEach(function(w){if(w.length<3)return;var p=S.pron[w]||(S.pron[w]={m:0,t:0});p.t++;var k=g.indexOf(w);if(k>=0)g.splice(k,1);else{p.m++;p.d=today();}});
 var ks=Object.keys(S.pron);if(ks.length>600){ks.sort(function(a,b){return S.pron[a].t-S.pron[b].t;}).slice(0,ks.length-600).forEach(function(k){delete S.pron[k];});}}
var _vShadow20=vShadow;vShadow=function(){_vShadow20();if(route.v!=="shadow"||!route.key)return;var b=document.getElementById("shSay");if(!b)return;
 var s=(app.querySelector(".shs")||{}).textContent||"",st=SHD[route.key];
 b.onclick=function(){var o=srStart(),r=document.getElementById("shRes");if(!o){r.textContent="The microphone is not available here. Just say it out loud.";return;}r.textContent="Listening… say the sentence now.";
  setTimeout(function(){o.stop();setTimeout(function(){var want=s.toLowerCase().replace(/[^a-z' ]/g,"").split(/\s+/).filter(Boolean),got=o.txt.toLowerCase().replace(/[^a-z' ]/g,"").split(/\s+/).filter(Boolean),g2=got.slice(),hit=0,miss=[];
   want.forEach(function(w){var k=g2.indexOf(w);if(k>=0){hit++;g2.splice(k,1);}else miss.push(w);});var pc=want.length?Math.round(hit/want.length*100):0;if(st)st.said[st.i]=pc;
   if(o.txt.trim()){pronLog(want,got);save();r.innerHTML=pc+"% of words matched"+(pc>=80?" 👏":". Listen again and repeat.")+(miss.length?'<div style="margin-top:4px">Not heard: '+miss.slice(0,6).map(function(w){return '<b>'+esc(w)+'</b>';}).join(", ")+'</div>':'');}
   else r.textContent="I didn't catch anything. Try again a bit louder.";},600);},Math.max(3500,s.split(/\s+/).length*450));};};
function vPronRep(){S.pron=S.pron||{};var L=Object.keys(S.pron).map(function(w){var p=S.pron[w];return {w:w,m:p.m,t:p.t,r:p.t?p.m/p.t:0};}).filter(function(x){return x.m>=2&&x.r>=0.4;}).sort(function(a,b){return b.m-a.m||b.r-a.r;}).slice(0,30);
 var tried=Object.keys(S.pron).length;
 var h=backBtn("Speaking")+'<h1>🔊 Pronunciation report</h1><div class="muted">Words the microphone often did not recognise when you shadowed model answers. These are usually words with difficult sounds or stress. Listen, repeat 3 times, then test yourself.</div>';
 if(!L.length)h+='<div class="note" style="margin-top:12px">'+(tried?'No problem words yet. Keep shadowing: words appear here after you miss them at least twice.':'No data yet. Open 🔁 Shadowing and use 🎙 Say it on a few model answers.')+'</div><button class="btn" id="prSh">🔁 Go to Shadowing</button>';
 else h+='<div class="muted" style="margin-top:6px;font-size:13px">'+tried+' words checked so far.</div><div class="card"><ul class="list">'+L.map(function(x,ix){return '<li><div class="between"><div><b>'+esc(x.w)+'</b><div class="muted" style="font-size:12px">missed '+x.m+' of '+x.t+'</div></div><div class="row" style="gap:6px;flex-wrap:nowrap"><button class="say" data-prp="'+ix+'">🔊</button>'+(SRC?'<button class="say" data-prt="'+ix+'">🎙</button>':'')+'</div></div><div id="prR'+ix+'" class="muted" style="font-size:13px"></div></li>';}).join("")+'</ul></div><button class="btn sec" id="prAdd">➕ Add these words to Words → My words</button>';
 app.innerHTML=h;on("back",function(){go({v:"speaking"});});on("prSh",function(){go({v:"shadow"});});
 onAll("[data-prp]",function(b){speak(L[+b.getAttribute("data-prp")].w,0.8);});
 onAll("[data-prt]",function(b){var ix=+b.getAttribute("data-prt"),x=L[ix],o=srStart(),r=document.getElementById("prR"+ix);if(!o)return;r.textContent="Say: "+x.w;setTimeout(function(){o.stop();setTimeout(function(){var ok=o.txt.toLowerCase().indexOf(x.w)>=0;var p=S.pron[x.w];p.t++;if(!ok)p.m++;save();r.innerHTML=ok?'<b class="okc">✓ Clear!</b>':'<b class="badc">Not recognised</b> · heard: '+esc(o.txt.trim()||"nothing");},500);},2200);});
 on("prAdd",function(){wordsReady().then(function(wm){if(!wm){toast("Words is not available.");return;}wm.S.wordBank=wm.S.wordBank||[];var have={},n=0;wm.S.wordBank.forEach(function(b){have[String(b.w).toLowerCase()]=1;});
  L.forEach(function(x){if(have[x.w])return;wm.S.wordBank.push({w:x.w,d:"my",stage:0,due:today(),added:today(),v:{w:x.w,pos:"",ipa:"",stress:"",meaning:"Pronunciation practice",syn:"",ex:"",lv:"",my:1,src:"Pronunciation"}});n++;});wm.save();toast(n?n+" words added to My words":"All of them are already in My words");});});}

/* ===== routes, search, test hooks ===== */
SRCH_PAGES.push(["Numbers sprint","lsprint"],["Paraphrase sprint","psprint"],["Sentence bank (Writing)","wphr"],["Story bank (Speaking Part 2)","story"],["Pronunciation report","pronrep"]);
try{window.__ieltsTest.x20={go:function(r){go(r);},S:function(){return S;},LS:function(){return LS;},PS:function(){return PS;},wk:function(){return wkGet();},ev:evLine};}catch(e){}
