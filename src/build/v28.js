/* ===== v28: Basic skills on Learn — Basic Writing & Basic Speaking, A1 to C2 ===== */
/* For a complete beginner (0 experience). Adds a "Basic skills" card on the Learn hub that
   opens a from-scratch, CEFR-leveled course (A1-C2) for Writing and Speaking. Hand-written
   content embedded here (no new content files). Routes: basics, bskill, blesson. */

var BSK_LV=["A1","A2","B1","B2","C1","C2"];
var BSK_LVNAME={A1:"A1 · Starter",A2:"A2 · Elementary",B1:"B1 · Intermediate",B2:"B2 · Upper-intermediate",C1:"C1 · Advanced",C2:"C2 · Mastery"};
var BSK={
 W:{name:"Basic Writing",icon:"✍️",intro:"Learn to write in English from your very first sentence up to band-9 level. One short lesson for each level.",
  lv:{
   A1:{can:"Write single words and very simple sentences about yourself.",
    learn:"At A1 you write **short, simple sentences** about you.\n\n- Every sentence starts with a **capital letter** and ends with a **full stop (.)**.\n- Use **I am / I live / I like / I have**.\n- One idea = one sentence. Keep it short.",
    phr:[["I am Ikhsan.","your name"],["I am 28 years old.","your age"],["I live in Bekasi.","your city"],["I am a data analyst.","your job"],["I like football.","something you like"]],
    model:{task:"Write 3 sentences about yourself.",answer:"I am Rina. I live in Surabaya. I like reading books."},
    task:"Write 3–4 simple sentences about yourself: your name, your city, your job and one thing you like."},
   A2:{can:"Join simple sentences and write a short message.",
    learn:"At A2 you **join ideas** and write a few sentences together.\n\n- Join with **and**, **but**, **because**.\n- Use **present simple** (every day) and **past simple** (yesterday): *work → worked*, *go → went*.\n- Write 3–5 sentences that belong together.",
    phr:[["I work in an office and I study English at night.","and = add"],["I wanted to come, but I was busy.","but = contrast"],["I like my job because it is interesting.","because = reason"],["Last weekend I went to the beach.","past simple"],["Every morning I drink coffee.","routine"]],
    model:{task:"Write about your last weekend (3–4 sentences).",answer:"Last weekend I visited my family. We cooked lunch together and talked for hours. I was tired but very happy because I do not see them often."},
    task:"Write 4–5 sentences about your daily routine OR your last weekend. Use and, but and because."},
   B1:{can:"Write a clear paragraph with a main idea and details.",
    learn:"At B1 you write a **paragraph**: one main idea, then details.\n\n- Start with a **topic sentence** (the main idea).\n- Add 2–3 **supporting sentences** (reasons, examples).\n- Order ideas with **First, Also, For example, However**.\n- Aim for about **60–80 words**.",
    phr:[["There are several reasons why…","open a topic"],["First, … Also, …","add points"],["For example, …","give an example"],["However, …","show contrast"],["In my opinion, …","give an opinion"]],
    model:{task:"Do you prefer studying in the morning or at night? (paragraph)",answer:"I prefer studying in the morning. First, my mind is fresh after I wake up, so I remember new words more easily. Also, the house is quiet and there are fewer messages on my phone. For example, I learned 20 new words before breakfast last week. However, I still review my notes at night."},
    task:"Write one paragraph (60–80 words) answering: 'What is your favourite way to relax?' Use a topic sentence, First/Also, and an example."},
   B2:{can:"Write a short essay with an introduction, body and conclusion.",
    learn:"At B2 you write a **structured essay** (IELTS Task 2 level).\n\n- **Introduction**: rephrase the question + give your opinion.\n- **Body paragraphs**: one idea each, explained and supported.\n- **Conclusion**: restate your opinion.\n- Use linkers: **Firstly, Moreover, On the other hand, In conclusion**. Aim for ~150+ words.",
    phr:[["It is often argued that…","introduce the topic"],["In my view, … for two main reasons.","thesis"],["Firstly, … Moreover, …","develop reasons"],["On the other hand, some people believe…","other side"],["In conclusion, I believe that…","conclude"]],
    model:{task:"Some people think students should study online. Do you agree? (introduction)",answer:"In recent years, online learning has become increasingly common, and some people believe students should study mainly from home. In my view, while online study offers real flexibility, a mix of online and classroom learning is more effective, for the reasons below."},
    task:"Write an introduction and ONE body paragraph for: 'Many people work from home now. Do the advantages outweigh the disadvantages?' Use Firstly/Moreover and one example."},
   C1:{can:"Write detailed, well-argued text with precise language.",
    learn:"At C1 you **develop arguments** with precision and range.\n\n- Make each paragraph **flow**: claim → explanation → example → mini-conclusion.\n- Use **advanced structures**: relative clauses, conditionals, *not only… but also*.\n- Use **precise, academic words** and **hedging** (*tends to, is likely to, to some extent*).\n- Avoid repetition; paraphrase key ideas.",
    phr:[["A key factor that contributes to this is…","precise cause"],["This is largely because…","explain"],["which, in turn, leads to…","chain of effect"],["tends to / is likely to","hedging"],["Not only does it …, but it also …","emphasis"]],
    model:{task:"Body paragraph: benefits of public transport investment.",answer:"A major benefit of investing in public transport is the reduction of urban congestion. When reliable metro and bus networks are available, commuters are far more likely to leave their cars at home, which in turn eases traffic and lowers air pollution. Singapore is a case in point: its integrated system carries millions daily, and car ownership remains deliberately low. Such investment, therefore, tends to deliver both environmental and economic returns."},
    task:"Write one C1 body paragraph on a topic you care about. Use claim → explanation → example → mini-conclusion, with one hedging phrase."},
   C2:{can:"Write sophisticated, near-native text with flexible, precise language.",
    learn:"At C2 your writing is **nuanced and effortless**.\n\n- Vary **sentence length and rhythm** for effect.\n- Use **idiomatic and precise** vocabulary naturally; avoid clichés.\n- Signal subtle meaning: concession, emphasis, cautious generalisation.\n- Aim for **near error-free**, cohesive text that reads naturally.",
    phr:[["While it is tempting to assume…, the reality is more nuanced.","concession"],["This is not to say that… ; rather, …","refine"],["Arguably, the more pressing issue is…","reframe"],["far from being …, it is in fact …","reversal"],["with a few notable exceptions","precision"]],
    model:{task:"Nuanced take: is technology making us less social?",answer:"While it is tempting to blame smartphones for a decline in face-to-face contact, the reality is more nuanced. Technology has not so much replaced social interaction as reshaped it: a grandparent in Jakarta can now watch a grandchild grow up from across the ocean. The real question, arguably, is not whether we connect, but whether the quality of that connection keeps pace with its convenience."},
    task:"Write a short, polished paragraph (3–5 sentences) that argues a subtle point. Use one concession and one precise, idiomatic phrase."}
  }},
 S:{name:"Basic Speaking",icon:"🗣️",intro:"Learn to speak English from your first words up to band-9 level. Listen to a model, then say your own answer aloud.",
  lv:{
   A1:{can:"Say simple phrases about yourself and answer simple questions.",
    learn:"At A1 you **speak in short, clear sentences**.\n\n- Answer with a **full short sentence**, not one word.\n- Speak **slowly and clearly** — clear is better than fast.\n- Learn a few fixed phrases by heart.",
    phr:[["Hello, my name is Ikhsan.","introduce yourself"],["I am from Bekasi.","where you are from"],["I am a data analyst.","your job"],["I like playing football.","what you like"],["Nice to meet you.","be polite"]],
    model:{task:"Examiner: What is your name and where are you from?",answer:"Hello, my name is Rina. I am from Surabaya, a city in East Java."},
    task:"Say aloud: your name, where you are from, your job, and one thing you like. Use full sentences."},
   A2:{can:"Answer Part 1 questions in full sentences with a reason.",
    learn:"At A2 you **add a reason** to your answer.\n\n- Pattern: **short answer + because + reason**.\n- Use fillers to sound natural: *Well, …*, *Actually, …*.\n- 2–3 sentences per answer is enough.",
    phr:[["Yes, I do, because…","answer + reason"],["Well, I usually…","talk about routine"],["I'd say my favourite is…","give a favourite"],["Actually, it depends.","natural filler"],["For example,…","add an example"]],
    model:{task:"Examiner: Do you like cooking?",answer:"Yes, I do, actually. I really enjoy cooking at the weekend because it helps me relax. My favourite dish to make is fried rice."},
    task:"Answer aloud, 2–3 sentences each: 'Do you like your job?' and 'What do you do in your free time?' Add a reason with because."},
   B1:{can:"Speak for longer and handle a simple cue card (Part 2).",
    learn:"At B1 you **speak for longer** and keep going.\n\n- Connect sentences with **and, so, after that, also**.\n- For a **cue card (Part 2)**, talk for 1–2 minutes: *what / when / who / why*.\n- Don't stop if you make a mistake — keep talking.",
    phr:[["I'd like to talk about…","start a long turn"],["It happened when…","set the scene"],["The reason I chose this is…","explain why"],["After that, …","sequence"],["All in all, it was…","round off"]],
    model:{task:"Describe a place you like to visit. (Part 2)",answer:"I'd like to talk about a small beach near my hometown. I usually go there on Sunday mornings with my friends. The reason I like it is that it is quiet and the air is fresh. We swim, take photos, and after that we eat grilled fish. All in all, it is the place where I feel most relaxed."},
    task:"Speak for 1–2 minutes: 'Describe a person you admire.' Say who they are, how you know them, and why you admire them."},
   B2:{can:"Speak fluently and justify opinions (Part 3).",
    learn:"At B2 you **give and support opinions** and speak fluently.\n\n- Give an opinion, then **support it** with a reason and example.\n- Compare and speculate: *whereas, on the whole, it might*.\n- Use a **range of linkers** so ideas flow.",
    phr:[["Personally, I'd argue that…","opinion"],["mainly because…","support"],["Take … as an example.","example"],["whereas some people prefer…","compare"],["In the long run, …","speculate"]],
    model:{task:"Examiner: Is it better to work for a big or small company?",answer:"Personally, I'd argue that it depends on your goals. A big company offers better training and job security, whereas a small company gives you more responsibility early on. Take a start-up as an example: you might do three jobs at once, which is stressful but you learn very fast. In the long run, I think the experience from a small firm can be more valuable."},
    task:"Answer aloud for ~45 seconds: 'Do you think people work too much these days?' Give your opinion, a reason, and an example."},
   C1:{can:"Speak fluently and spontaneously on abstract topics.",
    learn:"At C1 you speak **flexibly and precisely**.\n\n- Develop a point naturally: idea → nuance → example.\n- Use **idiomatic** language and **discourse markers**: *That said, …, As far as … is concerned, …*.\n- Handle **abstract** questions with confidence.",
    phr:[["That said, there's another side to it.","concede"],["As far as … is concerned,","focus a topic"],["What strikes me most is…","emphasis"],["to put it another way,","rephrase"],["it's a double-edged sword.","idiom"]],
    model:{task:"Examiner: How has technology changed the way we communicate?",answer:"What strikes me most is how it has blurred the line between work and private life. On the one hand, we can reach anyone instantly; that said, it's a double-edged sword, because many people feel they can never truly switch off. As far as relationships are concerned, I'd say technology has widened our networks but, to put it another way, made them shallower."},
    task:"Speak for ~1 minute on an abstract question: 'Is it better to be a specialist or a generalist?' Develop one idea with nuance and an idiom."},
   C2:{can:"Speak effortlessly with natural, precise and idiomatic language.",
    learn:"At C2 your speech is **natural and effortless**.\n\n- Vary **pace and stress** to highlight key points.\n- Use **precise, idiomatic** language without sounding forced.\n- Build a **coherent argument** even on unfamiliar topics, with subtle shades of meaning.",
    phr:[["It's worth bearing in mind that…","add perspective"],["by and large,","generalise carefully"],["there's a fine line between … and …","nuance"],["if anything, …","refine upward"],["at the end of the day,","conclude naturally"]],
    model:{task:"Examiner: Should governments fund the arts?",answer:"By and large, yes — though it's worth bearing in mind that 'the arts' covers everything from a national opera to a mural in a back street. There's a fine line between supporting culture and propping up institutions that no longer connect with people. If anything, I'd channel funding towards access rather than prestige, so that, at the end of the day, a child in a remote village has the same shot at inspiration as one in the capital."},
    task:"Speak for ~1 minute on an unfamiliar topic of your choice. Aim for natural flow, one idiom, and a clear line of argument."}
  }}
};

