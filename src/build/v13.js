/* ---------- v13: Continue learning, Band 4 to 9 journey, IELTS glossary ---------- */
var _tabOf13=tabOf;tabOf=function(r){return r&&(r.v==="journey"||r.v==="gloss")?"ielts":_tabOf13(r);};

/* remember the lesson the learner opened last, so Continue can take them back */
var _vSLesson13=vSLesson;vSLesson=function(){try{if(PTH_NAME[route.k]&&route.n&&PTH.d){S.lastLes={k:route.k,n:+route.n,d:today()};}}catch(e){}_vSLesson13();};

/* the one next step: resume an unfinished lesson, else placement, else today's lesson, else the weakest skill */
function nextStep(){
 if(!PTH.d)return null;
 var ks=["L","R","W","S"],ll=S.lastLes;
 if(ll&&PTH_NAME[ll.k]&&pthList(ll.k)[ll.n-1]&&!pthDone(ll.k,ll.n)){var t=pthList(ll.k)[ll.n-1];
  return {why:"Pick up where you stopped",k:ll.k,t:PTH_ICON[ll.k]+" "+PTH_NAME[ll.k]+" · Lesson "+ll.n,sub:t.title,btn:"Continue the lesson",r:{v:"slesson",k:ll.k,n:ll.n}};}
 var started=ks.some(function(k){return pthS(k).pl||pthCount(k)>0;});
 var dk=pthDayKey();
 if(!started)return {why:"Start here",k:dk,t:"🧭 "+PTH_NAME[dk]+" placement test",sub:"12 short questions, about 5 minutes. It finds the right level for you, so you skip what you already know.",btn:"Take the placement test",r:{v:"pplace",k:dk}};
 var doneToday=ks.some(function(k){return pthS(k).last===today();});
 var k=dk;
 if(doneToday||!pthNext(k)){
  var cand=ks.filter(function(x){return pthNext(x)&&(typeof focusOn!=="function"||focusOn(x));});if(!cand.length)cand=ks.filter(function(x){return pthNext(x);});
  if(!cand.length)return {why:"All paths finished",k:"L",t:"🏁 Full mock test",sub:"You have finished all 128 lessons. Keep your level with a full mock test.",btn:"Start a mock test",r:{v:"mock"}};
  cand.sort(function(a,b){var ba=latestBand(a),bb=latestBand(b);if(ba!=null&&bb!=null&&ba!==bb)return ba-bb;return pthCount(a)-pthCount(b);});k=cand[0];
 }
 var nx=pthNext(k);
 return {why:doneToday?"Extra lesson: your weakest skill":"Today's lesson",k:k,t:PTH_ICON[k]+" "+PTH_NAME[k]+" · Lesson "+nx.n,sub:nx.title+" · "+PTH.d.levels[nx.lv].split(" · ")[0],btn:doneToday?"Do one more":"Start today's lesson",r:{v:"slesson",k:k,n:nx.n}};
}
function contCard(){
 if(!PTH.d)return '<div class="card hero" id="contCard"><b>▶️ Continue learning</b><div class="muted">Loading…</div></div>';
 var s=nextStep();if(!s)return '';
 var tot=["L","R","W","S"].reduce(function(a,k){return a+pthCount(k);},0);
 return '<div class="card hero" id="contCard"><div class="between"><div class="muted">▶️ '+esc(s.why)+'</div><span class="tag">'+tot+'/128 lessons</span></div><b style="display:block;font-size:18px;margin-top:4px">'+esc(s.t)+'</b><div class="muted" style="margin:2px 0 8px">'+esc(s.sub)+'</div><button class="btn" id="contGo">'+esc(s.btn)+'</button></div>';
}
function contBind(){var b=document.getElementById("contGo");if(b)b.onclick=function(){var s=nextStep();if(s)go(s.r);};}

