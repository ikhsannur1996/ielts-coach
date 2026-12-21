
/* =====================================================================
   IELTS Coach 3 (Academic only): seven tabs, Grammar course
   of 105 topics with a sentence-structure menu, study planner, editable
   band reference file, model answer library.
   ===================================================================== */
var CURTAB="home";
var HUBS={home:1,grammar:1,ielts:1,listening:1,reading:1,writing:1,speaking:1,me:1};
function tabOf(r){
 var t={achieve:"me",backup:"me",bands:"me",ielts:"ielts",mock:"ielts",home:"home",plan:"home",bands:"me",grammar:"grammar",topic:"grammar",gmap:"grammar",gxray:"grammar",grw:"grammar",mistakes:"grammar",
  listening:"listening",reading:"reading",speaking:"speaking",writing:"writing",wlesson:"writing",wmine:"writing",essays:"writing",essay:"writing",mockw:"writing",models:"writing",model:"writing",
  me:"me",dash:"me",diag:"me",vocab:"me",words:"me",flash:"me",tbank:"me",tbt:"me",wfam:"me",wfset:"me",words2:"me",awl:"me",
  spell:"listening",skim:"reading",sbank:"speaking",sp1:"speaking",sp2:"speaking",smock:"speaking",flu:"speaking",pron:"speaking"}[r.v];
 if(!t&&r.k)t={L:"listening",R:"reading",W:"writing",S:"speaking"}[r.k];
 if(!t)t=CURTAB||"home";
 CURTAB=t;return {listening:1,reading:1,writing:1,speaking:1,ielts:1}[t]?"ielts":t;
}

/* ---------- theme  ---------- */
function applyTheme(){var th=S&&S.theme;if(th==="light"||th==="dark")document.documentElement.setAttribute("data-theme",th);else document.documentElement.removeAttribute("data-theme");}

/* ---------- band reference file ---------- */
var BANDREF=null;
fetch("content/bands.json").then(function(r){return r.ok?r.json():null;}).then(function(d){
 if(!d)return;BANDREF=d;
 function ok(t){return Array.isArray(t)&&t.length>3&&t.every(function(x){return Array.isArray(x)&&typeof x[0]==="number"&&typeof x[1]==="number";});}
 if(ok(d.listening)){BAND_L.length=0;d.listening.forEach(function(x){BAND_L.push(x);});}
 if(ok(d.reading_academic)){BAND_R.length=0;d.reading_academic.forEach(function(x){BAND_R.push(x);});}
},function(){});
function overallBand(l,r,w,s){return roundBand((l+r+w+s)/4);}
function writingBand(t1,t2){var w=(BANDREF&&BANDREF.writing_task2_weight)||2;return roundBand((t1+w*t2)/(1+w));}
var ESTNOTE='<div class="muted" style="font-size:13px;margin-top:6px">Estimated bands, not official IELTS results. <a href="#" class="bandsLink">How scores are estimated</a></div>';
function bindBandsLink(){}
document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest(".bandsLink");if(a){e.preventDefault();go({v:"bands"});}});

function vBands(){
 var d=BANDREF||{};
 var h=backBtn("Me")+'<h1>How scores are estimated</h1><div class="note">Every band in this app is an estimate for practice. Only an IELTS test centre can give an official result.</div>';
 h+='<div class="card"><b>Overall band</b><p>The average of Listening, Reading, Writing and Speaking, rounded to the nearest half band: 6.25 becomes 6.5, and 6.75 becomes 7.</p><b>Writing</b><p>Each task is marked on four equal criteria. Task 2 counts twice as much as Task 1.</p></div>';
 function tbl(t){return '<div class="tbl"><table><tr><th>Correct (of 40)</th><th>Band</th></tr>'+t.filter(function(x){return x[1]>=4;}).map(function(x){return '<tr><td>'+x[0]+'+</td><td>'+fb(x[1])+'</td></tr>';}).join("")+'</table></div>';}
 h+='<h2>Listening and Academic Reading</h2><div class="skillgrid"><div class="card"><b>🎧 Listening</b>'+tbl(BAND_L)+'</div><div class="card"><b>📖 Academic Reading</b>'+tbl(BAND_R)+'</div></div>';
 h+='<div class="muted" style="font-size:13px">'+esc(d.source||"")+(d.updated?' Updated '+esc(d.updated)+'.':'')+' The tables live in content/bands.json, so they can be updated without changing the app.</div>';
 h+='<h2>Writing criteria, in short</h2><div class="card lesson">'+md(DESC_W)+'</div><h2>Speaking criteria, in short</h2><div class="card lesson">'+md(DESC_S)+'</div><div class="muted" style="font-size:13px">Summaries in plain words. The official descriptors are published by IELTS at ielts.org.</div>';
 app.innerHTML=h;on("back",function(){go({v:"me"});});
}
var DESC_W="| Criterion | Band 5 | Band 6 | Band 7 | Band 8 |\n| --- | --- | --- | --- | --- |\n| Task response / achievement | Answers only part of the task; ideas thin or repeated | Answers all parts, but some ideas unclear or undeveloped | All parts; clear position; main ideas extended and supported | Fully answers; ideas well developed with relevant examples |\n| Coherence and cohesion | Some order; linking overused or wrong | Clear progression; linking can be mechanical | Logical order; one clear idea per paragraph; flexible linking | Smooth sequencing; linking hardly noticed |\n| Lexical resource | Limited range; errors make reading hard | Adequate range; some errors with less common words | Less common words and collocations; occasional slips | Wide, precise vocabulary; rare errors |\n| Grammatical range and accuracy | Mostly simple sentences; frequent errors | Mix of simple and complex; errors rarely block meaning | Variety of complex structures; many error-free sentences | Wide range; most sentences error-free |";
var DESC_S="| Criterion | Band 5 | Band 6 | Band 7 | Band 8 |\n| --- | --- | --- | --- | --- |\n| Fluency and coherence | Slow, pauses, repetition | Speaks at length; some hesitation | Speaks at length easily | Fluent; hesitates for ideas, not words |\n| Lexical resource | Enough for familiar topics | Discusses topics at length; paraphrases | Flexible; some idioms and collocations | Wide and precise; natural idiomatic use |\n| Grammatical range and accuracy | Basic forms fairly accurate | Mix of simple and complex | Range of complex structures; frequent error-free sentences | Wide range; mostly error-free |\n| Pronunciation | Mispronunciation causes strain | Generally clear | Easy to understand; good stress and intonation | Easy to understand throughout |";

/* ---------- Grammar: 105 topics ---------- */
var GR={list:null,levels:null,toefl:null,lessons:{},gen:{},p:null};
function GN(){return GR.list&&GR.list.length?GR.list.length:120;}
function GLV(){return GR.levels?Object.keys(GR.levels).map(Number).filter(function(x){return x>0;}).sort(function(a,b){return a-b;}):[1,2,3,4,5,6];}
var GSECS=[["rules","Rules"],["tables","Tables"],["examples","Examples"],["mistakes","Common mistakes"],["ielts","IELTS tips"],["quiz","Quiz"],["drills","Drills"],["test","Test"]];
function gInit(){
 S.g=S.g||{};var g=S.g;g.best=g.best||{};g.read=g.read||{};g.passed=g.passed||[];g.st=g.st||{};g.seen=g.seen||[];g.diff=g.diff||"exam";g.view=g.view||"level";
 if(!g.cur){g.cur=1;
  if(GR.list){var oldMap={};GR.list.forEach(function(t){if(t.old&&!oldMap[t.old])oldMap[t.old]=t.n;});
   (S.passed||[]).forEach(function(o){var n=oldMap[o];if(n&&g.passed.indexOf(n)<0){g.passed.push(n);g.best[n]=Math.max(g.best[n]||0,80);}});
   if(S.topic&&oldMap[S.topic])g.cur=oldMap[S.topic];}
 }
 return g;
}
function gLoad(){
 if(GR.list)return Promise.resolve();
 if(GR.p)return GR.p;
 GR.p=Promise.all([fetch("content/grammar.json").then(function(r){if(!r.ok)throw 0;return r.json();}),fetch("content/structure.json").then(function(r){return r.ok?r.json():null;}).catch(function(){return null;}),fetch("content/pw.json").then(function(r){return r.ok?r.json():null;}).catch(function(){return null;})]).then(function(a){
  GR.list=a[0].topics;GR.levels=a[0].levels;GR.toefl=a[1];GR.pw=a[2];
  if(S.g&&!S.g.cur)delete S.g.cur;
 });
 GR.p.catch(function(){GR.p=null;});
 return GR.p;
}
function gNeed(cb){if(GR.list){gInit();return true;}app.innerHTML=loading("Loading the Grammar course…");gLoad().then(function(){if(!quiz)cb();},function(){app.innerHTML='<div class="note">The Grammar course could not load. Check your connection and try again.</div>';});return false;}
function gT(n){return GR.list[n-1];}
function gTitle(n){return GR.list?gT(n).title:"Topic "+n;}
function gToefl(n){var t=gT(n);return t.toefl&&GR.toefl?GR.toefl.topics[t.toefl-1]:null;}
function gSecBody(secs,id){for(var i=0;i<secs.length;i++)if(secs[i].id===id)return secs[i].body||"";return "";}
function tagItems(arr,n){return (arr||[]).filter(function(x){return x&&x.q&&Array.isArray(x.o)&&x.o.length>1&&x.a>=0&&x.a<x.o.length;}).map(function(x){return Object.assign({},x,{s:"G",gt:n});});}

