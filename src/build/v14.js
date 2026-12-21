/* ---------- v14: coach tools ---------- */
var V14R={examiner:1,countdown:1,qtypes:1,mwords:1,welcome:1,mreport:1,remind:1,audio:1};
var _tabOf14=tabOf;tabOf=function(r){return r&&V14R[r.v]?"ielts":_tabOf14(r);};
function v14Back(){return backBtn("IELTS");}
function v14BindBack(){on("back",function(){stopSpeak();go({v:"ielts"});});}
function ym(d){return String(d||"").slice(0,7);}
function sjson(prompt,tier){return sample.json(prompt,{modelTier:tier||"default"});}
function errNote(e){return '<div class="note">'+(e&&e.code==="rate_limited"?"Claude is busy. Try again in a minute.":"This is not available right now. Try again later.")+'</div>';}

/* ===== 1. Listening accents and audio speed ===== */
var ACC_L={mix:"Mixed",GB:"🇬🇧 UK",AU:"🇦🇺 Australia",US:"🇺🇸 US",CA:"🇨🇦 Canada"};
function accPref(){return ACC_L[S.acc]?S.acc:"mix";}
function accSpd(){var s=+S.aspd;return s>=0.75&&s<=1.5?s:1;}
function accHas(c){return voices().some(function(v){return new RegExp("en[-_]"+c,"i").test(v.lang);});}
var _voices14=voices;voices=function(){var v=_voices14(),p=accPref();if(!v.length)return v;
 var code=p;if(p==="mix"){var ks=["GB","AU","US","CA"].filter(function(c){return v.some(function(x){return new RegExp("en[-_]"+c,"i").test(x.lang);});});if(!ks.length)return v;code=ks[(voices.n=(voices.n||0)+1)%ks.length];}
 var re=new RegExp("en[-_]"+code,"i");return v.filter(function(x){return re.test(x.lang);}).concat(v.filter(function(x){return !re.test(x.lang);}));};
var _utter14=utter;utter=function(text,rate,voice,pitch){var u=_utter14(text,(rate||0.95)*accSpd(),voice,pitch);return u;};
var _playFile14=playFile;playFile=function(t,rate,onDone){return _playFile14(t,(rate||1)*accSpd(),onDone);};
function accCard(){var p=accPref(),s=accSpd();
 return '<div class="card" id="accCard"><b>🌍 Accent and speed</b><div class="muted" style="font-size:13px">The real test uses UK, Australian, North American and other accents. Practise with all of them, then train at a faster speed so the test feels easy.</div><div class="pills" style="margin-top:8px">'+Object.keys(ACC_L).map(function(k){var miss=k!=="mix"&&TTS&&voices().length&&!accHas(k);return '<button class="pill'+(p===k?' on':'')+'" data-acc="'+k+'"'+(miss?' title="No voice for this accent on this device"':'')+'>'+ACC_L[k]+(miss?' ✕':'')+'</button>';}).join("")+'</div><div class="pills">'+[0.9,1,1.1,1.25].map(function(x){return '<button class="pill'+(s===x?' on':'')+'" data-aspd="'+x+'">'+x+'x</button>';}).join("")+'<button class="pill" id="accTry">🔊 Try</button></div><div class="muted" style="font-size:12px">Accents depend on the voices on your device. ✕ means this device has no voice for it. Recorded audio keeps its own accent; speed works for all audio.</div></div>';}
function accBind(){onAll("[data-acc]",function(e){S.acc=e.getAttribute("data-acc");save();accRe();});onAll("[data-aspd]",function(e){S.aspd=+e.getAttribute("data-aspd");save();accRe();});
 on("accTry",function(){speak("Good morning. Could you tell me your full name and the date you would like to book, please?",0.95);});}
function accRe(){var o=document.getElementById("accCard");if(!o)return;var d=document.createElement("div");d.innerHTML=accCard();o.parentNode.replaceChild(d.firstChild,o);accBind();}
var _vListening14=vListening;vListening=function(){_vListening14();if(route.v!=="listening")return;try{var h2=app.querySelectorAll("h2"),ref=h2.length?h2[h2.length-1]:null,d=document.createElement("div");d.innerHTML=accCard();if(ref)app.insertBefore(d.firstChild,ref);else app.appendChild(d.firstChild);accBind();}catch(e){}};
function vAudio(){app.innerHTML=v14Back()+'<h1>🌍 Accent and speed</h1>'+accCard();v14BindBack();accBind();}
try{if(TTS&&speechSynthesis.addEventListener)speechSynthesis.addEventListener("voiceschanged",function(){accRe();});}catch(e){}

/* ===== 2. Writing: mistakes marked in the essay, and the same essay one band higher ===== */
var WUP={n:0,r:{}};
var _markTask14=markTask;markTask=function(task,q,a,chart){return _markTask14(task,q,a,chart).then(function(r){r.text=a;r.task=task;r.q=q;return r;});};
function wupMark(text,fixes){var segs=[{t:text,f:-1}];
 (fixes||[]).forEach(function(f,fi){var w=String(f.wrong||"").trim();if(w.length<2)return;
  for(var i=0;i<segs.length;i++){var s=segs[i];if(s.f>=0)continue;var j=s.t.indexOf(w);if(j<0)j=s.t.toLowerCase().indexOf(w.toLowerCase());if(j<0)continue;
   segs.splice(i,1,{t:s.t.slice(0,j),f:-1},{t:s.t.slice(j,j+w.length),f:fi},{t:s.t.slice(j+w.length),f:-1});break;}});
 return segs.map(function(s){return s.f<0?esc(s.t):'<mark class="wmk" title="'+esc(fixes[s.f].right||"")+'">'+esc(s.t)+'<sup>'+(s.f+1)+'</sup></mark>';}).join("");}
var _markHTML14=markHTML;markHTML=function(r,t2){var h=_markHTML14(r,t2);try{if(!r||!r.text)return h;
 var id=r._wid||(r._wid="w"+(++WUP.n));WUP.r[id]=r;var up=Math.min(9,Math.floor(r.band)+1),fx=r.fixes||[];
 h+='<div class="card"><b>📝 Your answer, marked</b><div class="muted" style="font-size:13px">Numbers match the corrections above. Tap a highlight to see the fix.</div><div class="wmtext">'+wupMark(r.text,fx)+'</div>'+(fx.length?'<ol class="wmlist">'+fx.map(function(f){return '<li><s>'+esc(f.wrong)+'</s> → <b>'+esc(f.right)+'</b></li>';}).join("")+'</ol>':'')+'</div>';
 h+='<div class="card" id="wup_'+id+'"><b>⬆️ The same answer at band '+up+'</b><div class="muted" style="font-size:13px">Your ideas, rewritten one band higher, with every change explained. Compare it line by line with yours.</div>'+(r.up?wupHTML(r.up):(sample?'<button class="btn sec" data-wup="'+id+'">Show my answer at band '+up+'</button>':'<div class="note">Needs Claude.</div>'))+'</div>';
}catch(e){}return h;};
function wupHTML(u){return '<div class="wmtext" style="margin-top:8px">'+esc(u.text||"")+'</div>'+(u.changes&&u.changes.length?'<div class="tbl" style="margin-top:8px"><table><tr><th>Yours</th><th>Band up</th><th>Why it scores higher</th></tr>'+u.changes.map(function(c){return '<tr><td>'+esc(c.from)+'</td><td><b>'+esc(c.to)+'</b></td><td>'+esc(c.why)+'</td></tr>';}).join("")+'</table></div>':'');}
var _bindMark14=bindMark;bindMark=function(){_bindMark14();onAll("[data-wup]",function(e){var id=e.getAttribute("data-wup"),r=WUP.r[id];if(!r)return;var box=document.getElementById("wup_"+id),up=Math.min(9,Math.floor(r.band)+1);
 var slot=document.createElement("div");slot.innerHTML=loading("Claude is rewriting your answer at band "+up+"…");e.parentNode.replaceChild(slot,e);
 sjson("You are an IELTS Academic Writing examiner and teacher. Rewrite the learner's "+r.task+" answer below so it would score band "+up+" (it now scores about "+fb(r.band)+"). Keep the learner's own ideas, structure and position; only improve what the band "+up+" descriptors need (task response, cohesion, vocabulary, grammar). Then list 6 to 10 of the most useful changes, quoting a short part of the original and the new version, with a one-sentence reason in simple English.\nQuestion: "+r.q+"\nAnswer:\n"+String(r.text).slice(0,5000)+"\nReturn JSON only: {\"text\":string,\"changes\":[{\"from\":string,\"to\":string,\"why\":string}]}").then(function(u){r.up={text:String(u.text||""),changes:(u.changes||[]).slice(0,12)};slot.innerHTML=wupHTML(r.up);}).catch(function(er){slot.innerHTML=errNote(er)+'<div class="muted">Tap Submit again later to retry.</div>';});});};

