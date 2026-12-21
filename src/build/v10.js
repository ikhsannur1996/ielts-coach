/* ---------- Reading Coach (native) ---------- */
var RCK = {
  academic: { label: 'Academic', name: 'Academic Reading', desc: 'An academic-style article with an argument, research and different viewpoints.',
    topics: ['Environment', 'Science', 'Technology', 'Health', 'Economy', 'Education', 'Society', 'History', 'Psychology', 'Urban planning', 'Linguistics', 'Archaeology'],
    brief: (t, n) => `an ORIGINAL academic-style article, like a well-written piece from a university textbook or a science magazine. Topic area: ${t || 'any interesting academic subject'}. About ${n} words in 5 to 7 paragraphs. Formal, informative register with a clear argument, some data, research findings and contrasting viewpoints. Pitch it for ${rcWho()}: mostly ${rcBand()} vocabulary, a few phrasal verbs, collocations and at most two idioms.` },
  general: { label: 'General', name: 'General Reading', desc: 'Everyday texts: emails, guides, notices, reviews, blog posts and workplace documents.',
    topics: ['Work email', 'Blog post', 'How-to guide', 'Product review', 'Travel guide', 'Job advertisement', 'Company policy', 'Course brochure', 'Community notice', 'Opinion column'],
    brief: (t, n) => `an ORIGINAL everyday English text. Type/topic: ${t || 'choose one: a work email, a blog post, a how-to guide, a review, a notice or a general-interest article'}. About ${n} words in 5 to 8 paragraphs or clearly headed sections. Natural, practical English with realistic details (times, prices, rules, steps) in the register that type of text really uses. Pitch it for ${rcWho()}: mostly ${rcBand()} vocabulary, phrasal verbs and common collocations.` },
  novel: { label: 'Novel', name: 'Novel chapter', desc: 'The opening chapter of an original novel. Continue it chapter by chapter.', topicLabel: 'Genre',
    topics: ['Mystery', 'Adventure', 'Science fiction', 'Fantasy', 'Romance', 'Historical', 'Family drama', 'Thriller', 'Coming of age'],
    brief: (t, n) => `the OPENING CHAPTER of an original English novel. Genre: ${t || 'any'}. About ${n} words in 6 to 10 paragraphs. Literary but readable prose for ${rcWho()}, with vivid description, natural dialogue, a memorable main character and a hook at the end that makes the reader want the next chapter. Use mostly ${rcBand()} vocabulary, phrasal verbs and a few idioms naturally.` },
  story: { label: 'Short story', name: 'Short story', desc: 'A complete original short story with a beginning, middle and end.', topicLabel: 'Genre',
    topics: ['Mystery', 'Twist ending', 'Science fiction', 'Fable', 'Romance', 'Humour', 'Slice of life', 'Ghost story'],
    brief: (t, n) => `a COMPLETE original English short story. Genre: ${t || 'any'}. About ${n} words in 6 to 10 paragraphs. A clear beginning, middle and satisfying end, natural dialogue and vivid description, for ${rcWho()}. Use mostly ${rcBand()} vocabulary, phrasal verbs and a few idioms naturally.` },
  feature: { label: 'Feature', name: 'Magazine feature', desc: 'A lively magazine-style feature, like a long-form article.',
    topics: ['Culture', 'Travel', 'Food', 'Sport', 'Science', 'Technology', 'Lifestyle', 'Work', 'Nature', 'Arts'],
    brief: (t, n) => `an ORIGINAL magazine feature article (like a long-form lifestyle or science magazine piece). Topic: ${t || 'any engaging subject'}. About ${n} words in 5 to 8 paragraphs. Engaging, semi-formal journalistic style with an interesting opening, examples and a closing thought. Use mostly ${rcBand()} vocabulary, phrasal verbs, collocations and a couple of idioms. Do not present it as a report of real events and do not invent quotations from real, named people.` },
};

var RC_AWL = 'analyse approach area assess assume authority available benefit concept consist constitute context contract create data define derive distribute economy environment establish estimate evident export factor finance formula function identify income indicate individual interpret involve issue labour legal legislate major method occur percent period policy principle proceed process require research respond role section sector significant similar source specific structure theory vary achieve acquire administrate affect appropriate aspect assist category chapter commission community complex compute conclude conduct consequent construct consume credit culture design distinct element equate evaluate feature final focus impact injure institute invest item journal maintain normal obtain participate perceive positive potential previous primary purchase range region regulate relevant reside resource restrict secure seek select site strategy survey text tradition transfer alternative circumstance comment compensate component consent considerable constant constrain contribute convene coordinate core corporate correspond criteria deduce demonstrate document dominate emphasis ensure exclude framework fund illustrate immigrate imply initial instance interact justify layer link locate maximise minor negate outcome partner philosophy physical proportion publish react register rely remove scheme sequence sex shift specify sufficient task technical technique technology valid volume access adequate annual apparent approximate attitude attribute civil code commit communicate concentrate confer contrast cycle debate despite dimension domestic emerge error ethnic goal grant hence hypothesis implement implicate impose integrate internal investigate job label mechanism obvious occupy option output overall parallel parameter phase predict principal prior professional project promote regime resolve retain series statistic status stress subsequent sum summary undertake academy adjust alter amend aware capacity challenge clause compound conflict consult contact decline discrete draft enable energy enforce entity equivalent evolve expand expose external facilitate fundamental generate generation image liberal licence logic margin medical mental modify monitor network notion objective orient perspective precise prime psychology pursue ratio reject revenue stable style substitute sustain symbol target transit trend version welfare whereas abstract accurate acknowledge aggregate allocate assign attach author bond brief capable cite cooperate discriminate display diverse domain edit enhance estate exceed expert explicit federal fee flexible furthermore gender ignorance incentive incidence incorporate index inhibit initiate input instruct intelligence interval lecture migrate minimum ministry motive neutral nevertheless overseas precede presume rational recover reveal scope subsidy tape trace transform transport underlie utilise adapt adult advocate aid channel chemical classic comprehensive comprise confirm contrary convert couple decade definite deny differentiate dispose dynamic eliminate empirical equip extract file finite foundation globe grade guarantee hierarchy identical ideology infer innovate insert intervene isolate media mode paradigm phenomenon priority prohibit publication quote release reverse simulate sole somewhat submit successor survive thesis topic transmit ultimate unique visible voluntary abandon accompany accumulate ambiguous append appreciate arbitrary automate bias chart clarify commodity complement conform contemporary contradict crucial currency denote detect deviate displace drama eventual exhibit exploit fluctuate guideline highlight implicit induce inevitable infrastructure inspect intense manipulate minimise nuclear offset paragraph plus practitioner predominant prospect radical random reinforce restore revise schedule tense terminate theme thereby uniform vehicle via virtual visual widespread accommodate analogy anticipate assure attain behalf bulk cease coherent coincide commence compatible concurrent confine controversy converse device devote diminish distort duration erode ethic format found inherent insight integral intermediate manual mature mediate medium military minimal mutual norm overlap passive portion preliminary protocol qualitative refine relax restrain revolution rigid route scenario sphere subordinate supplement suspend team temporary trigger unify violate vision adjacent albeit assemble collapse colleague compile conceive convince depress encounter enormous forthcoming incline integrity intrinsic invoke levy likewise nonetheless notwithstanding odd ongoing panel persist pose reluctance so-called straightforward undergo whereby'.split(' ');
var RC_AWS = new Set(['', 's', 'es', 'ed', 'd', 'ing', 'er', 'ers', 'ion', 'ions', 'ation', 'ations', 'tion', 'tions', 'ive', 'ively', 'ivity', 'ity', 'ities', 'al', 'ally', 'ly', 'ment', 'ments', 'or', 'ors', 'ist', 'ists', 'ism', 'ic', 'ical', 'ically', 'ance', 'ances', 'ence', 'ences', 'ant', 'ants', 'ent', 'ents', 'ency', 'ancy', 'able', 'ible', 'ably', 'ibly', 'ure', 'ures', 'ural', 'ative', 'ies', 'ied', 'ial', 'ially', 'ise', 'ised', 'ises', 'ising', 'isation', 'is', 'ous', 'ously', 'ness', 'ary', 'ee', 'ees', 'ility', 'ilities']);