/* lesson for topic n: IELTS course lesson, structure lesson, or a Claude-written lesson kept for next time */
function gLesson(n){
 if(GR.lessons[n])return Promise.resolve(GR.lessons[n]);
 var t=gT(n),tf=gToefl(n),parts=[];
 if(t.old){var o=t.old;parts.push(loadDoc(levelPath(levelOf(o))).then(function(){var x=getTopic(o);return x?{kind:"ielts",secs:x.secs}:null;}));}
 return Promise.all(parts).then(function(r){
  var ie=r[0],L={n:n,secs:{},bank:[]};
  GSECS.slice(0,5).forEach(function(s){L.secs[s[0]]="";});
  if(ie){["rules","tables","examples","mistakes","ielts"].forEach(function(id){L.secs[id]=gSecBody(ie.secs,id);});var pr=ie.secs.filter(function(s){return s.id==="practice";})[0];if(pr&&pr.prac)L.bank=L.bank.concat(tagItems(pr.prac.items,n));}
  if(tf){var ts=tf.secs||[];
   if(!ie){L.secs.rules=gSecBody(ts,"rules");L.secs.tables=gSecBody(ts,"tables");L.secs.examples=gSecBody(ts,"examples");L.secs.mistakes=gSecBody(ts,"mistakes");L.secs.ielts=gSecBody(ts,"toefl");}
   else{if(gSecBody(ts,"rules"))L.secs.rules+="\n\n#### More rules\n"+gSecBody(ts,"rules");if(gSecBody(ts,"mistakes"))L.secs.mistakes+="\n\n#### Error-spotting traps\n"+gSecBody(ts,"mistakes");if(gSecBody(ts,"toefl"))L.secs.ielts+="\n\n#### Exam tips\n"+gSecBody(ts,"toefl");}
   L.bank=L.bank.concat(tagItems(tf.drills,n),tagItems(tf.quiz,n));
  }
  (gT(n).tx||[]).forEach(function(k){var x=GR.toefl&&GR.toefl.topics[k-1];if(!x)return;var xs=x.secs||[];
   if(gSecBody(xs,"rules"))L.secs.rules+="\n\n#### More: "+x.title+"\n"+gSecBody(xs,"rules");
   if(gSecBody(xs,"mistakes"))L.secs.mistakes+="\n\n#### Traps: "+x.title+"\n"+gSecBody(xs,"mistakes");
   L.bank=L.bank.concat(tagItems(x.drills,n),tagItems(x.quiz,n));tf=tf||x;});
  var tt=gT(n),PW=GR.pw;
  if(PW){(tt.pw||[]).forEach(function(k){var u=PW.units[k-1];if(!u)return;var base=!ie&&!tf;
    if(base){L.secs.rules=(u.rule?"**"+u.rule+"**\n\n":"")+(u.rules||"");L.secs.tables=(u.steps||[]).length?"#### How to solve\n"+u.steps.map(function(x,i){return "- Step "+(i+1)+": "+x;}).join("\n"):"";L.secs.examples=u.examples||"";L.secs.mistakes=u.mistakes||"";L.secs.ielts=u.tips||"";tf=tf||u;}
    else{L.secs.rules+="\n\n#### 🟧 Prepositions & Word Choice: "+u.title+"\n"+(u.rule?"**"+u.rule+"**\n\n":"")+(u.rules||"");if(u.examples)L.secs.examples+="\n\n#### 🟧 "+u.title+"\n"+u.examples;if(u.mistakes)L.secs.mistakes+="\n\n#### 🟧 "+u.title+"\n"+u.mistakes;if(u.tips)L.secs.ielts+="\n\n#### 🟧 "+u.title+"\n"+u.tips;}
    L.bank=L.bank.concat(tagItems(PW.q.filter(function(x){return x.pw===k;}),n));});
   var pbs=(tt.pb||[]).map(function(i){return PW.patterns[i];}).filter(Boolean);
   if(pbs.length){var cell=function(x){return String(x||"").replace(/\|/g,"/");};L.secs.rules+=pbs.map(function(p){return "\n\n#### 🟩 Pattern: "+cell(p[1])+"\n- **You see:** "+cell(p[2])+"\n- **Rule:** "+cell(p[3])+"\n- ✅ *"+cell(p[4])+"*\n- ❌ *"+cell(p[5])+"*";}).join("");
    L.secs.mistakes+="\n\n#### 🟩 Pattern traps\n"+pbs.map(function(p){return "- **"+cell(p[1])+":** "+cell(p[6]);}).join("\n");}}
  if(ie||tf){GR.lessons[n]=L;return L;}
  return gGenLesson(n);
 });
}
function gGenLesson(n){
 if(GR.gen[n])return GR.gen[n];
 var t=gT(n),ref=db?db.doc("glessons/T"+n):null;
 var p=(ref?ref.get().then(function(s){return s.exists?s.data():null;},function(){return null;}):Promise.resolve(null)).then(function(d){
  if(d&&d.secs&&d.bank)return d;
  if(!sample)throw {code:"no_sample"};
  return sample.json("You are writing one lesson of an IELTS Academic grammar course for Indonesian learners (target band 6.5 to 7). Everything in clear, simple English.\nCourse level: "+GR.levels[t.lv]+"\nCategory: "+t.cat+"\nTopic "+n+": "+t.title+"\n\nWrite the lesson as Markdown in five sections. Use only these Markdown features: '#### ' sub-headings, '- ' bullet lists, '| a | b |' tables with a '| --- |' line under the header, **bold**, *italic*.\n- rules: the rules, short and complete, with a mini example for each rule.\n- tables: one or two summary tables (forms, uses, signal words).\n- examples: 8 to 10 example sentences on IELTS topics (education, environment, technology, health, cities, charts), the key part in bold.\n- mistakes: a table | Wrong | Correct | Why | with 6 to 8 typical errors, including errors Indonesian learners often make.\n- ielts: how this grammar helps in Writing Task 1, Task 2 and Speaking, with 3 to 5 tips and model sentences.\nThen write 14 multiple-choice questions that test only this topic: about half Structure type (a sentence with ___ and 4 options that fill the blank) and half Written Expression type (a sentence where exactly 4 words or short phrases are marked like {A:word} {B:word} {C:word} {D:word}, options are those 4 marked texts in order, and the answer is the wrong one). One correct answer each, a one-sentence explanation, and spread the correct positions.\nReturn JSON only: {\"rules\":string,\"tables\":string,\"examples\":string,\"mistakes\":string,\"ielts\":string,\"questions\":[{\"q\":string,\"o\":[string],\"a\":number (0-based),\"e\":string,\"t\":\"sc\" or \"we\"}]}").then(function(r){
   if(!r||!r.rules||!r.examples)throw {code:"bad_output"};
   var bank=tagItems(r.questions,n).map(function(x){return {q:String(x.q),o:x.o.map(String),a:x.a,e:String(x.e||""),t:x.t==="we"?"we":"sc"};});
   if(bank.length<8)throw {code:"bad_output"};
   var doc={secs:{rules:String(r.rules),tables:String(r.tables||""),examples:String(r.examples),mistakes:String(r.mistakes||""),ielts:String(r.ielts||"")},bank:bank,by:"claude",date:today()};
   if(ref)ref.set(doc).catch(function(){});
   return doc;
  });
 }).then(function(d){var L={n:n,secs:d.secs,bank:tagItems(d.bank,n),gen:true};GR.lessons[n]=L;delete GR.gen[n];return L;},function(e){delete GR.gen[n];throw e;});
 GR.gen[n]=p;return p;
}

/* written-expression markup: {A:word} -> underlined word with its letter */
function qFmt(q){return esc(q).replace(/\{([A-D]):([^}]*)\}/g,'<u class="we">$2</u><sup class="we">$1</sup>');}

/* grammar stats */
function gRecord(r){var g=gInit();r.items.forEach(function(it,i){if(!it.gt)return;var s=g.st[it.gt]=g.st[it.gt]||{c:0,n:0};s.n++;if(r.ans[i]===it.a)s.c++;});}
function gAcc(n){var s=S.g.st[n];return s&&s.n?s.c/s.n:null;}
function gWeak(k){var g=gInit(),cand=[];GR.list.forEach(function(t){var a=gAcc(t.n);if(a!=null&&S.g.st[t.n].n>=3)cand.push([t.n,a]);});
 cand.sort(function(x,y){return x[1]-y[1];});var out=cand.filter(function(c){return c[1]<0.85;}).slice(0,k).map(function(c){return c[0];});
 for(var n=Math.max(1,g.cur-3);out.length<k&&n<=GN();n++)if(out.indexOf(n)<0&&g.passed.indexOf(n)<0)out.push(n);
 return out.slice(0,k);}
function gReadiness(){var p=S.g.passed.length;return p>=GN()-2?"Level 6 · C2: ready for band 8+ grammar":p>=100?"Level 5 · C1+ for IELTS":p>=85?"Level 4 · C1":p>=60?"Level 3 · B2":p>=30?"Level 2 · B1":"Level 1 · A2";}
function gStatusTag(n){var g=S.g,b=g.best[n];if(g.passed.indexOf(n)>=0)return '<span class="tag ok">✓ '+(b||80)+'%</span>';if(n===g.cur)return '<span class="tag">Next</span>';var rd=GSECS.slice(0,5).filter(function(s){return g.read[n+":"+s[0]];}).length;if(b!=null)return '<span class="tag warn">Best '+b+'%</span>';if(rd>=5)return '<span class="tag">Lesson done</span>';return '';}
function gNextOpen(){var g=S.g;for(var n=1;n<g.cur;n++)if(g.passed.indexOf(n)<0&&(g.best[n]!=null||GSECS.some(function(s){return g.read[n+":"+s[0]];})))return n;return 0;}

/* question pools */
var GPOOL=null;
function gPool(){
 if(GPOOL)return Promise.resolve(GPOOL);
 return Promise.all([1,2,3,4].map(function(l){return loadDoc(levelPath(l)).catch(function(){return null;});})).then(function(){
  var pool=[],oldMap={};GR.list.forEach(function(t){if(t.old&&!oldMap[t.old])oldMap[t.old]=t.n;});
  for(var o=1;o<=45;o++){var x=getTopic(o);if(!x)continue;var pr=x.secs.filter(function(s){return s.id==="practice";})[0];if(pr&&pr.prac)pool=pool.concat(tagItems(pr.prac.items,oldMap[o]));}
  if(GR.toefl){var tmap={};GR.list.forEach(function(t){if(t.toefl&&!tmap[t.toefl])tmap[t.toefl]=t.n;(t.tx||[]).forEach(function(k){if(!tmap[k])tmap[k]=t.n;});});
   GR.toefl.topics.forEach(function(tt,i){pool=pool.concat(tagItems(tt.drills,tmap[i+1]),tagItems(tt.quiz,tmap[i+1]));});
   ((GR.toefl.mock||[])[0]||[]).forEach(function(x){if(x.topic)pool=pool.concat(tagItems([x],tmap[x.topic]));});}
   if(GR.pw){var pmap={};GR.list.forEach(function(t){(t.pw||[]).forEach(function(k){if(!pmap[k])pmap[k]=t.n;});});GR.pw.q.forEach(function(x){if(pmap[x.pw])pool=pool.concat(tagItems([x],pmap[x.pw]));});}
  Object.keys(GR.lessons).forEach(function(k){if(GR.lessons[k].gen)pool=pool.concat(GR.lessons[k].bank);});
  GPOOL=pool;return pool;
 });
}
function pick(pool,k,filter){var a=shuffle(filter?pool.filter(filter):pool),seen={},out=[];for(var i=0;i<a.length&&out.length<k;i++){var h=hashq(a[i].q);if(seen[h])continue;seen[h]=1;out.push(a[i]);}return out;}
function gMix(items){return items.map(function(x){if(x.t==="we")return x;var idx=x.o.map(function(_,i){return i;}),sh=shuffle(idx);return Object.assign({},x,{o:sh.map(function(i){return x.o[i];}),a:sh.indexOf(x.a)});});}
function gSeenAdd(qs){var g=S.g;qs.forEach(function(q){var h=hashq(q.q);if(g.seen.indexOf(h)<0)g.seen.push(h);});if(g.seen.length>1500)g.seen=g.seen.slice(-1500);}

