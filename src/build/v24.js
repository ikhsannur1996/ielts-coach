/* ================= v24: pronunciation assessment (read aloud) ================= */
/* Honest pronunciation scoring inside the artifact: the learner reads sentences
   aloud; the app records them (for playback) and uses on-device speech
   recognition to see which words came through clearly. Words the recogniser
   misses are the ones most likely mispronounced. It gives an intelligibility %,
   an estimated Pronunciation band, the specific sounds to work on, minimal-pair
   drills, and optional targeted tips from Claude. It cannot hear tone or
   connected speech the way a human examiner does, and it says so. */

var SND={
 th:{n:"\u2018th\u2019 sounds",tip:"Put your tongue lightly between your teeth and push air out: think, three, the, with, mother.",pairs:[["think","sink"],["three","tree"],["they","day"],["mouth","mouse"]]},
 v:{n:"\u2018v\u2019 vs \u2018f\u2019",tip:"For v, your top teeth touch your bottom lip and your voice is ON: very, five, have, travel.",pairs:[["vest","best"],["very","ferry"],["van","fan"],["leave","leaf"]]},
 fin:{n:"final consonants & clusters",tip:"Finish the last sounds \u2014 don\u2019t drop them: asked, texts, world, helped, strongest.",pairs:[["bag","back"],["card","car"],["send","sen"],["asked","ask"]]},
 ed:{n:"\u2018-ed\u2019 endings",tip:"-ed is /t/, /d/ or an extra syllable /\u026ad/: worked (workt), played (playd), wanted (WANT-ed).",pairs:[["worked","work"],["wanted","want"],["played","play"],["developed","develop"]]},
 s:{n:"\u2018-s\u2019 endings (plurals / verbs)",tip:"Don\u2019t drop the final s: books, needs, thinks, companies, rivers.",pairs:[["book","books"],["need","needs"],["think","thinks"]]},
 lr:{n:"\u2018l\u2019 and \u2018r\u2019",tip:"l: tongue tip up behind the teeth; r: tongue pulled back, lips a little round: really, world, problem, rural.",pairs:[["light","right"],["glass","grass"],["collect","correct"],["long","wrong"]]},
 st:{n:"word stress",tip:"Stress the strong syllable clearly: de-VE-lop, eco-NO-mic, en-vi-ron-MEN-tal, a-NA-ly-sis.",pairs:[]}
};
var PRTEXT={
 easy:[["I think the three brothers live with their mother.","th"],["My father has five very expensive cameras.","v"],["She asked for help and walked to the old school.","fin"],["They worked hard and finished the project last week.","ed"],["The students need more books and clearer rules.","s"],["Really large problems rarely solve themselves.","lr"]],
 medium:[["Both authors thought the theory was worth another month.","th"],["Travellers often avoid driving through heavy evening traffic.","v"],["The world\u2019s strongest bridges resisted the strongest winds.","fin"],["He developed the product, tested it, and improved the design.","ed"],["Companies that protect rivers attract tourists and investors.","s"],["The librarian carefully recalled the rural railway reports.","lr"]],
 hard:[["Although the government developed the method, the results were thoroughly disappointing.","mix"],["Vulnerable villages everywhere have survived several severe floods.","mix"],["The researchers\u2019 twelfth attempt finally clarified the controversial findings.","mix"],["Thousands of frustrated travellers demanded immediate refunds.","mix"],["Technological developments threaten traditional agricultural practices.","mix"],["The authorities reluctantly acknowledged the growing environmental threats.","mix"]]
};
var PRLVL={easy:"Level 1 · short sentences",medium:"Level 2 · exam sentences",hard:"Level 3 · hard, mixed sounds"};