function rcAWL(word){var w0=rcNorm(word);if(!w0)return false;if(w0.indexOf(" ")>=0)return w0==="so-called";rcAWL.c=rcAWL.c||{};if(w0 in rcAWL.c)return rcAWL.c[w0];
 var w=w0.replace(/iz/g,"is").replace(/yz/g,"ys"),hit=false,L=RC_AWL;
 for(var i=0;i<L.length;i++){var h=L[i];if(h.length<=4){if(w===h||w===h+"s"||w===h+"es"){hit=true;break;}continue;}
  var end=h.slice(-1),base=/[ey]$/.test(h)?h.slice(0,-1):h;if(w.indexOf(base)!==0)continue;var r=w.slice(base.length);
  if(r===end&&/[ey]/.test(end)){hit=true;break;}if(RC_AWS.has(r)&&!(r==="e"||r==="y")){hit=true;break;}
  if(r.length>1&&r[0]===base.slice(-1)&&RC_AWS.has(r.slice(1))){hit=true;break;}}
 rcAWL.c[w0]=hit;return hit;}
function rcNorm(s){return String(s||"").toLowerCase().replace(/[’']/g,"'").replace(/\s*\((?:v|n|adj|adv)\.\)\s*/g," ").replace(/[^a-z' -]/g,"").trim();}
function rcStems(w){var o=[w];function a(x){if(x.length>2)o.push(x);}
 if(/ies$/.test(w))a(w.slice(0,-3)+"y");if(/es$/.test(w))a(w.slice(0,-2));if(/s$/.test(w))a(w.slice(0,-1));
 if(/ied$/.test(w))a(w.slice(0,-3)+"y");if(/ed$/.test(w)){a(w.slice(0,-2));a(w.slice(0,-1));}
 if(/ing$/.test(w)){a(w.slice(0,-3));a(w.slice(0,-3)+"e");}if(/ly$/.test(w))a(w.slice(0,-2));if(/ally$/.test(w))a(w.slice(0,-4));return o;}
function rcSents(t){return String(t||"").split(/(?<=[.!?;])\s+/);}
function rcMatch(sen,word){var wn=rcNorm(word);if(!wn)return false;if(wn.indexOf(" ")>=0)return sen.toLowerCase().indexOf(wn)>=0;var ws=rcStems(wn);
 return (sen.match(/[A-Za-z][A-Za-z'’-]*/g)||[]).some(function(t){return rcStems(rcNorm(t)).some(function(x){return ws.indexOf(x)>=0;});});}
function rcWho(){return "an Indonesian learner of English preparing for IELTS Academic (target band 6.5 to 7), studying vocabulary at CEFR "+vlvText()+" level";}
function rcBand(){return vlvText();}
function rcKind(p){return RCK[p&&p.kind]?p.kind:"academic";}
function rcStr(x,n){return String(x==null?"":x).replace(/\s+/g," ").trim().slice(0,n||400);}
function rcArr(x,n){return Array.isArray(x)?x.slice(0,n):[];}

/* state: index in S.rc (saved with the rest of the app); each passage body in its own doc PFX+"rc_"+id */
var RC={body:{},busy:false,phase:"",t0:0,err:"",pop:null,popReq:0,tAcc:0,tStart:0,tInt:null,tFor:null};
function rcS(){if(!S.rc||typeof S.rc!=="object")S.rc={};var r=S.rc;if(!Array.isArray(r.list))r.list=[];if(!RCK[r.kind])r.kind="academic";if(!r.len)r.len=750;if(!r.lf)r.lf="all";if(!r.fs)r.fs=18;if(!Array.isArray(r.log))r.log=[];if(!r.sv||typeof r.sv!=="object")r.sv={};if(!r.daily||typeof r.daily!=="object")r.daily={on:true,hour:7,kind:"mix",len:"mix",topic:"mix"};if(r.daily.topic==null){r.daily.topic="mix";r.daily.len="mix";}if(!r.dd)r.dd={};return r;}
function rcMeta(id){return rcS().list.filter(function(m){return m.id===id;})[0]||null;}
function rcGet(id){
 if(RC.body[id])return Promise.resolve(RC.body[id]);
 if(!db)return Promise.resolve(null);
 return Promise.resolve().then(function(){return db.doc(PFX+"rc_"+id).get();}).then(function(s){var ex=s&&(typeof s.exists==="function"?s.exists():s.exists);if(!ex)return null;var raw=s.data();if(!raw)return null;
  var d=JSON.parse(JSON.stringify(raw));d.id=id;if(!Array.isArray(d.paragraphs))d.paragraphs=typeof d.paragraphs==="string"?d.paragraphs.split(/\n\s*\n/):[];RC.body[id]=d;return d;}).catch(function(e){try{ELOG&&ELOG.push&&ELOG.push({t:new Date().toISOString(),m:"rcGet "+(e&&(e.code||e.message)||e)});}catch(x){}return null;});}
function rcPut(id,doc){RC.body[id]=doc;if(!db)return Promise.resolve();var c=JSON.parse(JSON.stringify(doc));delete c.id;return db.doc(PFX+"rc_"+id).set(c);}

/* saved words live in Words → My words (one word list for the whole app) */
function rcMy(){var w=window.__words;if(!w||!w.loaded||!w.S)return null;return (w.S.wordBank||[]).filter(function(b){return b.d==="my"&&b.v;});}
function rcSavedKeys(){var my=rcMy(),k={};(my||[]).forEach(function(b){rcStems(rcNorm(b.w)).forEach(function(x){k[x]=1;});k[rcNorm(b.w)]=1;});return k;}
function rcIsSaved(word,keys){keys=keys||rcSavedKeys();return rcStems(rcNorm(word)).some(function(x){return keys[x];});}
function rcFindSaved(word){var n=rcNorm(word),st=rcStems(n);return (rcMy()||[]).filter(function(b){var bn=rcNorm(b.w);return bn===n||st.indexOf(bn)>=0;})[0]||null;}
function rcAdd(e,cb){
 wordsReady().then(function(m){
  if(!m){toast("Words is still loading. Try again in a moment.");return;}
  if(rcFindSaved(e.word)){toast("Already in My words.");cb&&cb();return;}
  var lv=/^(A1|A2|B1|B2|C1|C2)$/.test(e.level||"")?e.level:"";
  var cl=function(s,n){return String(s||"").replace(/[\r\n"<>{}\\]+/g," ").replace(/\s+/g," ").trim().slice(0,n);};
  m.S.wordBank=m.S.wordBank||[];
  m.S.wordBank.push({w:cl(e.word,60),d:"my",stage:0,due:today(),added:today(),v:{w:cl(e.word,60),pos:/^(Phrasal verb|Idiom|Collocation|Preposition)$/.test(e.level||"")?e.level.toLowerCase():"",ipa:cl(e.ipa,40),stress:"",meaning:cl(e.meaning,120),syn:"",ex:cl(e.example||e.context,160),lv:lv,my:1,src:"Reading Coach"}});
  if(route.v==="rcoach"&&route.p){var rs=rcS();rs.sv[route.p]=(rs.sv[route.p]||0)+1;}m.save();addXP(1);save();
  toast("Added “"+e.word+"” to Words → My words");rcMarks();cb&&cb();
 });}

/* routes */
HUBGO.rCoach=function(){go({v:"rcoach"});};
var _tabOf10=tabOf;tabOf=function(r){return r&&r.v==="rcoach"?"ielts":_tabOf10(r);};
var _go10=go;go=function(r){rcPopHide();rcTimerStop();return _go10.apply(this,arguments);};
function rcTabs(t){return '<div class="pills"><button class="pill'+(t==='lib'?' on':'')+'" data-rct="lib">📚 Library</button><button class="pill'+(t==='hist'?' on':'')+'" data-rct="hist">🕘 History</button></div>';}
function rcTabBind(){onAll('[data-rct]',function(e){go(e.getAttribute('data-rct')==='hist'?{v:'rcoach',tab:'hist'}:{v:'rcoach'});});}
function vRcoach(){wordsReady().then(function(m){if(m&&route.v==="rcoach")rcMarks();});if(route.p)return rcReader(route.p);if(route.tab==='hist')return rcHistory();rcLibrary();}

function rcLibrary(){
 var r=rcS(),list=r.list.slice().sort(function(a,b){return (b.at||"").localeCompare(a.at||"");});
 var gl=RC.busy&&!RC.dBusy?'⏳ '+esc(RC.phase||"Writing…")+' <span id="rcSec">'+Math.round((Date.now()-RC.t0)/1000)+'s</span>':'✨ Generate a reading now';
 var h=backBtn("Reading")+'<h1>📚 Reading Coach</h1>'+rcTabs('lib');
 h+=rcTodayHTML();
 h+='<div class="card"><b>Generate now</b><div class="pills" style="margin-top:6px">'+Object.keys(RCK).map(function(k){return '<button class="pill'+(k===r.kind?' on':'')+'" data-rck="'+k+'"'+(RC.busy?' disabled':'')+'>'+esc(RCK[k].label)+'</button>';}).join("")+'</div>';
 h+='<button class="btn" id="rcGen" style="margin-top:2px"'+(RC.busy||!sample?' disabled':'')+'>'+gl+'</button>';
 var K=RCK[r.kind];
 h+='<details id="rcOpt"'+(RC.optOpen?' open':'')+'><summary class="muted" style="cursor:pointer">'+esc(K.topicLabel||"Topic")+': '+esc(r.topic||"any")+' · '+({450:"short",750:"standard",950:"long"}[r.len]||"standard")+' length</summary><div class="rcrow" style="margin-top:8px"><select class="dinput" id="rcTopic" aria-label="'+esc(K.topicLabel||"Topic")+'"><option value="">'+(K.topicLabel?"Any genre":"Any topic")+'</option>'+K.topics.map(function(t){return '<option'+(t===r.topic?' selected':'')+'>'+esc(t)+'</option>';}).join("")+'</select>';
 h+='<select class="dinput" id="rcLen" aria-label="Length">'+[[450,"Short · about 450 words"],[750,"Standard · about 750 words"],[950,"Long · about 950 words"]].map(function(o){return '<option value="'+o[0]+'"'+(o[0]===r.len?' selected':'')+'>'+o[1]+'</option>';}).join("")+'</select></div></details>';
 if(!sample)h+='<div class="muted">Generating needs Claude. Open the app on claude.ai while signed in, then reload.</div>';
 if(RC.err)h+='<div class="muted" style="color:var(--bad)">'+esc(RC.err)+'</div>';
 h+='</div>';
 h+='<h2>Your readings</h2>';
 if(!list.length)h+='<div class="note">No readings yet. Your daily reading and the ones you generate appear here.</div>';
 else{
  var cnt={};list.forEach(function(m){var k=rcKind(m);cnt[k]=(cnt[k]||0)+1;});var kinds=Object.keys(RCK).filter(function(k){return cnt[k];});
  if(r.lf!=="all"&&!cnt[r.lf])r.lf="all";
  if(kinds.length>1)h+='<div class="pills">'+[["all","All "+list.length]].concat(kinds.map(function(k){return [k,RCK[k].label+" "+cnt[k]];})).map(function(x){return '<button class="pill'+(x[0]===r.lf?' on':'')+'" data-rcf="'+x[0]+'">'+esc(x[1])+'</button>';}).join("")+'</div>';
  h+='<div class="card"><ul class="list">'+list.filter(function(m){return r.lf==="all"||rcKind(m)===r.lf;}).map(function(m){
   return '<li class="tap" data-rcp="'+esc(m.id)+'"><div class="between"><div><b>'+esc(m.title||"Untitled")+'</b><div class="muted">'+(m.daily?'⏰ ':'')+esc(RCK[rcKind(m)].label)+' · '+esc(m.topic||"")+' · ≈ '+(m.words||0)+' words · '+esc(m.date||"")+'</div></div><span>'+(m.read?'<span class="tag ok">✓</span>':'›')+'</span></div></li>';}).join("")+'</ul></div>';
 }
 h+=rcDailyHTML();
 app.innerHTML=h;
 on("back",function(){go({v:"reading"});});rcTabBind();rcDailyBind();
 var od=document.getElementById("rcOpt");if(od)od.ontoggle=function(){RC.optOpen=od.open;};
 onAll("[data-rck]",function(e){r.kind=e.getAttribute("data-rck");r.topic="";save();render();});
 var tp=document.getElementById("rcTopic");if(tp)tp.onchange=function(){r.topic=tp.value;save();render();};
 var ln=document.getElementById("rcLen");if(ln)ln.onchange=function(){r.len=+ln.value||750;save();render();};
 onAll("[data-rcf]",function(e){r.lf=e.getAttribute("data-rcf");save();render();});
 onAll("[data-rcp]",function(e){go({v:"rcoach",p:e.getAttribute("data-rcp")});});
 on("rcGen",function(){rcRun({kind:r.kind,topic:r.topic||"",target:r.len||750});});
 on("rcTodayGo",function(){var t=rcDailyToday();if(t)go({v:"rcoach",p:t.id});});
}
function rcTodayHTML(){var r=rcS(),d=r.daily,t=rcDailyToday();
 var h='<div class="card hero"><div class="between"><b>⏰ Today’s reading</b><span class="tag">'+esc(vlvText())+'</span></div>';
 if(t)h+='<div style="font-size:18px;font-weight:700;margin:8px 0 2px">'+esc(t.title)+'</div><div class="muted">'+esc(RCK[rcKind(t)].label)+' · '+esc(t.topic||"")+' · ≈ '+(t.words||0)+' words · '+(t.minutes||"?")+' min</div><button class="btn" id="rcTodayGo">'+(t.read?'✓ Read · open again':'📖 Read now')+'</button>';
 else if(!d.on)h+='<div class="muted" style="margin-top:6px">Daily reading is off. Turn it on in Daily settings below, or generate one now.</div>';
 else if(RC.dBusy)h+='<div class="muted" style="margin-top:6px">⏳ Writing today’s reading… <span id="rcSec"></span></div>';
 else if(rcWibHour()<d.hour)h+='<div class="muted" style="margin-top:6px">Your new reading arrives at '+rcHH(d.hour)+' WIB. Until then, generate one below.</div>';
 else if(!sample)h+='<div class="muted" style="margin-top:6px">The daily reading needs Claude. Open the app on claude.ai while signed in.</div>';
 else if(RC.dFail&&RC.dFail.date===today())h+='<div class="muted" style="margin-top:6px">Today’s reading could not be written.</div><button class="btn sec" id="rcDRetry">Try again</button>';
 else h+='<div class="muted" style="margin-top:6px">Preparing today’s reading…</div>';
 return h+'</div>';}
function rcRun(o){
 if(RC.busy||!sample)return;RC.busy=true;RC.err="";RC.phase=o.prev?"Writing the next chapter…":"Writing…";RC.t0=Date.now();
 var back=route.p||null;if(route.v==="rcoach")render();
 var iv=setInterval(function(){var s=document.getElementById("rcSec");if(s)s.textContent=Math.round((Date.now()-RC.t0)/1000)+"s";},1000);
 rcBuild(o,function(ph){RC.phase=ph;var b=document.getElementById("rcGen")||document.getElementById("rcNext");if(b&&route.v==="rcoach")b.innerHTML='⏳ '+esc(ph)+' <span id="rcSec">'+Math.round((Date.now()-RC.t0)/1000)+'s</span>';})
 .then(function(p){clearInterval(iv);RC.busy=false;addXP(5);save();if(route.v==="rcoach")go({v:"rcoach",p:p.id});else toast("Your new reading is ready in Reading Coach.");},
  function(e){clearInterval(iv);RC.busy=false;var c=e&&e.code;RC.err=c==="not_granted"?"Claude is not allowed on this page, so readings can’t be written.":c==="rate_limited"?"Too many requests right now. Try again in a minute.":"Couldn’t write it this time. Please try again.";if(route.v==="rcoach"&&(route.p||null)===back)render();if(back)toast(RC.err);});
}
function rcBuild(o,ph){
 var K=RCK[o.kind],prev=o.prev,r=rcS();
 var recent=r.list.filter(function(m){return rcKind(m)===o.kind;}).slice(-15).map(function(m){return m.seriesTitle||m.title;}).filter(Boolean);
 var prompt=prev
  ?'Write CHAPTER '+((prev.chapter||1)+1)+' of the original English novel "'+(prev.seriesTitle||prev.title)+'" (genre: '+(prev.topic||"fiction")+').\nStory so far: '+(prev.storySoFar||prev.summary||"")+'\nThe previous chapter ended like this: "'+(prev.paragraphs||[]).slice(-2).join(" ").slice(-1200)+'"\nContinue directly from there, keeping the same characters, voice and style. About '+(prev.words>300?Math.round(prev.words/50)*50:o.target)+' words in 6 to 10 paragraphs, natural dialogue, mostly '+rcBand()+' vocabulary, and end with a hook for the next chapter.\nReturn ONLY JSON: {"chapterTitle":"short chapter title","summary":"one sentence on what happens in this chapter","storySoFar":"the whole plot so far in at most 80 words","paragraphs":["..."]}'
  :'Write '+K.brief(o.topic,o.target)+'\nDo not invent quotations attributed to real, named people.\n'+(recent.length?'Make it clearly different from these earlier titles: '+recent.join(" | ")+'.':'')+'\nReturn ONLY JSON: {"title":"'+(o.kind==="novel"?"the novel title":"a title")+'",'+(o.kind==="novel"?'"chapterTitle":"short chapter title","storySoFar":"the plot so far in at most 60 words",':'')+'"topic":"'+(K.topicLabel?"genre":"topic")+', one or two words","summary":"one sentence summing it up","paragraphs":["paragraph 1","paragraph 2","..."]}';
 var doc;
 return sample.json(prompt,{modelTier:"default"}).then(function(a){
  var paras=rcArr(a&&a.paragraphs,16).map(function(x){return String(x||"").trim();}).filter(Boolean);
  if(paras.length<2)throw {code:"short"};
  var text=paras.join("\n\n"),words=(text.match(/\S+/g)||[]).length;
  doc={date:today(),at:new Date().toISOString(),kind:o.kind,topic:rcStr(prev?prev.topic:a.topic,40)||o.topic||K.name,summary:rcStr(a.summary,300),words:words,minutes:Math.max(1,Math.round(words/160)),paragraphs:paras};
  if(o.kind==="novel"){doc.chapter=prev?(prev.chapter||1)+1:1;doc.seriesTitle=prev?(prev.seriesTitle||prev.title):(rcStr(a.title,120)||"Untitled novel");doc.series=prev?(prev.series||prev.id):"";doc.storySoFar=rcStr(a.storySoFar,700);
   doc.title=doc.seriesTitle+" · Chapter "+doc.chapter+(a.chapterTitle?": "+rcStr(a.chapterTitle,80):"");}
  else doc.title=rcStr(a.title,160)||"Untitled";
  ph("Building the study guide…");
  return sample.json('You prepare a study guide for '+rcWho()+' from this '+K.name.toLowerCase()+(function(){var u=[];r.list.slice(-12).forEach(function(m){(m.vw||[]).forEach(function(w){if(u.indexOf(w)<0)u.push(w);});});return u.length?' (for the vocab list, choose different words from these, which the learner studied in recent readings: '+u.slice(0,120).join(', ')+')':'';})()+':\n"""\n'+text+'\n"""\nReturn ONLY JSON with these keys. Every "quote" must be one sentence copied exactly from the text.\n{"vocab":[10 to 12 words from the text that are most useful for this learner to study (around '+rcBand()+'): {"w":"word in dictionary form","ipa":"British IPA between slashes","level":"CEFR level, e.g. B2, C1 or C2","meaning":"simple English, max 15 words","example":"a new short example sentence"}],\n"phrasal":[up to 5 phrasal verbs used in the text: {"item":"...","meaning":"...","quote":"..."}],\n"idioms":[idioms used in the text, possibly none: {"item":"...","meaning":"...","quote":"..."}],\n"collocations":[6 useful collocations from the text: {"item":"...","pattern":"e.g. adjective + noun","quote":"..."}],\n"families":[5 word families based on words in the text: {"noun":"...","verb":"...","adj":"...","adv":"..."} using "—" when a form does not exist],\n"prepositions":[up to 5 dependent-preposition patterns from the text: {"pattern":"e.g. contribute to","quote":"..."}]}',{modelTier:"default"})
  .then(function(g){
   doc.vocab=rcArr(g&&g.vocab,14).filter(function(v){return v&&v.w;}).map(function(v){return {w:rcStr(v.w,60),ipa:rcStr(v.ipa,60),level:rcStr(v.level,12),meaning:rcStr(v.meaning,200),example:rcStr(v.example,300)};});
   doc.phrasal=rcArr(g&&g.phrasal,6).filter(function(v){return v&&v.item;}).map(function(v){return {item:rcStr(v.item,60),meaning:rcStr(v.meaning,200),quote:rcStr(v.quote,500)};});
   doc.idioms=rcArr(g&&g.idioms,4).filter(function(v){return v&&v.item;}).map(function(v){return {item:rcStr(v.item,80),meaning:rcStr(v.meaning,200),quote:rcStr(v.quote,500)};});
   doc.collocations=rcArr(g&&g.collocations,8).filter(function(v){return v&&v.item;}).map(function(v){return {item:rcStr(v.item,80),pattern:rcStr(v.pattern,80),quote:rcStr(v.quote,500)};});
   doc.families=rcArr(g&&g.families,6).filter(Boolean).map(function(f){return {noun:rcStr(f.noun,60)||"—",verb:rcStr(f.verb,60)||"—",adj:rcStr(f.adj,60)||"—",adv:rcStr(f.adv,60)||"—"};});
   doc.prepositions=rcArr(g&&g.prepositions,6).filter(function(v){return v&&v.pattern;}).map(function(v){return {pattern:rcStr(v.pattern,60),quote:rcStr(v.quote,500)};});
  },function(){toast("Reading ready. The study guide couldn’t be built this time.");});
 }).then(function(){
  ph("Saving…");
  var id="g"+today().replace(/-/g,"")+Math.random().toString(36).slice(2,7);
  if(o.kind==="novel"&&!doc.series)doc.series=id;
  return rcPut(id,doc).then(function(){
   r.list.push({daily:!!o.daily,dtopic:o.daily?o.topic||"":"",vw:(doc.vocab||[]).map(function(v){return v.w;}).slice(0,14),id:id,title:doc.title,kind:doc.kind,topic:doc.topic,date:doc.date,at:doc.at,words:doc.words,minutes:doc.minutes,chapter:doc.chapter||0,series:doc.series||"",seriesTitle:doc.seriesTitle||""});
   if(r.list.length>300)r.list=r.list.slice(-300);save();doc.id=id;return doc;});
 });
}

/* reader */
function rcReader(id){
 var m=rcMeta(id);
 if(!m){app.innerHTML=backBtn("Reading Coach")+'<div class="note" style="margin-top:12px">This reading is no longer in your list.</div>';on("back",function(){go({v:"rcoach"});});return;}
 var p=RC.body[id];
 if(!p){app.innerHTML=backBtn("Reading Coach")+'<h1>'+esc(m.title)+'</h1><div class="spinner"></div>';on("back",function(){go({v:"rcoach"});});
  rcGet(id).then(function(d){if(route.v!=="rcoach"||route.p!==id)return;if(d)render();else{app.innerHTML=backBtn("Reading Coach")+'<h1>'+esc(m.title)+'</h1><div class="note">This reading could not be loaded. Check your connection and try again.</div><button class="btn sec" id="rcRe">Try again</button>';on("back",function(){go({v:"rcoach"});});on("rcRe",render);}});return;}
 var r=rcS(),keys=rcSavedKeys(),vm=rcVocabMap(p);
 if(RC.tFor!==id){RC.tFor=id;RC.tAcc=0;RC.tStart=0;}
 var h=backBtn("Reading Coach")+'<div class="muted"><span class="tag">'+esc(RCK[rcKind(p)].label)+'</span> '+esc(p.topic||"")+'</div><h1 class="rch">'+esc(p.title)+'</h1>';
 if(p.summary)h+='<div class="muted">'+esc(p.summary)+'</div>';
 h+='<div class="rcbar"><button class="btn small sec" id="rcT">'+(RC.tInt?'Pause':RC.tAcc?'Resume':'▶ Start timer')+'</button><b class="rcclk" id="rcClk">0:00</b><span class="muted">/ '+(p.minutes||"?")+':00 · ≈ '+(p.words||0)+' words</span><span class="rcfs"><button class="pill" id="rcFm" aria-label="Smaller text">A−</button><button class="pill" id="rcFp" aria-label="Larger text">A+</button></span></div>';
 h+='<div class="muted" style="font-size:13px">Tap a word for its meaning, or select a few words to look up a phrase. <span class="rcv">Dotted</span> words are in the study list; <span class="rcs">highlighted</span> words are already in My words.</div>';
 h+='<div class="card rcbody" id="rcBody" style="font-size:'+r.fs+'px">'+(p.paragraphs||[]).map(function(par){
  return '<p>'+String(par).split(/([A-Za-z][A-Za-z'’-]*[A-Za-z]|[A-Za-z])/).map(function(part,i){if(i%2===0)return esc(part);
   var c="w";if(rcLook(vm,part))c+=" v";if(rcIsSaved(part,keys))c+=" s";return '<span class="'+c+'" data-w="'+esc(part)+'">'+esc(part)+'</span>';}).join("")+'</p>';}).join("")+'</div>';
 h+='<button class="btn" id="rcDone">'+(m.read?'✓ Read on '+esc(m.read.d)+(m.read.secs>5?' in '+rcClock(m.read.secs):'')+' · read again':'I\'ve finished reading')+'</button>';
 h+=rcNextHTML(p);
 h+='<button class="btn sec" id="rcMore"'+(RC.busy||!sample?' disabled':'')+'>'+(RC.busy?'⏳ '+esc(RC.phase||"Writing…"):'✨ Generate a new '+esc(RCK[rcKind(p)].label.toLowerCase())+' reading')+'</button>';
 h+=rcStudyHTML(p);
 app.innerHTML=h;
 rcDraw();
 on("back",function(){go({v:"rcoach"});});
 on("rcT",function(){if(RC.tInt)rcTimerStop();else{RC.tStart=Date.now();RC.tInt=setInterval(rcDraw,500);}var b=document.getElementById("rcT");if(b)b.textContent=RC.tInt?"Pause":"Resume";rcDraw();});
 function fs(d){r.fs=Math.max(14,Math.min(26,r.fs+d));document.getElementById("rcBody").style.fontSize=r.fs+"px";save();}
 on("rcFm",function(){fs(-1);});on("rcFp",function(){fs(1);});
 on("rcDone",function(){var secs=Math.floor(rcEl()/1000);rcTimerStop();var first=!m.read;m.read={d:today(),secs:secs};r.log.push({d:today(),at:new Date().toISOString(),id:id,secs:secs,w:p.words||0});if(r.log.length>500)r.log=r.log.slice(-500);logAct("Reading","Reading Coach: "+m.title,null,null);if(first)addXP(10);save();
  toast(secs>5?"Finished in "+rcClock(secs)+(p.minutes?" (target "+p.minutes+":00)":""):"Marked as read");RC.tAcc=0;render();var s=document.getElementById("rcStudy");if(s)s.scrollIntoView({behavior:"smooth"});});
 document.getElementById("rcBody").onclick=function(ev){var s=ev.target.closest(".w");if(!s)return;var sel=getSelection();if(sel&&String(sel).trim().split(/\s+/).length>1)return;rcOpen(s.getAttribute("data-w"),s.getBoundingClientRect(),s,s);};
 onAll("[data-rca]",function(e){var it=RC.study[+e.getAttribute("data-rca")];if(!it||e.classList.contains("on"))return;rcAdd(it,function(){rcMarks();});});
 on("rcMore",function(){var r2=rcS();rcRun({kind:rcKind(p),topic:r2.kind===rcKind(p)?(r2.topic||""):"",target:r2.len||750});});
 on("rcNext",function(){var ch=rcChapters(p);rcGet(ch[ch.length-1].id).then(function(last){rcRun({kind:"novel",prev:last||p,target:750});});});
 onAll("[data-rcgo]",function(e){go({v:"rcoach",p:e.getAttribute("data-rcgo")});});
}
function rcClock(s){return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");}
function rcEl(){return RC.tAcc+(RC.tInt?Date.now()-RC.tStart:0);}
function rcDraw(){var c=document.getElementById("rcClk");if(!c)return;var s=Math.floor(rcEl()/1000),p=RC.body[RC.tFor];c.textContent=rcClock(s);c.style.color=p&&p.minutes&&s>p.minutes*60?"var(--bad)":"";}
function rcTimerStop(){if(RC.tInt){RC.tAcc+=Date.now()-RC.tStart;clearInterval(RC.tInt);RC.tInt=null;}}
function rcVocabMap(p){var v={};(p.vocab||[]).forEach(function(x){v[rcNorm(x.w).replace(/ of$/,"")]=x;});return v;}
function rcLook(vm,word){var st=rcStems(rcNorm(word));for(var i=0;i<st.length;i++)if(vm[st[i]])return vm[st[i]];return null;}
function rcChapters(p){var s=p.series||p.id;return rcS().list.filter(function(m){return rcKind(m)==="novel"&&(m.series||m.id)===s;}).sort(function(a,b){return (a.chapter||1)-(b.chapter||1);});}
function rcNextHTML(p){
 if(rcKind(p)!=="novel")return "";var ch=rcChapters(p),n=p.chapter||1;
 var nx=ch.filter(function(m){return (m.chapter||1)===n+1;})[0],pv=ch.filter(function(m){return (m.chapter||1)===n-1;})[0];
 var h='<div class="card"><div class="muted">'+esc(p.seriesTitle||"This novel")+' · chapter '+n+' of '+ch.length+'</div>';
 if(pv)h+='<button class="btn small sec" data-rcgo="'+esc(pv.id)+'">‹ Chapter '+(n-1)+'</button>';
 if(nx)h+='<button class="btn small" data-rcgo="'+esc(nx.id)+'">Read chapter '+(n+1)+' ›</button>';
 else if(sample)h+='<button class="btn small" id="rcNext"'+(RC.busy?' disabled':'')+'>'+(RC.busy?'⏳ '+esc(RC.phase):'✨ Write chapter '+(n+1))+'</button>';
 return h+'</div>';}
function rcStudyHTML(p){
 RC.study=[];var keys=rcSavedKeys(),h="";
 var ctxFor=function(w){var ps=p.paragraphs||[];for(var i=0;i<ps.length;i++){var ss=rcSents(ps[i]);for(var j=0;j<ss.length;j++)if(rcMatch(ss[j],w))return ss[j];}return "";};
 function add(e){RC.study.push(e);var on=rcIsSaved(e.word,keys);return '<button class="rcadd'+(on?' on':'')+'" data-rca="'+(RC.study.length-1)+'" data-rcw="'+esc(e.word)+'">'+(on?'✓ Saved':'+ Add')+'</button>';}
 function tbl(head,rows){return '<div class="tbl rctbl"><table><tr>'+head.map(function(x){return '<th>'+x+'</th>';}).join("")+'</tr>'+rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+c+'</td>';}).join("")+'</tr>';}).join("")+'</table></div>';}
 function sec(t,body){h+='<h2>'+t+'</h2>'+body;}
 var ctx=function(q){return {context:q||"",passageTitle:p.title};};
 var it=function(s){return '<i class="muted">'+esc(s)+'</i>';};
 function lst(items){return '<div class="card"><ul class="list rclist">'+items.map(function(x){return '<li><div class="between" style="align-items:flex-start;gap:10px"><div><b>'+esc(x.h)+'</b> '+(x.tags||'')+(x.ipa?' <span class="ipa">'+esc(x.ipa)+'</span>':'')+(x.m?'<div>'+esc(x.m)+'</div>':'')+(x.q?'<div class="muted" style="font-style:italic">'+esc(x.q)+'</div>':'')+'</div>'+x.btn+'</div></li>';}).join("")+'</ul></div>';}
 if(p.vocab&&p.vocab.length)sec("Vocabulary",lst(p.vocab.map(function(v){return {h:v.w,ipa:v.ipa,tags:(v.level?'<span class="tag">'+esc(v.level)+'</span>':'')+(rcAWL(v.w)?' <span class="tag warn" title="Academic Word List">AWL</span>':''),m:v.meaning,q:v.example,btn:add(Object.assign({word:v.w,ipa:v.ipa,level:v.level,meaning:v.meaning,example:v.example},ctx(ctxFor(v.w))))};})));
 if(p.phrasal&&p.phrasal.length)sec("Phrasal verbs",lst(p.phrasal.map(function(v){return {h:v.item,m:v.meaning,q:v.quote,btn:add(Object.assign({word:v.item,meaning:v.meaning,level:"Phrasal verb",example:v.quote},ctx(v.quote)))};})));
 if(p.idioms&&p.idioms.length)sec("Idioms",lst(p.idioms.map(function(v){return {h:v.item,m:v.meaning,q:v.quote,btn:add(Object.assign({word:v.item,meaning:v.meaning,level:"Idiom",example:v.quote},ctx(v.quote)))};})));
 if(p.collocations&&p.collocations.length)sec("Collocations",lst(p.collocations.map(function(v){return {h:v.item,tags:'<span class="tag">'+esc(v.pattern)+'</span>',q:v.quote,btn:add(Object.assign({word:v.item,meaning:v.pattern,level:"Collocation",example:v.quote},ctx(v.quote)))};})));
 if(p.families&&p.families.length)sec("Word families",tbl(["Noun","Verb","Adjective","Adverb"],p.families.map(function(f){return [esc(f.noun),esc(f.verb),esc(f.adj),esc(f.adv)];})));
 if(p.prepositions&&p.prepositions.length)sec("Preposition patterns",lst(p.prepositions.map(function(v){return {h:v.pattern,q:v.quote,btn:add(Object.assign({word:v.pattern,meaning:"Preposition pattern",level:"Preposition",example:v.quote},ctx(v.quote)))};})));
 return h?'<div id="rcStudy">'+h+'<div class="note" style="margin-top:12px">Saved words go to <b>Words → My words</b>, where they join your flashcards, quizzes and spaced review.</div></div>':"";}
function rcMarks(){var keys=rcSavedKeys();
 [].forEach.call(document.querySelectorAll("#rcBody .w"),function(s){s.classList.toggle("s",rcIsSaved(s.getAttribute("data-w"),keys));});
 [].forEach.call(document.querySelectorAll("[data-rcw]"),function(b){var on=rcIsSaved(b.getAttribute("data-rcw"),keys);b.classList.toggle("on",on);b.textContent=on?"✓ Saved":"+ Add";});
 if(RC.pop)rcPopFill();}

/* word popup: card on desktop, bottom sheet on phones */
function rcPopEl(){var p=document.getElementById("rcPop");if(!p){p=document.createElement("div");p.id="rcPop";p.className="card";p.setAttribute("role","dialog");p.setAttribute("aria-label","Word details");document.body.appendChild(p);}return p;}
function rcPopHide(){var p=document.getElementById("rcPop");if(p)p.style.display="none";RC.pop=null;[].forEach.call(document.querySelectorAll("#rcBody .w.act"),function(s){s.classList.remove("act");});}
function rcPopFill(){var e=RC.pop;if(!e)return;var p=rcPopEl(),sw=e.loading?null:rcFindSaved(e.word);
 p.innerHTML='<div class="between"><div><span class="word" style="font-size:20px">'+esc(e.word)+'</span> <span class="ipa">'+esc(e.ipa||"")+'</span></div><button class="back" id="rcPx" aria-label="Close">✕</button></div>'+
  '<div>'+(e.level?'<span class="tag">'+esc(e.level)+'</span> ':'')+(rcAWL(e.word)?'<span class="tag warn" title="Academic Word List">AWL</span>':'')+'</div>'+
  '<div style="margin:6px 0">'+(e.loading?'<span class="muted">Looking up…</span>':esc(e.meaning||"No definition found."))+'</div>'+
  (e.example&&!e.loading?'<div class="muted" style="font-style:italic">'+esc(e.example)+'</div>':'')+
  '<div style="margin-top:8px"><button class="say" id="rcPs">🔊 Listen</button><button class="btn small" id="rcPa"'+(sw||e.loading?' disabled':'')+'>'+(sw?'✓ In My words':'+ Add to My words')+'</button></div>';
 on("rcPx",rcPopHide);on("rcPs",function(){speak(e.word);});on("rcPa",function(){rcAdd(e);});}
function rcOpen(text,rect,node,span){
 var word=String(text||"").trim();if(!word)return;
 [].forEach.call(document.querySelectorAll("#rcBody .w.act"),function(s){s.classList.remove("act");});if(span)span.classList.add("act");
 var p=RC.body[route.p]||{},ptxt=node&&node.closest("p")?node.closest("p").textContent:"",w0=node&&node.getAttribute?node.getAttribute("data-w")||"":"";
 var context=rcSents(ptxt).filter(function(x){return x.indexOf(w0)>=0;})[0]||ptxt.slice(0,240);
 var req=++RC.popReq,sw=rcFindSaved(word),v=word.indexOf(" ")<0?rcLook(rcVocabMap(p),word):null,base={context:context,passageTitle:p.title};
 if(sw)RC.pop=Object.assign({word:sw.v.w,ipa:sw.v.ipa,level:sw.v.lv,meaning:sw.v.meaning,example:sw.v.ex},base);
 else if(v)RC.pop=Object.assign({word:v.w,ipa:v.ipa,level:v.level,meaning:v.meaning,example:v.example},base);
 else RC.pop=Object.assign({word:word,loading:!!sample,meaning:sample?"":"Dictionary lookup needs Claude, which is not available here. You can still add the word."},base);
 rcPopFill();var el=rcPopEl();el.style.display="block";
 if(innerWidth>=768){var w=el.offsetWidth,h=el.offsetHeight,x=Math.min(Math.max(12,rect.left+rect.width/2-w/2),innerWidth-w-12),y=rect.bottom+8;if(y+h>innerHeight-12)y=Math.max(12,rect.top-h-8);el.style.left=x+"px";el.style.top=y+"px";}
 else{el.style.left="";el.style.top="";}
 if(!RC.pop.loading)return;
 sample.json('You are an English dictionary for '+rcWho()+'. Define the English word or phrase "'+word+'" as it is used in this sentence: "'+context+'".\nReturn ONLY JSON with keys: headword (dictionary form, e.g. base verb), ipa (British IPA between slashes with stress marks), level (CEFR: A1, A2, B1, B2, C1 or C2; for multi-word items use "Phrasal verb", "Idiom" or "Collocation" if that fits better), meaning (simple English, max 15 words, the sense used in the sentence), example (a new short example sentence).',{modelTier:"quick"})
 .then(function(r){if(req!==RC.popReq||!RC.pop)return;RC.pop=Object.assign(RC.pop,{loading:false,word:rcStr(r&&r.headword,60)||word,ipa:rcStr(r&&r.ipa,60),level:rcStr(r&&r.level,20),meaning:rcStr(r&&r.meaning,200),example:rcStr(r&&r.example,300)});rcPopFill();},
  function(err){if(req!==RC.popReq||!RC.pop)return;RC.pop.loading=false;RC.pop.meaning=err&&err.code==="not_granted"?"Lookups are turned off. You can still add the word.":"Couldn’t look this up right now. You can still add the word.";rcPopFill();});
}
function rcSel(){if(route.v!=="rcoach"||!route.p)return;var sel=getSelection();if(!sel||sel.isCollapsed)return;
 var t=String(sel).replace(/\s+/g," ").trim().replace(/^[^A-Za-z]+|[^A-Za-z]+$/g,"");if(!t||t.split(" ").length<2||t.split(" ").length>8)return;
 var a=sel.anchorNode&&sel.anchorNode.parentElement;if(!a||!a.closest("#rcBody"))return;rcOpen(t,sel.getRangeAt(0).getBoundingClientRect(),a.closest(".w")||a,null);}
document.addEventListener("mouseup",rcSel);document.addEventListener("touchend",function(){setTimeout(rcSel,60);});
document.addEventListener("click",function(e){if(!e.target.isConnected)return;if(RC.pop&&!e.target.closest("#rcPop")&&!e.target.closest("#rcBody .w"))rcPopHide();});

/* backups carry the reading texts too */
var _exportData10=exportData;exportData=function(){return _exportData10().then(function(d){var ids=rcS().list.map(function(m){return m.id;});
 return Promise.all(ids.map(rcGet)).then(function(bs){var o={};bs.forEach(function(b,i){if(b){var c=JSON.parse(JSON.stringify(b));delete c.id;o[ids[i]]=c;}});d.rc=o;return d;});});};
var _checkBackup10=checkBackup;checkBackup=function(){_checkBackup10();try{if(BKP.pending){var d=JSON.parse(document.getElementById("bkIn").value.trim());if(d&&d.rc&&typeof d.rc==="object"&&!Array.isArray(d.rc))BKP.pending.rc=d.rc;}}catch(e){}};
var _importBackup10=importBackup;importBackup=function(){var p=BKP.pending,run=!!(p&&!BKP.busy&&importBackup.ok&&p.rc);_importBackup10();
 if(run)Object.keys(p.rc).slice(0,300).forEach(function(id){if(/^[A-Za-z0-9_-]{1,40}$/.test(id)&&p.rc[id]&&Array.isArray(p.rc[id].paragraphs))rcPut(id,p.rc[id]).catch(function(){});});};
if(window.__ieltsTest)window.__ieltsTest.exportData=exportData;

function rcHistory(){
 var r=rcS(),log=r.log.slice();
 r.list.forEach(function(m){if(m.read&&!log.some(function(x){return x.id===m.id;}))log.push({d:m.read.d,at:m.read.d,id:m.id,secs:m.read.secs||0,w:m.words||0});});
 log.sort(function(a,b){return (b.at||b.d).localeCompare(a.at||a.d);});
 var secs=log.reduce(function(a,x){return a+(x.secs||0);},0),timed=log.filter(function(x){return x.secs>=30&&x.w;}),
  wpm=timed.length?Math.round(timed.reduce(function(a,x){return a+x.w;},0)/(timed.reduce(function(a,x){return a+x.secs;},0)/60)):0,
  saved=Object.keys(r.sv).reduce(function(a,k){return a+(r.sv[k]||0);},0),days={};log.forEach(function(x){days[x.d]=1;});
 var h=backBtn("Reading")+'<h1>📚 Reading Coach</h1>'+rcTabs('hist');
 h+='<div class="card"><b>Your reading so far</b><div class="sgrid"><div class="stat"><b>'+log.length+'</b><div class="muted">finished</div></div><div class="stat"><b>'+Math.round(secs/60)+'</b><div class="muted">minutes</div></div><div class="stat"><b>'+saved+'</b><div class="muted">words saved</div></div><div class="stat"><b>'+(wpm||"–")+'</b><div class="muted">wpm</div></div><div class="stat"><b>'+Object.keys(days).length+'</b><div class="muted">days</div></div><div class="stat"><b>'+r.list.length+'</b><div class="muted">generated</div></div></div>'+(wpm?'<div class="muted" style="margin-top:8px">IELTS Academic Reading needs about 250 words per minute to read all three passages in time.</div>':'')+'</div>';
 if(!log.length)h+='<div class="note">No finished readings yet. Open a reading in the Library and tap “I\'ve finished reading” at the end. It will appear here with your time and speed.</div>';
 else{var cur="";h+='<div class="card"><ul class="list">';
  log.forEach(function(x){var m=rcMeta(x.id);if(x.d!==cur){cur=x.d;h+='<li style="padding-bottom:2px"><span class="muted" style="font-weight:600">'+esc(new Date(x.d+"T12:00").toLocaleDateString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric"}))+'</span></li>';}
   var sp=x.secs>=30&&x.w?Math.round(x.w/(x.secs/60)):0,tm=x.secs>5?rcClock(x.secs):"no timer",tg=m&&m.minutes?m.minutes*60:0,over=tg&&x.secs>tg;
   h+='<li class="'+(m?'tap':'')+'"'+(m?' data-rch="'+esc(x.id)+'"':'')+'><div class="between"><div><b>'+esc(m?m.title:"Deleted reading")+'</b><div class="muted">'+(m?'<span class="tag">'+esc(RCK[rcKind(m)].label)+'</span> ':'')+'⏱️ <span style="'+(over?'color:var(--bad)':'')+'">'+tm+'</span>'+(tg?' / '+m.minutes+':00':'')+(sp?' · '+sp+' wpm':'')+(r.sv[x.id]?' · '+r.sv[x.id]+' word'+(r.sv[x.id]>1?'s':'')+' saved':'')+'</div></div><span>'+(m?'›':'')+'</span></div></li>';});
  h+='</ul></div>';}
 app.innerHTML=h;on("back",function(){go({v:"reading"});});rcTabBind();
 onAll("[data-rch]",function(e){go({v:"rcoach",p:e.getAttribute("data-rch")});});
}

/* daily reading: written automatically the first time the app is open on or after the chosen hour (WIB) */
var RC_MIX=["academic","general","feature","academic","story","academic","general"];
function rcWibHour(){return new Date(Date.now()+7*3600*1000).getUTCHours();}
function rcDailyKind(){var d=rcS().daily;if(d.kind!=="mix"&&RCK[d.kind]&&d.kind!=="novel")return d.kind;return RC_MIX[Math.floor(Date.parse(today()+"T00:00:00Z")/864e5)%RC_MIX.length];}
function rcDayN(){return Math.floor(Date.parse(today()+"T00:00:00Z")/864e5);}
var RC_LENS=[750,450,950,750,600,850,500];
function rcDailyLen(){var d=rcS().daily;return d.len==="mix"||!d.len?RC_LENS[rcDayN()%RC_LENS.length]:+d.len;}
function rcDailyTopic(kind,n0){var d=rcS().daily,K=RCK[kind];if(d.topic!=="mix")return "";var used={};rcS().list.filter(function(m){return m.daily&&rcKind(m)===kind;}).slice(-Math.max(1,K.topics.length-1)).forEach(function(m){used[m.dtopic||""]=1;});
 var n=n0||rcDayN(),ts=K.topics;for(var i=0;i<ts.length;i++){var t=ts[(n+i)%ts.length];if(!used[t])return t;}return ts[n%ts.length];}
function rcDailyToday(){var r=rcS();return r.dd&&r.dd.date===today()?rcMeta(r.dd.id):null;}
function rcDailyCheck(){
 try{if(!loaded||!stateRef||!sample||RC.busy||RC.dBusy)return;var r=rcS(),d=r.daily;if(!d.on||rcWibHour()<d.hour||rcDailyToday())return;
  if(RC.dFail&&RC.dFail.date===today()&&RC.dFail.n>=3)return;
  RC.dBusy=true;RC.busy=true;RC.phase="Writing today’s reading…";RC.t0=Date.now();if(route.v==="rcoach"&&!route.p&&!route.tab)render();
  var dk=rcDailyKind();rcBuild({kind:dk,topic:rcDailyTopic(dk),target:rcDailyLen(),daily:true},function(ph){RC.phase=ph;}).then(function(p){
   RC.dBusy=false;RC.busy=false;r.dd={date:today(),id:p.id};addXP(5);save();toast("📚 Today’s reading is ready: "+p.title);
   if((route.v==="rcoach"&&!route.p)||route.v==="home")render();
  },function(){RC.dBusy=false;RC.busy=false;RC.dFail={date:today(),n:(RC.dFail&&RC.dFail.date===today()?RC.dFail.n:0)+1};if(route.v==="rcoach"&&!route.p)render();});
 }catch(e){RC.dBusy=false;}}
setTimeout(rcDailyCheck,4000);setInterval(rcDailyCheck,60000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)setTimeout(rcDailyCheck,1500);});
function rcHH(h){return (h<10?"0":"")+h+":00";}
function rcDailyHTML(){var r=rcS(),d=r.daily,n1=rcDayN()+1;
 var h='<details class="card" id="rcDSet"'+(RC.dOpen?' open':'')+'><summary style="cursor:pointer"><b>⚙️ Daily settings</b> <span class="muted">· '+(d.on?'every day at '+rcHH(d.hour)+' WIB':'off')+'</span></summary>';
 h+='<div class="between" style="margin-top:10px"><span>Daily reading</span><label style="display:flex;align-items:center;gap:8px;cursor:pointer"><span class="muted">'+(d.on?'On':'Off')+'</span><input type="checkbox" id="rcDOn"'+(d.on?' checked':'')+' style="width:20px;height:20px"></label></div>';
 if(d.on){
  h+='<div class="between" style="margin-top:8px"><span>Time (WIB)</span><span class="stepper"><button id="rcDHm" aria-label="Earlier">−</button><b>'+rcHH(d.hour)+'</b><button id="rcDHp" aria-label="Later">+</button></span></div>';
  h+='<div class="rcrow" style="margin-top:8px"><select class="dinput" id="rcDKind" aria-label="Type">'+[["mix","Type: rotates daily"]].concat(Object.keys(RCK).filter(function(k){return k!=="novel";}).map(function(k){return [k,"Type: "+RCK[k].name];})).map(function(o){return '<option value="'+o[0]+'"'+(o[0]===d.kind?' selected':'')+'>'+esc(o[1])+'</option>';}).join("")+'</select>';
  h+='<select class="dinput" id="rcDTopic" aria-label="Topic"><option value="mix"'+(d.topic==="mix"?' selected':'')+'>Topic: rotates daily</option><option value="any"'+(d.topic!=="mix"?' selected':'')+'>Topic: Claude chooses</option></select>';
  h+='<select class="dinput" id="rcDLen" aria-label="Length">'+[["mix","Length: rotates daily"],[450,"Length: short (450)"],[750,"Length: standard (750)"],[950,"Length: long (950)"]].map(function(o){return '<option value="'+o[0]+'"'+(String(o[0])===String(d.len)?' selected':'')+'>'+o[1]+'</option>';}).join("")+'</select></div>';
  h+='<div class="muted" style="margin-top:8px">Tomorrow: '+esc(RCK[rcDailyKindFor(n1)].label)+(d.topic==="mix"?' · '+esc(rcDailyTopicFor(n1)):'')+' · ≈ '+(d.len==="mix"?RC_LENS[n1%RC_LENS.length]:d.len)+' words. Vocabulary avoids words from your recent readings.</div>';
 }
 return h+'</details>';}
function rcDailyBind(){var r=rcS(),d=r.daily;var ds=document.getElementById("rcDSet");if(ds)ds.ontoggle=function(){RC.dOpen=ds.open;};
 var c=document.getElementById("rcDOn");if(c)c.onchange=function(){d.on=c.checked;save();render();if(d.on)setTimeout(rcDailyCheck,300);};
 on("rcDHm",function(){d.hour=Math.max(4,d.hour-1);save();render();setTimeout(rcDailyCheck,300);});
 on("rcDHp",function(){d.hour=Math.min(22,d.hour+1);save();render();});
 var k=document.getElementById("rcDKind");if(k)k.onchange=function(){d.kind=k.value;save();};
 var l=document.getElementById("rcDLen");if(l)l.onchange=function(){d.len=l.value==="mix"?"mix":(+l.value||750);save();};
 var tp=document.getElementById("rcDTopic");if(tp)tp.onchange=function(){d.topic=tp.value;save();};
 on("rcDRetry",function(){RC.dFail=null;rcDailyCheck();});}
/* Today's routine: the daily reading sits right after the Reading mini test */
var _routine10=routine;routine=function(){var items=_routine10();try{var r=rcS();if(!r.daily.on||rcWibHour()<r.daily.hour&&!rcDailyToday())return items;var t=rcDailyToday();
 var it={icon:"📚",t:"Daily reading",kind:"",sub:t?t.title+" · ≈ "+(t.words||0)+" words":RC.dBusy?"Being written now…":"New reading at "+rcHH(r.daily.hour)+" WIB",done:!!(t&&t.read&&t.read.d===today()),go:function(){go(t?{v:"rcoach",p:t.id}:{v:"rcoach"});}};
 var i=-1;items.forEach(function(x,j){if(x.t==="Reading")i=j;});items.splice(i>=0?i+1:items.length,0,it);if(typeof focusOn==="function"&&!focusOn("R"))items.splice(items.indexOf(it),1);}catch(e){}return items;};

function rcDailyKindFor(n){var d=rcS().daily;if(d.kind!=="mix"&&RCK[d.kind]&&d.kind!=="novel")return d.kind;return RC_MIX[n%RC_MIX.length];}
function rcDailyTopicFor(n){return rcDailyTopic(rcDailyKindFor(n),n);}
