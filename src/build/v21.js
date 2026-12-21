/* ---------- v21: tidy app (Today, navigation, IELTS hub, search), My progress, exam targets, bundles, offline, backup ---------- */
/* ===== C7. bundled content files + C8. offline copy of content ===== */
var BND={};
function bndOf(s){var m=s.match(/^content\/(gl|gq)\/T(\d+)\.json$/);if(m)return ["content/b/"+m[1]+"-"+(Math.floor((+m[2]-1)/16)+1)+".json","T"+m[2]];
 m=s.match(/^content\/pl\/([LRWS])(\d+)\.json$/);if(m&&+m[2]<=32)return ["content/b/pl-"+m[1]+(Math.floor((+m[2]-1)/8)+1)+".json",m[1]+m[2]];return null;}
var OFF=null;try{if(window.caches&&caches.open)OFF=caches.open("ielts-coach-v1").catch(function(){return null;});}catch(e){OFF=null;}
(function(){var f1=window.fetch;if(!f1)return;
 window.fetch=function(u,o){try{var s=typeof u==="string"?u:"";if(s&&!o){var b=bndOf(s);
  if(b){if(!BND[b[0]])BND[b[0]]=f1.call(window,b[0]).then(function(r){return r.ok?r.json():null;}).catch(function(){return offGet(b[0]);});
   return BND[b[0]].then(function(d){if(!d){delete BND[b[0]];}var x=d&&d[b[1]];return x?new Response(JSON.stringify(x),{status:200,headers:{"Content-Type":"application/json"}}):new Response("",{status:404});});}
  if(/^content\/[^?#]+\.(json|md)$/.test(s)){return f1.apply(window,arguments).then(function(r){if(r&&r.ok&&OFF){try{var c=r.clone();OFF.then(function(cc){if(cc)cc.put(s,c).catch(function(){});});}catch(e){}}if(r&&!r.ok&&r.status!==404)return offResp(s,r);return r;},function(e){return offResp(s,null,e);});}}}catch(e){}
  return f1.apply(window,arguments);};})();
function offGet(s){if(!OFF)return Promise.resolve(null);return OFF.then(function(cc){return cc?cc.match(s):null;}).then(function(r){return r?r.json():null;}).catch(function(){return null;});}
function offResp(s,r,e){if(!OFF){if(r)return r;throw e;}return OFF.then(function(cc){return cc?cc.match(s):null;}).then(function(m){if(m)return m;if(r)return r;throw e||new Error("offline");});}
/* keep a copy of the content people use most, so tests and banks open fast and work on a weak connection */
["content/wbank.json","content/sbank.json","content/spm.json","content/x20.json","content/exam-l2.json","content/exam-r2.json"].forEach(function(u){if(PRE_CORE.indexOf(u)<0)PRE_CORE.push(u);});
setTimeout(function(){var all=["content/b/gl-1.json","content/b/gq-1.json","content/b/pl-L1.json","content/b/pl-R1.json","content/b/pl-W1.json","content/b/pl-S1.json"].concat(FULLT.L,FULLT.R);preQueue(all.filter(function(u){return PRE_CORE.indexOf(u)<0;}));},20000);

(function(){var st=document.createElement("style");st.textContent=
'.pgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.pgrid .card{margin:0;min-width:0}'+
'.tbar{height:8px;border-radius:4px;background:var(--line);position:relative;margin:6px 0 2px}.tbar>i{position:absolute;left:0;top:0;bottom:0;border-radius:4px}.tbar>s{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--text,#111)}'+
'.wk7{display:flex;gap:4px;align-items:flex-end;height:60px;margin-top:6px}.wk7>div{flex:1;text-align:center;font-size:11px;color:var(--muted,#6b7280)}.wk7 i{display:block;background:var(--accent);border-radius:4px 4px 0 0;margin-bottom:2px;min-height:2px}'+
'.stp{display:flex;align-items:center;gap:6px}.stp button{width:30px!important;height:30px;min-height:0!important;padding:0!important;margin:0!important;border-radius:50%!important}';
document.head.appendChild(st);})();

/* ===== B6. targets per skill and per exam date ===== */
function tgtOf(k){S.tgt=S.tgt||{};return S.tgt[k]!=null?S.tgt[k]:S.target;}
function exDays(){if(!S.examDate)return null;var d=(new Date(S.examDate+"T00:00:00Z")-new Date(today()+"T00:00:00Z"))/86400000;return isNaN(d)?null:Math.round(d);}
function paceRows(){var dd=exDays(),wk=dd!=null&&dd>0?Math.max(1,dd/7):null;return ["L","R","W","S"].map(function(k){var b=latestBand(k),t=tgtOf(k),gap=b==null?null:Math.round((t-b)*2)/2,per=wk&&gap!=null&&gap>0?gap/wk:null,st=b==null?"none":gap<=0?"ok":per!=null&&per>0.25?"behind":dd!=null&&dd<=0?"behind":"work";return {k:k,b:b,t:t,gap:gap,per:per,st:st};});}
function paceLine(r){if(r.st==="none")return "No band yet: take a test to see your gap.";if(r.st==="ok")return "On target 🎉";var s="Needs +"+r.gap.toFixed(1);if(r.per!=null)s+=" · about +"+(Math.round(r.per*100)/100)+" a week";return s+(r.st==="behind"?" · behind schedule":"");}

/* ===== B5. My progress page ===== */
function vProgress(){p2Init();exInit();var dd=exDays(),rows=paceRows(),ov=curOverall();
 var h=backBtn("Me")+'<h1>📈 My progress</h1><div class="muted">Your bands, targets, study time and tests in one place.</div>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">Estimated overall band</div><b style="font-size:28px">'+fb(ov)+'</b></div><div style="text-align:right"><div class="muted">Exam</div><b style="font-size:18px">'+(dd==null?'Not set':dd>0?'in '+dd+' days':dd===0?'Today!':'Done')+'</b><div class="muted" style="font-size:12px">'+(S.examDate?esc(S.examDate):'')+'</div></div></div>'+(dd==null?'<label class="muted" style="font-size:13px;display:block;margin-top:8px">Exam date <input type="date" id="pgDate" style="width:auto;display:inline-block;margin-left:6px"></label>':'')+ESTNOTE+'</div>';
 h+='<h2>🎯 Target per skill</h2><div class="muted" style="font-size:13px;margin-top:-4px">Set a target for each skill. The bar shows your latest band; the black line is your target.</div><div class="card"><ul class="list">'+rows.map(function(r){var pc=r.b==null?0:Math.round(r.b/9*100),col=r.st==="ok"?"var(--ok)":r.st==="behind"?"var(--bad)":"var(--warn)";
  return '<li><div class="between"><b>'+SKILLS[r.k].icon+' '+SKILLS[r.k].name+'</b><div class="stp"><span class="muted" style="font-size:13px">'+fb(r.b)+' →</span><button class="btn sec" data-tg="'+r.k+':-0.5" aria-label="Lower target">−</button><b>'+fb(r.t)+'</b><button class="btn sec" data-tg="'+r.k+':0.5" aria-label="Raise target">+</button></div></div><div class="tbar"><i style="width:'+pc+'%;background:'+col+'"></i><s style="left:'+Math.round(r.t/9*100)+'%"></s></div><div class="muted" style="font-size:12px'+(r.st==="behind"?';color:var(--bad)':'')+'">'+esc(paceLine(r))+'</div></li>';}).join("")+'</ul></div>';
 var days=[],act=S.activity||[];for(var i=6;i>=0;i--){var d=addDays(today(),-i),n=act.filter(function(a){return a.date===d;}).length;days.push([d,n]);}var mx=Math.max(1,Math.max.apply(null,days.map(function(x){return x[1];})));
 h+='<h2>🔥 This week</h2><div class="pgrid"><div class="card"><div class="muted">Streak</div><b style="font-size:22px">'+streak()+' day'+(streak()===1?'':'s')+'</b></div><div class="card"><div class="muted">Activities (7 days)</div><b style="font-size:22px">'+days.reduce(function(a,x){return a+x[1];},0)+'</b></div></div><div class="card"><div class="muted" style="font-size:13px">Activities per day</div><div class="wk7">'+days.map(function(x){return '<div><i style="height:'+Math.round(x[1]/mx*44)+'px"></i>'+["Su","Mo","Tu","We","Th","Fr","Sa"][new Date(x[0]+"T00:00:00Z").getUTCDay()]+'</div>';}).join("")+'</div></div>';
 var w=wkGet(),wd=w.items.filter(function(x){return x.c>=x.n;}).length;h+='<div class="card tap" id="pgWk" role="button" tabindex="0"><div class="between"><b>📅 This week\'s plan</b><span class="tag">'+wd+'/'+w.items.length+'</span></div><div class="qtbar"><i class="ok" style="width:'+Math.round(wd/Math.max(1,w.items.length)*100)+'%"></i></div></div>';
 var hist=(S.exHist||[]).slice(-6).reverse();h+='<h2>📝 Recent tests</h2>'+(hist.length?'<div class="card"><ul class="list">'+hist.map(function(x){return '<li><div class="between"><span>'+SKILLS[x.skill].icon+' '+esc(x.title||SKILLS[x.skill].name)+'</span><b>'+(x.band!=null?fb(x.band):(x.c!=null?x.c+'/'+x.n:''))+'</b></div><div class="muted" style="font-size:12px">'+esc(x.date||"")+(x.full?' · full test':'')+'</div></li>';}).join("")+'</ul></div>':'<div class="note">No tests yet. Try a full Listening or Reading test from the IELTS tab.</div>');
 var l=(S.wCrit||[]).slice(-10);if(l.length){h+='<h2>✍️ Writing by criterion</h2><div class="card">'+critChart(l)+'</div>';}
 h+='<h2>More</h2>'+hubList([["r_weak","🎯 Weakness map","Weakest question types and criteria"],["r_dash","📊 Band dashboard","Trend in all four skills"],["r_mreport","📅 Monthly report","Progress and next month's focus"],["r_archive","🗂️ Test archive","Every test with answers"],["r_achieve","🏆 Achievements","Badges you have earned"]]);
 app.innerHTML=h;on("back",function(){go({v:"me"});});bindR();
 onAll("[data-tg]",function(e){var p=e.getAttribute("data-tg").split(":"),k=p[0];S.tgt=S.tgt||{};S.tgt[k]=Math.max(4,Math.min(9,tgtOf(k)+(+p[1])));save();var y=window.scrollY;render();window.scrollTo(0,y);});
 var dt=document.getElementById("pgDate");if(dt)dt.onchange=function(){S.examDate=dt.value||"";save();render();};
 on("pgWk",function(){go({v:"ielts"});});}
function bindR(){app.querySelectorAll('[data-hub^="r_"]').forEach(function(e){e.onclick=function(){var v=e.getAttribute("data-hub").slice(2);if(v==="mock")EX=null;go({v:v});};});}

/* ===== A1. Today: one clear daily path ===== */
var _vHome21=vHome;vHome=function(){_vHome21();if(route.v!=="home")return;try{
 var ta=document.getElementById("tAll");if(ta)ta.remove();
 var oc=document.getElementById("outCard");if(oc&&!oc.querySelector("details")){var hd=oc.querySelector(".between"),d=document.createElement("details");var sm=document.createElement("summary");sm.appendChild(hd);d.appendChild(sm);while(oc.firstChild)d.appendChild(oc.firstChild);oc.appendChild(d);}
 var pc=document.getElementById("pathCard"),extra='';
 var rows=paceRows(),bh=rows.filter(function(r){return r.st==="behind";}).sort(function(a,b){return (b.per||9)-(a.per||9);})[0],dd=exDays();
 if(dd!=null&&dd>0)extra+='<div class="card tap" id="tdPace" role="button" tabindex="0" style="'+(bh?'border-left:5px solid var(--bad)':'')+'"><div class="between"><b>🎯 Gap to your target</b><span class="muted">›</span></div><div class="muted" style="font-size:13px">'+(bh?esc(SKILLS[bh.k].name+': '+fb(bh.b)+' → target '+fb(bh.t)+'. '+paceLine(bh)+'.'):'Tap to see your gap to target in each skill.')+'</div></div>';
 var w=wkGet(),nx=w.items.filter(function(x){return x.c<x.n;})[0];if(nx)extra+='<div class="card tap" id="tdWk" role="button" tabindex="0"><div class="between"><div><div class="muted" style="font-size:12px">📅 Next from this week\'s plan</div><b>'+esc(nx.l)+'</b></div><span class="muted">›</span></div></div>';
 var act=(S.activity||[]).length,lb=S.lastBk||"";if(act>=5&&(!lb||lb<addDays(today(),-7))&&S.bkSnooze!==today())extra+='<div class="card" id="tdBk"><b>💾 Back up your progress</b><div class="muted" style="font-size:13px">'+(lb?'Last backup: '+esc(lb)+'.':'You have never downloaded a backup.')+' A weekly backup file keeps your progress safe.</div><div class="row"><button class="btn small" id="tdBkGo">Back up now</button><button class="btn ghost small" id="tdBkNo">Later</button></div></div>';
 if(extra&&pc){var x=document.createElement("div");x.innerHTML=extra;var ref=pc.nextSibling;while(x.firstChild)pc.parentNode.insertBefore(x.firstChild,ref);}
 on("tdPace",function(){go({v:"progress"});});on("tdWk",function(){var n2=wkGet().items.filter(function(x){return x.c<x.n;})[0];if(n2){EX=null;go(n2.go);}});
 on("tdBkGo",function(){go({v:"backup"});});on("tdBkNo",function(){S.bkSnooze=today();save();var e=document.getElementById("tdBk");if(e)e.remove();});}catch(e){}};
document.addEventListener("click",function(e){var t=e.target&&e.target.closest&&e.target.closest("#bkDl,#bkCp");if(t){S.lastBk=today();try{save();}catch(x){}}},true);

/* ===== A3. IELTS hub: shorter, no duplicates ===== */
var _vIelts21=vIelts;vIelts=function(){_vIelts21();if(route.v!=="ielts")return;try{
 var kill=function(id){var e=document.getElementById(id);if(!e)return;var p=e.previousElementSibling;if(p&&p.tagName==="H2")p.remove();e.remove();};
 kill("ieNav");kill("ieTools");kill("xLinks");app.querySelectorAll("h2").forEach(function(h){if(h.textContent.trim()==="Tests"){var n=h.nextElementSibling;h.remove();if(n)n.remove();}});
 var h=hub2Sec("Tests","Full tests in the real format.",[["r_mock","🏁 Full mock test","All four skills in one sitting, with an overall band"],["r_simrules","🎓 Exam-day simulation","All four parts in strict exam order"]]);
 h+=hub2Sec("Your progress","",[["r_progress","📈 My progress","Bands, targets per skill, study time and recent tests"],["r_weak","🎯 Weakness map","Your weakest question types and criteria"],["r_mreport","📅 Monthly report","Progress, bands and next month's focus"]]);
 h+=hub2Sec("Plan and tools","",[["r_countdown","⏳ Countdown plan","Week by week to your exam date"],["r_qtypes","🧩 Question types","Your score on every Listening and Reading type"],["r_mwords","🧠 Words from mistakes","Auto-added to your Words review"],["r_audio","🌍 Accent and speed","UK, Australian, US and Canadian voices"],["r_remind","⏰ Reminders","Daily study time in your calendar"],["r_welcome","👋 Setup","Target band, exam date, daily time"]]);
 h+=hub2Sec("Guides","",[["r_about","ℹ️ About IELTS","The test, timings and how bands are scored"],["r_journey","🗺️ Band 4 → 9 journey","Where you are and what each band needs"],["r_gloss","📖 IELTS glossary","Test words explained simply"]]);
 var d=document.createElement("div");d.innerHTML=h;while(d.firstChild)app.appendChild(d.firstChild);bindR();}catch(e){}};
/* Me: link to My progress at the top */
var _vMe21=vMe;vMe=function(){_vMe21();if(route.v!=="me")return;try{var b=app.querySelector(".card.hero")||app.querySelector(".card");var x=document.createElement("div");x.innerHTML='<div class="card tap" id="meProg" role="button" tabindex="0"><div class="between"><div><b>📈 My progress</b><div class="muted" style="font-size:13px">Targets per skill, exam countdown, study time and recent tests</div></div><span>›</span></div></div>';if(b)b.parentNode.insertBefore(x.firstChild,b.nextSibling);on("meProg",function(){go({v:"progress"});});}catch(e){}};

/* ===== A2. consistent navigation: clear back labels and page titles ===== */
var BACKFIX={"Skills":"IELTS"},TITLEFIX={mistakes:"📒 ",wmine:"📝 ",basic:"🌱 ",bstep:"🌱 ",wfam:"🔤 ",wfset:"🔤 ",bands:"ℹ️ ",mreport:"📅 "};
function navFix(){try{var b=app.querySelector("#back")||app.querySelector("button.back");if(b){var t=b.textContent.replace(/^‹\s*/,"");if(BACKFIX[t])b.textContent="‹ "+BACKFIX[t];}
 var pre=TITLEFIX[route.v],h1=app.querySelector("h1");if(pre&&h1&&h1.textContent.indexOf(pre.trim())!==0)h1.textContent=pre+h1.textContent;}catch(e){}}
var _render21=render;render=function(){var r=_render21.apply(this,arguments);navFix();return r;};

/* ===== A4. search: pages and content (questions, cue cards, lessons) ===== */
SRCH_PAGES.push(["My progress","progress"],["Weekly plan","ielts"],["Writing course (45 lessons)","wcourse"],["Band 6 to 9 examples (Speaking)","slad"],["Shadowing","shadow"],["Countdown plan","countdown"],["Reminders","remind"],["Live examiner","examiner"],["Accent and speed","audio"],["IELTS glossary","gloss"],["About IELTS","about"],["Band 4 to 9 journey","journey"],["Monthly report","mreport"],["Words from mistakes","mwords"],["Question types","qtypes"],["Writing question bank","wbank"],["Speaking question bank","sbank"],["Essay bank","essays"]);
function srchMore(q){var res=[],has=function(s){return String(s||"").toLowerCase().indexOf(q)>=0;};
 try{var es=J(ES);if(es)es.forEach(function(e,i){if(has(e.q)||has(e.topic)||has(e.type))res.push(["Task 2",e.q,e.type+" · "+e.topic,{v:"essay",i:i}]);});}catch(e){}
 try{var wb=J(WB);if(wb)wb.t1.forEach(function(it){if(has(it.q)||has(it.type))res.push(["Task 1",it.q,wt1Name(it.type),{v:"wt1",id:it.id}]);});}catch(e){}
 try{var sp=J(SPK);if(sp){sp.p1.forEach(function(t,i){if(has(t.topic)||t.qs.some(has))res.push(["Speaking Part 1",t.topic,t.qs[0],{v:"sp1",i:i}]);});sp.p2.forEach(function(c,i){if(has(c.t)||c.p3.some(has))res.push(["Speaking Part 2",c.t,"",{v:"sp2",i:i}]);});}}catch(e){}
 try{if(PTH.d)["L","R","W","S"].forEach(function(k){pthList(k).forEach(function(l){if(has(l.title)||has(l.focus))res.push([SKILLS[k].name+" lesson",l.n+". "+l.title,l.focus||"",{v:"slesson",k:k,n:l.n,sec:"learn"}]);});});}catch(e){}
 return res;}
var _vSearch21=vSearch;vSearch=function(){_vSearch21();[ES,WB,SPK].forEach(function(u){if(!J(u))loadJSON(u).then(function(){},function(){});});if(!PTH.d)pthLoad().then(function(){},function(){});
 var inp=document.getElementById("srchIn");if(!inp)return;inp.placeholder="Search pages, lessons, questions, cue cards, grammar, words…";
 var t=null,run=function(){clearTimeout(t);t=setTimeout(function(){var q=inp.value.trim().toLowerCase(),out=document.getElementById("srchOut");if(!out)return;var old=document.getElementById("srchMore");if(old)old.remove();if(q.length<2)return;
  var r=srchMore(q);if(!r.length)return;var none=/No results/.test(out.textContent);if(none)out.innerHTML="";
  var d=document.createElement("div");d.id="srchMore";d.innerHTML='<div class="muted" style="margin:10px 0 6px">'+r.length+' in lessons and question banks</div><div class="card"><ul class="list">'+r.slice(0,60).map(function(x,i){return '<li class="tap" data-sm="'+i+'" role="button" tabindex="0"><div class="between"><div style="min-width:0"><b>'+esc(x[1].length>110?x[1].slice(0,110)+"…":x[1])+'</b>'+(x[2]?'<div class="muted" style="font-size:13px">'+esc(String(x[2]).slice(0,90))+'</div>':'')+'</div><span class="tag" style="flex:0 0 auto">'+esc(x[0])+'</span></div></li>';}).join("")+'</ul></div>';out.appendChild(d);
  d.querySelectorAll("[data-sm]").forEach(function(e){e.onclick=function(){go(r[+e.getAttribute("data-sm")][3]);};});},380);};
 inp.addEventListener("input",run);if(inp.value)run();};

try{window.__ieltsTest.x21={go:function(r){go(r);},S:function(){return S;},bnd:bndOf,pace:paceRows,more:srchMore};}catch(e){}
