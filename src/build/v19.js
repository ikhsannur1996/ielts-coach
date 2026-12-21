/* ---------- v19: one simple, consistent layout for the Writing and Speaking hubs ---------- */
(function(){var st=document.createElement("style");st.textContent=
'.hub2 .hsub{font-size:13px;color:var(--muted,#6b7280);margin:2px 0 0}'+
'.hub2 h2{margin:22px 0 8px;font-size:17px}'+
'.hub2 .fmt{display:grid;grid-template-columns:repeat(auto-fit,minmax(0,1fr));gap:8px;margin-top:10px}'+
'.hub2 .fmt>div{background:rgba(255,255,255,.55);border-radius:10px;padding:8px 10px;min-width:0}'+
'[data-theme="dark"] .hub2 .fmt>div{background:rgba(255,255,255,.06)}'+
'.hub2 .fmt b{display:block;font-size:14px}.hub2 .fmt span{font-size:12px;color:var(--muted,#6b7280)}'+
'.hub2 .list li .tag{margin-left:6px}';
document.head.appendChild(st);})();

/* header shared by both hubs: skill tabs, title, estimate vs target, test format */
function hub2Head(k,fmt){var b=latestBand(k),name={W:"writing",S:"speaking"}[k];
 var h=skillTabs(name)+'<h1>'+SKILLS[k].icon+' '+SKILLS[k].name+'</h1>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">Latest estimate</div><b style="font-size:26px">'+fb(b)+'</b></div><div style="text-align:right"><div class="muted">Target</div><b style="font-size:26px">'+fb(S.target)+'</b></div></div>';
 h+='<div class="fmt">'+fmt.map(function(x){return '<div><b>'+esc(x[0])+'</b><span>'+esc(x[1])+'</span></div>';}).join("")+'</div>'+ESTNOTE+'</div>';
 return h;}
function hub2Sec(title,sub,rows){return '<h2>'+title+'</h2>'+(sub?'<div class="hsub" style="margin:-4px 0 8px">'+esc(sub)+'</div>':'')+hubList(rows);}
function hub2Bind(){Object.keys(HUB2GO).forEach(function(k){HUBGO[k]=HUB2GO[k];});bindHub();}
var HUB2GO={
 wBank:function(){go({v:"wbank"});},wLad:function(){go({v:"wbank_lad"});},wCourse:function(){go({v:"wcourse"});},
 wMock:function(){go({v:"mockw"});},wHist:function(){go({v:"hist"});},wWeak:function(){go({v:"weak"});},
 sLad:function(){go({v:"sbank",tab:"lad"});},sShadow:function(){go({v:"shadow"});},sExam:function(){go({v:"examiner"});},sHist:function(){go({v:"hist"});}
};

vWriting=function(){
 p2Init();var nw=(S.wCrit||[]).length,ess=0;Object.keys(S.essays||{}).forEach(function(i){if(S.essays[i]&&S.essays[i].length)ess++;});
 var t1=0;Object.keys(S.wt1||{}).forEach(function(i){if(S.wt1[i]&&S.wt1[i].length)t1++;});
 var h='<div class="hub2">'+hub2Head("W",[["Task 1","20 min · 150+ words"],["Task 2","40 min · 250+ words"],["Total","60 minutes"]]);
 h+='<div id="hubPath"></div>';
 h+=hub2Sec("Learn","Read how each band looks, then study.",[
  ["wLad","⭐ Band 6 → 9 examples","The same question answered at every band, for each Task 1 and Task 2 type"],
  ["wCourse","📘 Writing course","45 step-by-step lessons, from your first sentence to Band 7 essays"]]);
 h+=hub2Sec("Practise","Pick a question, write, get it marked.",[
  ["wBank","📚 Question bank","Task 1: "+35+" questions · Task 2: 144 essays · marking and model answers",(t1+ess)?'<span class="tag">'+(t1+ess)+' done</span> ›':'']]);
 h+=hub2Sec("Test","Both tasks, 60 minutes, like the real test.",[
  ["wMock","⏱️ Writing test","Task 1 + Task 2 in 60 minutes with a band estimate"],
  ["mock","🏁 Full mock test","All four skills with an overall band"]]);
 h+='<h2>Your progress</h2><div id="hubCrit"></div>'+hubList([
  ["wHist","🗂️ My answers","Every answer you wrote, with bands and feedback",nw?'<span class="tag">'+nw+'</span> ›':''],
  ["wWeak","🎯 Weakness map","What to practise next, by question type and criterion"]]);
 h+=tipsCard(["Task 2 is worth twice as much as Task 1: start with Task 2 if you are slow.","Task 1: write an overview with the main trends, without numbers.","Task 2: answer every part of the question and keep one clear position.","One idea per paragraph: topic sentence, explain, example.","Leave 3 minutes to check articles, plurals and verb tenses."]);
 app.innerHTML=h+'</div>';hub2Bind();
 var hp=document.getElementById("hubPath");if(hp)pthInsert("W",function(){return hp;});
 try{var l=(S.wCrit||[]).slice(-10),c=document.getElementById("hubCrit");if(c){var g='<div class="card"><b>📈 Writing by criterion</b>';
  if(l.length){var last=l[l.length-1];g+='<div class="muted" style="font-size:13px">Your last '+l.length+' marked answers.</div>'+critChart(l)+'<div class="wmleg">'+Object.keys(CRIT).map(function(k){return '<span><i style="background:'+CRIT[k][1]+'"></i>'+(k==="ta"?"Task":CRIT[k][0])+' '+fb(last[k])+'</span>';}).join("")+'</div>';}
  else g+='<div class="muted" style="font-size:13px;margin-top:4px">Get a Task 1 or Task 2 answer marked and your four criterion bands appear here.</div>';
  c.innerHTML=g+'</div>';}}catch(e){}
};