/* ===== 3. Live examiner (Speaking) ===== */
var LX=null;
var LX_P1=["Let's talk about where you live. Do you live in a house or an apartment?","Let's talk about your work or studies. Do you work, or are you a student?","Let's talk about free time. What do you usually do at the weekend?","Let's talk about your hometown. Where is your hometown, and what is it like?"];
function lxNew(){LX={st:"intro",turns:[],cur:null,busy:false,t0:0,fb:null};}
function lxPart(){var n=LX.turns.length;return n<5?"Part 1":n<6?"Part 2":"Part 3";}
function lxTr(){return LX.turns.map(function(t){return "["+t.part+"] Examiner: "+t.q+(t.card?" (cue card: "+t.card.topic+"; "+(t.card.points||[]).join("; ")+")":"")+"\nCandidate: "+(t.a||"(no answer)");}).join("\n");}
function lxAsk(){LX.busy=true;render();var n=LX.turns.length,part=n<5?"Part 1":n<6?"Part 2":"Part 3";
 if(n===0){var q=LX_P1[Math.floor(Math.random()*LX_P1.length)];return lxShow({q:"Good morning. My name is Sarah, and I am your examiner. "+q,part:"Part 1"});}
 var need=part==="Part 1"?"Ask the next Part 1 question. If the candidate's last answer was short or interesting, ask a natural follow-up about it (Why? / Can you give an example?); otherwise move to a new familiar topic. One short question only."
  :part==="Part 2"?"Now start Part 2. Say one short sentence that introduces Part 2, then give a cue card on a topic connected to something the candidate mentioned. Put the instruction in q (e.g. 'Now I'm going to give you a topic. You have one minute to prepare, then talk for one to two minutes.') and the card in card."
  :"Ask a Part 3 discussion question linked to the Part 2 topic. Make it more abstract (society, comparison, future, causes). If the last answer was short or vague, ask a follow-up that pushes for a reason or example. One question only.";
 sjson("You are a friendly, professional IELTS Speaking examiner running a live interview.\nSo far:\n"+lxTr()+"\n\n"+need+"\nReturn JSON only: {\"q\":string"+(part==="Part 2"?",\"card\":{\"topic\":string (starts with Describe),\"points\":[3 or 4 'You should say' points],\"end\":string (and explain …)}":"")+"}","quick").then(function(r){if(!LX)return;var c=r.card&&r.card.topic?{topic:String(r.card.topic),points:(r.card.points||[]).map(String).slice(0,4),end:String(r.card.end||"")}:null;lxShow({q:String(r.q||"Could you tell me more about that?"),part:part,card:part==="Part 2"?c||{topic:"Describe a place you enjoy visiting.",points:["where it is","how often you go there","what you do there"],end:"and explain why you enjoy it."}:null});})
 .catch(function(e){if(!LX)return;LX.busy=false;LX.err=e;render();});}
function lxShow(t){LX.busy=false;LX.err=null;LX.cur={q:t.q,part:t.part,card:t.card||null,a:""};LX.st=t.card?"prep":"run";LX.t0=Date.now();render();window.scrollTo(0,0);
 var say=t.q+(t.card?" "+t.card.topic+" You should say: "+t.card.points.join(", ")+", "+t.card.end:"");if(TTS){stopSpeak();try{speechSynthesis.speak(utter(say,0.95,voices()[0]));}catch(e){}}}
function lxClock(){clearInterval(lxClock.t);lxClock.t=setInterval(function(){var el=document.getElementById("lxClk");if(!el||!LX){clearInterval(lxClock.t);return;}var lim=LX.st==="prep"?60:LX.cur&&LX.cur.part==="Part 2"?120:LX.cur&&LX.cur.part==="Part 3"?60:30,s=Math.floor((Date.now()-LX.t0)/1000),left=lim-s;
 el.textContent=(LX.st==="prep"?"Preparation ":"Speaking ")+(left>=0?Math.floor(left/60)+":"+("0"+left%60).slice(-2):"+"+(-left)+"s");el.style.color=left<0?"var(--bad)":"";if(LX.st==="prep"&&left<=0){LX.st="run";LX.t0=Date.now();render();}},500);}