var GDIFF={easy:"a little easier than the IELTS level (clear, common vocabulary)",exam:"at a realistic IELTS band 6.5 to 7 level",hard:"harder than exam level, testing fine distinctions (band 8 level)"};
function gGenQs(topics,count,diff,extra){
 if(!sample)return Promise.reject({code:"no_sample"});
 var g=S.g,avoid=g.seen.slice(-40).length;
 var tl=topics?topics.map(function(n){return n+". "+gTitle(n);}).join("; "):"any topics from a complete English grammar course for IELTS Academic (tenses, agreement, articles, clauses, conditionals, passive, comparison, parallel structure, word forms, prepositions, punctuation)";
 return sample.json("Write "+count+" new multiple-choice English grammar questions for an Indonesian learner preparing for IELTS Academic. Difficulty: "+GDIFF[diff||g.diff]+". Topics: "+tl+".\nUse academic sentences on IELTS themes (education, environment, health, technology, cities, data in charts). "+(extra||"")+"\nMix two types, about half each:\n1. Structure (\"t\":\"sc\"): a sentence with ___ and 4 options; exactly one makes the sentence correct.\n2. Written Expression (\"t\":\"we\"): a full sentence where exactly 4 words or short phrases are marked {A:...} {B:...} {C:...} {D:...} in order; the options are those 4 marked texts; the answer is the ONE that is wrong.\nEach question has a one-sentence explanation that names the rule and gives the fix, and \"topic\": the number of the topic it tests"+(topics?" from the list":" (0 if unsure)")+". Spread the correct positions. Make every question different from common textbook items.\nReturn JSON only: {\"questions\":[{\"q\":string,\"o\":[string,string,string,string],\"a\":number,\"e\":string,\"t\":\"sc\"|\"we\",\"topic\":number}]}").then(function(r){
  var qs=(r&&r.questions||[]).filter(function(x){return x&&typeof x.q==="string"&&Array.isArray(x.o)&&x.o.length===4&&x.a>=0&&x.a<4&&S.g.seen.indexOf(hashq(x.q))<0;});
  if(qs.length<Math.min(3,count))throw {code:"bad_output"};
  return qs.map(function(x){var tp=+x.topic;if(topics&&topics.indexOf(tp)<0)tp=topics[0];return {q:String(x.q),o:x.o.map(String),a:x.a,e:String(x.e||""),t:x.t==="we"?"we":"sc",s:"G",gt:tp>0&&tp<=GN()?tp:0};});
 });
}
function gGenMany(topics,total,diff,extra,prog){var out=[],batch=Math.min(20,total);function step(){if(out.length>=total)return Promise.resolve(out.slice(0,total));if(prog)prog(out.length,total);return gGenQs(topics,Math.min(batch,total-out.length),diff,extra).then(function(q){out=out.concat(q);return step();},function(e){if(out.length>=Math.min(total,8))return out;throw e;});}return step();}
function gFinish(label,r,extra){gRecord(r);gSeenAdd(r.items);logAct("Grammar",label,r.c,r.n);return extra||"";}

/* ---------- Grammar menu ---------- */
var GQ="";
function vGrammar(){
 if(!gNeed(vGrammar))return;var g=S.g,cur=g.cur,ct=gT(cur),open=gNextOpen();
 var h='<div class="muted">IELTS Coach · Grammar</div><h1>✏️ Grammar</h1><div class="muted">'+g.passed.length+' of '+GN()+' topics passed · '+esc(gReadiness())+'</div><div class="progress ok"><div style="width:'+Math.round(g.passed.length/GN()*100)+'%"></div></div>';
 h+='<div class="card hero"><div class="between"><span class="tag">Next lesson</span>'+gStatusTag(cur)+'</div><h2 style="margin:8px 0 2px">'+cur+'. '+esc(ct.title)+''+'</h2><div class="muted">'+esc(GR.levels[ct.lv])+' · '+esc(ct.cat)+(g.best[cur]!=null?' · best '+g.best[cur]+'%':'')+'</div><button class="btn" id="gNext">Open lesson</button>'+(open?'<button class="btn sec" id="gOpen2">Also finish: '+open+'. '+esc(gTitle(open))+'</button>':'')+'</div>';
 h+='<div class="skillgrid">'+
  gCard("gWeak","🎯","Weak-topic trainer","12 questions from your 4 weakest topics")+
  gCard("gMap","🗺️","Topic map","All "+GN()+" topics, coloured by score")+
  gCard("gXray","🔬","Sentence X-ray","See the subject, verb, object and modifiers")+
  gCard("gSpeed","⚡","Speed drill","20 questions against the clock")+
  gCard("gAdv","🚀","Advanced set","10 questions above exam level")+
  gCard("gRw","✍️","Rewrite practice","Make a sentence more academic; Claude marks it")+'</div>';
 h+='<div class="card"><b>Difficulty for new questions by Claude</b><div class="row" style="margin-top:6px">'+[["easy","Easy"],["exam","Exam"],["hard","Hard"]].map(function(d){return '<button class="pill'+(g.diff===d[0]?' on':'')+'" data-gd="'+d[0]+'">'+d[1]+'</button>';}).join("")+'</div></div>';
 h+='<h2>Tests</h2><div class="skillgrid">'+
  gCard("gMini","📝","Mini test","15 questions · 10 min")+
  gCard("gFull","🏁","Full section","40 questions · 25 min")+
  gCard("gFresh","🎲","Fresh mixed set","10 new questions by Claude")+
  gCard("gNew","🆕","New full section","40 new questions by Claude")+
  gCard("gPlace","🧭","Placement check","20 questions · finds your start topic")+
  gCard("gMist","📒","Mistake notebook",S.mistakes.filter(function(m){return /Grammar/.test(m.src||"");}).length+" grammar items")+'</div>';
 h+='<details class="card"><summary><b>How it works</b></summary><div class="lesson" style="margin-top:8px">'+md("Two question types:\n- **Complete the sentence**: choose the words that complete the sentence.\n- **Find the error**: four parts are underlined; find the one that is wrong.\n\nThe 4-step method:\n- 1) Find the subject and the main verb.\n- 2) Check connectors and clauses (who, which, that, because, although).\n- 3) Check agreement and forms (singular or plural, tense, word form).\n- 4) Check lists and fixed phrases (parallel structure, prepositions).\n\nEach topic: read Rules, Tables, Examples, Common mistakes and IELTS tips, do the Quiz and Drills, then pass the Test with 80% to open the next topic.")+'</div></details>';
 h+='<h2>All '+GN()+' topics</h2><div class="row"><button class="pill'+(g.view==="level"?' on':'')+'" data-gv="level">By level</button><button class="pill'+(g.view==="cat"?' on':'')+'" data-gv="cat">By category</button></div><input id="gSearch" class="dinput" placeholder="Search topics, e.g. passive, articles" value="'+esc(GQ)+'" style="width:100%;margin-top:8px"><div id="gList">'+gListHTML()+'</div>';
 app.innerHTML=h;
 on("gNext",function(){go({v:"topic",n:cur,sec:gFirstSec(cur)});});on("gOpen2",function(){go({v:"topic",n:open,sec:gFirstSec(open)});});
 on("gWeak",gStartWeak);on("gMap",function(){go({v:"gmap"});});on("gXray",function(){go({v:"gxray"});});on("gSpeed",gStartSpeed);on("gAdv",function(){gStartGen("Advanced set",null,10,"hard","Use advanced structures: inversion, cleft sentences, participle clauses, nominalisation, subjunctive.");});on("gRw",function(){GRW=null;go({v:"grw"});});
 on("gMini",function(){gStartBank("Mini test",15,600);});on("gFull",function(){gStartBank("Full section",40,1500);});on("gFresh",function(){gStartGen("Fresh mixed set",null,10);});on("gNew",function(){gStartGen("New full section",null,40,null,null,1500);});on("gPlace",gStartPlace);on("gMist",function(){go({v:"mistakes"});});
 onAll("[data-gd]",function(e){g.diff=e.getAttribute("data-gd");save();render();});
 onAll("[data-gv]",function(e){g.view=e.getAttribute("data-gv");save();render();});
 var si=document.getElementById("gSearch");if(si)si.oninput=function(){GQ=si.value;document.getElementById("gList").innerHTML=gListHTML();bindGList();};
 bindGList();
}
function gCard(id,ic,t,sub){return '<div class="card tap" id="'+id+'" role="button" tabindex="0"><div class="big">'+ic+'</div><b>'+esc(t)+'</b><div class="muted">'+esc(sub)+'</div></div>';}
function gFirstSec(n){var g=S.g;for(var i=0;i<5;i++)if(!g.read[n+":"+GSECS[i][0]])return GSECS[i][0];return "test";}
function gListHTML(){
 var g=S.g,q=GQ.trim().toLowerCase(),groups=[],by={};
 GR.list.forEach(function(t){if(q&&(t.n+". "+t.title+" "+t.cat).toLowerCase().indexOf(q)<0)return;var k=g.view==="cat"?t.cat:GR.levels[t.lv];if(!by[k]){by[k]=[];groups.push(k);}by[k].push(t);});
 if(!groups.length)return '<div class="note" style="margin-top:10px">No topic matches “'+esc(GQ)+'”.</div>';
 if(g.view==="cat")groups.sort();
 return groups.map(function(k){var ts=by[k],np=ts.filter(function(t){return g.passed.indexOf(t.n)>=0;}).length;
  return '<h3>'+esc(k)+' <span class="muted" style="font-weight:400">'+np+'/'+ts.length+'</span></h3><div class="card"><ul class="list">'+ts.map(function(t){return '<li class="tap" data-gt="'+t.n+'"><div class="between"><div><b>'+t.n+'.</b> '+esc(t.title)+''+(g.view==="cat"?'<div class="muted">'+esc(GR.levels[t.lv])+'</div>':'')+'</div><div style="white-space:nowrap">'+gStatusTag(t.n)+' ›</div></div></li>';}).join("")+'</ul></div>';}).join("");
}
function bindGList(){onAll("[data-gt]",function(e){var n=+e.getAttribute("data-gt");go({v:"topic",n:n,sec:gFirstSec(n)});});}

