/* ===== v25: Today / Learn / Exam / Me navigation ===== */
/* Reorganises the bottom navigation into four tabs:
   Today (home) · Learn (Words + Grammar + the four IELTS skills) · Exam (real-format tests) · Me.
   The static <nav> markup in index.html is changed to four buttons; this stage adds the
   two new hub pages (vLearn, vExamhub) and remaps tabOf/navOn so every existing route lights
   the right tab. No existing route is removed — the old IELTS hub (vIelts) still works as the
   skills landing and is reachable from each skill's back button and from search. */

/* ---- shared row/card helpers for the new hubs (route carried in data-go / data-k) ---- */
function lCardGo(v,ic,t,sub,tag){
 return '<div class="card tap" data-go="'+v+'" role="button" tabindex="0"><div class="big">'+ic+'</div><b>'+t+'</b><div class="muted">'+esc(sub)+'</div>'+(tag?'<div style="margin-top:6px"><span class="tag">'+tag+'</span></div>':'')+'</div>';
}
function lRow(v,t,sub){return '<li class="tap" data-go="'+v+'"><div class="between"><div><b>'+t+'</b><div class="muted">'+esc(sub)+'</div></div><span>›</span></div></li>';}
function lRowK(v,k,t,sub){return '<li class="tap" data-go="'+v+'" data-k="'+k+'"><div class="between"><div><b>'+t+'</b><div class="muted">'+esc(sub)+'</div></div><span>›</span></div></li>';}
function lList(rows){return '<div class="card"><ul class="list">'+rows.join("")+'</ul></div>';}
function lBind(){
 onAll("[data-go]",function(e){
  var v=e.getAttribute("data-go"),k=e.getAttribute("data-k");
  if(v==="smock"){if(typeof SM!=="undefined")SM=null;go({v:"smock"});return;}
  if(k){go({v:v,k:k});return;}
  go({v:v});
 });
}

/* ---- Learn: Words + Grammar + the four skills ---- */
function vLearn(){
 var ov=curOverall();
 var h='<div class="muted">IELTS Coach · Academic</div><h1>📚 Learn</h1><div class="muted">Build your English and your IELTS skills. Vocabulary, grammar and the four skills, all in one place.</div>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">Estimated overall band</div><b style="font-size:28px">'+fb(ov)+'</b></div><div style="text-align:right"><div class="muted">Target</div><b style="font-size:28px">'+fb(S.target)+'</b></div></div>'+ESTNOTE+'</div>';
 h+='<h2>Vocabulary &amp; Grammar</h2><div class="skillgrid">'+
   lCardGo("words","🔤","Words","Vocabulary, phrasal verbs and idioms at your level")+
   lCardGo("grammar","✏️","Grammar","Lessons, drills and tests across every topic")+'</div>';
 h+='<h2>The four skills</h2><div class="skillgrid">'+[["listening","L","4 parts · 40 questions · 30 min"],["reading","R","3 passages · 40 questions · 60 min"],["writing","W","Task 1 + Task 2 · 60 min"],["speaking","S","3 parts · 11–14 min"]].map(function(x){var b=latestBand(x[1]);return lCardGo(x[0],SKILLS[x[1]].icon,SKILLS[x[1]].name,x[2],b!=null?fb(b):"Not tested yet");}).join("")+'</div>';
 h+='<h2>Go further</h2>'+lList([
   lRow("models","⭐ Model answers","Band 6, 7 and 8 answers for Writing and Speaking, side by side"),
   lRow("journey","🧗 Band 4 to 9 journey","What each band looks like and how to climb to the next"),
   lRow("about","ℹ️ About IELTS","The test, the timings and how bands are scored")]);
 app.innerHTML=h;lBind();
}

/* ---- Exam: the test the way it works on exam day ---- */
function vExamhub(){
 var ov=curOverall();
 var h='<div class="muted">IELTS Coach · Academic</div><h1>📝 Exam</h1><div class="muted">Take the test the way it works on exam day: real format, real timing, real order.</div>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">Estimated overall band</div><b style="font-size:28px">'+fb(ov)+'</b></div><div style="text-align:right"><div class="muted">Target</div><b style="font-size:28px">'+fb(S.target)+'</b></div></div>'+ESTNOTE+'</div>';
 h+='<h2>Full test</h2>'+lList([
   lRow("simrules","🎓 Exam-day simulation","All four skills back to back, timed, answers hidden until the end"),
   lRow("mock","🏁 Full mock test","All four skills with an overall band — in one sitting or one at a time")]);
 h+='<h2>One section at a time</h2>'+lList([
   lRowK("extest","L","🎧 Listening test","4 parts · 40 questions · about 30 min, heard once"),
   lRowK("extest","R","📖 Academic Reading test","3 passages · 40 questions · 60 min, no extra transfer time"),
   lRow("mockw","✍️ Writing test","Task 1 and Task 2 · 60 min, marked by Claude"),
   lRow("smock","🗣️ Speaking mock interview","Parts 1, 2 and 3 with an examiner voice and a band estimate")]);
 h+='<h2>More</h2>'+lList([
   lRow("diag","🧪 Diagnostic test","A short test across the skills to find your starting band"),
   lRow("prtest","🔊 Pronunciation check","Read aloud and get a clarity score (a read-aloud proxy, not a real pronunciation band)"),
   lRow("trf","📄 Result summary","Your latest mock result laid out like a score report")]);
 h+='<div class="note">Bands are estimates. Listening and Reading use the published raw-score tables; Writing and Speaking are marked by Claude against the public descriptors. This is not an official IELTS test.</div>';
 app.innerHTML=h;lBind();
}

/* ---- tab mapping: every route now lights Today / Learn / Exam / Me ---- */
var EXV={exam:1,mock:1,mockw:1,smock:1,simrules:1,sim:1,extest:1,diag:1,trf:1,prtest:1};
var _tabOf25=tabOf;
tabOf=function(r){
 if(r){if(EXV[r.v])return "examhub";if(r.v==="examhub")return "examhub";if(r.v==="learn")return "learn";}
 var t=_tabOf25(r);
 return (t==="ielts"||t==="grammar"||t==="words")?"learn":t;
};
/* the Words module highlights its tab directly; send it to Learn */
var _navOn25=navOn;
navOn=function(tab){_navOn25(tab==="words"?"learn":tab);};

try{SRCH_PAGES.push(["Learn","learn"],["Exam","examhub"]);}catch(e){}

window.__ieltsTest=window.__ieltsTest||{};
window.__ieltsTest.x25=function(){
 return {learn:typeof vLearn==="function",examhub:typeof vExamhub==="function",
  tabLearn:tabOf({v:"grammar"})==="learn"&&tabOf({v:"listening"})==="learn",
  tabExam:tabOf({v:"mock"})==="examhub"&&tabOf({v:"extest",k:"L"})==="examhub",
  tabHome:tabOf({v:"home"})==="home",tabMe:tabOf({v:"me"})==="me"};
};