function vExaminer(){
 if(!LX)lxNew();
 if(!sample){app.innerHTML=v14Back()+'<h1>🎙️ Live examiner</h1><div class="note">The live examiner needs Claude. Open the app from claude.ai.</div>';v14BindBack();return;}
 if(LX.st==="intro"){
  app.innerHTML=v14Back()+'<h1>🎙️ Live examiner</h1><div class="muted">A real-feeling Speaking test. The examiner listens to what you say and asks follow-up questions about it, like in the real exam.</div><div class="card"><ul><li><b>Part 1:</b> 5 questions about you, with follow-ups.</li><li><b>Part 2:</b> a cue card linked to what you said. 1 minute to prepare, up to 2 minutes to talk.</li><li><b>Part 3:</b> 4 discussion questions that push for reasons and examples.</li></ul><div class="muted">Tap <b>🎙️ Speak</b> under the answer box (or type), then tap <b>Send</b>. At the end you get a band for each criterion and better versions of your answers.</div></div><button class="btn" id="lxGo">Start the interview</button>';
  v14BindBack();on("lxGo",function(){lxAsk();});return;}
 if(LX.st==="review")return lxReview();
 if(LX.busy){app.innerHTML=lxBar()+loading("The examiner is listening…");on("lxLeave",lxLeave);return;}
 if(LX.err){app.innerHTML=lxBar()+errNote(LX.err)+'<button class="btn" id="lxRetry">Try again</button>';on("lxLeave",lxLeave);on("lxRetry",function(){lxAsk();});return;}
 var c=LX.cur,n=LX.turns.length;
 var h=lxBar()+'<div class="card"><div class="between"><div class="muted">🧑‍🏫 Examiner</div><span class="tag">'+c.part+'</span></div><p style="font-size:17px;font-weight:600;margin:6px 0">'+esc(c.q)+'</p><button class="btn ghost small" id="lxRep">🔊 Repeat</button></div>';
 if(c.card)h+='<div class="card hero"><b>'+esc(c.card.topic)+'</b><div class="muted">You should say:</div><ul>'+c.card.points.map(function(p){return '<li>'+esc(p)+'</li>';}).join("")+'</ul><div>'+esc(c.card.end)+'</div></div>';
 h+='<div class="card"><div id="lxClk" style="font-weight:700;font-variant-numeric:tabular-nums;text-align:right"></div>';
 if(LX.st==="prep")h+='<textarea id="lxNotes" style="min-height:70px" placeholder="Notes: 5 or 6 keywords">'+esc(LX.notes||"")+'</textarea><button class="btn" id="lxTalk">I\'m ready: start talking</button>';
 else h+='<textarea id="lxA" style="min-height:120px" placeholder="🎙️ Tap Speak and answer, or type your answer">'+esc(c.a)+'</textarea><div class="muted" id="lxW" style="font-size:13px"></div><button class="btn" id="lxSend">'+(n>=9?'Send and finish':'Send')+'</button>';
 h+='</div>';
 app.innerHTML=h;on("lxLeave",lxLeave);lxClock();
 on("lxRep",function(){speak(c.q+(c.card?" "+c.card.topic:""),0.95);});
 var nt=document.getElementById("lxNotes");if(nt)nt.oninput=function(){LX.notes=nt.value;};
 on("lxTalk",function(){LX.st="run";LX.t0=Date.now();render();});
 var ta=document.getElementById("lxA");if(ta){var wc=function(){c.a=ta.value;var w=wordCount(ta.value);document.getElementById("lxW").textContent=w+" words"+(c.part==="Part 2"&&w<120?" · aim for 180 to 250 in Part 2":c.part!=="Part 2"&&w<25?" · add a reason or example":"");};ta.oninput=wc;wc();}
 on("lxSend",function(){if(wordCount(c.a)<2){toast("Say or type your answer first.");return;}try{if(MIC.on&&MIC.d)MIC.d.stop();}catch(e){}stopSpeak();
  LX.turns.push({q:c.q,part:c.part,card:c.card,a:c.a.trim(),sec:Math.round((Date.now()-LX.t0)/1000)});LX.cur=null;
  if(LX.turns.length>=10){LX.st="review";render();window.scrollTo(0,0);}else lxAsk();});
}
function lxBar(){var n=LX.turns.length;return '<div class="exbar"><button class="back" id="lxLeave">‹ Leave</button><b class="exttl">Live examiner</b><span class="tag">'+(n+1>10?10:n+1)+'/10</span></div><div class="progress"><div style="width:'+Math.round(n/10*100)+'%"></div></div>';}
function lxLeave(){if(LX&&LX.turns.length&&LX.st!=="review"&&!confirm("Leave the interview? Your answers will be lost."))return;stopSpeak();clearInterval(lxClock.t);LX=null;go({v:"ielts"});}
var _micT14=micTargets;micTargets=function(){var s=_micT14();return route&&route.v==="examiner"?(s?s+",":"")+"#lxA":s;};
function lxReview(){
 var h='<h1>🎙️ Your interview</h1>';
 if(LX.fb){var r=LX.fb,b=[r.fc,r.lr,r.gra,r.pr];
  h+='<div class="card hero"><div class="between"><b>Estimated Speaking band</b><span class="tag" style="font-size:18px">'+fb(r.band)+'</span></div><ul class="list">'+[["Fluency and Coherence","fc"],["Lexical Resource","lr"],["Grammatical Range and Accuracy","gra"],["Pronunciation (estimate)","pr"]].map(function(x){return '<li><div class="between"><b>'+x[0]+'</b><span class="tag">'+fb(r[x[1]])+'</span></div><div class="muted">'+esc(r.why&&r.why[x[1]]||"")+'</div></li>';}).join("")+'</ul><div class="muted" style="font-size:12px">Pronunciation is estimated from the transcript only (word choice that suggests mispronounced words, broken phrases). A real examiner hears you.</div></div>';
  if(r.strengths&&r.strengths.length)h+='<div class="card"><b>✅ Strengths</b><ul>'+r.strengths.map(function(s){return '<li>'+esc(s)+'</li>';}).join("")+'</ul></div>';
  if(r.fixes&&r.fixes.length)h+='<div class="card"><b>🔧 Corrections</b>'+r.fixes.map(function(f){return '<div style="margin:8px 0"><div style="color:var(--bad)"><s>'+esc(f.wrong)+'</s></div><div style="color:var(--ok)">'+esc(f.right)+'</div><div class="muted">'+esc(f.why)+'</div></div>';}).join("")+'</div>';
  if(r.better&&r.better.length)h+='<h2>⬆️ Your answers, one band higher</h2>'+r.better.map(function(x){var t=LX.turns[x.i]||{};return '<div class="card"><div class="muted">'+esc(t.part||"")+' · '+esc(t.q||"")+'</div><div style="margin:6px 0"><b>You:</b> '+esc(t.a||"")+'</div><div style="color:var(--ok)"><b>Band '+fb(Math.min(9,Math.floor(r.band)+1))+':</b> '+esc(x.text)+'</div><div class="muted">'+esc(x.why||"")+'</div></div>';}).join("");
  if(r.tips&&r.tips.length)h+='<div class="card"><b>💡 Next steps</b><ul>'+r.tips.map(function(s){return '<li>'+esc(s)+'</li>';}).join("")+'</ul></div>';
  h+='<button class="btn" id="lxAgain">New interview</button><button class="btn ghost" id="lxDone">Done</button>';
  app.innerHTML=h;on("lxAgain",function(){lxNew();render();});on("lxDone",function(){LX=null;go({v:"ielts"});});return;}
 h+='<div class="muted">Here is everything you said. Fix anything the microphone got wrong, then get your marks.</div>'+LX.turns.map(function(t,i){return '<div class="card"><div class="muted">'+t.part+' · '+esc(t.q)+'</div><textarea data-lxi="'+i+'" style="min-height:60px">'+esc(t.a)+'</textarea></div>';}).join("")+'<button class="btn" id="lxMark">Get my band and feedback</button><div id="lxOut"></div>';
 app.innerHTML=h;document.querySelectorAll("[data-lxi]").forEach(function(t){t.oninput=function(){LX.turns[+t.getAttribute("data-lxi")].a=t.value;};});
 on("lxMark",function(){var o=document.getElementById("lxOut"),btn=document.getElementById("lxMark");btn.disabled=true;o.innerHTML=loading("The examiner is marking your interview…");
  sjson("You are an experienced IELTS Speaking examiner. Mark this full interview (speech-to-text transcript; ignore punctuation) using the public band descriptors. Candidate: Indonesian learner, target band "+fb(S.target)+".\n\n"+lxTr()+"\n\nGive a band for Fluency and Coherence (fc), Lexical Resource (lr), Grammatical Range and Accuracy (gra) and an estimate for Pronunciation (pr) from the transcript, each with one sentence of reasons; 2 or 3 strengths; up to 6 corrections quoting exact words; for the 4 weakest answers (by index, 0-based) a better version one band higher in the candidate's own ideas, with one line on why; and 3 next steps. Simple English.\nReturn JSON only: {\"fc\":number,\"lr\":number,\"gra\":number,\"pr\":number,\"why\":{\"fc\":string,\"lr\":string,\"gra\":string,\"pr\":string},\"strengths\":[string],\"fixes\":[{\"wrong\":string,\"right\":string,\"why\":string}],\"better\":[{\"i\":number,\"text\":string,\"why\":string}],\"tips\":[string]}").then(function(r){
   var b=[r.fc,r.lr,r.gra,r.pr].map(Number);if(b.some(isNaN))throw {code:"bad"};r.band=roundBand((b[0]+b[1]+b[2]+b[3])/4);LX.fb=r;
   exInit();S.spMocks.push({date:today(),fc:b[0],lr:b[1],gra:b[2],band:r.band,live:1});if(S.spMocks.length>30)S.spMocks=S.spMocks.slice(-30);skStat("S").tasks++;addXP(30);logAct("Speaking","Live examiner (band "+fb(r.band)+")",null,null);save();toast("+30 XP");render();window.scrollTo(0,0);
  }).catch(function(e){btn.disabled=false;o.innerHTML=errNote(e);});});
}
window.__ieltsTest.x14={get LX(){return LX;},wupMark:wupMark,accPref:accPref};