/* ---------- Grammar topic page ---------- */
function vTopic(){
 if(!gNeed(vTopic))return;var n=route.n,t=gT(n),g=S.g;if(!t){go({v:"grammar"});return;}
 var L=GR.lessons[n];
 var head=backBtn("Grammar")+'<div class="muted">'+esc(GR.levels[t.lv])+' · '+esc(t.cat)+' · Topic '+n+' of '+GN()+'</div><h1>'+esc(t.title)+''+'</h1>';
 if(!L){app.innerHTML=head+loading(t.old||t.toefl?"Loading lesson…":"Claude is writing this lesson. The first time takes about 30–60 seconds; after that it opens instantly.");on("back",function(){go({v:"grammar"});});
  gLesson(n).then(function(){if(route.v==="topic"&&route.n===n&&!quiz)render();},function(e){if(route.v!=="topic"||route.n!==n)return;app.innerHTML=head+'<div class="note">'+(e&&e.code==="no_sample"?"This lesson is written by Claude, which is not available in this view. Open the app from its claude.ai link while signed in.":"The lesson could not load right now. Try again in a minute.")+'</div><button class="btn sec" id="gRetry">Try again</button>';on("back",function(){go({v:"grammar"});});on("gRetry",render);});return;}
 var sec=route.sec||"rules";if(!GSECS.some(function(s){return s[0]===sec;}))sec="rules";
 var h=head+'<div class="pills">'+GSECS.map(function(s){var done=s[0]==="test"?g.passed.indexOf(n)>=0:!!g.read[n+":"+s[0]];return '<button class="pill'+(s[0]===sec?' on':'')+'" data-sec="'+s[0]+'">'+(done?'<span class="ck">✓</span> ':'')+esc(s[1])+'</button>';}).join("")+'</div>';
 if(sec==="quiz"){h+='<div class="card"><b>Quiz</b><div class="muted">6 questions on this topic with explanations.</div><button class="btn" id="tpQuiz">Start quiz (6)</button></div>';}
 else if(sec==="drills"){h+='<div class="card"><b>Drills by Claude</b><div class="muted">New questions on this topic every time; questions you have seen are skipped. Difficulty: '+esc({easy:"Easy",exam:"Exam",hard:"Hard"}[g.diff])+' (change it on the Grammar page).</div><div class="row" style="margin-top:6px">'+[10,20,50,100].map(function(k){return '<button class="btn sec small" data-dr="'+k+'">'+k+' questions</button>';}).join("")+'</div></div><div class="card"><b>Rewrite practice</b><div class="muted">Rewrite a sentence using this topic. Claude marks it.</div><button class="btn sec" id="tpRw">Start rewrite practice</button></div>';}
 else if(sec==="test"){var b=g.best[n];h+='<div class="card"><b>Topic test</b><div class="muted">8 questions. 80% passes the topic and opens the next one.'+(b!=null?' Best so far: '+b+'%.':'')+'</div><button class="btn" id="tpTest">Start the test (8)</button></div>';}
 else{var body=L.secs[sec]||"";var key=n+":"+sec,isRead=!!g.read[key];
  h+='<div class="card lesson">'+(body?md(body):'<p class="muted">This part has nothing extra for this topic. Mark it as read and move on.</p>')+'</div>'+(L.gen?'<div class="muted" style="font-size:13px">Lesson written by Claude for this course.</div>':'')+idHelpHTML("G"+key,body);
  h+='<button class="btn '+(isRead?'ghost':'')+'" id="tpRead">'+(isRead?'✓ Read':'Mark as read and continue (+5 XP)')+'</button>';}
 h+='<div class="row" style="margin-top:14px">'+(n>1?'<button class="btn ghost small" id="tpPrev">‹ Topic '+(n-1)+'</button>':'')+(n<GN()?'<button class="btn ghost small" id="tpNextT">Topic '+(n+1)+' ›</button>':'')+(n!==g.cur&&g.passed.indexOf(n)<0?'<button class="btn ghost small" id="tpSet">Make this my next lesson</button>':'')+'</div>';
 app.innerHTML=h;if(typeof bindIdHelp==="function")bindIdHelp();
 on("back",function(){go({v:"grammar"});});
 onAll("[data-sec]",function(e){route.sec=e.getAttribute("data-sec");render();window.scrollTo(0,0);});
 on("tpRead",function(){var key=n+":"+sec;if(!g.read[key]){g.read[key]=1;addXP(5);logAct("Grammar","Read T"+n+" "+sec,null,null);save();}var i=GSECS.map(function(s){return s[0];}).indexOf(sec);route.sec=GSECS[Math.min(i+1,GSECS.length-1)][0];render();window.scrollTo(0,0);});
 on("tpQuiz",function(){gTopicQuiz(n,6,"Quiz");});
 on("tpTest",function(){gTopicQuiz(n,8,"Test");});
 onAll("[data-dr]",function(e){var k=+e.getAttribute("data-dr");gStartGen("Drills · Topic "+n,[n],k,null,null,null,{v:"topic",n:n,sec:"drills"});});
 on("tpRw",function(){GRW={topic:n};go({v:"grw"});});
 on("tpPrev",function(){go({v:"topic",n:n-1,sec:gFirstSec(n-1)});});on("tpNextT",function(){go({v:"topic",n:n+1,sec:gFirstSec(n+1)});});
 on("tpSet",function(){g.cur=n;save();toast("Topic "+n+" is now your next lesson.");render();});
}
function gTopicQuiz(n,k,kind){
 var L=GR.lessons[n],used=S.g["used"+n]||[],bank=L.bank.filter(function(x){return used.indexOf(hashq(x.q))<0||kind==="Test";});
 var items=pick(kind==="Test"?L.bank:bank.length>=k?bank:L.bank,k);
 var back={v:"topic",n:n,sec:kind==="Test"?"test":"quiz"};
 function fin(r){
  if(kind==="Quiz"){S.g["used"+n]=(S.g["used"+n]||[]).concat(items.map(function(x){return hashq(x.q);})).slice(-30);}
  var extra="";
  if(kind==="Test"){var g=S.g;if(r.pct>(g.best[n]||0)||g.best[n]==null)g.best[n]=Math.max(g.best[n]||0,r.pct);
   if(r.pct>=80){if(g.passed.indexOf(n)<0){g.passed.push(n);addXP(20);}if(n===g.cur){var nx=n+1;while(nx<=GN()&&g.passed.indexOf(nx)>=0)nx++;g.cur=Math.min(nx,GN());}
    extra='<div class="card"><span class="tag ok">Passed</span> Topic '+n+' is done.'+(n<GN()?' Next: '+g.cur+'. '+esc(gTitle(g.cur))+'.':'')+'</div>'+(n<GN()?'<button class="btn" id="gResNext">Open topic '+g.cur+'</button>':'');}
   else extra='<div class="card"><span class="tag bad">Below 80%</span> Read the Common mistakes part again, do some Drills, then retry.</div>';}
  return gFinish(kind+" · Topic "+n,r,extra);
 }
 function startWith(it){runQuiz({title:kind+" · Topic "+n+": "+gTitle(n),src:"Grammar T"+n,items:gMix(it),onFinish:fin,back:back,again:function(){gTopicQuiz(n,k,kind);},afterRender:function(){on("gResNext",function(){quiz=null;go({v:"topic",n:S.g.cur,sec:gFirstSec(S.g.cur)});});}});}
 if(items.length>=k||!sample){if(!items.length){toast("No saved questions for this topic yet.");return;}startWith(items);return;}
 runQuiz({title:kind+" · Topic "+n+": "+gTitle(n),src:"Grammar T"+n,back:back,gen:function(){return gGenQs([n],k-items.length).then(function(q){return {items:gMix(items.concat(q)).slice(0,k)};});},fallback:function(){return {items:gMix(items)};},onFinish:fin,again:function(){gTopicQuiz(n,k,kind);},afterRender:function(){on("gResNext",function(){quiz=null;go({v:"topic",n:S.g.cur,sec:gFirstSec(S.g.cur)});});}});
}
function gStartGen(title,topics,count,diff,extra,limit,back){
 back=back||{v:"grammar"};
 runQuiz({title:title,src:"Grammar",back:back,limit:limit||null,gen:function(){return gGenMany(topics,count,diff,extra,function(a,b){var m=document.querySelector("#app .muted");if(m&&quiz&&quiz.loading)m.textContent="Claude is writing questions: "+a+" of "+b+" ready…";}).then(function(q){return {items:q};});},
  fallback:function(){return GPOOL?{items:gMix(pick(GPOOL,Math.min(count,20),topics?function(x){return topics.indexOf(x.gt)>=0;}:null))}:null;},
  onFinish:function(r){return gFinish(title,r);},again:function(){gStartGen(title,topics,count,diff,extra,limit,back);}});
}
function gStartBank(title,k,limit){app.innerHTML=loading("Preparing questions…");gPool().then(function(pool){runQuiz({title:title,src:"Grammar",limit:limit,items:gMix(pick(pool,k)),back:{v:"grammar"},onFinish:function(r){return gFinish(title,r);},again:function(){gStartBank(title,k,limit);}});});}
function gStartWeak(){var w=gWeak(4);app.innerHTML=loading("Preparing your weak-topic set…");gPool().then(function(pool){
 var items=[];w.forEach(function(n){items=items.concat(pick(pool,3,function(x){return x.gt===n;}));});
 var title="Weak-topic trainer",info='<div class="card"><b>Topics in this set</b><ul>'+w.map(function(n){var a=gAcc(n);return '<li>'+n+'. '+esc(gTitle(n))+(a!=null?' ('+Math.round(a*100)+'%)':'')+'</li>';}).join("")+'</ul></div>';
 var cfg={title:title,src:"Grammar",back:{v:"grammar"},onFinish:function(r){return gFinish(title,r,info);},again:gStartWeak};
 if(items.length>=12||!sample){if(!items.length){toast("Do a few quizzes first so the app can find your weak topics.");go({v:"grammar"});return;}cfg.items=gMix(items);runQuiz(cfg);return;}
 cfg.gen=function(){return gGenQs(w,12-items.length).then(function(q){return {items:gMix(items).concat(q)};});};cfg.fallback=function(){return {items:gMix(items)};};runQuiz(cfg);
});}
var GSPEED=37;
function gStartSpeed(){app.innerHTML=loading("Preparing the speed drill…");gPool().then(function(pool){
 runQuiz({title:"Speed drill ("+GSPEED+" s per question)",src:"Grammar",perQ:GSPEED,items:gMix(pick(pool,20)),back:{v:"grammar"},onFinish:function(r){return gFinish("Speed drill",r,'<div class="card"><b>Next round</b><div class="row" style="margin-top:6px"><button class="pill'+(GSPEED===37?' on':'')+'" id="spd37">37 s (exam pace)</button><button class="pill'+(GSPEED===30?' on':'')+'" id="spd30">30 s (fast)</button></div></div>');},again:gStartSpeed,afterRender:function(){on("spd37",function(){GSPEED=37;toast("Next round: 37 s per question");});on("spd30",function(){GSPEED=30;toast("Next round: 30 s per question");});}});
});}
function gStartPlace(){app.innerHTML=loading("Preparing the placement check…");gPool().then(function(pool){
 var items=[];[1,2,3,4,5].forEach(function(l){items=items.concat(pick(pool,4,function(x){return x.gt&&gT(x.gt).lv===l;}));});
 runQuiz({title:"Placement check",src:"Grammar",items:gMix(items),back:{v:"grammar"},onFinish:function(r){
  var by={};r.items.forEach(function(it,i){var l=gT(it.gt).lv;by[l]=by[l]||{c:0,n:0};by[l].n++;if(r.ans[i]===it.a)by[l].c++;});
  var start=5;for(var l=1;l<=5;l++){if(by[l]&&by[l].c/by[l].n<0.75){start=l;break;}}
  var first=GR.list.filter(function(t){return t.lv===start;})[0].n;S.g.cur=first;
  return gFinish("Placement check",r,'<div class="card"><b>Your starting point</b><div class="tbl"><table><tr><th>Level</th><th>Score</th></tr>'+GLV().map(function(l){return by[l]?'<tr><td>'+esc(GR.levels[l])+'</td><td>'+by[l].c+'/'+by[l].n+'</td></tr>':'';}).join("")+'</table></div><p>Start at <b>Topic '+first+': '+esc(gTitle(first))+'</b>. You can still open any earlier topic.</p></div>');
 },again:gStartPlace});
});}