var _vIelts13=vIelts;vIelts=function(){_vIelts13();if(route.v!=="ielts")return;try{
 var hero=app.querySelector(".card.hero"),box=document.createElement("div");
 box.innerHTML=contCard()+'<div class="skillgrid" id="ieNav" style="margin:10px 0 4px"><div class="card tap" data-ienav="journey" role="button" tabindex="0"><div class="big">🗺️</div><b>Band 4 → 9 journey</b><div class="muted">Where you are and what each band needs</div></div><div class="card tap" data-ienav="gloss" role="button" tabindex="0"><div class="big">📖</div><b>IELTS glossary</b><div class="muted">'+GLOSS.length+' test words explained simply</div></div></div>';
 var ref=hero?hero.nextSibling:app.querySelector(".skillgrid");
 while(box.firstChild)app.insertBefore(box.firstChild,ref);
 contBind();onAll("[data-ienav]",function(e){go({v:e.getAttribute("data-ienav")});});
 if(!PTH.d)pthLoad().then(function(){var o=document.getElementById("contCard");if(o&&route.v==="ielts"){var d=document.createElement("div");d.innerHTML=contCard();if(d.firstChild)o.parentNode.replaceChild(d.firstChild,o);else o.remove();contBind();}},function(){});
}catch(e){}};

/* ---------- Band 4 to 9 journey ---------- */
var JNY=[
 {b:"4",name:"Limited user",lv:1,from:1,to:4,can:"You understand simple, familiar topics. You often lose the meaning in longer talks and texts, and your own sentences have many errors.",
  goal:"Learn how the test works and build the basics: sounds, numbers, spelling, simple sentences.",
  sk:{L:"Hear numbers, names and spelling in Part 1. About 10 to 12 of 40 correct.",R:"Find simple facts by scanning. About 10 to 12 of 40 correct.",W:"Write simple, complete sentences. Answer the question, even if briefly.",S:"Answer Part 1 questions with a full sentence, not one word."}},
 {b:"5",name:"Modest user",lv:1,from:5,to:8,can:"You understand the general meaning in most situations, but you make many mistakes and miss details.",
  goal:"Finish Level 1 of every path. Start doing short tests every week.",
  sk:{L:"Follow Parts 1 and 2. About 16 of 40 correct.",R:"Skim for the main idea and scan for words. About 15 of 40 correct.",W:"Write a clear 4-paragraph essay of 250 words. Use basic linking words.",S:"Talk for 1 minute in Part 2 without long stops."}},
 {b:"6",name:"Competent user",lv:2,from:9,to:16,can:"You use English well in familiar situations. You still make some errors and sometimes misunderstand complex language.",
  goal:"Do Level 2 of every path. Learn every question type. Take your first full test.",
  sk:{L:"Handle all question types and spot distractors. About 23 of 40 correct.",R:"Do True/False/Not Given and headings with a method. About 23 of 40 correct.",W:"Give a clear overview in Task 1. Develop each Task 2 paragraph with an example.",S:"Speak for the full 2 minutes in Part 2. Give reasons in Part 3."}},
 {b:"7",name:"Good user",lv:3,from:17,to:24,can:"You handle complex language well and understand detailed reasoning. You make occasional errors in unfamiliar situations.",
  goal:"Do Level 3 of every path. Take a full mock test every 2 weeks and review every mistake.",
  sk:{L:"Follow Part 4 lectures and paraphrase. About 30 of 40 correct.",R:"Finish 3 passages in 60 minutes with time to check. About 30 of 40 correct.",W:"Use a range of complex sentences with few errors. Clear position all the way through.",S:"Speak at length with little effort. Use less common words and idioms naturally."}},
 {b:"8",name:"Very good user",lv:4,from:25,to:28,can:"You use English fully and accurately, with only rare unsystematic errors. You argue complex points well.",
  goal:"Do the first half of Level 4. Polish accuracy and precise vocabulary.",
  sk:{L:"Catch attitude, opinion and fine detail. About 35 of 40 correct.",R:"Handle inference and writer's views quickly. About 35 of 40 correct.",W:"Almost error-free. Precise, natural vocabulary and fully developed ideas.",S:"Fluent and precise, with flexible grammar and clear, natural pronunciation."}},
 {b:"9",name:"Expert user",lv:4,from:29,to:32,can:"You have full command of English: accurate, fluent and appropriate, with complete understanding.",
  goal:"Finish Level 4. Take full mocks under exam conditions until 9 is your normal score.",
  sk:{L:"39 or 40 of 40 correct, every time.",R:"39 or 40 of 40 correct, every time.",W:"Fully addresses every part of the task. Errors are extremely rare.",S:"Speaks like a fluent, educated user: natural, precise and effortless."}}
];
function jnyProg(st){var ks=["L","R","W","S"],tot=0,dn=0;ks.forEach(function(k){for(var n=st.from;n<=st.to;n++){tot++;if(pthDone(k,n))dn++;}});return {dn:dn,tot:tot,pct:tot?Math.round(dn/tot*100):0};}
function jnyHere(){var ov=curOverall();
 if(ov!=null){var i=0;JNY.forEach(function(s,j){if(ov>=+s.b)i=j;});return {i:i,by:"band",ov:ov};}
 /* no full test yet: use path progress and placement */
 var i=0;while(i<JNY.length-1&&jnyProg(JNY[i]).pct>=60)i++;
 var pl=["L","R","W","S"].map(function(k){return pthS(k).pl?pthStart(k):0;}).filter(Boolean);
 if(pl.length){var m=Math.min.apply(null,pl),pi=[0,0,2,3,4][m]||0;if(pi>i)i=pi;}
 return {i:i,by:"path"};}