/* ===== 4. Countdown plan to the exam date ===== */
function cdStage(){var t=+S.target||7,i=0;JNY.forEach(function(s,j){if(t>=+s.b)i=j;});return i;}
function cdNeed(k){var st=JNY[cdStage()],sk=pthStart(k),lo=sk>1?{2:9,3:17,4:25}[sk]:1,need=0;for(var n=lo;n<=st.to;n++)if(!pthDone(k,n))need++;return need;}
function vCountdown(){
 if(!PTH.d){app.innerHTML=loading("Loading…");pthLoad().then(function(){if(route.v==="countdown")render();},function(){});return;}
 p2Init();var dl=daysLeft(),ks=["L","R","W","S"];
 var h=v14Back()+'<h1>⏳ Countdown plan</h1><div class="muted">A week-by-week plan from today to your exam. It puts more time on your weakest skills and updates itself as you finish lessons and tests.</div>';
 h+='<div class="card"><div class="row" style="align-items:flex-end;gap:12px"><label style="flex:1 1 150px">Exam date<input type="date" class="dinput" id="cdDate" value="'+esc(S.examDate||"")+'" style="width:100%"></label><label style="flex:1 1 120px">Target band<select class="dinput" id="cdT" style="width:100%">'+[5,5.5,6,6.5,7,7.5,8,8.5,9].map(function(b){return '<option'+(+S.target===b?' selected':'')+'>'+fb(b)+'</option>';}).join("")+'</select></label><label style="flex:1 1 120px">Minutes a day<select class="dinput" id="cdM" style="width:100%">'+[15,30,45,60,90,120].map(function(m){return '<option'+(+S.session===m?' selected':'')+'>'+m+'</option>';}).join("")+'</select></label></div></div>';
 if(dl==null||dl<=0){h+='<div class="note">'+(dl!=null&&dl<=0?'Your exam date has passed. Set your next exam date to build a new plan.':'Set your exam date above to build your plan. Not booked yet? Pick a date 8 to 12 weeks from now as a goal.')+'</div>';app.innerHTML=h;cdBind();return;}
 var weeks=Math.max(1,Math.ceil(dl/7)),need={},tot=0,cur={},gap={};
 ks.forEach(function(k){need[k]=cdNeed(k);tot+=need[k];var b=latestBand(k);gap[k]=b==null?1:Math.max(0.5,(+S.target||7)-b);});
 var cap=Math.round((+S.session||30)/30*7),studyW=Math.max(1,weeks-1),perW=Math.ceil(tot/studyW),gs=ks.reduce(function(a,k){return a+gap[k];},0);
 ks.forEach(function(k){cur[k]=need[k]?Math.max(1,Math.min(need[k],Math.round(perW*gap[k]/gs)||1)):0;});
 var wk=ks.reduce(function(a,k){return a+cur[k];},0),tight=wk>cap;
 S.cd=S.cd&&S.cd.date===S.examDate?S.cd:{date:S.examDate,start:today(),base:ks.reduce(function(o,k){o[k]=pthCount(k);return o;},{})};
 var wEl=Math.floor((Date.parse(today())-Date.parse(S.cd.start))/6048e5),doneSince=ks.reduce(function(a,k){return a+Math.max(0,pthCount(k)-(S.cd.base[k]||0));},0),exp=wEl*wk,diff=doneSince-exp;
 h+='<div class="card hero"><div class="between"><div><div class="muted">Exam in</div><b style="font-size:28px">'+dl+' day'+(dl===1?'':'s')+'</b><div class="muted">'+weeks+' week'+(weeks>1?'s':'')+' · target '+fb(S.target)+'</div></div><div style="text-align:right"><div class="muted">Lessons to target</div><b style="font-size:28px">'+tot+'</b><div class="muted">'+(wEl<1?'Plan started':diff>=0?'✅ On track':'⚠️ Behind by '+(-diff))+'</div></div></div></div>';
 if(tight)h+='<div class="note">With '+S.session+' minutes a day you can do about '+cap+' lessons a week, but your plan needs '+wk+'. Study longer, or focus on the lessons and mocks below and skip extra practice.</div>';
 h+='<h2>This week</h2><div class="card"><ul class="list">'+ks.filter(function(k){return cur[k];}).map(function(k){var nx=pthNext(k);return '<li class="tap" data-cdgo="'+k+'"><div class="between"><div><b>'+PTH_ICON[k]+' '+PTH_NAME[k]+': '+cur[k]+' lesson'+(cur[k]>1?'s':'')+'</b><div class="muted">'+(nx?'Next: Lesson '+nx.n+' · '+esc(nx.title):'Path finished')+'</div></div><span class="tag">'+need[k]+' left</span></div></li>';}).join("")+
  '<li class="tap" data-cdv="'+(weeks<=4?'mock':'qtypes')+'"><b>'+(weeks<=4?'🏁 1 full mock test':'🧩 2 sessions on your weakest question type')+'</b><div class="muted">'+(weeks<=4?'Exam conditions, then review every mistake.':'See Question types for your weakest ones.')+'</div></li><li class="tap" data-cdv="essays"><b>✍️ '+(weeks<=2?'2':'1')+' Task 2 essay'+(weeks<=2?'s':'')+'</b><div class="muted">Marked by Claude, then rewrite one paragraph.</div></li><li class="tap" data-cdv="examiner"><b>🎙️ 1 live examiner interview</b><div class="muted">All three parts with follow-up questions.</div></li></ul></div>';
 h+='<h2>Week by week</h2><div class="card"><div class="tbl"><table><tr><th>Week</th><th>Focus</th></tr>';
 for(var w=1;w<=weeks;w++){var last=w===weeks,mk=weeks-w<4?'Full mock':w%2===0?'Full mock':'Section test';
  h+='<tr'+(w===wEl+1?' style="background:var(--accent-soft)"':'')+'><td><b>'+w+'</b>'+(w===wEl+1?'<div class="muted" style="font-size:11px">now</div>':'')+'</td><td>'+(last?'Exam week: light review only. Mistake notebook, flashcards, one short test per skill. Sleep well.':ks.filter(function(k){return cur[k];}).map(function(k){return PTH_ICON[k]+' '+cur[k];}).join(" · ")+' lessons · '+mk+(weeks-w<=2?' · exam timing practice':'')) +'</td></tr>';}
 h+='</table></div></div>';
 app.innerHTML=h;cdBind();
 onAll("[data-cdgo]",function(e){var k=e.getAttribute("data-cdgo"),nx=pthNext(k);go(nx?{v:"slesson",k:k,n:nx.n}:{v:"spath",k:k});});
 onAll("[data-cdv]",function(e){go({v:e.getAttribute("data-cdv")});});
}
function cdBind(){v14BindBack();var d=document.getElementById("cdDate");if(d)d.onchange=function(){S.examDate=d.value||"";S.cd=null;save();render();};
 var t=document.getElementById("cdT");if(t)t.onchange=function(){S.target=+t.value;save();render();};var m=document.getElementById("cdM");if(m)m.onchange=function(){S.session=+m.value;save();render();};}

/* ===== 5. Question-type analysis ===== */
var _finishExam14=finishExam;finishExam=function(){var m=null;try{m=markExam();}catch(e){}
 try{if(m&&EX){S.qth=S.qth||[];var by={};m.list.forEach(function(x){var b=by[x.t]||(by[x.t]={c:0,n:0});b.n++;if(x.ok)b.c++;});Object.keys(by).forEach(function(t){S.qth.push({d:today(),k:EX.skill,t:t,c:by[t].c,n:by[t].n});});if(S.qth.length>400)S.qth=S.qth.slice(-400);
  m.list.forEach(function(x){if(x.ok)return;var c=m.rv[x.n]&&m.rv[x.n].correct;mwQueue((x.ev?x.ev+" ":"")+(c?"(answer: "+c+")":""),(EX.skill==="L"?"Listening":"Reading")+" test");});}}catch(e){}
 return _finishExam14();};