/* topic map */
function vGmap(){if(!gNeed(vGmap))return;var g=S.g;
 var h=backBtn("Grammar")+'<h1>🗺️ Topic map</h1><div class="muted">Green: passed · amber: started · red: under 50% · grey: not started. Tap a square to open the topic.</div>';
 GLV().forEach(function(l){h+='<h3>'+esc(GR.levels[l])+'</h3><div class="gmap">'+GR.list.filter(function(t){return t.lv===l;}).map(function(t){var b=g.best[t.n],a=gAcc(t.n),c=g.passed.indexOf(t.n)>=0?"ok":(b!=null&&b<50)||(a!=null&&a<0.5)?"bad":(b!=null||a!=null)?"warn":"";return '<button class="gm '+c+(t.n===g.cur?' cur':'')+'" data-gt="'+t.n+'" title="'+esc(t.n+". "+t.title)+'">'+t.n+'</button>';}).join("")+'</div>';});
 app.innerHTML=h;on("back",function(){go({v:"grammar"});});bindGList();}

/* Sentence X-ray */
var GXR=null;
var XR_ROLES={S:["Subject","var(--accent)"],V:["Verb","var(--bad)"],O:["Object","var(--ok)"],C:["Complement","#8a5cf5"],M:["Modifier","var(--warn)"],J:["Connector","var(--muted)"]};
function gXraySentences(){var a=[];if(GR.toefl)GR.toefl.topics.forEach(function(t){t.drills.forEach(function(d){if(d.fix&&d.fix.length<140)a.push(d.fix);});});return a.length?a:["The number of students who study abroad has risen sharply since 2010."];}
function vGxray(){if(!gNeed(vGxray))return;GXR=GXR||{s:shuffle(gXraySentences())[0],r:null,busy:false};
 var h=backBtn("Grammar")+'<h1>🔬 Sentence X-ray</h1><div class="muted">Type or paste any sentence, or take one from the course. Claude marks the subject, main verb, object, complement, modifiers and connectors of each clause.</div>';
 h+='<textarea id="xrIn" rows="3" style="min-height:90px">'+esc(GXR.s)+'</textarea><div class="row"><button class="btn small" id="xrGo"'+(GXR.busy?' disabled':'')+'>'+(GXR.busy?'Analysing…':'X-ray this sentence')+'</button><button class="btn sec small" id="xrNew">New sentence</button></div>';
 if(GXR.r){var r=GXR.r;h+='<div class="card"><div class="xr">'+r.parts.map(function(p){var ro=XR_ROLES[p.r]||["Other","var(--line)"];return '<span class="xrp" style="border-color:'+ro[1]+'"><span>'+esc(p.t)+'</span><small style="color:'+ro[1]+'">'+ro[0]+'</small></span>';}).join(" ")+'</div>'+(r.note?'<div class="expl" style="margin-top:10px">'+esc(r.note)+'</div>':'')+'</div>';}
 h+='<div class="card"><b>Key</b><div class="row" style="margin-top:6px">'+Object.keys(XR_ROLES).map(function(k){return '<span class="tag" style="background:none;border:1.5px solid '+XR_ROLES[k][1]+';color:var(--text)">'+XR_ROLES[k][0]+'</span>';}).join("")+'</div></div>';
 if(!sample)h+='<div class="note">Sentence X-ray needs Claude, which is not available in this view.</div>';
 app.innerHTML=h;on("back",function(){go({v:"grammar"});});
 on("xrNew",function(){GXR={s:shuffle(gXraySentences())[0],r:null};render();});
 on("xrGo",function(){var s=document.getElementById("xrIn").value.trim();if(!s||!sample)return;GXR.s=s;GXR.busy=true;GXR.r=null;render();
  sample.json("Analyse the grammar of this English sentence for a learner. Split the WHOLE sentence, in order and without changing or dropping any words, into chunks, and label each chunk with its role in its clause: S (subject), V (verb or verb phrase, including auxiliaries), O (object), C (complement after be/seem/become), M (modifier: adverbials, prepositional phrases, participle phrases, appositives, relative clauses as one chunk), J (connector: conjunctions, relative pronouns starting a clause, linking words). If the sentence has an error, still label it and explain the error in the note.\nSentence: "+s.slice(0,400)+"\nReturn JSON only: {\"parts\":[{\"t\":string,\"r\":\"S\"|\"V\"|\"O\"|\"C\"|\"M\"|\"J\"}],\"note\":string (2-3 short sentences: the main clause, any other clauses, and any error)}",{modelTier:"quick"}).then(function(r){
   if(!r||!Array.isArray(r.parts)||!r.parts.length)throw {code:"bad_output"};GXR.r={parts:r.parts.filter(function(p){return p&&p.t;}),note:String(r.note||"")};GXR.busy=false;addXP(3);save();if(route.v==="gxray")render();
  },function(){GXR.busy=false;toast("Claude could not analyse this right now. Try again.");if(route.v==="gxray")render();});});
}

/* Rewrite practice (third IELTS question type, marked by Claude) */
var GRW=null;
function vGrw(){if(!gNeed(vGrw))return;GRW=GRW||{};var n=GRW.topic;
 var h=backBtn(n?"Topic "+n:"Grammar")+'<h1>✍️ Rewrite practice</h1><div class="muted">'+(n?'Topic '+n+': '+esc(gTitle(n)):'Make everyday sentences sound academic (nominalisation, passive, complex sentences, hedging).')+'</div>';
 if(!sample){h+='<div class="note">Rewrite practice needs Claude, which is not available in this view.</div>';app.innerHTML=h;on("back",gRwBack);return;}
 if(!GRW.task){h+=loading("Claude is choosing a sentence…");app.innerHTML=h;on("back",gRwBack);if(!GRW.busy){GRW.busy=true;
  sample.json("Give one IELTS-style sentence for an Indonesian learner (B1-B2) to rewrite. "+(n?"The rewrite must practise this grammar topic: "+gTitle(n)+".":"The rewrite should make it more academic, for example with nominalisation, the passive, a participle clause or hedging.")+" Give a clear instruction and one model answer.\nReturn JSON only: {\"sentence\":string,\"instruction\":string,\"model\":string}",{modelTier:"quick"}).then(function(r){if(!r||!r.sentence)throw 0;GRW.task=r;GRW.busy=false;if(route.v==="grw")render();},function(){GRW.busy=false;toast("Claude is busy. Try again.");gRwBack();});}return;}
 var t=GRW.task;h+='<div class="card"><div class="muted">'+esc(t.instruction)+'</div><p style="font-size:18px;font-weight:600">'+esc(t.sentence)+'</p></div><textarea id="rwIn" rows="3" style="min-height:90px" placeholder="Your sentence">'+esc(GRW.ans||"")+'</textarea>';
 if(GRW.res){var r=GRW.res;h+='<div class="expl">'+(r.ok?'✅ ':'❌ ')+esc(r.feedback)+'</div><div class="card"><b>Model answer</b><p>'+esc(t.model)+'</p></div><button class="btn" id="rwNext">Next sentence</button>';}
 else h+='<button class="btn" id="rwCheck"'+(GRW.busy?' disabled':'')+'>'+(GRW.busy?'Claude is marking…':'Check my sentence')+'</button><button class="btn ghost" id="rwShow">Show the model answer</button>';
 app.innerHTML=h;on("back",gRwBack);
 on("rwNext",function(){GRW={topic:n};render();});
 on("rwShow",function(){GRW.res={ok:false,feedback:"Compare your idea with the model answer."};render();});
 on("rwCheck",function(){var a=document.getElementById("rwIn").value.trim();if(!a)return;GRW.ans=a;GRW.busy=true;render();
  sample.json("You mark a sentence-rewriting exercise for an IELTS learner.\nTask: "+t.instruction+"\nOriginal: "+t.sentence+"\nModel: "+t.model+"\nLearner's answer: "+a.slice(0,500)+"\nDecide if the learner's answer is grammatically correct, keeps the meaning and follows the instruction (it does not need to match the model). Give short, kind feedback (max 50 words) naming any error and the fix.\nReturn JSON only: {\"ok\":boolean,\"feedback\":string}",{modelTier:"quick"}).then(function(r){GRW.busy=false;GRW.res={ok:!!(r&&r.ok),feedback:String(r&&r.feedback||"")};if(GRW.res.ok)addXP(5);logAct("Grammar","Rewrite"+(n?" T"+n:""),GRW.res.ok?1:0,1);if(n){var s=S.g.st[n]=S.g.st[n]||{c:0,n:0};s.n++;if(GRW.res.ok)s.c++;}save();if(route.v==="grw")render();},function(){GRW.busy=false;toast("Claude could not mark this right now.");if(route.v==="grw")render();});});
}
function gRwBack(){var n=GRW&&GRW.topic;GRW=null;go(n?{v:"topic",n:n,sec:"drills"}:{v:"grammar"});}