function sndTags(w){w=String(w||"").toLowerCase();var t=[];
 if(/th/.test(w))t.push("th");
 if(/v/.test(w))t.push("v");
 if(/[a-z]ed$/.test(w)&&w.length>3)t.push("ed");
 else if(/[bcdfgklmnprstvz]s$/.test(w)&&w.length>3)t.push("s");
 if(/[bcdfgklmnpstxz]{2,}$/.test(w))t.push("fin");
 if(/[bcdfgptkv]r|r[bcdfgptkmnl]|[bcdfgptk]l|l[bcdfgptkmd]/.test(w))t.push("lr");
 if(w.replace(/[^a-z]/g,"").length>=9&&t.indexOf("st")<0)t.push("st");
 return t.filter(function(x,i,a){return a.indexOf(x)===i;});}
function prNorm(s){return String(s||"").toLowerCase().replace(/[\u2019']/g,"").replace(/[^a-z ]/g," ").replace(/\s+/g," ").trim();}
function prWords(s){return prNorm(s).split(" ").filter(function(w){return w;});}
function prCompare(want,got){var g=got.slice(),miss=[],hit=0;want.forEach(function(w){var k=g.indexOf(w);if(k>=0){hit++;g.splice(k,1);}else miss.push(w);});return {hit:hit,miss:miss,pc:want.length?Math.round(hit/want.length*100):0};}
function pronBand(pc){return pc>=93?7.5:pc>=86?7:pc>=78?6.5:pc>=68?6:pc>=56?5.5:pc>=43?5:4.5;}
function prMs(s){return Math.max(4500,s.split(/\s+/).length*560+3000);}

var PT=null;
function prStopAll(){try{if(PT&&PT.sr){PT.sr.stop();PT.sr=null;}}catch(e){}try{if(PT&&PT.to){clearTimeout(PT.to);PT.to=null;}}catch(e){}try{recStop();}catch(e){}}

function vPronTest(){
 if(!PT){
  var h=backBtn("Pronunciation")+'<h1>\ud83c\udf99\ufe0f Pronunciation check</h1><div class="muted">Read a few sentences aloud. The app records you and listens with speech recognition, then estimates how clear your pronunciation is and which sounds to work on.</div>';
  h+='<div class="card"><b>How it works</b><ol><li>Tap <b>\u25b6 Hear it</b> to listen to the sentence.</li><li>Tap <b>\ud83c\udf99 Record</b>, read it aloud clearly, then tap <b>\u25a0 Stop</b>.</li><li>You get a score for that sentence and can play yourself back.</li></ol><div class="muted" style="font-size:13px">Use a quiet room. The app checks the words that come through clearly; it cannot judge tone and connected speech the way a human examiner does, so the band is an estimate and tops out around 7.5.</div></div>';
  if(!SRC)h+='<div class="note">This browser can\u2019t auto-score speech, so you\u2019ll rate each sentence yourself. For auto-scoring, open the app in Chrome on Android or a laptop.</div>';
  var tests=S.pronTests||[];
  if(tests.length){var last=tests[tests.length-1];h+='<div class="card"><div class="between"><b>Your last check</b><span class="tag">'+fb(last.band)+'</span></div><div class="muted">'+last.pc+'% of words clear \u00b7 '+esc(last.date)+(tests.length>1?' \u00b7 '+tests.length+' checks done':'')+'</div></div>';}
  h+='<div class="muted" style="margin-top:6px">Choose a level</div><div class="row">'+Object.keys(PRTEXT).map(function(k){return '<button class="btn'+(k==="easy"?'':' sec')+'" data-prl="'+k+'" style="text-align:left">'+PRLVL[k].replace(" \u00b7 "," \u2014 ")+'</button>';}).join("")+'</div>';
  app.innerHTML=h;on("back",function(){go({v:"pron"});});
  onAll("[data-prl]",function(e){var k=e.getAttribute("data-prl");PT={lvl:k,items:PRTEXT[k].slice(),i:0,res:[],st:"idle",auto:!!SRC};render();});
  return;
 }
 if(PT.i>=PT.items.length)return vPronResult();
 var it=PT.items[PT.i],sent=it[0],r=PT.res[PT.i];
 var h='<div class="exbar"><button class="back" id="prLeave">\u2039 Leave</button><b class="exttl">Pronunciation check</b><span class="tag">'+(PT.i+1)+'/'+PT.items.length+'</span></div>';
 h+='<div class="progress" style="margin:4px 0 10px"><div style="width:'+Math.round(PT.i/PT.items.length*100)+'%"></div></div>';
 h+='<div class="card"><div class="muted">Read this aloud</div><div style="font-size:22px;font-weight:600;margin:8px 0;line-height:1.4">'+esc(sent)+'</div><div class="row" style="justify-content:center"><button class="btn sec" id="prPlay" style="width:auto">\u25b6 Hear it</button>'+(PT.st==="rec"?'<button class="btn" id="prStop" style="width:auto">\u25a0 Stop</button>':'<button class="btn" id="prRec" style="width:auto">\ud83c\udf99 Record</button>')+'</div>';
 h+='<div id="prStat" class="muted" style="text-align:center;margin-top:8px;min-height:20px">'+(PT.st==="rec"?"Listening\u2026 read the sentence now.":"")+'</div>';
 if(r){
  h+='<div class="card" style="background:var(--bg)"><div class="between"><b class="'+(r.pc>=80?"okc":r.pc>=55?"":"badc")+'">'+r.pc+'% of words clear</b>'+(r.auto?'':'<span class="muted">self-rated</span>')+'</div>';
  if(r.url)h+='<audio controls src="'+r.url+'" style="width:100%;margin-top:6px"></audio>';
  if(r.auto&&r.got!=null)h+='<div class="muted" style="font-size:13px;margin-top:4px">Heard: \u201c'+esc(r.gotTxt||"(nothing)")+'\u201d</div>';
  if(r.miss&&r.miss.length)h+='<div class="muted" style="font-size:13px;margin-top:4px">Work on: '+r.miss.slice(0,8).map(function(w){return '<b>'+esc(w)+'</b>';}).join(", ")+'</div>';
  h+='</div>';
 }
 if(!PT.auto&&PT.st!=="rec"&&!r)h+='<div class="card"><div class="muted">No auto-scoring here. Read it aloud, then rate yourself:</div><div class="row">'+[["Clear",95],["A few words hard",70],["Many words hard",45]].map(function(x){return '<button class="btn sec" data-prself="'+x[1]+'">'+x[0]+'</button>';}).join("")+'</div></div>';
 h+='</div>';
 h+='<div class="row">'+(r||!PT.auto?(PT.i<PT.items.length-1?'<button class="btn" id="prNext">Next sentence \u203a</button>':'<button class="btn" id="prFin">See my result \u2713</button>'):'')+(r?'<button class="btn ghost" id="prRetry">Try again</button>':'')+'</div>';
 app.innerHTML=h;
 on("prLeave",function(){prStopAll();if(confirm("Leave the pronunciation check?")){PT=null;go({v:"pron"});}});
 on("prPlay",function(){speak(sent,0.95);});
 on("prRec",prRecStart);
 on("prStop",prRecStop);
 on("prRetry",function(){PT.res[PT.i]=null;PT.st="idle";render();});
 on("prNext",function(){PT.i++;PT.st="idle";render();});
 on("prFin",function(){PT.i=PT.items.length;render();});
 onAll("[data-prself]",function(e){var pc=+e.getAttribute("data-prself");PT.res[PT.i]={pc:pc,auto:false,want:prWords(sent),miss:pc<80?prWords(sent).filter(function(w){return w.length>3;}).slice(0,4):[]};render();});
}
function prRecStart(){var it=PT.items[PT.i],sent=it[0];PT.st="rec";
 var started=false,begin=function(){if(started)return;started=true;PT.sr=SRC?srStart():null;PT.to=setTimeout(prRecStop,prMs(sent));};
 recStart().then(begin,begin);
 render();
}
function prRecStop(){if(!PT||PT.st!=="rec")return;var it=PT.items[PT.i],sent=it[0];if(PT.to){clearTimeout(PT.to);PT.to=null;}
 var sr=PT.sr;PT.sr=null;var st=document.getElementById("prStat");if(st)st.textContent="Scoring\u2026";
 recStop().then(function(url){
  setTimeout(function(){
   var got=sr?prWords(sr.txt):[],want=prWords(sent),c=prCompare(want,got);
   if(sr)try{sr.stop();}catch(e){}
   var auto=!!sr&&(got.length>0||!!sr.txt);
   // nothing heard at all: let them retry instead of scoring 0
   if(sr&&!auto){PT.st="idle";var s2=document.getElementById("prStat");if(s2)s2.textContent="I didn\u2019t catch anything \u2014 check the mic and try again a bit louder.";PT.res[PT.i]=null;PT.lastUrl=url;render();var s3=document.getElementById("prStat");if(s3)s3.textContent="I didn\u2019t catch anything \u2014 try again, a bit louder.";return;}
   if(auto)pronLog(want,got);
   PT.res[PT.i]={pc:auto?c.pc:0,auto:auto,want:want,got:got,gotTxt:sr?sr.txt.trim():"",miss:auto?c.miss:[],url:url,focus:it[1]};
   PT.st="done";save();render();
  },sr?650:50);
 });
}
function vPronResult(){
 var res=PT.res.filter(Boolean),auto=res.filter(function(r){return r.auto;});
 var tw=0,th=0;auto.forEach(function(r){tw+=r.want.length;th+=(r.want.length-r.miss.length);});
 var pc=auto.length?Math.round(th/tw*100):Math.round(res.reduce(function(a,r){return a+r.pc;},0)/(res.length||1));
 var band=pronBand(pc),allAuto=auto.length===res.length&&res.length>0;
 // group missed words by sound
 var groups={};res.forEach(function(r){(r.miss||[]).forEach(function(w){var tags=r.focus&&r.focus!=="mix"?[r.focus]:sndTags(w);if(!tags.length)tags=["fin"];tags.forEach(function(tg){(groups[tg]=groups[tg]||{}).__=1;(groups[tg][w]=(groups[tg][w]||0)+1);});});});
 var order=Object.keys(groups).map(function(k){var ws=Object.keys(groups[k]).filter(function(x){return x!=="__";});return {k:k,words:ws,n:ws.length};}).filter(function(x){return x.n;}).sort(function(a,b){return b.n-a.n;});
 S.pronTests=S.pronTests||[];S.pronTests.push({date:today(),pc:pc,band:band,n:res.length,lvl:PT.lvl});if(S.pronTests.length>40)S.pronTests=S.pronTests.slice(-40);
 var st=skStat("S");logAct("Speaking","Pronunciation check",null,null);addXP(15);save();
 var h=backBtn("Pronunciation")+'<h1>\ud83c\udf99\ufe0f Your pronunciation</h1>';
 h+='<div class="card" style="text-align:center"><div class="muted">Estimated Pronunciation band</div><div style="font-size:40px;font-weight:700">'+fb(band)+'</div><div class="muted">'+pc+'% of your words came through clearly \u00b7 CEFR '+cefrOf(band)+'</div><div class="muted" style="font-size:13px;margin-top:6px">'+(allAuto?'Estimated from speech recognition. A human examiner also marks rhythm, intonation and connected speech, which can lift a clear speaker to band 8\u20139.':'Partly self-rated, so treat this as a rough guide.')+'</div></div>';
 if(order.length){
  h+='<h2>Sounds to work on</h2>';
  order.slice(0,4).forEach(function(g){var sd=SND[g.k]||{n:g.k,tip:"",pairs:[]};
   h+='<div class="card"><b>'+esc(sd.n)+'</b><div class="muted" style="font-size:13px;margin:4px 0">'+esc(sd.tip)+'</div>';
   h+='<div class="muted" style="font-size:13px">Your words: '+g.words.slice(0,8).map(function(w){return '<button class="say" data-prsay="'+esc(w)+'">\ud83d\udd0a '+esc(w)+'</button>';}).join(" ")+'</div>';
   if(sd.pairs&&sd.pairs.length)h+='<div class="muted" style="font-size:13px;margin-top:6px">Minimal pairs: '+sd.pairs.map(function(p){return '<button class="say" data-prsay="'+esc(p[0])+'">'+esc(p[0])+'</button>/<button class="say" data-prsay="'+esc(p[1])+'">'+esc(p[1])+'</button>';}).join(" \u00b7 ")+'</div>';
   h+='</div>';});
 } else h+='<div class="card"><b class="okc">Clear all round \ud83d\udc4f</b><div class="muted">The recogniser understood almost every word. Try a harder level or a full mock interview.</div></div>';
 if(sample&&order.length)h+='<button class="btn" id="prAI">\u2728 Get targeted tips from Claude</button><div id="prAIOut"></div>';
 h+='<h2>Your sentences</h2><div class="card"><ul class="list">'+res.map(function(r,i){return '<li><div class="between"><span>'+esc(PT.items[i][0].slice(0,46))+'\u2026</span><b class="'+(r.pc>=80?"okc":r.pc>=55?"":"badc")+'">'+r.pc+'%</b></div>'+(r.url?'<audio controls src="'+r.url+'" style="width:100%;margin-top:4px"></audio>':'')+'</li>';}).join("")+'</ul></div>';
 h+='<div class="row"><button class="btn" id="prAgain">Try another level</button><button class="btn sec" id="prRep">\ud83d\udd0a Pronunciation report</button></div>';
 h+='<div class="note">A practice estimate from this app, not an official score. The real test marks pronunciation live, face to face.</div>';
 app.innerHTML=h;on("back",function(){PT=null;go({v:"pron"});});
 onAll("[data-prsay]",function(b){speak(b.getAttribute("data-prsay"),0.8);});
 on("prAgain",function(){PT=null;go({v:"prtest"});});
 on("prRep",function(){PT=null;go({v:"pronrep"});});
 if(sample&&order.length)on("prAI",function(){var out=document.getElementById("prAIOut");out.innerHTML=loading("Claude is preparing pronunciation tips\u2026");
  var sounds=order.slice(0,4).map(function(g){return (SND[g.k]||{n:g.k}).n+": "+g.words.slice(0,6).join(", ");}).join("\n");
  sample.json("You are a friendly IELTS pronunciation coach for an Indonesian learner (target band "+fb(S.target||7)+"). Based on speech-recognition results, these sounds and words were unclear:\n"+sounds+"\n\nFor each sound give: a one-line reason Indonesian speakers find it hard, exactly how to move the mouth/tongue, and one short practice sentence using several of the words. Keep it simple and encouraging. Return JSON only: {\"sounds\":[{\"sound\":string,\"why\":string,\"how\":string,\"practice\":string}],\"tips\":[string]}",{modelTier:"default"}).then(function(r){
   var hh="";(r.sounds||[]).forEach(function(s){hh+='<div class="card"><b>'+esc(s.sound)+'</b><div class="muted" style="font-size:13px;margin:4px 0">'+esc(s.why||"")+'</div><div style="font-size:14px">'+esc(s.how||"")+'</div>'+(s.practice?'<div class="shs" style="margin-top:6px">'+esc(s.practice)+'</div><button class="say" data-prsay2="'+esc(s.practice)+'">\ud83d\udd0a Hear it</button>':'')+'</div>';});
   if(r.tips&&r.tips.length)hh+='<div class="card"><b>Tips</b><ul>'+r.tips.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></div>';
   out.innerHTML=hh;out.querySelectorAll("[data-prsay2]").forEach(function(b){b.onclick=function(){speak(b.getAttribute("data-prsay2"),0.85);};});
  },function(){out.innerHTML='<div class="note">Could not get tips right now. Try again.</div>';});
 });
}
var _tabOf24=tabOf;tabOf=function(r){return r&&r.v==="prtest"?"speaking":_tabOf24(r);};
try{HUBGO.sPronTest=HUB2GO.sPronTest=function(){go({v:"prtest"});};}catch(e){}
try{SRCH_PAGES.push(["Pronunciation check (read aloud)","prtest"]);}catch(e){}

/* ---- entry points ---- */
var _vPron24=vPron;vPron=function(){_vPron24();if(route.v!=="pron")return;try{
 var c=document.createElement("div");c.className="card";c.style.borderLeft="3px solid var(--accent)";
 c.innerHTML='<div class="between"><div><b>\ud83c\udf99\ufe0f Pronunciation check</b><div class="muted" style="font-size:13px">Read sentences aloud and get an estimated Pronunciation band and the sounds to fix.</div></div><button class="btn small" id="prGo" style="width:auto;flex:0 0 auto">Start</button></div>';
 var h1=app.querySelector("h1");if(h1&&h1.nextSibling)h1.parentNode.insertBefore(c,h1.nextSibling.nextSibling||null);else app.appendChild(c);
 var g=document.getElementById("prGo");if(g)g.onclick=function(){go({v:"prtest"});};
}catch(e){}};
var _vPronRep24=vPronRep;vPronRep=function(){_vPronRep24();if(route.v!=="pronrep")return;try{
 var b=document.createElement("button");b.className="btn";b.id="prGo2";b.textContent="\ud83c\udf99\ufe0f Take the pronunciation check";
 var first=app.querySelector(".note,.card");if(first)first.parentNode.insertBefore(b,first.nextSibling);else app.appendChild(b);
 b.onclick=function(){go({v:"prtest"});};
}catch(e){}};
var _vSpeaking24=vSpeaking;vSpeaking=function(){_vSpeaking24();if(route.v!=="speaking")return;try{
 var items=app.querySelectorAll('[data-hub="sPron"]');var li=items[items.length-1];if(!li)return;
 var nw=document.createElement("li");nw.className="tap";nw.setAttribute("data-hub","sPronTest");
 nw.innerHTML='<div class="between"><div><b>\ud83c\udf99\ufe0f Pronunciation check</b><div class="muted">Read aloud and get an estimated Pronunciation band</div></div><span>\u203a</span></div>';
 li.parentNode.insertBefore(nw,li.nextSibling);bindHub();
}catch(e){}};
var _vSMockReview24=typeof vSMockReview!=="undefined"?vSMockReview:null;
if(_vSMockReview24)vSMockReview=function(){_vSMockReview24.apply(this,arguments);if(route.v!=="smock")return;try{
 var c=document.createElement("div");c.className="card";c.style.borderLeft="3px solid var(--accent)";
 c.innerHTML='<b>\ud83c\udf99\ufe0f Pronunciation isn\u2019t marked here</b><div class="muted" style="font-size:13px;margin:4px 0">This review scores your words and grammar from the text, not how you sound. Pronunciation is 25% of your Speaking band, so check it separately.</div><button class="btn sec small" id="prGo3" style="width:auto">Take the pronunciation check</button>';
 var h1=app.querySelector("h1");if(h1)h1.parentNode.insertBefore(c,h1.nextSibling);else app.appendChild(c);
 var g=document.getElementById("prGo3");if(g)g.onclick=function(){go({v:"prtest"});};
}catch(e){}};

try{window.__ieltsTest.x24={go:function(r){go(r);},S:function(){return S;},PT:function(){return PT;},band:pronBand,cmp:prCompare,tags:sndTags,setPT:function(p){PT=p;}};}catch(e){}