function qtRows(){exInit();var rows=[],cut=addDays(today(),-30);["L","R"].forEach(function(k){Object.keys(QT[k]).forEach(function(t){var st=S.qtypes[k+":"+t]||{c:0,n:0},rc={c:0,n:0},old={c:0,n:0};(S.qth||[]).forEach(function(h){if(h.k!==k||h.t!==t)return;var o=h.d>=cut?rc:old;o.c+=h.c;o.n+=h.n;});
 rows.push({k:k,t:t,c:st.c,n:st.n,p:st.n?st.c/st.n:null,tr:rc.n&&old.n?rc.c/rc.n-old.c/old.n:null});});});return rows;}
function vQtypes(){
 var rows=qtRows(),seen=rows.filter(function(r){return r.n;}),weak=seen.filter(function(r){return r.n>=3;}).sort(function(a,b){return a.p-b.p;}).slice(0,3);
 var h=v14Back()+'<h1>🧩 Question types</h1><div class="muted">How you do on every Listening and Reading question type, from all your tests. Practise the red ones first: they move your band fastest.</div>';
 if(!seen.length)h+='<div class="note">No data yet. Take a Listening or Reading test (or a short test in Today) and your results appear here.</div>';
 if(weak.length)h+='<div class="card hero"><b>🎯 Fix these first</b><ul class="list">'+weak.map(function(r){return '<li><div class="between"><div><b>'+SKILLS[r.k].icon+' '+esc(QT[r.k][r.t][0])+'</b><div class="muted" style="font-size:13px">'+esc(QT[r.k][r.t][1])+'</div></div><b class="badc">'+Math.round(r.p*100)+'%</b></div><button class="btn sec small" data-qtgo="'+r.k+':'+r.t+'">Practise now</button></li>';}).join("")+'</ul></div>';
 ["L","R"].forEach(function(k){var rs=rows.filter(function(r){return r.k===k;}).sort(function(a,b){return (a.p==null?2:a.p)-(b.p==null?2:b.p);});
  h+='<h2>'+SKILLS[k].icon+' '+SKILLS[k].name+'</h2><div class="card"><ul class="list">'+rs.map(function(r){var pc=r.p==null?null:Math.round(r.p*100),cls=pc==null?'':pc>=80?'ok':pc<60?'bad':'warn';
   return '<li class="tap" data-qtgo="'+k+':'+r.t+'"><div class="between"><span>'+esc(QT[k][r.t][0])+'</span><span>'+(r.tr!=null?'<span class="muted" style="font-size:12px">'+(r.tr>0.02?'▲':r.tr<-0.02?'▼':'■')+' </span>':'')+'<b class="'+(cls==='ok'?'okc':cls==='bad'?'badc':'')+'">'+(pc==null?'new':pc+'%')+'</b> <span class="muted" style="font-size:12px">'+r.c+'/'+r.n+'</span></span></div><div class="qtbar"><i class="'+cls+'" style="width:'+(pc||0)+'%"></i></div></li>';}).join("")+'</ul></div>';});
 h+='<div class="muted" style="font-size:13px">▲ ▼ compare the last 30 days with before. Green 80% and over, red under 60%.</div>';
 app.innerHTML=h;v14BindBack();onAll("[data-qtgo]",function(e){var p=e.getAttribute("data-qtgo").split(":");EX=null;go({v:"extype",k:p[0],t:p[1]});});
}