function vJourney(){
 if(!PTH.d){app.innerHTML=loading("Loading…");pthLoad().then(function(){if(route.v==="journey")render();},function(){app.innerHTML='<div class="note">Could not load. Check your connection.</div>';});return;}
 var here=jnyHere(),tgt=+S.target||7,op=route.st!=null?+route.st:here.i;
 var h=backBtn("IELTS")+'<h1>🗺️ Band 4 → 9 journey</h1><div class="muted">IELTS scores go from band 0 to 9. This map shows what each band means, what you need for it in each skill, and which lessons take you there. Tap a stage to open it.</div>';
 h+='<div class="card hero"><div class="between"><div><div class="muted">You are here</div><b style="font-size:26px">Band '+JNY[here.i].b+'</b><div class="muted">'+esc(JNY[here.i].name)+'</div></div><div style="text-align:right"><div class="muted">Your target</div><b style="font-size:26px">'+fb(tgt)+'</b></div></div><div class="muted" style="font-size:13px;margin-top:6px">'+(here.by==="band"?'Based on your latest estimated overall band ('+fb(here.ov)+').':'Based on your placement tests and path lessons. Take a full test for a band estimate.')+'</div></div>';
 h+='<div class="jny">';
 JNY.forEach(function(s,i){var p=jnyProg(s),cls=i<here.i?"past":i===here.i?"now":"next",isT=Math.floor(tgt)===+s.b,open=i===op;
  h+='<div class="jst '+cls+'"><div class="jdot">'+(i<here.i?'✓':s.b)+'</div><div class="card jcard'+(open?' open':'')+'"><div class="between tap" data-jst="'+i+'"><div><b>Band '+s.b+' · '+esc(s.name)+'</b>'+(i===here.i?' <span class="tag">You are here</span>':'')+(isT?' <span class="tag">🎯 Target</span>':'')+'<div class="muted" style="font-size:13px">Level '+s.lv+' lessons '+s.from+' to '+s.to+' · '+p.dn+'/'+p.tot+' done</div></div><span>'+(open?'▾':'›')+'</span></div><div class="progress ok" style="margin:8px 0 0"><div style="width:'+p.pct+'%"></div></div>';
  if(open){h+='<p style="margin:10px 0 6px"><b>What it means:</b> '+esc(s.can)+'</p><p style="margin:0 0 8px"><b>Your goal at this stage:</b> '+esc(s.goal)+'</p><div class="tbl"><table><tr><th>Skill</th><th>What you need</th><th>Lessons</th></tr>'+
   ["L","R","W","S"].map(function(k){var d=0;for(var n=s.from;n<=s.to;n++)if(pthDone(k,n))d++;return '<tr><td>'+PTH_ICON[k]+' '+PTH_NAME[k]+'</td><td>'+esc(s.sk[k])+'</td><td style="white-space:nowrap">'+d+'/'+(s.to-s.from+1)+'</td></tr>';}).join("")+'</table></div><div class="row" style="margin-top:8px">'+
   ["L","R","W","S"].map(function(k){var nx=null;for(var n=s.from;n<=s.to;n++)if(!pthDone(k,n)){nx=n;break;}return '<button class="btn sec small" data-jgo="'+k+'" data-jn="'+(nx||s.from)+'">'+PTH_ICON[k]+' '+(nx?'Lesson '+nx:'Review')+'</button>';}).join("")+'</div>';}
  h+='</div></div>';});
 h+='</div><h2>How bands work</h2><div class="card lesson">'+md("- Each skill gets a band from 0 to 9, in half bands (5.5, 6, 6.5 …).\n- Your **overall band** is the average of the four, rounded to the nearest half band (6.25 becomes 6.5, 6.75 becomes 7).\n- Listening and Reading: your raw score out of 40 becomes a band. About 30 of 40 is band 7.\n- Writing and Speaking: examiners use four criteria each. For Writing: Task achievement, Coherence and cohesion, Lexical resource, Grammar. For Speaking: Fluency and coherence, Lexical resource, Grammar, Pronunciation.\n- Moving up one band usually takes **2 to 3 months** of regular study. Moving from 7 to 8 takes longer than 5 to 6.")+'</div>'+ESTNOTE;
 app.innerHTML=h;on("back",function(){go({v:"ielts"});});bindBandsLink&&bindBandsLink();
 onAll("[data-jst]",function(e){var i=+e.getAttribute("data-jst");route.st=(i===op?-1:i);render();});
 onAll("[data-jgo]",function(e){go({v:"slesson",k:e.getAttribute("data-jgo"),n:+e.getAttribute("data-jn")});});
}