vSpeaking=function(){
 p2Init();var sm=S.spMocks&&S.spMocks.length?S.spMocks[S.spMocks.length-1]:null;
 var h='<div class="hub2">'+hub2Head("S",[["Part 1","4–5 min · interview"],["Part 2","1 min plan · 2 min talk"],["Part 3","4–5 min · discussion"]]);
 h+='<div id="hubPath"></div>';
 h+=hub2Sec("Learn","Hear how each band sounds, then study.",[
  ["sLad","⭐ Band 6 → 9 examples","The same question answered at every band, for each Part and question type"],
  ["sLearn","📘 Speaking course","The three parts, the four criteria and how to extend answers"]]);
 h+=hub2Sec("Practise","Pick a question, speak, get feedback.",[
  ["sBank","📚 Question bank","Part 1 topics, Part 2 cue cards and Part 3 questions, with timers and recording"],
  ["sShadow","🔁 Shadowing","Repeat model answers to copy rhythm and stress"],
  ["sFlu","🌊 Fluency drill","Speak without stopping, then get feedback"],
  ["sPron","🔊 Pronunciation","Word stress, final consonants and th sounds"]]);
 h+=hub2Sec("Test","All three parts, like the real test.",[
  ["sMock","🎙️ Speaking test","Parts 1, 2 and 3 with an examiner voice and a band estimate",sm?'<span class="tag">'+fb(sm.band)+'</span> ›':''],
  ["sExam","🧑‍🏫 Live examiner","An examiner who asks real follow-up questions"],
  ["mock","🏁 Full mock test","All four skills with an overall band"]]);
 h+='<h2>Your progress</h2>'+hubList([
  ["sHist","🗂️ My answers","Every recording and transcript, with bands and feedback",(S.spMocks||[]).length?'<span class="tag">'+S.spMocks.length+'</span> ›':''],
  ["wWeak","🎯 Weakness map","What to practise next, by part and criterion"]]);
 h+=tipsCard(["Answer first, then extend with a reason or an example.","In Part 2, write 5 or 6 keywords during the minute, not sentences.","It is fine to buy time: That's an interesting question…","Indonesian speakers: watch final consonants (walked, asks), th sounds and word stress (de-VE-lop).","Speak naturally; examiners mark accuracy and fit, not rare idioms."]);
 app.innerHTML=h+'</div>';hub2Bind();
 var hp=document.getElementById("hubPath");if(hp)pthInsert("S",function(){return hp;});
};

/* the old 45-lesson Writing course gets its own page */
function vWCourse(){_vWritingV2();if(route.v!=="wcourse")return;try{
 var h1=app.querySelector("h1");if(h1){h1.textContent="📘 Writing course";var b=document.createElement("div");b.innerHTML=backBtn("Writing");app.insertBefore(b.firstChild,app.firstChild);on("back",function(){go({v:"writing"});});}
 var e=document.getElementById("wEss");if(e)e.remove();
 [0,1,2,3,4,5].forEach(function(lv){if(!PARSED[wPath(lv)])loadDoc(wPath(lv)).then(function(){if(route.v==="wcourse"&&!quiz){var y=window.scrollY;render();window.scrollTo(0,y);}},function(){});});}catch(x){}}
var _vWLesson19=vWLesson;vWLesson=function(){_vWLesson19();if(route.v!=="wlesson")return;var b=document.getElementById("back");if(b){b.textContent="‹ Writing course";b.onclick=function(){go({v:"wcourse"});};}};
var _vWMine19=vWMine;vWMine=function(){_vWMine19();var b=document.getElementById("back");if(b){b.textContent="‹ Writing course";b.onclick=function(){go({v:"wcourse"});};}};