/* ===== 6. Vocabulary from your own mistakes ===== */
function mwS(){S.mw=S.mw&&typeof S.mw==="object"?S.mw:{q:[],added:[],t:0};S.mw.q=S.mw.q||[];S.mw.added=S.mw.added||[];return S.mw;}
function mwQueue(ctx,src){ctx=String(ctx||"").replace(/\s+/g," ").trim();if(ctx.length<12)return;var m=mwS();if(m.q.some(function(x){return x.c===ctx;}))return;m.q.push({c:ctx.slice(0,400),s:src,d:today()});if(m.q.length>40)m.q=m.q.slice(-40);}
var _addMistake14=addMistake;addMistake=function(it,src,ctx){var r=_addMistake14.apply(this,arguments);try{if(it&&it.q)mwQueue(it.q+(it.o&&it.o[it.a]!=null?" (answer: "+it.o[it.a]+")":"")+(ctx?" "+ctx:""),src||"Practice");}catch(e){}return r;};
function mwFlush(force){var m=mwS();if(!sample||MWF.busy||!m.q.length)return Promise.resolve(0);if(!force&&(m.q.length<3||Date.now()-(m.t||0)<120000))return Promise.resolve(0);
 MWF.busy=true;m.t=Date.now();var batch=m.q.slice(0,12);
 return sjson("These are questions an IELTS learner (Indonesian, target band "+fb(S.target)+") got wrong. From them, pick up to "+Math.min(12,batch.length*2)+" useful words, phrasal verbs or collocations (level B1 to C2) that the learner probably did not know and that caused the mistake, or that are the key paraphrase. Skip names, numbers and very basic words.\n"+batch.map(function(b,i){return (i+1)+". ["+b.s+"] "+b.c;}).join("\n")+"\nReturn JSON only: {\"words\":[{\"word\":string,\"meaning\":string (simple English, max 12 words),\"example\":string (the sentence it came from, or a short new one),\"level\":\"B1\"|\"B2\"|\"C1\"|\"C2\"|\"Collocation\"|\"Phrasal verb\",\"src\":number (item number)}]}","quick").then(function(r){
  return wordsReady().then(function(wm){var n=0;if(!wm)throw {code:"words"};wm.S.wordBank=wm.S.wordBank||[];var have={};wm.S.wordBank.forEach(function(b){have[String(b.w).toLowerCase()]=1;});
   var cl=function(s,k){return String(s||"").replace(/[\r\n"<>{}\\]+/g," ").replace(/\s+/g," ").trim().slice(0,k);};
   (r.words||[]).slice(0,14).forEach(function(w){var word=cl(w.word,60);if(!word||have[word.toLowerCase()])return;have[word.toLowerCase()]=1;var src=batch[(+w.src||1)-1],lv=/^(B1|B2|C1|C2)$/.test(w.level)?w.level:"";
    wm.S.wordBank.push({w:word,d:"my",stage:0,due:today(),added:today(),v:{w:word,pos:/^(Phrasal verb|Collocation)$/.test(w.level||"")?w.level.toLowerCase():"",ipa:"",stress:"",meaning:cl(w.meaning,120),syn:"",ex:cl(w.example,160),lv:lv,my:1,src:"My mistakes"}});
    m.added.push({w:word,mn:cl(w.meaning,120),d:today(),s:src?src.s:""});n++;});
   if(m.added.length>300)m.added=m.added.slice(-300);m.q=m.q.slice(batch.length);wm.save();save();if(n)toast("🧠 "+n+" word"+(n>1?"s":"")+" from your mistakes added to Words → My words");return n;});
 }).then(function(n){MWF.busy=false;return n;},function(e){MWF.busy=false;throw e;});}
var MWF={busy:false};
function vMwords(){var m=mwS();
 var h=v14Back()+'<h1>🧠 Words from my mistakes</h1><div class="muted">When you get a question wrong in a test, a lesson or a grammar quiz, the app picks the words that caused it and adds them to <b>Words → My words</b>, so they come back for review at the right time.</div>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">Added so far</div><b style="font-size:26px">'+m.added.length+'</b></div><div style="text-align:right"><div class="muted">Waiting</div><b style="font-size:26px">'+m.q.length+'</b><div class="muted" style="font-size:12px">mistakes to scan</div></div></div><div class="row" style="margin-top:8px">'+(m.q.length&&sample?'<button class="btn" id="mwNow">Scan mistakes now</button>':'')+'<button class="btn sec" id="mwRev">Review in Words</button></div><div id="mwOut"></div></div>';
 if(m.added.length)h+='<div class="card"><ul class="list">'+m.added.slice().reverse().slice(0,80).map(function(a){return '<li><div class="between"><b>'+esc(a.w)+'</b><span class="muted" style="font-size:12px">'+esc(a.s||"")+' · '+esc(a.d)+'</span></div><div class="muted">'+esc(a.mn||"")+'</div></li>';}).join("")+'</ul></div>';
 else h+='<div class="note">Nothing yet. Words appear here after your first wrong answers.</div>';
 app.innerHTML=h;v14BindBack();on("mwRev",function(){go({v:"words"});});
 on("mwNow",function(){var o=document.getElementById("mwOut");o.innerHTML=loading("Finding the words behind your mistakes…");mwFlush(true).then(function(n){if(!n)toast("No new words this time.");render();},function(e){o.innerHTML=errNote(e);});});}

/* ===== 7. First-time setup ===== */
function vWelcome(){var st=route.st||1;p2Init();
 var h='<div class="muted">Setup · step '+Math.min(st,4)+' of 4</div><div class="progress" style="margin:6px 0 12px"><div style="width:'+Math.min(st,4)*25+'%"></div></div>';
 if(st===1)h+='<h1>👋 Welcome to IELTS Coach</h1><p>This app takes you from your first IELTS lesson to band 9, one small step a day. Four quick questions set it up for you.</p><div class="card"><b>What overall band do you need?</b><div class="muted" style="font-size:13px">Check what your university, employer or visa asks for. Many universities ask for 6.5 or 7.</div><div class="pills" style="margin-top:8px">'+[5.5,6,6.5,7,7.5,8,8.5,9].map(function(b){return '<button class="pill'+(+S.target===b?' on':'')+'" data-wt="'+b+'">'+fb(b)+'</button>';}).join("")+'</div></div><button class="btn" id="wNext">Next</button>';
 if(st===2)h+='<h1>📅 When is your exam?</h1><div class="card"><input type="date" class="dinput" id="wDate" value="'+esc(S.examDate||"")+'" style="width:100%"><div class="muted" style="font-size:13px;margin-top:6px">Not booked yet? Skip this, or pick a goal date 8 to 12 weeks away. You can change it any time.</div></div><button class="btn" id="wNext">Next</button><button class="btn ghost" id="wSkip">Not booked yet</button>';
 if(st===3)h+='<h1>⏱️ How long can you study a day?</h1><div class="card"><div class="pills">'+[15,30,45,60,90,120].map(function(m){return '<button class="pill'+(+S.session===m?' on':'')+'" data-wm="'+m+'">'+m+' min</button>';}).join("")+'</div><div class="muted" style="font-size:13px;margin-top:6px">Little and often works best. 30 minutes every day beats 3 hours once a week.</div></div><button class="btn" id="wNext">Next</button>';
 if(st===4)h+='<h1>🧭 Find your level</h1><p>A 5-minute placement test for each skill finds where your lessons should start, so you skip what you already know.</p><div class="card"><ul><li>Target: <b>'+fb(S.target)+'</b></li><li>Exam: <b>'+(S.examDate?esc(S.examDate):'not booked yet')+'</b></li><li>Daily study: <b>'+S.session+' minutes</b></li></ul></div><button class="btn" id="wPl">Start with the Listening placement test</button><button class="btn sec" id="wPlan">See my countdown plan</button><button class="btn ghost" id="wDone">Skip and go to IELTS</button>';
 app.innerHTML=h;
 onAll("[data-wt]",function(e){S.target=+e.getAttribute("data-wt");save();render();});onAll("[data-wm]",function(e){S.session=+e.getAttribute("data-wm");save();render();});
 on("wNext",function(){if(st===2){var d=document.getElementById("wDate");S.examDate=d&&d.value||S.examDate||"";save();}go({v:"welcome",st:st+1});});on("wSkip",function(){S.examDate="";save();go({v:"welcome",st:3});});
 var fin=function(r){S.onb=today();save();go(r);};on("wPl",function(){fin({v:"pplace",k:"L"});});on("wPlan",function(){fin(S.examDate?{v:"countdown"}:{v:"journey"});});on("wDone",function(){fin({v:"ielts"});});}
function onbNeeded(){return !S.onb&&!(S.exHist&&S.exHist.length)&&!(S.paths&&Object.keys(S.paths).some(function(k){return S.paths[k]&&(S.paths[k].pl||Object.keys(S.paths[k].d||{}).length);}));}
var _vHome14=vHome;vHome=function(){_vHome14();if(route.v!=="home")return;try{var c=null;
 if(onbNeeded()){c=document.createElement("div");c.className="card hero";c.innerHTML='<b>👋 New to IELTS? Start here</b><div class="muted">Set your target band, exam date and daily time in 1 minute. The app then builds your path to band 9.</div><button class="btn" id="onbGo">Set up my plan</button>';}
 else if(remDue()){c=document.createElement("div");c.className="card";c.style.borderColor="var(--warn)";c.innerHTML='<b>⏰ Study time</b><div class="muted">'+(streak()?'Keep your '+streak()+'-day streak: ':'')+'one lesson takes about 10 minutes.</div><button class="btn" id="onbGo">Continue learning</button>';c.setAttribute("data-rem","1");}
 if(c){var h1=app.querySelector("h1");app.insertBefore(c,h1?h1.nextSibling:app.firstChild);on("onbGo",function(){if(c.getAttribute("data-rem")){var s=nextStep&&nextStep();go(s?s.r:{v:"ielts"});}else go({v:"welcome",st:1});});}}catch(e){}};

/* ===== 8. Monthly report ===== */
function mrData(mo){p2Init();var hist=(S.exHist||[]).filter(function(h){return ym(h.date)===mo;}),bs=bandSeries(),bands={};
 ["L","R","W","S"].forEach(function(k){var v=bs[k].filter(function(x){return ym(x.d)===mo;}).map(function(x){return x.b;});bands[k]=v.length?{avg:roundBand(v.reduce(function(a,b){return a+b;},0)/v.length),last:v[v.length-1],n:v.length}:null;});
 var qt={};(S.qth||[]).forEach(function(h){if(ym(h.d)!==mo)return;var q=qt[h.k+":"+h.t]||(qt[h.k+":"+h.t]={c:0,n:0});q.c+=h.c;q.n+=h.n;});
 var mocks=(S.mocks||[]).filter(function(m){return ym(m.done)===mo;}),act=(S.activity||[]).filter(function(l){return ym(l.date)===mo;}).length;
 var days=(S.streakDays||[]).filter(function(d){return ym(d)===mo;}).length,xp=Object.keys(S.xpDays||{}).filter(function(d){return ym(d)===mo;}).reduce(function(a,d){return a+(S.xpDays[d]||0);},0);
 return {hist:hist,bands:bands,qt:qt,mocks:mocks,days:days,xp:xp,act:act,words:(mwS().added||[]).filter(function(a){return ym(a.d)===mo;}).length};}
function mrMonths(){var s={};s[ym(today())]=1;(S.exHist||[]).forEach(function(h){s[ym(h.date)]=1;});(S.streakDays||[]).forEach(function(d){s[ym(d)]=1;});return Object.keys(s).filter(Boolean).sort().reverse().slice(0,12);}
function mrPrev(mo){var y=+mo.slice(0,4),m=+mo.slice(5,7)-1;if(m<1){m=12;y--;}return y+"-"+("0"+m).slice(-2);}
function mrBody(mo){var d=mrData(mo),p=mrData(mrPrev(mo)),nm=new Date(mo+"-01T00:00:00Z").toLocaleDateString("en-GB",{month:"long",year:"numeric",timeZone:"UTC"});
 var h='<h1>Monthly report · '+esc(nm)+'</h1><p class="m">Target band '+fb(S.target)+(S.examDate?' · exam '+esc(S.examDate):'')+'</p>';
 h+='<div class="g"><div><b>'+d.days+'</b><span>study days</span></div><div><b>'+d.hist.length+'</b><span>tests taken</span></div><div><b>'+d.xp+'</b><span>XP</span></div><div><b>'+d.words+'</b><span>words from mistakes</span></div></div>';
 h+='<h3>Bands this month</h3><table><tr><th>Skill</th><th>This month</th><th>Last month</th><th>Change</th></tr>'+["L","R","W","S"].map(function(k){var a=d.bands[k],b=p.bands[k],ch=a&&b?a.avg-b.avg:null;return '<tr><td>'+SKILLS[k].name+'</td><td>'+(a?fb(a.avg)+' <span class="m">('+a.n+')</span>':'–')+'</td><td>'+(b?fb(b.avg):'–')+'</td><td>'+(ch==null?'–':(ch>0?'▲ +':ch<0?'▼ ':'■ ')+ch.toFixed(1))+'</td></tr>';}).join("")+'</table>';
 if(d.mocks.length)h+='<h3>Full mock tests</h3><table><tr><th>Date</th><th>L</th><th>R</th><th>W</th><th>S</th><th>Overall</th></tr>'+d.mocks.map(function(m){return '<tr><td>'+esc(m.done)+'</td>'+["L","R","W","S"].map(function(k){return '<td>'+fb(m[k]&&m[k].band)+'</td>';}).join("")+'<td><b>'+fb(m.overall)+'</b></td></tr>';}).join("")+'</table>';
 var qk=Object.keys(d.qt).filter(function(k){var s=k.split(":");return QT[s[0]]&&QT[s[0]][s[1]];}).sort(function(a,b){return d.qt[a].c/d.qt[a].n-d.qt[b].c/d.qt[b].n;});
 if(qk.length)h+='<h3>Question types this month</h3><table><tr><th>Type</th><th>Score</th></tr>'+qk.map(function(k){var s=k.split(":"),q=d.qt[k];return '<tr><td>'+esc(SKILLS[s[0]].name+": "+QT[s[0]][s[1]][0])+'</td><td>'+q.c+'/'+q.n+' ('+Math.round(q.c/q.n*100)+'%)</td></tr>';}).join("")+'</table>';
 var ws=weakestSkill(),focus=[];if(ws)focus.push("Spend extra time on "+SKILLS[ws.k].name+" (latest "+fb(ws.b)+").");qk.slice(0,2).forEach(function(k){var s=k.split(":");if(d.qt[k].c/d.qt[k].n<0.7)focus.push("Practise "+QT[s[0]][s[1]][0]+" ("+Math.round(d.qt[k].c/d.qt[k].n*100)+"% this month).");});
 if(d.days<12)focus.push("Study on more days: "+d.days+" this month. Aim for 20 or more.");if(!d.mocks.length)focus.push("Take at least one full mock test next month.");
 h+='<h3>Focus for next month</h3><ul>'+(focus.length?focus:["Keep going: your plan is working."]).map(function(f){return '<li>'+esc(f)+'</li>';}).join("")+'</ul><p class="m">Estimated bands, not official IELTS results.</p>';return h;}
function vMreport(){var ms=mrMonths(),mo=route.m&&ms.indexOf(route.m)>=0?route.m:ms[0];
 var h=v14Back()+'<div class="pills">'+ms.map(function(m){return '<button class="pill'+(m===mo?' on':'')+'" data-mrm="'+m+'">'+new Date(m+"-01T00:00:00Z").toLocaleDateString("en-GB",{month:"short",year:"2-digit",timeZone:"UTC"})+'</button>';}).join("")+'</div><div class="row"><button class="btn" id="mrDl">⬇️ Download (.html)</button><button class="btn sec" id="mrPr">🖨️ Print or save as PDF</button></div><div class="card repv">'+mrBody(mo)+'</div>';
 app.innerHTML=h;v14BindBack();onAll("[data-mrm]",function(e){go({v:"mreport",m:e.getAttribute("data-mrm")});});
 on("mrDl",function(){fileSave("ielts-monthly-report-"+mo+".html",'<!DOCTYPE html><html><head><meta charset="utf-8"><title>IELTS monthly report '+mo+'</title><style>body{font-family:system-ui,sans-serif;max-width:760px;margin:24px auto;padding:0 16px;color:#1d1d1b}h1{color:#0e6b7f}.m{color:#6b6b66}table{border-collapse:collapse;width:100%;margin:8px 0}th,td{border:1px solid #ddd;padding:6px 8px;text-align:left}.g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.g div{border:1px solid #ddd;border-radius:10px;padding:10px;text-align:center}.g b{display:block;font-size:22px;color:#0e6b7f}.g span{font-size:12px;color:#6b6b66}</style></head><body>'+mrBody(mo)+'</body></html>').then(function(x){toast(x==="ok"?"Report saved.":x==="declined"?"Download cancelled.":"Download is not available here.");});});
 on("mrPr",function(){document.body.classList.add("printrep");setTimeout(function(){try{window.print();}catch(e){}document.body.classList.remove("printrep");},50);});}

/* ===== 9. Band ladder model answers ===== */
var LAD={c:{},busy:{}};
var _vModel14=vModel;vModel=function(){if(route.b!=="lad"){_vModel14();if(route.v==="model")ladPill();return;}
 if(!modelsNeed(vModel))return;var m=MODELS.items.filter(function(x){return x.id===route.id;})[0];if(!m){go({v:"models"});return;}
 _vModel14();var keep=app.querySelector(".pills");app.querySelectorAll(".card.lesson,.expl").forEach(function(e){e.remove();});
 var after=keep;while(after&&after.nextSibling){after.nextSibling.remove();}ladPill();
 var box=document.createElement("div");app.appendChild(box);
 var draw=function(L){box.innerHTML='<div class="muted" style="margin:6px 0">The same answer at bands 5 to 9. Read them in order: each step shows exactly what the examiner rewards.</div>'+L.steps.map(function(s,i){return '<details class="card"'+(i===0||i===L.steps.length-1?' open':'')+'><summary><b>Band '+esc(String(s.band))+'</b></summary><p style="white-space:pre-wrap">'+esc(s.text)+'</p>'+(s.up&&s.up.length?'<div class="expl"><b>'+(i?'What changed from band '+esc(String(L.steps[i-1].band)):'Why it is only band '+esc(String(s.band)))+':</b><ul>'+s.up.map(function(u){return '<li>'+esc(u)+'</li>';}).join("")+'</ul></div>':'')+'</details>';}).join("");};
 if(LAD.c[m.id]){draw(LAD.c[m.id]);return;}
 box.innerHTML=loading("Loading the band ladder…");
 var ref=db?db.doc("ladder/"+m.id):null;
 Promise.resolve().then(function(){return ref?ref.get():null;}).then(function(s){var ex=s&&(typeof s.exists==="function"?s.exists():s.exists);return ex?JSON.parse(JSON.stringify(s.data())):null;},function(){return null;}).then(function(d){
  if(d&&d.steps&&d.steps.length)return d;if(!sample)throw {code:"no_sample"};
  return sjson("You are an IELTS "+(m.skill==="S"?"Speaking":"Writing")+" examiner. Write the same answer to this task at five levels: band 5, 6, 7, 8 and 9, keeping the same main ideas so a learner can compare them. Each must be a realistic answer at that band by the public descriptors. For band 5 give 3 bullet reasons it stays at 5; for bands 6 to 9 give 3 or 4 bullets on exactly what changed from the band below (quote short phrases).\nTask: "+m.task+(m.data?"\nData: "+m.data:"")+"\nReference band "+m.band+" model:\n"+m.model+"\nReturn JSON only: {\"steps\":[{\"band\":number,\"text\":string,\"up\":[string]}]}").then(function(r){var L={steps:(r.steps||[]).filter(function(s){return s&&s.text;}).slice(0,5).map(function(s){return {band:+s.band,text:String(s.text).slice(0,4000),up:(s.up||[]).map(String).slice(0,5)};})};if(L.steps.length<3)throw {code:"bad"};
   return (ref?Promise.resolve().then(function(){return ref.set(L);}).catch(function(){}):Promise.resolve()).then(function(){return L;});});
 }).then(function(L){LAD.c[m.id]=L;if(route.v==="model"&&route.b==="lad")draw(L);},function(e){box.innerHTML=errNote(e);});};
function ladPill(){var p=app.querySelector(".pills");if(!p||p.querySelector("[data-lad]"))return;var b=document.createElement("button");b.className="pill"+(route.b==="lad"?" on":"");b.setAttribute("data-lad","1");b.textContent="🪜 Band 5 → 9";b.onclick=function(){route.b="lad";render();};p.appendChild(b);
 if(route.b==="lad")p.querySelectorAll("[data-mb]").forEach(function(x){x.classList.remove("on");});}

/* ===== 10. Reminders ===== */
function remS(){S.rem=S.rem&&typeof S.rem==="object"?S.rem:{on:false,time:"19:00"};return S.rem;}
function remDue(){var r=remS();if(!r.on)return false;var now=new Date(),hm=("0"+now.getHours()).slice(-2)+":"+("0"+now.getMinutes()).slice(-2);return hm>=r.time&&!(S.streakDays||[]).some(function(d){return d===today();})&&!(xpToday()>0);}
function remIcs(time){var p=time.split(":"),d=today().replace(/-/g,""),uid="ielts-coach-daily@claude";
 var ev=['BEGIN:VEVENT','UID:'+uid,'DTSTAMP:'+d+'T000000Z','DTSTART:'+d+'T'+p[0]+p[1]+'00','DURATION:PT30M','RRULE:FREQ=DAILY','SUMMARY:IELTS Coach: today\'s lesson','DESCRIPTION:Open IELTS Coach and tap Continue learning. https://claude.ai/artifact/N1XncKdA4LosNBDePpbWxv','BEGIN:VALARM','TRIGGER:PT0M','ACTION:DISPLAY','DESCRIPTION:IELTS study time','END:VALARM','END:VEVENT'];
 if(S.examDate){var e=S.examDate.replace(/-/g,"");ev=ev.concat(['BEGIN:VEVENT','UID:ielts-coach-exam@claude','DTSTAMP:'+d+'T000000Z','DTSTART;VALUE=DATE:'+e,'SUMMARY:IELTS exam day','BEGIN:VALARM','TRIGGER:-P1D','ACTION:DISPLAY','DESCRIPTION:IELTS exam tomorrow','END:VALARM','END:VEVENT']);}
 return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//IELTS Coach//EN'].concat(ev,['END:VCALENDAR']).join("\r\n");}
function vRemind(){var r=remS();
 var h=v14Back()+'<h1>⏰ Reminders</h1><div class="muted">Studying at the same time every day is the easiest way to keep going.</div>';
 h+='<div class="card"><b>1. Add a daily reminder to your calendar</b><div class="muted" style="font-size:13px">Your phone calendar then reminds you every day, even when this app is closed.'+(S.examDate?' Your exam day is added too, with a reminder the day before.':'')+'</div><label style="display:block;margin-top:8px">Time<input type="time" class="dinput" id="remT" value="'+esc(r.time)+'" style="width:100%"></label><button class="btn" id="remIcs">📅 Add to my calendar (.ics)</button><div class="muted" style="font-size:12px">Open the downloaded file and choose your calendar app.</div></div>';
 h+='<div class="card"><label style="display:flex;gap:10px;align-items:center"><input type="checkbox" id="remOn"'+(r.on?' checked':'')+' style="width:22px;height:22px"><span><b>2. Remind me inside the app</b><div class="muted" style="font-size:13px">After this time, Today shows a study card until you finish something.</div></span></label></div>';
 h+='<div class="card"><b>🔥 Streak</b><div class="muted">'+(streak()?'You have studied '+streak()+' day'+(streak()>1?'s':'')+' in a row.':'Start a streak today: finish one lesson or test.')+'</div></div>';
 app.innerHTML=h;v14BindBack();var t=document.getElementById("remT");t.onchange=function(){r.time=t.value||"19:00";save();};
 document.getElementById("remOn").onchange=function(e){r.on=e.target.checked;save();toast(r.on?"In-app reminder is on.":"In-app reminder is off.");};
 on("remIcs",function(){r.time=t.value||"19:00";save();fileSave("ielts-coach-reminder.ics",remIcs(r.time)).then(function(x){toast(x==="ok"?"Saved. Open the file to add it to your calendar.":x==="declined"?"Download cancelled.":"Download is not available here.");});});}

/* ===== IELTS menu: coach tools ===== */
var V14T=[["examiner","🎙️","Live examiner","Speaking test with real follow-up questions"],["countdown","⏳","Countdown plan","Week by week to your exam date"],["qtypes","🧩","Question types","Your score on every question type"],["mwords","🧠","Words from mistakes","Auto-added to your review"],["models","🪜","Band 5 → 9 answers","The same answer at every band"],["mreport","📅","Monthly report","Progress, bands and next month's focus"],["audio","🌍","Accent and speed","UK, Australian, US, Canadian voices"],["remind","⏰","Reminders","Daily study time in your calendar"],["welcome","👋","Setup","Target band, exam date, daily time"]];
var _vIelts14=vIelts;vIelts=function(){_vIelts14();if(route.v!=="ielts")return;try{var nav=document.getElementById("ieNav");if(!nav)return;
 var hh=document.createElement("h2");hh.textContent="Coach tools";var g=document.createElement("div");g.className="skillgrid";g.id="ieTools";
 g.innerHTML=V14T.map(function(t){return '<div class="card tap" data-iet="'+t[0]+'" role="button" tabindex="0"><div class="big">'+t[1]+'</div><b>'+t[2]+'</b><div class="muted">'+esc(t[3])+'</div></div>';}).join("");
 var skg=nav.nextElementSibling;var sh=document.createElement("h2");sh.textContent="The four skills";
 nav.parentNode.insertBefore(hh,skg);nav.parentNode.insertBefore(g,skg);nav.parentNode.insertBefore(sh,skg);
 onAll("[data-iet]",function(e){var v=e.getAttribute("data-iet");go(v==="models"?{v:"models",k:"W"}:v==="welcome"?{v:"welcome",st:1}:{v:v});});
 if(sample&&mwS().q.length>=3)mwFlush(false).catch(function(){});
}catch(e){}};

(function(){var st=document.createElement("style");st.textContent='.wmtext{white-space:pre-wrap;line-height:1.7;margin-top:8px}.wmk{background:var(--bad-soft);color:inherit;border-bottom:2px solid var(--bad);border-radius:3px;padding:0 1px}.wmk sup{font-size:10px;font-weight:800;color:var(--bad);margin-left:1px}.wmlist{margin:8px 0 0;padding-left:22px;font-size:14px}.qtbar{height:6px;border-radius:3px;background:var(--line);margin-top:6px;overflow:hidden}.qtbar i{display:block;height:100%;background:var(--accent)}.qtbar i.ok{background:var(--ok)}.qtbar i.warn{background:var(--warn)}.qtbar i.bad{background:var(--bad)}';document.head.appendChild(st);})();
window.__ieltsTest.x14.mwS=mwS;window.__ieltsTest.x14.mwQueue=mwQueue;window.__ieltsTest.x14.qtRows=qtRows;window.__ieltsTest.x14.remIcs=remIcs;
var _vEssay14=vEssay;vEssay=function(){_vEssay14();if(route.v!=="essay")return;try{if(!app.querySelector(".wmtext"))return;[].forEach.call(app.querySelectorAll("h2"),function(h){if(h.textContent==="Your essay"){var c=h.nextElementSibling;if(c&&c.querySelector("p")&&!c.querySelector(".wmtext"))c.remove();h.remove();}});}catch(e){}};