/* ---------- IELTS glossary ---------- */
var GLOSS_CAT={T:"The test",L:"Listening",R:"Reading",W:"Writing",S:"Speaking",X:"Scores"};
var GLOSS=[
 ["IELTS","T","International English Language Testing System: an English test for study, work and migration.","Most universities ask for IELTS Academic, often band 6.5 or 7."],
 ["Academic","T","The IELTS version for university study. Reading and Writing use academic texts and charts.","This app trains IELTS Academic."],
 ["General Training","T","The IELTS version for work and migration. Reading and Writing use everyday texts and letters.","Listening and Speaking are the same in both versions."],
 ["Computer-delivered IELTS","T","You take Listening, Reading and Writing on a computer. Speaking is still face to face.","You can type your essay and see a word count."],
 ["Paper-based IELTS","T","You write your answers by hand on paper.","Listening gives 10 extra minutes to copy answers to the answer sheet."],
 ["Answer sheet","T","The page where your final answers go. Only the answer sheet is marked.","Write clearly: an answer the marker cannot read is wrong."],
 ["Test Report Form (TRF)","T","Your official result: a band for each skill and your overall band.","Results come in about 3 to 13 days."],
 ["One Skill Retake","T","In some centres you can retake just one skill instead of the whole test.","Useful if only Writing is below your target."],
 ["Band","X","A score from 0 to 9. Each skill gets a band, and so does the whole test.","Band 7 means a good user of English."],
 ["Half band","X","Bands go up in steps of 0.5: 6, 6.5, 7 and so on.","A Writing score of 6.5 is a half band."],
 ["Overall band","X","The average of your four skill bands, rounded to the nearest half band.","L 7, R 7, W 6, S 6.5: average 6.625, overall 6.5."],
 ["Raw score","X","The number of correct answers out of 40 in Listening or Reading, before it becomes a band.","30 of 40 in Reading is about band 7."],
 ["Band descriptors","X","The official tables examiners use to mark Writing and Speaking.","The descriptors for band 7 say: uses a range of complex structures."],
 ["Criteria","X","The four things examiners mark in Writing or Speaking, each worth 25%.","Grammar is one of the four criteria."],
 ["Task Achievement","W","Task 1 criterion: did you report the key features and give an overview?","No overview usually means Task Achievement 5 at most."],
 ["Task Response","W","Task 2 criterion: did you answer every part of the question with a clear position and developed ideas?","Answering only half the question lowers Task Response."],
 ["Coherence and cohesion","W","How logically your ideas are ordered and how well sentences and paragraphs are linked.","One clear idea per paragraph helps coherence."],
 ["Lexical resource","W","Your range and accuracy of vocabulary. Also used in Speaking.","Using 'rise', 'climb' and 'increase' shows lexical range."],
 ["Grammatical range and accuracy","W","How many kinds of sentences you use and how correct they are. Also used in Speaking.","Mix simple, compound and complex sentences."],
 ["Fluency and coherence","S","Speaking criterion: can you keep talking smoothly, with logical, linked ideas?","Long silences and many 'em…' lower fluency."],
 ["Pronunciation","S","Speaking criterion: how easy you are to understand, including stress and intonation.","An accent is fine if the listener understands you easily."],
 ["Task 1","W","Writing task 1 (Academic): describe a chart, table, map, process or diagram in at least 150 words. About 20 minutes.","The graph shows the number of visitors to three museums…"],
 ["Task 2","W","Writing task 2: an essay giving your view or discussing ideas, at least 250 words. About 40 minutes. Worth twice as much as Task 1.","Some people think… Discuss both views and give your opinion."],
 ["Overview","W","In Task 1, one or two sentences that sum up the main trends or biggest differences, without numbers.","Overall, car use rose while bus use fell over the period."],
 ["Key features","W","The most important information in a Task 1 chart: highest, lowest, biggest changes.","Select key features; do not describe every number."],
 ["Paraphrase","T","Saying the same meaning with different words. IELTS questions almost always paraphrase the text or recording.","'cheap flights' in the text can be 'low-cost air travel' in the question."],
 ["Thesis statement","W","The sentence in your introduction that gives your answer or position.","I strongly agree that cities should invest more in public transport."],
 ["Topic sentence","W","The first sentence of a body paragraph. It says the main idea of the paragraph.","The main benefit of remote work is the time it saves."],
 ["PEEL","W","A paragraph plan: Point, Explain, Example, Link back.","Point: Exercise improves health. Explain… Example… Link…"],
 ["Opinion essay","W","A Task 2 essay that asks how far you agree or disagree.","To what extent do you agree or disagree?"],
 ["Discussion essay","W","A Task 2 essay that asks you to discuss two views and give your own.","Discuss both views and give your own opinion."],
 ["Problem–solution essay","W","A Task 2 essay that asks for causes or problems and possible solutions.","What problems does this cause? How can they be solved?"],
 ["Advantages–disadvantages essay","W","A Task 2 essay about the good and bad sides of something.","Do the advantages outweigh the disadvantages?"],
 ["Two-part question","W","A Task 2 question with two separate questions. You must answer both.","Why is this happening? Is it a positive development?"],
 ["Word count","W","The number of words you write. Under 150 (Task 1) or 250 (Task 2) loses marks.","Aim for 170 to 190 and 260 to 290 words."],
 ["Linking words","W","Words that join ideas: however, therefore, in addition, for instance.","Use them naturally; too many sounds mechanical."],
 ["Collocation","W","Words that naturally go together.","'make a decision', not 'do a decision'."],
 ["Hedging","W","Careful language that avoids too-strong claims.","This may lead to… / It is likely that…"],
 ["Section / Part","L","Listening has 4 parts. Parts 1 and 2 are everyday situations; Parts 3 and 4 are academic.","Part 4 is one speaker giving a lecture."],
 ["Monologue","L","One person speaking alone, like Part 2 and Part 4 of Listening.","A tour guide talking about a museum is a monologue."],
 ["Distractor","L","A wrong answer that you hear or read, placed to trap you. Speakers often correct themselves.","'Tuesday… oh no, sorry, Thursday.' Tuesday is the distractor."],
 ["Signpost words","L","Words that show the speaker is moving to a new point.","Firstly… Moving on to… Finally…"],
 ["Prediction","L","Guessing the type of answer before you hear it: a number, a name, a noun, a plural.","'___ per night' needs a price."],
 ["Word limit","T","The maximum number of words allowed in an answer.","NO MORE THAN TWO WORDS AND/OR A NUMBER: '15 May' is fine."],
 ["Form completion","L","Filling gaps in a form, often with names, numbers and dates. Common in Part 1.","Name: ___  Phone: ___"],
 ["Map labelling","L","Matching places on a map or plan to letters while a speaker gives directions.","'Turn left past the café and it's on your right.'"],
 ["Multiple choice","T","Choose the right option from A, B, C (sometimes more).","Read all options before the recording starts."],
 ["Matching","T","Connect items from one list to another, for example people to opinions.","Each option may be used more than once."],
 ["Transfer time","L","10 minutes at the end of paper-based Listening to copy answers to the answer sheet. Computer tests get 2 minutes to check.","There is no transfer time in Reading."],
 ["Passage","R","One reading text. Academic Reading has 3 passages and about 2,700 words in total.","Passage 3 is usually the hardest."],
 ["Skimming","R","Reading fast to get the main idea, not every word.","Read the title, first sentences and last paragraph."],
 ["Scanning","R","Looking quickly for one specific word, name or number.","Scan for the year 1998 in the passage."],
 ["True / False / Not Given","R","Decide if a statement agrees with the facts in the text, says the opposite, or is not in the text.","False = the text says the opposite. Not Given = the text says nothing."],
 ["Yes / No / Not Given","R","Like True/False/Not Given, but about the writer's opinions or claims.","Does the writer agree that…?"],
 ["Matching headings","R","Choose the best heading for each paragraph from a list.","Read the whole paragraph, not just the first line."],
 ["Matching information","R","Find which paragraph contains a given piece of information.","Which paragraph contains an example of…?"],
 ["Summary completion","R","Fill gaps in a short summary of part of the text, with words from the text or a box.","The answers follow the order of the text."],
 ["Sentence completion","R","Finish sentences using words from the text.","Check the grammar of your answer fits the sentence."],
 ["Inference","R","Understanding what the writer means but does not say directly.","The writer suggests the plan is too expensive."],
 ["Reference words","R","Words like it, this, they, such that point back to something earlier.","'This' in line 4 refers to the rise in prices."],
 ["Synonym","T","A word with the same or similar meaning.","rapid = quick = fast."],
 ["Keyword","T","The important word in a question that helps you find the answer.","In 'When did the museum open?', keywords are museum and open."],
 ["Part 1 (interview)","S","4 to 5 minutes of questions about you: home, work, study, hobbies.","Do you enjoy cooking? Why?"],
 ["Part 2 (long turn)","S","You get a cue card, 1 minute to prepare, then speak for up to 2 minutes.","Describe a place you like to visit."],
 ["Cue card","S","The Part 2 card with the topic and 3 or 4 points to talk about.","You should say: where it is, when you went, why you like it."],
 ["Part 3 (discussion)","S","4 to 5 minutes of deeper, more abstract questions linked to the Part 2 topic.","Why do people travel more today than in the past?"],
 ["Follow-up question","S","A short question at the end of Part 2, or a 'why?' in Part 3.","Would you go there again?"],
 ["Extending an answer","S","Adding a reason, example or comparison so the answer is not too short.","Yes, I do, mainly because… For example…"],
 ["Filler","S","Natural words to gain thinking time.","That's an interesting question… Let me think…"],
 ["Intonation","S","The rise and fall of your voice. It shows meaning and keeps the listener interested.","A flat voice sounds bored."],
 ["Word stress","S","The strong syllable in a word.","de-VEL-op, PHO-to-graph, pho-TO-graph-er."],
 ["Mock test","T","A full practice test under real time limits.","Take one every 2 to 3 weeks to track your band."]
];
function glossNorm(s){return String(s||"").toLowerCase();}
function vGloss(){
 var q=route.q||"",c=route.c||"",ql=glossNorm(q);
 var list=GLOSS.filter(function(g){return (!c||g[1]===c)&&(!ql||glossNorm(g[0]+" "+g[2]+" "+g[3]).indexOf(ql)>=0);}).sort(function(a,b){return a[0].localeCompare(b[0]);});
 var h=backBtn("IELTS")+'<h1>📖 IELTS glossary</h1><div class="muted">'+GLOSS.length+' words you will meet in IELTS lessons and tests, explained in simple English with an example.</div>';
 h+='<input class="dinput" id="glQ" type="search" placeholder="Search, e.g. overview or distractor" value="'+esc(q)+'" style="width:100%;margin:10px 0 6px" aria-label="Search the glossary">';
 h+='<div class="pills"><button class="pill'+(c?'':' on')+'" data-glc="">All</button>'+Object.keys(GLOSS_CAT).map(function(k){return '<button class="pill'+(c===k?' on':'')+'" data-glc="'+k+'">'+GLOSS_CAT[k]+'</button>';}).join("")+'</div>';
 h+='<div id="glList">'+glossList(list)+'</div>';
 app.innerHTML=h;on("back",function(){go({v:"ielts"});});
 onAll("[data-glc]",function(e){route.c=e.getAttribute("data-glc");render();});
 var inp=document.getElementById("glQ");inp.oninput=function(){route.q=inp.value;var ql2=glossNorm(inp.value),cc=route.c||"";document.getElementById("glList").innerHTML=glossList(GLOSS.filter(function(g){return (!cc||g[1]===cc)&&(!ql2||glossNorm(g[0]+" "+g[2]+" "+g[3]).indexOf(ql2)>=0);}).sort(function(a,b){return a[0].localeCompare(b[0]);}));};
}
function glossList(list){if(!list.length)return '<div class="note">No match. Try another word.</div>';
 return '<div class="card"><ul class="list">'+list.map(function(g){return '<li><div class="between"><b>'+esc(g[0])+'</b><span class="tag">'+GLOSS_CAT[g[1]]+'</span></div><div style="margin:4px 0 2px">'+esc(g[2])+'</div><div class="muted" style="font-size:14px"><i>Example:</i> '+esc(g[3])+'</div></li>';}).join("")+'</ul></div>';}

window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x13={nextStep:function(){return nextStep();},jnyHere:function(){return jnyHere();},GLOSS:GLOSS};
(function(){var st=document.createElement("style");st.textContent='.jny{position:relative;margin:12px 0}.jst{display:flex;gap:10px;align-items:flex-start;position:relative}.jst:not(:last-child)::before{content:"";position:absolute;left:17px;top:36px;bottom:-4px;width:2px;background:var(--line)}.jdot{flex:none;width:36px;height:36px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-weight:800;border:2px solid var(--line);background:var(--card);color:var(--muted);margin-top:8px;z-index:1}.jst.past .jdot{background:var(--ok);border-color:var(--ok);color:#fff}.jst.now .jdot{background:var(--accent);border-color:var(--accent);color:#fff;box-shadow:0 0 0 4px var(--accent-soft)}.jcard{flex:1;min-width:0}.jst.now .jcard{border-color:var(--accent)}.jcard .tap{cursor:pointer}';document.head.appendChild(st);})();