/* Speaking bank looks like the Writing bank: segmented parts, one entry card for the band examples */
var _vSBank19=vSBank;vSBank=function(){var tab=route.tab||"p1";_vSBank19();if(route.v!=="sbank")return;try{
 var d=J(SPK);if(!d)return;var h1=app.querySelector("h1"),sub=h1&&h1.nextElementSibling;
 var hb=document.getElementById("sbHist");if(hb)hb.remove();
 var pills=app.querySelector(".pills");
 if(tab==="lad"){if(h1)h1.textContent="🪜 Band 6 → 9 examples";if(sub&&sub.classList.contains("muted"))sub.remove();if(pills)pills.remove();
  var bk=document.getElementById("back");if(bk){var hub=route.from==="hub";bk.textContent="‹ "+(hub?"Speaking":"Question bank");bk.onclick=function(){go(hub?{v:"speaking"}:{v:"sbank"});};}return;}
 if(h1)h1.textContent="📚 Speaking question bank";if(sub&&sub.classList.contains("muted"))sub.remove();
 var n3=d.p2.reduce(function(a,c){return a+c.p3.length;},0);
 var box=document.createElement("div");
 box.innerHTML='<div class="card tap entry" id="sbLad" role="button" tabindex="0"><span class="big">🪜</span><div><b>Band 6 → 9 examples</b><div class="muted" style="font-size:13px">The same question answered at Band 6, 7, 8 and 9, for every part and question type. Start here.</div></div></div>'+
  '<div class="wfseg">'+[["p1","Part 1 · "+d.p1.length],["p2","Part 2 · "+d.p2.length],["p3","Part 3 · "+n3]].map(function(x){return '<button data-sbt="'+x[0]+'" class="'+(x[0]===tab?'on':'')+'">'+x[1]+'</button>';}).join("")+'</div>';
 if(pills){pills.parentNode.insertBefore(box,pills);pills.remove();}
 on("sbLad",function(){go({v:"sbank",tab:"lad"});});onAll("[data-sbt]",function(e){go({v:"sbank",tab:e.getAttribute("data-sbt")});});
}catch(e){}};
var _vWBankLad19=vWBankLad;vWBankLad=function(){_vWBankLad19();if(route.from!=="hub")return;var bk=document.getElementById("back");if(bk){bk.textContent="‹ Writing";bk.onclick=function(){go({v:"writing"});};}};
HUB2GO.wLad=function(){go({v:"wbank_lad",from:"hub"});};HUB2GO.sLad=function(){go({v:"sbank",tab:"lad",from:"hub"});};
HUB2GO.sShadow=function(){go({v:"shadow"});};

/* Shadowing opened from the hub: pick a model answer first */
var _vShadow19=vShadow;vShadow=function(){if(route.key){_vShadow19();if(route.from==="pick"){var bk=document.getElementById("back");if(bk){bk.textContent="‹ Shadowing";bk.onclick=function(){go({v:"shadow",tab:route.tab});};}}return;}
 if(!ensureJSON([SPK],render))return;var d=J(SPK),tab=route.tab==="p2"?"p2":"p1";
 var h=backBtn("Speaking")+'<h1>🔁 Shadowing</h1><div class="muted">Pick a model answer. You hear it one sentence at a time and repeat it, copying the rhythm, stress and linking.</div>';
 h+='<div class="wfseg">'+[["p1","Part 1 · "+d.p1.length],["p2","Part 2 · "+d.p2.length]].map(function(x){return '<button data-sht="'+x[0]+'" class="'+(x[0]===tab?'on':'')+'">'+x[1]+'</button>';}).join("")+'</div>';
 var list=tab==="p1"?d.p1.map(function(t,i){return [i,t.topic];}):d.p2.map(function(c,i){return [i,c.t];});
 h+='<div class="card"><ul class="list">'+list.map(function(x){var k=tab+"-"+x[0],dn=S.spDone&&S.spDone[k];return '<li class="tap" data-shk="'+k+'"><div class="between"><span>'+esc(x[1])+'</span><span class="muted">'+(dn?'<span class="tag ok">✓</span> ':'')+'›</span></div></li>';}).join("")+'</ul></div>';
 app.innerHTML=h;on("back",function(){go({v:"speaking"});});
 onAll("[data-sht]",function(e){go({v:"shadow",tab:e.getAttribute("data-sht")});});
 onAll("[data-shk]",function(e){go({v:"shadow",key:e.getAttribute("data-shk"),from:"pick",tab:tab});});};