function bskDone(k,lv){return !!(S.basics&&S.basics[k]&&S.basics[k][lv]);}
function bskCount(k){return BSK_LV.filter(function(l){return bskDone(k,l);}).length;}
function bskMark(k,lv){S.basics=S.basics||{};S.basics[k]=S.basics[k]||{};if(!S.basics[k][lv]){S.basics[k][lv]=true;addXP(5);logAct("Basic skills",BSK[k].name+" · "+lv,null,null);save();}}

/* ---- Basic skills hub ---- */
function vBasics(){
 var h='<div class="muted">Learn · for beginners</div><h1>🌱 Basic skills</h1><div class="muted">Brand new to English writing and speaking? Start here and build up from A1 to C2, one small step at a time.</div>';
 h+='<div class="skillgrid" style="margin-top:12px">'+["W","S"].map(function(k){var n=bskCount(k);
  return '<div class="card tap" data-bk="'+k+'" role="button" tabindex="0"><div class="big">'+BSK[k].icon+'</div><b>'+BSK[k].name+'</b><div class="muted">'+esc(BSK[k].intro)+'</div><div style="margin-top:6px"><span class="tag'+(n===6?' ok':'')+'">'+n+'/6 levels</span></div></div>';
 }).join("")+'</div>';
 h+='<div class="note" style="margin-top:12px">Tip: do a little every day. When you can do A1 and A2 easily, move up. You do not need to finish one level to try the next.</div>';
 app.innerHTML=h;onAll("[data-bk]",function(e){go({v:"bskill",k:e.getAttribute("data-bk")});});
}