/* quiz extras: per-question timer, section time limit, grammar stats */
var QX={t:null,lim:null};
function quizExtras(){
 clearInterval(QX.t);QX.t=null;if(!quiz||quiz.loading||quiz.done)return;var cfg=quiz.cfg,picked=quiz.ans[quiz.i];
 var bar=document.createElement("div");bar.className="qclock";
 if(cfg.limit){if(!quiz.t0)quiz.t0=Date.now();}
 if(cfg.perQ&&picked==null){if(quiz.qi!==quiz.i){quiz.qi=quiz.i;quiz.qt0=Date.now();}}
 function tick(){if(!quiz||quiz.done){clearInterval(QX.t);return;}var parts=[];
  if(cfg.perQ&&quiz.ans[quiz.i]==null){var left=Math.max(0,cfg.perQ-Math.floor((Date.now()-quiz.qt0)/1000));parts.push("⏱ "+left+" s");if(left<=0){clearInterval(QX.t);quiz.ans[quiz.i]=-1;addMistake(quiz.items[quiz.i],cfg.src||cfg.title);render();return;}}
  if(cfg.limit){var rem=Math.max(0,cfg.limit-Math.floor((Date.now()-quiz.t0)/1000));parts.push("Time left "+Math.floor(rem/60)+":"+("0"+rem%60).slice(-2));if(rem<=0){clearInterval(QX.t);toast("Time is up.");finishQuiz();return;}}
  bar.textContent=parts.join(" · ");}
 if(cfg.perQ||cfg.limit){var p=app.querySelector(".progress");if(p)p.parentNode.insertBefore(bar,p.nextSibling);tick();QX.t=setInterval(tick,500);}
}