/* ---- one skill: the six levels ---- */
function vBSkill(){
 var k=route.k;if(!BSK[k]){go({v:"basics"});return;}
 var h='<button class="back" id="bskBack">‹ Basic skills</button><h1>'+BSK[k].icon+' '+esc(BSK[k].name)+'</h1><div class="muted">'+esc(BSK[k].intro)+'</div>';
 h+='<div class="progress ok" style="margin-top:10px"><div style="width:'+Math.round(bskCount(k)/6*100)+'%"></div></div>';
 h+='<div class="card"><ul class="list">'+BSK_LV.map(function(lv){var d=bskDone(k,lv),L=BSK[k].lv[lv];
  return '<li class="tap" data-bl="'+lv+'"><div class="between"><div><span class="pck'+(d?' on':'')+'">'+(d?'✓':'')+'</span> <b>'+esc(BSK_LVNAME[lv])+'</b><div class="muted" style="margin-left:30px">'+esc(L.can)+'</div></div><span>›</span></div></li>';
 }).join("")+'</ul></div>';
 app.innerHTML=h;on("bskBack",function(){go({v:"basics"});});onAll("[data-bl]",function(e){go({v:"blesson",k:k,lv:e.getAttribute("data-bl")});});
}

/* ---- a single lesson ---- */
var BSKGEN={};
function phrTable(rows){return '<div class="tbl"><table><tr><th>Say / write this</th><th>When</th></tr>'+rows.map(function(r){return '<tr><td>'+esc(r[0])+'</td><td class="muted">'+esc(r[1])+'</td></tr>';}).join("")+'</table></div>';}
function vBLesson(){
 var k=route.k,lv=route.lv;if(!BSK[k]||!BSK[k].lv[lv]){go({v:"basics"});return;}
 var L=BSK[k].lv[lv],done=bskDone(k,lv),idx=BSK_LV.indexOf(lv),key="bsk_"+k+"_"+lv;
 var h='<button class="back" id="blBack">‹ '+esc(BSK[k].name)+'</button><div class="muted">'+BSK[k].icon+' '+esc(BSK[k].name)+' · '+esc(BSK_LVNAME[lv])+'</div><h1>'+esc(L.can)+'</h1>';
 h+='<div class="card lesson"><b>What to learn</b>'+md(L.learn)+'</div>';
 h+='<div class="card"><b>Key language</b>'+phrTable(L.phr)+(k==="S"?'<div class="muted" style="margin-top:6px">Tap 🔊 to hear any line, then repeat it aloud.</div>'+L.phr.map(function(r){return sayBtn(r[0],"🔊");}).join(""):'')+'</div>';
 h+='<div class="card"><b>Model answer</b><div class="muted" style="margin:4px 0">'+esc(L.model.task)+'</div><div class="lesson" style="background:var(--accent-soft);border-radius:10px;padding:10px 12px"><p style="margin:0;white-space:pre-wrap">'+esc(L.model.answer)+'</p></div>'+(k==="S"?sayBtn(L.model.answer,"🔊 Listen to the model"):'')+'</div>';
 h+='<div class="card"><b>✏️ Your turn</b><div class="muted" style="margin:4px 0">'+esc(L.task)+'</div>';
 h+='<textarea id="blAns" placeholder="'+(k==="S"?"Tap here, then tap the keyboard microphone and speak your answer…":"Write your answer here…")+'">'+esc((S.basicsAns&&S.basicsAns[key])||"")+'</textarea>';
 h+='<div class="row" style="margin-top:8px">'+(sample?'<button class="btn sec" id="blFb">💬 Get feedback from Claude</button>':'')+'<button class="btn '+(done?'ghost':'')+'" id="blDone">'+(done?'✓ Done — mark again':'Mark this level as done (+5 XP)')+'</button></div><div id="blOut"></div>';
 if(!sample)h+='<div class="note" style="margin-top:6px">Compare your answer with the model above. Open the app from its claude.ai link to get personal feedback from Claude.</div>';
 h+='</div>';
 h+='<div class="row" style="margin-top:14px">'+(idx>0?'<button class="btn ghost small" id="blPrev">‹ '+BSK_LV[idx-1]+'</button>':'')+(idx<5?'<button class="btn ghost small" id="blNext">'+BSK_LV[idx+1]+' ›</button>':'')+'</div>';
 app.innerHTML=h;
 on("blBack",function(){go({v:"bskill",k:k});});
 var ta=document.getElementById("blAns");if(ta)ta.oninput=function(){S.basicsAns=S.basicsAns||{};S.basicsAns[key]=ta.value;};
 on("blDone",function(){var ta2=document.getElementById("blAns");if(ta2){S.basicsAns=S.basicsAns||{};S.basicsAns[key]=ta2.value;}bskMark(k,lv);toast("Nice work! +5 XP");render();});
 on("blPrev",function(){go({v:"blesson",k:k,lv:BSK_LV[idx-1]});});
 on("blNext",function(){go({v:"blesson",k:k,lv:BSK_LV[idx+1]});});
 on("blFb",function(){var ta3=document.getElementById("blAns"),txt=ta3?ta3.value.trim():"";if(!txt){toast("Write or speak your answer first.");return;}
  var out=document.getElementById("blOut");out.innerHTML=loading("Claude is reading your answer…");
  var sk=k==="W"?"writing":"speaking";
  sample.json("You are a warm, encouraging English tutor for a beginner working at CEFR level "+lv+". The learner is doing a basic "+sk+" task.\nTask: "+L.task+"\nLearner's answer: \""+txt+"\"\nGive short, kind feedback in simple English (the learner is a beginner): 1) one thing they did well, 2) two or three small fixes with the corrected version, 3) one tip to reach the next level. Keep it under 120 words. Return JSON only: {\"good\":string,\"fixes\":[string],\"tip\":string}",{modelTier:"quick"}).then(function(r){
   if(!r)throw 0;var hh='<div class="expl" style="margin-top:8px"><b>👍 Well done:</b> '+esc(String(r.good||""))+'</div>';
   if(r.fixes&&r.fixes.length)hh+='<div class="card"><b>Small fixes</b><ul>'+r.fixes.map(function(f){return '<li>'+esc(String(f))+'</li>';}).join("")+'</ul></div>';
   if(r.tip)hh+='<div class="note">💡 '+esc(String(r.tip))+'</div>';
   out.innerHTML=hh;
  },function(){out.innerHTML='<div class="note">Claude could not give feedback right now. Try again in a minute, or compare with the model above.</div>';});
 });
}

/* ---- tab mapping: Basic skills lives under Learn ---- */
if(typeof tabOf==="function"){var _tabOf28=tabOf;tabOf=function(r){if(r&&(r.v==="basics"||r.v==="bskill"||r.v==="blesson"))return "learn";return _tabOf28(r);};}

/* ---- add a "Basic skills" card to the Learn hub ---- */
if(typeof vLearn==="function"){var _vLearn28=vLearn;vLearn=function(){var r=_vLearn28.apply(this,arguments);try{
 if(route.v!=="learn")return r;
 var hs=app.querySelectorAll("h2"),vg=null;
 for(var i=0;i<hs.length;i++){if(/Vocabulary/.test(hs[i].textContent)){vg=hs[i];break;}}
 if(vg&&!document.getElementById("learnBasic")){
  var tot=bskCount("W")+bskCount("S");
  var c=document.createElement("div");c.className="card hero tap";c.id="learnBasic";c.setAttribute("role","button");c.setAttribute("tabindex","0");
  c.innerHTML='<div class="between"><div><span class="tag">🌱 New to English?</span><h2 style="margin:8px 0 2px">Start from the basics</h2><div class="muted">Basic Writing and Basic Speaking, from A1 to C2 — one small step at a time.</div></div></div><button class="btn" id="learnBasicGo" style="margin-top:10px">Open Basic skills'+(tot?' · '+tot+'/12 done':'')+'</button>';
  vg.parentNode.insertBefore(c,vg);
  var goB=function(){go({v:"basics"});};
  document.getElementById("learnBasicGo").onclick=function(e){e.stopPropagation();goB();};
  c.onclick=goB;c.onkeydown=function(ev){if(ev.key==="Enter"||ev.key===" "){ev.preventDefault();goB();}};
 }
}catch(e){}return r;};}

try{SRCH_PAGES.push(["Basic skills (Writing & Speaking)","basics"],["Basic Writing (A1–C2)","bskill"]);}catch(e){}
try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x28=function(){return {basics:typeof vBasics==="function",levels:BSK_LV.length,wLevels:Object.keys(BSK.W.lv).length,sLevels:Object.keys(BSK.S.lv).length};};}catch(e){}