/* ---------- skill hubs (Listening, Reading, Speaking) ---------- */
function latestBand(k){var s=bandSeries()[k];return s.length?s[s.length-1].b:null;}
function hubHead(k,sub){var b=latestBand(k);return skillTabs({L:"listening",R:"reading",S:"speaking"}[k])+'<h1>'+SKILLS[k].icon+' '+SKILLS[k].name+'</h1><div class="card hero"><div class="between"><div><div class="muted">Latest estimate</div><b style="font-size:26px">'+fb(b)+'</b></div><div style="text-align:right"><div class="muted">Target</div><b style="font-size:26px">'+fb(S.target)+'</b></div></div><div class="muted" style="margin-top:6px">'+esc(sub)+'</div>'+ESTNOTE+'</div>';}
function hubList(rows){return '<div class="card"><ul class="list">'+rows.map(function(r){return '<li class="tap" data-hub="'+r[0]+'"><div class="between"><div><b>'+r[1]+'</b><div class="muted">'+esc(r[2])+'</div></div><span>'+(r[3]||'›')+'</span></div></li>';}).join("")+'</ul></div>';}
function tipsCard(t){return '<details class="card"><summary><b>💡 Tips</b></summary><ul>'+t.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul></details>';}
var HUBGO={
 lLearn:function(){go({v:"skill",k:"L",sec:"overview"});},lTest:function(){go({v:"extest",k:"L"});},lTypes:function(){go({v:"extypes",k:"L"});},lSpell:function(){SPS=null;go({v:"spell"});},lPrac:function(){go({v:"skill",k:"L",sec:"practice"});},
 rLearn:function(){go({v:"skill",k:"R",sec:"overview"});},rTest:function(){go({v:"extest",k:"R"});},rTypes:function(){go({v:"extypes",k:"R"});},rPara:function(){startParaphrase();},rSkim:function(){go({v:"skim"});},rPrac:function(){go({v:"skill",k:"R",sec:"practice"});},
 sLearn:function(){go({v:"skill",k:"S",sec:"overview"});},sMock:function(){SM=null;go({v:"smock"});},sBank:function(){go({v:"sbank"});},sFlu:function(){go({v:"flu"});},sPron:function(){go({v:"pron"});},sModels:function(){go({v:"models",k:"S"});},
 basic:function(){go({v:"basic"});},build:function(){go({v:"build"});},mock:function(){go({v:"mock"});}
};
function skillTabs(cur){return '<button class="back" id="toIelts">‹ IELTS</button><div class="pills" style="margin-top:4px">'+[["listening","🎧 Listening"],["reading","📖 Reading"],["writing","✍️ Writing"],["speaking","🗣️ Speaking"]].map(function(x){return '<button class="pill'+(x[0]===cur?' on':'')+'" data-sk="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';}
function bindSkillTabs(){on("toIelts",function(){go({v:"ielts"});});onAll("[data-sk]",function(e){go({v:e.getAttribute("data-sk")});});}
function vIelts(){
 var ov=curOverall();
 var h='<div class="muted">IELTS Coach · Academic</div><h1>🎓 IELTS</h1><div class="muted">The four parts of the IELTS Academic test. Choose one to learn, practise and take tests.</div>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">Estimated overall band</div><b style="font-size:28px">'+fb(ov)+'</b></div><div style="text-align:right"><div class="muted">Target</div><b style="font-size:28px">'+fb(S.target)+'</b></div></div>'+ESTNOTE+'</div>';
 h+='<div class="skillgrid">'+[["listening","L","4 parts · 40 questions · 30 min"],["reading","R","3 passages · 40 questions · 60 min"],["writing","W","Task 1 + Task 2 · 60 min"],["speaking","S","3 parts · 11–14 min"]].map(function(x){var b=latestBand(x[1]);return '<div class="card tap" data-sk="'+x[0]+'" role="button" tabindex="0"><div class="big">'+SKILLS[x[1]].icon+'</div><b>'+SKILLS[x[1]].name+'</b><div class="muted">'+esc(x[2])+'</div><div style="margin-top:6px">'+(b!=null?'<span class="tag">'+fb(b)+'</span>':'<span class="tag">Not tested yet</span>')+'</div></div>';}).join("")+'</div>';
 h+='<h2>Tests</h2>'+hubList([["mock","🏁 Full mock test","All four skills in one sitting, with an overall band"]]);
 app.innerHTML=h;onAll("[data-sk]",function(e){go({v:e.getAttribute("data-sk")});});bindHub();
}
function bindHub(){bindSkillTabs();onAll("[data-hub]",function(e){var f=HUBGO[e.getAttribute("data-hub")];if(f)f();});bindBandsLink();}
function vListening(){
 var lf=lastFull("L");
 var h=hubHead("L","4 parts · 40 questions · about 30 minutes. Each recording is heard once.");
 h+='<h2>Learn</h2>'+hubList([["lLearn","📘 Listening lessons","The four parts, question types, distractors, accents and paraphrase"],["basic","🌱 Basic skills","Easy first steps if you are new to IELTS"]]);
 h+='<h2>Practise</h2>'+hubList([["lPrac","🎧 Recordings by part","Practice recordings with questions and scripts"],["lTypes","🧩 Question types","Form, note, table, map, matching, multiple choice and more"],["lSpell","🔢 Spelling and numbers","Names, dates, phone numbers and prices"],["build","🧱 Skill builders","Distractors, collocations, word forms and more"]]);
 h+='<h2>Tests</h2>'+hubList([["lTest","📝 Full Listening test","4 parts · 40 questions",lf?'<span class="tag">'+fb(lf.band)+'</span>':''],["mock","🏁 Full mock test","All four skills with an overall band"]]);
 h+=tipsCard(["Use the reading time to predict the answer type: a number, a name, a noun, a plural.","Expect distractors: speakers often correct themselves with but, actually or sorry.","Answers come in the same order as the questions. If you miss one, move on.","Spelling counts. Check the word limit: ONE WORD means one word.","In Part 4, follow signpost words such as a second factor and however."]);
 app.innerHTML=h;bindHub();
}
function vReading(){
 var rf=lastFull("R");
 var h=hubHead("R","Academic Reading: 3 passages · 40 questions · 60 minutes, no extra transfer time.");
 h+='<h2>Learn</h2>'+hubList([["rLearn","📘 Reading lessons","Skimming, scanning, paraphrase, True/False/Not Given and more"],["basic","🌱 Basic skills","Easy first steps if you are new to IELTS"]]);
 h+='<h2>Reading Coach</h2>'+hubList([["rCoach","📚 Reading Coach","Daily articles at your level, tap words to save them, review and track your reading"]]);
 h+='<h2>Practise</h2>'+hubList([["rPrac","📄 Academic passages","Practice passages with questions and evidence"],["rTypes","🧩 Question types","T/F/NG, Y/N/NG, headings, matching, completion, diagrams"],["rSkim","⏱️ Skimming and scanning","Find main ideas and details fast"],["rPara","🔁 Paraphrase trainer","Match question words to the words in the text"]]);
 h+='<h2>Tests</h2>'+hubList([["rTest","📝 Full Academic Reading test","3 passages · 40 questions · 60 minutes",rf?'<span class="tag">'+fb(rf.band)+'</span>':''],["mock","🏁 Full mock test","All four skills with an overall band"]]);
 h+=tipsCard(["Skim the whole passage in 2 to 3 minutes before the questions.","Questions are paraphrased: low-cost airlines in the question may be cheap airlines in the text.","Spend about 20 minutes per passage; the third is usually the hardest.","Never leave a blank. There is no penalty for a wrong answer.","False means the text says the opposite; Not Given means it says nothing on that point."]);
 app.innerHTML=h;bindHub();
}
function vSpeaking(){
 var sm=S.spMocks&&S.spMocks.length?S.spMocks[S.spMocks.length-1]:null;
 var h=hubHead("S","11 to 14 minutes · Part 1 interview, Part 2 long turn (1 min to prepare, 2 min to talk), Part 3 discussion.");
 h+='<h2>Learn</h2>'+hubList([["sLearn","📘 Speaking lessons","The three parts, the four criteria and how to extend answers"],["sModels","⭐ Model answers","Band 6, 7 and 8 answers side by side"]]);
 h+='<h2>Practise</h2>'+hubList([["sBank","🗂️ Question bank","Part 1 questions, Part 2 cue cards and Part 3 discussion, with timers and recording"],["sFlu","🌊 Fluency drill","Speak without stopping, then get feedback"],["sPron","🔊 Pronunciation","Word stress, final consonants and th sounds"]]);
 h+='<h2>Tests</h2>'+hubList([["sMock","🎙️ Mock interview","Parts 1, 2 and 3 with an examiner voice and a band estimate",sm?'<span class="tag">'+fb(sm.band)+'</span>':''],["mock","🏁 Full mock test","All four skills with an overall band"]]);
 h+=tipsCard(["Answer first, then extend with a reason or an example.","In Part 2, write 5 or 6 keywords during the minute, not sentences.","It is fine to buy time: That's an interesting question…","Indonesian speakers: watch final consonants (walked, asks), th sounds and word stress (de-VE-lop).","Speak naturally; examiners mark accuracy and fit, not rare idioms."]);
 app.innerHTML=h;bindHub();
}

/* ---------- Model answer library ---------- */
var MODELS=null,MODGEN={};
function modelsNeed(cb){if(MODELS)return true;app.innerHTML=loading("Loading model answers…");fetch("content/models.json").then(function(r){if(!r.ok)throw 0;return r.json();}).then(function(d){MODELS=d;if(!quiz)cb();},function(){app.innerHTML='<div class="note">Model answers could not load. Try again.</div>';});return false;}
function vModels(){if(!modelsNeed(vModels))return;var k=route.k||"W";
 var h=backBtn(k==="S"?"Speaking":"Writing")+'<h1>⭐ Model answer library</h1><div class="muted">Each task has a band 7 to 8 model. Tap a task to compare it with band 6 and band 8 or 9 versions and see what lifts the band.</div><div class="row" style="margin-top:8px">'+[["W","✍️ Writing"],["S","🗣️ Speaking"]].map(function(x){return '<button class="pill'+(k===x[0]?' on':'')+'" data-mk="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
 h+='<div class="card"><ul class="list">'+MODELS.items.filter(function(m){return m.skill===k;}).map(function(m){return '<li class="tap" data-mi="'+m.id+'"><div class="between"><div><b>'+esc(m.part)+'</b><div class="muted">'+esc(m.task.slice(0,90))+'…</div></div><span>›</span></div></li>';}).join("")+'</ul></div>';
 if(k==="W")h+='<h2>What moves an essay from band 6 to 7</h2><div class="card"><div class="tbl"><table><tr><th>Band 6</th><th>Band 7</th><th>What changed</th></tr>'+MODELS.b6to7.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td>'+esc(r[1])+'</td><td>'+esc(r[2])+'</td></tr>';}).join("")+'</table></div></div>';
 app.innerHTML=h;on("back",function(){go({v:k==="S"?"speaking":"writing"});});
 onAll("[data-mk]",function(e){route.k=e.getAttribute("data-mk");render();});onAll("[data-mi]",function(e){go({v:"model",id:e.getAttribute("data-mi"),k:k});});
}
function vModel(){if(!modelsNeed(vModel))return;var m=MODELS.items.filter(function(x){return x.id===route.id;})[0];if(!m){go({v:"models"});return;}
 S.models=S.models||{};var alt=S.models[m.id]||{},hi=m.skill==="S"?"9":"8";
 var h=backBtn("Model answers")+'<div class="muted">'+(m.skill==="S"?"Speaking":"Writing")+' · '+esc(m.part)+'</div><h1>Model answers</h1><div class="card"><b>Task</b><p>'+esc(m.task)+'</p>'+(m.data?md(m.data):'')+'</div>';
 h+='<div class="pills">'+[["6","Band 6"],["m","Band "+m.band],[hi,"Band "+hi]].map(function(x){return '<button class="pill'+((route.b||"m")===x[0]?' on':'')+'" data-mb="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
 var b=route.b||"m";
 if(b==="m")h+='<div class="card lesson"><p style="white-space:pre-wrap">'+esc(m.model)+'</p></div><div class="expl"><b>Why it scores well:</b> '+esc(m.why)+'</div>';
 else if(alt[b])h+='<div class="card lesson"><p style="white-space:pre-wrap">'+esc(alt[b].text)+'</p></div><div class="expl"><b>'+(b==="6"?'Why it stays at band 6:':'What lifts it to band '+b+':')+'</b> '+esc(alt[b].why)+'</div><div class="muted" style="font-size:13px">Written by Claude for comparison. Bands are estimates.</div>';
 else if(MODGEN[m.id+b])h+=loading("Claude is writing a band "+b+" version…");
 else h+='<div class="card"><div class="muted">A band '+b+' version of the same answer, written by Claude, so you can compare it with the model.</div>'+(sample?'<button class="btn" id="mGen">Show the band '+b+' version</button>':'<div class="note">Needs Claude, which is not available in this view.</div>')+'</div>';
 app.innerHTML=h;on("back",function(){go({v:"models",k:m.skill});});
 onAll("[data-mb]",function(e){route.b=e.getAttribute("data-mb");render();});
 on("mGen",function(){MODGEN[m.id+b]=1;render();
  sample.json("You are an experienced IELTS "+(m.skill==="S"?"Speaking":"Writing")+" examiner. Rewrite the model answer below so that it is a realistic band "+b+" response to the same task, judged on the public IELTS band descriptors. Keep the same ideas and roughly the same length"+(b==="6"?", with the typical features of band 6 (mechanical linking, some repetition, some grammar and word-choice errors that do not block meaning, less development).":", with the features of band "+b+" (fully developed ideas, precise and natural vocabulary, wide range of accurate structures, effortless cohesion).")+"\nTask: "+m.task+"\nModel (band "+m.band+"):\n"+m.model+"\nReturn JSON only: {\"text\":string,\"why\":string (2-3 sentences on the criteria that put it at band "+b+")}").then(function(r){
   if(!r||!r.text)throw 0;S.models=S.models||{};S.models[m.id]=S.models[m.id]||{};S.models[m.id][b]={text:String(r.text),why:String(r.why||"")};delete MODGEN[m.id+b];save();if(route.v==="model")render();
  },function(){delete MODGEN[m.id+b];toast("Claude could not write this right now.");if(route.v==="model")render();});});
}

/* ---------- Study planner ---------- */
var PLAN8=[["Diagnostic; Listening Part 1 and Reading True/False/Not Given","Diagnostic"],["Writing Task 1 overview and grouping; Speaking Part 1","Listening section test"],["Reading headings and matching; Task 2 structure","Reading section test"],["Listening Parts 3 and 4; Speaking Part 2","Full mock 1"],["Task 2 idea development; topic vocabulary","Writing marked by Claude"],["Weakest skill from mock 1; Speaking Part 3","Full mock 2"],["Timed practice in every skill; mistake notebook","Section tests"],["Exam mode: timed mocks and review only","Full mock 3"]];
function planWeeks(){var dl=daysLeft(),n=dl!=null&&dl>0?Math.max(1,Math.ceil(dl/7)):8,out=[];
 for(var i=0;i<n;i++){var t=n<=8?Math.round(i*(7/(Math.max(n-1,1)))):Math.min(7,Math.floor(i*8/n));if(n<=8&&n<8)t=Math.min(7,Math.round(i*7/Math.max(n-1,1)));if(i===n-1)t=7;out.push(PLAN8[t]);}
 return out;}
function weakestSkill(){var best=null;["L","R","W","S"].forEach(function(k){var b=latestBand(k);if(b!=null&&(best==null||b<best.b))best={k:k,b:b};});return best;}
function vPlan(){
 var dl=daysLeft(),weeks=planWeeks(),start=S.planStart||today(),wk=Math.max(0,Math.floor((Date.parse(today())-Date.parse(start))/604800000)),ws=weakestSkill();
 if(!S.planStart){S.planStart=today();save();}
 var h=backBtn("Today")+'<h1>🗓️ Study plan</h1><div class="muted">'+(dl!=null&&dl>0?weeks.length+' week'+(weeks.length>1?'s':'')+' until your exam on '+esc(S.examDate):'An 8-week plan. Set your exam date on the Me tab to fit the plan to it.')+' · '+S.session+' min a day</div>';
 h+='<div class="card"><b>Every day</b><ul><li>10 min review: due words and the mistake notebook</li><li>10 min Grammar lesson or drill</li><li>20 min skill practice'+(ws?' (extra time on '+SKILLS[ws.k].name+', your weakest skill at '+fb(ws.b)+')':'')+'</li><li>15 min Writing or Speaking</li></ul><div class="muted">Today\'s routine on the Today tab follows this.</div></div>';
 h+='<div class="card"><ul class="list">'+weeks.map(function(w,i){var on_=i===Math.min(wk,weeks.length-1);return '<li'+(on_?' style="background:var(--accent-soft);margin:0 -16px;padding-left:16px;padding-right:16px"':'')+'><div class="between"><b>Week '+(i+1)+(on_?' · this week':'')+'</b><span class="tag'+(/mock/i.test(w[1])?' warn':'')+'">'+esc(w[1])+'</span></div><div class="muted">'+esc(w[0])+'</div></li>';}).join("")+'</ul></div>';
 h+='<div class="note">Last 2 weeks: exam mode, with timed mocks and the mistake notebook only.</div><button class="btn ghost" id="plReset">Restart the plan from this week</button>';
 app.innerHTML=h;on("back",function(){go({v:"home"});});on("plReset",function(){S.planStart=today();save();toast("Plan restarted from this week.");render();});
}

/* ---------- Today  ---------- */
function curOverall(){var s=bandSeries(),b={};["L","R","W","S"].forEach(function(k){if(s[k].length)b[k]=s[k][s[k].length-1].b;});return ["L","R","W","S"].every(function(k){return b[k]!=null;})?overallBand(b.L,b.R,b.W,b.S):null;}
function vHome(){
 gLoad().then(function(){if(route.v==="home"&&!quiz&&!vHome._g){vHome._g=1;render();}},function(){});
 var ov=curOverall(),dl=daysLeft(),xp=xpToday(),g=S.goal||50,items=planItems(),done=items.filter(function(i){return i.done;}).length,dow=new Date(today()+"T00:00:00Z").getUTCDay();
 var h='<div class="muted">IELTS Coach · Academic · '+today()+'</div><h1>Today</h1>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">Estimated band</div><b style="font-size:30px">'+fb(ov)+'</b></div><div style="text-align:right"><div class="muted">Target</div><b style="font-size:30px">'+fb(S.target)+'</b></div></div>';
 h+='<div class="muted" style="margin-top:4px">'+(ov!=null?(ov>=S.target?'You are at your target. Keep it steady.':'Gap to target: '+fb(S.target-ov)+' band'):'Take the diagnostic test to get your starting band.')+'</div>';
 h+='<div class="row" style="margin-top:10px"><div class="stat"><span class="muted">Exam</span><b>'+(dl==null?'–':dl<0?'Done':dl+' d')+'</b></div><div class="stat"><span class="muted">Streak</span><b>🔥 '+streak()+'</b></div><div class="stat"><span class="muted">Today</span><b>'+xp+'/'+g+'</b></div></div>'+ESTNOTE+(ov==null?'<button class="btn sec" id="hDiag">Take the diagnostic test</button>':'')+(dl==null?'<button class="btn ghost" id="hSetGoal">Set your exam date</button>':'')+'</div>';
 var pl=(typeof pausedList==="function"?pausedList():[]),cont='';
 pl.forEach(function(c){cont+='<li class="tap pres" data-pres="'+c.kind+'"><div class="between"><div><span class="pck res">▶</span> '+esc(c.t)+'<div class="muted" style="margin-left:30px">'+esc(c.sub)+'</div></div><span>›</span></div></li>';});
 h+='<div class="card"><div class="between"><b>Today\'s routine</b><span class="muted">'+done+'/'+items.length+' done · '+S.session+' min</span></div>'+(cont?'<div class="muted plsub">Continue</div><ul class="list plan">'+cont+'</ul><div class="muted plsub">Today</div>':'')+'<ul class="list plan">'+items.map(function(it,i){return '<li class="tap" data-plan="'+i+'"><div class="between"><div><span class="pck'+(it.done?' on':it.resume?' res':'')+'">'+(it.done?'✓':it.resume?'▶':'')+'</span> '+it.icon+' '+esc(it.t)+'<div class="muted" style="margin-left:30px">'+esc(it.sub)+'</div></div><span>›</span></div></li>';}).join("")+'</ul>'+(done===items.length&&items.length?'<div class="expl">🎉 Routine done for today.</div>':'')+'</div>';
 if(dl!=null&&dl>=0&&dl<=14)h+='<div class="card" style="border-color:var(--warn)"><b>⏳ Exam mode</b><div class="muted">'+dl+' days left. Do timed mocks and review your mistake notebook; no new topics.</div></div>';
 if(dow===0)h+=weeklyReportHTML();
 if(GR.list){var gw=gWeak(1)[0];if(gw&&S.g&&Object.keys(S.g.st).length)h+='<div class="card"><span class="tag bad">Weak topic</span><h2 style="margin:8px 0 2px">'+gw+'. '+esc(gTitle(gw))+'</h2><button class="btn sec" id="hWeak">Weak-topic trainer (12)</button></div>';}
 h+='<h2>Tests</h2><div class="skillgrid">'+gCard("tL","🎧","Listening test","40 questions · 30 min")+gCard("tR","📖","Reading test","40 questions · 60 min")+gCard("tW","✍️","Writing mock","Task 1 + Task 2 · 60 min")+gCard("tS","🎙️","Speaking mock","Parts 1–3 · 14 min")+gCard("tM","🏁","Full mock","All four skills")+gCard("tG","✏️","Grammar section","40 questions · 25 min")+'</div>';
 h+='<div class="row" style="margin-top:12px"><button class="btn sec small" id="hPlan">🗓️ Study plan</button><button class="btn sec small" id="hDash">📊 Band dashboard</button><button class="btn sec small" id="hWords">🔤 Vocabulary</button></div>'+saveNote();
 app.innerHTML=h;
 onAll("[data-plan]",function(e){items[+e.getAttribute("data-plan")].go();});onAll("[data-pres]",function(e){contPaused(e.getAttribute("data-pres"));});
 on("hDiag",function(){go({v:"diag"});});on("hSetGoal",function(){go({v:"me"});});on("hWeak",gStartWeak);
 on("tL",function(){go({v:"extest",k:"L"});});on("tR",function(){go({v:"extest",k:"R"});});on("tW",function(){go({v:"mockw"});});on("tS",function(){SM=null;go({v:"smock"});});on("tM",function(){go({v:"mock"});});on("tG",function(){gLoad().then(function(){gInit();gStartBank("Grammar full section",40,1500);});});
 on("hPlan",function(){go({v:"plan"});});on("hDash",function(){go({v:"dash"});});on("hWords",function(){go({v:"vocab"});});bindBandsLink();
}
function weeklyReportHTML(){var from=addDays(today(),-6),acts=(S.activity||[]).filter(function(a){return a.date>=from;}),xp=0;for(var i=0;i<7;i++)xp+=S.xpDays[addDays(today(),-i)]||0;
 var by={};acts.forEach(function(a){by[a.kind]=(by[a.kind]||0)+1;});
 return '<div class="card"><b>📅 Weekly report</b><div class="muted">'+from+' to '+today()+'</div><div class="row" style="margin-top:6px"><div class="stat"><span class="muted">XP</span><b>'+xp+'</b></div><div class="stat"><span class="muted">Activities</span><b>'+acts.length+'</b></div><div class="stat"><span class="muted">Grammar passed</span><b>'+(S.g?S.g.passed.length:0)+'</b></div></div><div class="muted" style="margin-top:6px">'+(Object.keys(by).map(function(k){return esc(k)+' '+by[k];}).join(" · ")||'No activity this week yet.')+'</div></div>';}

/* routine: the grammar step follows the 105-topic course */
var _planV2=planItems;
planItems=function(){var it=_planV2();if(!GR.list)return it;var g=gInit(),n=g.cur,sec=gFirstSec(n);
 for(var i=0;i<it.length;i++)if(it[i].id==="g"&&!it[i].resume){it[i]={id:"g",icon:"✏️",t:"Grammar: "+(sec==="test"?"test on ":"")+"Topic "+n,sub:gTitle(n)+" · about 10 min",done:(S.activity||[]).some(function(a){return a.date===today()&&a.kind==="Grammar";}),go:function(){go({v:"topic",n:n,sec:sec});}};}
 return it;};

/* ---------- Me additions ---------- */
function settingsCardHTML(){p4Init();S.module="AC";
 return '<div class="card"><b>Settings</b><div class="muted" style="margin-top:6px">Test</div><div>IELTS Academic</div><div class="muted" style="margin-top:10px">Appearance</div><div class="row">'+[["auto","Match my phone"],["light","Light"],["dark","Dark"]].map(function(m){return '<button class="pill'+((S.theme||"auto")===m[0]?' on':'')+'" data-theme-set="'+m[0]+'">'+m[1]+'</button>';}).join("")+'</div>'+
 '<div class="between" style="margin-top:10px"><div><div>🇮🇩 Indonesian help</div><div class="muted" style="font-size:13px">Adds a button to lessons that explains the section in Indonesian. Use it only when you are stuck.</div></div><button class="pill'+(S.idHelp?' on':'')+'" id="idTog">'+(S.idHelp?'On':'Off')+'</button></div><div class="row" style="margin-top:10px"><button class="btn sec small" id="goBands">How scores are estimated</button><button class="btn sec small" id="goPlan">Study plan</button><button class="btn sec small" id="goVocab">Vocabulary</button></div></div>';}
function bindSettings(){on("idTog",function(){S.idHelp=!S.idHelp;save();render();});onAll("[data-theme-set]",function(e){S.theme=e.getAttribute("data-theme-set");applyTheme();save();render();});on("goBands",function(){go({v:"bands"});});on("goPlan",function(){go({v:"plan"});});on("goVocab",function(){go({v:"vocab"});});}
function gtHubHTML(){return '';}
var _achV2=achList;achList=function(){return _achV2().filter(function(a){return a[0]!=="gt";}).concat([["g30","✏️","30 grammar topics",S.g&&S.g.passed.length>=30],["g105","🎓","All "+GN()+" grammar topics",S.g&&S.g.passed.length>=GN()]]);};
var _bandsCardV2=bandsCard;bandsCard=function(){return _bandsCardV2()+ESTNOTE;};
var _vMeV2=vMe;vMe=function(){_vMeV2();var gp=S.g?S.g.passed.length:0;app.querySelectorAll(".stat").forEach(function(s){var m=s.querySelector(".muted");if(m&&m.textContent==="Topics")s.querySelector("b").textContent=gp+"/"+GN();});bindSettings();bindBandsLink();};
var _vWritingV2=vWriting;vWriting=function(){_vWritingV2();var top=document.createElement("div");top.innerHTML=skillTabs("writing");app.insertBefore(top,app.firstChild);bindSkillTabs();var b=app.querySelector("h1");var d=document.createElement("div");d.innerHTML='<div class="card"><div class="between"><b>⭐ Model answer library</b><span class="tag">Bands 6–8</span></div><div class="muted">Task 1 and Task 2 models with band 6 and band 8 versions side by side.</div><button class="btn sec" id="wModels">Open model answers</button></div>';if(b&&b.parentNode)b.parentNode.insertBefore(d,b.nextSibling.nextSibling||null);on("wModels",function(){go({v:"models",k:"W"});});};
