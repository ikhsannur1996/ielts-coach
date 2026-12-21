/* ================= v17: Writing question bank, Band 6–9 examples, weakness map ================= */
var WB="content/wbank.json",WT1D={};
var WT1_TYPES=[["bar","Bar chart"],["line","Line graph"],["pie","Pie chart"],["table","Table"],["mixed","Two charts"],["map","Map"],["process","Process diagram"]];
var WT1_TIPS={
 bar:"Compare the biggest and smallest bars, and group items that behave the same way. Do not describe every bar one by one.",
 line:"Describe the overall trend first (up, down, stable), then the key points: start, peak, lowest point and end.",
 pie:"Pie charts show proportions. Use 'accounted for', 'made up', 'a quarter', 'just over half'. Compare the years for each category.",
 table:"Choose the highest, lowest and most surprising figures. Group rows or columns. Never copy every number.",
 mixed:"Write one overview sentence for each chart and, if you can, link them. Give each chart its own body paragraph.",
 map:"Use the present perfect passive for changes ('has been replaced', 'was demolished'). Organise by area or by time.",
 process:"Count the stages for your overview. Use the passive and sequencers (first, once, after this, finally). No numbers? Then no 'trend' language."
};
var WT2_TYPES=["Opinion","Discussion","Advantages/disadvantages","Problem/solution","Two-part","Positive/negative"];
var WT2_TIPS={
 "Opinion":"Give a clear position in the introduction and keep it the same until the conclusion.",
 "Discussion":"Explain both views fairly in separate paragraphs, then give your own opinion clearly.",
 "Advantages/disadvantages":"If the question asks whether advantages outweigh disadvantages, you must say which side is stronger.",
 "Problem/solution":"Match each solution to a cause or problem you described. Explain how it would work.",
 "Two-part":"There are two questions. Answer both, with roughly equal space for each.",
 "Positive/negative":"Say clearly whether the development is mainly positive or negative, and why."
};
var WLAD_T2={"Opinion":0,"Discussion":1,"Advantages/disadvantages":13,"Problem/solution":61,"Two-part":53,"Positive/negative":143};
function wt1Name(t){for(var i=0;i<WT1_TYPES.length;i++)if(WT1_TYPES[i][0]===t)return WT1_TYPES[i][1];return t;}
function wbItem(id){var d=J(WB);if(!d)return null;for(var i=0;i<d.t1.length;i++)if(d.t1[i].id===id)return d.t1[i];return null;}
function paras(t){return String(t||"").split(/\n\s*\n/).map(function(p){return '<p style="margin:0 0 10px">'+esc(p)+'</p>';}).join("");}
function wt1Charts(it){return it.d.map(chartHTML).join("");}

/* ----- bank hub ----- */
function vWBank(){
 if(!ensureJSON([WB,ES],render))return;p2Init();S.wt1=S.wt1||{};
 var d=J(WB),es=J(ES),tab=route.tab||"t1",ty=route.ty||"all";
 var h=backBtn("Writing")+'<h1>📚 Writing question bank</h1><div class="muted">'+d.t1.length+' Task 1 and '+es.length+' Task 2 questions covering every question type, with model answers. Plus the same question answered at Band 6, 7, 8 and 9.</div>';
 h+='<div class="note" style="font-size:13px">These are original practice questions written in the same style and format as the real test. Real past papers are copyright, so they are not copied here.</div>';
 h+='<div class="pills">'+[["t1","Task 1 ("+d.t1.length+")"],["t2","Task 2 ("+es.length+")"],["lad","🪜 Band 6–9 examples"]].map(function(x){return '<button class="pill'+(x[0]===tab?' on':'')+'" data-wtab="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
 if(tab==="t1"){
  h+='<div class="pills">'+[["all","All"]].concat(WT1_TYPES).map(function(x){var n=x[0]==="all"?d.t1.length:d.t1.filter(function(i){return i.type===x[0];}).length;return '<button class="pill'+(x[0]===ty?' on':'')+'" data-wty="'+x[0]+'">'+esc(x[1])+' '+n+'</button>';}).join("")+'</div>';
  if(ty!=="all")h+='<div class="card"><b>💡 '+esc(wt1Name(ty))+'</b><div class="muted" style="margin-top:4px">'+esc(WT1_TIPS[ty]||"")+'</div><button class="btn ghost small" data-wlad="t1-'+ty+'-1">🪜 See this type at Band 6, 7, 8 and 9 ›</button></div>';
  h+='<div class="card"><ul class="list">'+d.t1.filter(function(i){return ty==="all"||i.type===ty;}).map(function(i){var hs=S.wt1[i.id];return '<li class="tap" data-wt1="'+i.id+'"><div class="between"><span class="tag">'+esc(wt1Name(i.type))+'</span>'+(hs&&hs.length?'<span class="tag ok">'+(hs[hs.length-1].band!=null?fb(hs[hs.length-1].band):'✓')+'</span>':'')+'</div><div style="margin-top:4px">'+esc(i.q)+'</div></li>';}).join("")+'</ul></div>';
 } else if(tab==="t2"){
  if(ty==="all"||WT2_TYPES.indexOf(ty)<0)ty=WT2_TYPES[0];
  h+='<div class="pills">'+WT2_TYPES.map(function(t){var n=es.filter(function(e){return e.type===t;}).length;return '<button class="pill'+(t===ty?' on':'')+'" data-wty="'+esc(t)+'">'+esc(t)+' '+n+'</button>';}).join("")+'</div>';
  h+='<div class="card"><b>💡 '+esc(ty)+'</b><div class="muted" style="margin-top:4px">'+esc(WT2_TIPS[ty]||"")+'</div>'+(WLAD_T2[ty]!=null?'<button class="btn ghost small" data-wlad="e'+WLAD_T2[ty]+'">🪜 See this type at Band 6, 7, 8 and 9 ›</button>':'')+'</div>';
  h+='<div class="card"><ul class="list">'+es.map(function(e,i){return [e,i];}).filter(function(x){return x[0].type===ty;}).map(function(x){var e=x[0],i=x[1],hs=S.essays[i];return '<li class="tap" data-wes="'+i+'"><div class="between"><span class="tag">'+esc(e.topic)+'</span>'+(hs&&hs.length?'<span class="tag ok">'+fb(hs[hs.length-1].band)+'</span>':'')+'</div><div style="margin-top:4px">'+esc(e.q)+'</div></li>';}).join("")+'</ul></div>';
 } else {
  h+='<div class="muted">One question for every type, answered four times. Read Band 6 first, then Band 9, and notice what changes: the overview, the grouping of data, the linking and the vocabulary.</div>';
  h+='<h2>Task 1</h2><div class="card"><ul class="list">'+WT1_TYPES.map(function(t){var it=wbItem("t1-"+t[0]+"-1");return '<li class="tap" data-wlad="t1-'+t[0]+'-1"><div class="between"><b>'+esc(t[1])+'</b><span class="muted">Band 6 · 7 · 8 · 9 ›</span></div><div class="muted" style="font-size:13px;margin-top:2px">'+esc(it?it.q:"")+'</div></li>';}).join("")+'</ul></div>';
  h+='<h2>Task 2</h2><div class="card"><ul class="list">'+WT2_TYPES.map(function(t){var e=es[WLAD_T2[t]];return '<li class="tap" data-wlad="e'+WLAD_T2[t]+'"><div class="between"><b>'+esc(t)+'</b><span class="muted">Band 6 · 7 · 8 · 9 ›</span></div><div class="muted" style="font-size:13px;margin-top:2px">'+esc(e?e.q:"")+'</div></li>';}).join("")+'</ul></div>';
 }
 app.innerHTML=h;on("back",function(){go({v:"writing"});});
 onAll("[data-wtab]",function(e){go({v:"wbank",tab:e.getAttribute("data-wtab")});});
 onAll("[data-wty]",function(e){go({v:"wbank",tab:tab,ty:e.getAttribute("data-wty")});});
 onAll("[data-wt1]",function(e){go({v:"wt1",id:e.getAttribute("data-wt1")});});
 onAll("[data-wes]",function(e){go({v:"essay",i:+e.getAttribute("data-wes")});});
 onAll("[data-wlad]",function(e){go({v:"wlad",id:e.getAttribute("data-wlad"),b:6});});
}

/* ----- one Task 1 question ----- */
var WT1_CHECK=["My overview sums up the main trends or features (no numbers needed)","I compared and grouped the data instead of listing every figure","My figures and units are correct","I did not give my own opinion or reasons not shown in the visual","I wrote at least 150 words","I used the right tense (past data, past tense; maps and processes, passive)"];
function vWT1(){
 if(!ensureJSON([WB],render))return;p2Init();S.wt1=S.wt1||{};
 var it=wbItem(route.id);if(!it){go({v:"wbank"});return;}
 var st=WT1D[it.id]=WT1D[it.id]||{text:"",v1:null,showM:false};
 var h=backBtn("Question bank")+'<div class="muted">Writing Task 1 · '+esc(wt1Name(it.type))+'</div><h1>Task 1: '+esc(wt1Name(it.type))+'</h1>';
 h+='<div class="card"><p style="margin:0">'+esc(it.q)+'</p><div class="muted" style="margin-top:6px">Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.</div></div>';
 h+=wt1Charts(it);
 h+='<div class="card"><div class="between"><b>Timer</b><span class="exclock" id="exClock">20:00</span></div><button class="btn sec small" id="wtT">Start 20 minutes</button></div>';
 if(st.v1){h+='<h2>Your answer</h2><div class="card"><p style="white-space:pre-wrap">'+esc(st.text)+'</p></div>'+markHTML(st.v1,false)+'<button class="btn sec" id="wtAgain">✏️ Rewrite</button>';}
 else{
  h+='<textarea id="wtA" style="min-height:220px" placeholder="Write your report here…">'+esc(st.text)+'</textarea><div class="muted" id="wtWc"></div>';
  h+=(sample?'<button class="btn" id="wtSub">Submit for marking</button>':'<div class="note">Marking needs Claude. Open the app from claude.ai. You can still check your answer with the list below and compare it with the model.</div>')+'<div id="wtOut"></div>';
  if(!sample)h+='<div class="card"><b>Check it yourself</b><ul class="list">'+WT1_CHECK.map(function(x){return '<li><label><input type="checkbox"> '+esc(x)+'</label></li>';}).join("")+'</ul><button class="btn sec" id="wtSave">Save my answer</button></div>';
 }
 h+='<button class="btn ghost" id="wtM">'+(st.showM?'Hide':'⭐ Show')+' the model answer (Band 8)</button>';
 if(st.showM)h+='<div class="card"><div class="between"><b>Model answer</b><span class="muted">'+it.wc+' words</span></div><div style="margin-top:8px">'+paras(it.model)+'</div></div>';
 h+='<button class="btn ghost" id="wtLad">🪜 '+esc(wt1Name(it.type))+' at Band 6, 7, 8 and 9 ›</button>';
 app.innerHTML=h;bindMark();on("back",function(){go({v:"wbank",tab:"t1",ty:it.type});});
 var ta=document.getElementById("wtA");if(ta){var wc=function(){st.text=ta.value;var n=wordCount(ta.value),el=document.getElementById("wtWc");el.textContent=n+" words"+(n<150?" · at least 150 needed":" ✓");el.style.color=n<150?"var(--warn)":"var(--ok)";};ta.oninput=wc;wc();}
 on("wtT",function(){MWD.end=Date.now()+20*60000;mwClock();});
 on("wtM",function(){st.showM=!st.showM;var y=window.scrollY;render();window.scrollTo(0,y);});
 on("wtLad",function(){go({v:"wlad",id:"t1-"+it.type+"-1",b:6});});
 on("wtAgain",function(){st.v1=null;render();});
 var rec=function(band,how){S.wt1[it.id]=(S.wt1[it.id]||[]).concat([{date:today(),band:band,words:wordCount(st.text)}]).slice(-5);saveWText(0,st.text,null,band!=null?fb(band):"",how);};
 on("wtSave",function(){if(wordCount(st.text)<40){toast("Write more first.");return;}rec(null,"self");addXP(10);logAct("Writing","Task 1 bank ("+wt1Name(it.type)+")",null,null);save();toast("Saved · +10 XP");render();});
 on("wtSub",function(){var a=st.text.trim();if(wordCount(a)<60){toast("Write more first.");return;}var out=document.getElementById("wtOut");out.innerHTML=loading("Claude is marking your report. About 20–40 seconds…");
  markTask("Task 1",it.q,a,it.d.join(" ; ")).then(function(r){st.v1=r;rec(r.band,"task1");S.wBands.push({date:today(),band:r.band,src:"task1"});if(S.wBands.length>40)S.wBands=S.wBands.slice(-40);addXP(15);logAct("Writing","Task 1 bank (band "+fb(r.band)+")",null,null);save();toast("+15 XP");MWD.end=null;render();window.scrollTo(0,0);})
  .catch(function(er){out.innerHTML='<div class="note">'+(er&&er.code==="rate_limited"?"Claude is busy. Your answer is kept: tap Submit again in a minute.":"Marking did not work this time. Your answer is kept: tap Submit to try again.")+'</div>';});});
}

/* ----- Band 6 → 9 ladder ----- */
function vWLad(){
 if(!ensureJSON([WB,ES],render))return;
 var d=J(WB),id=route.id,L=d.lad[id],b=route.b||6;if(!L){go({v:"wbank",tab:"lad"});return;}
 var t1=id.indexOf("t1-")===0,it=t1?wbItem(id):null,ei=t1?null:+id.slice(1),e=t1?null:J(ES)[ei];
 var name=t1?wt1Name(it.type):e.type,txt=L["B"+b],note=L["N"+b];
 var h=backBtn("Band 6–9 examples")+'<div class="muted">'+(t1?'Writing Task 1':'Writing Task 2')+' · '+esc(name)+'</div><h1>Band 6 → 9: '+esc(name)+'</h1>';
 h+='<div class="card"><p style="margin:0">'+esc(t1?it.q:e.q)+'</p><div class="muted" style="margin-top:6px">'+(t1?'Write at least 150 words.':'Write at least 250 words.')+'</div></div>';
 if(t1)h+='<details class="card"><summary>Show the '+(it.d.length>1?'charts':'visual')+'</summary>'+wt1Charts(it)+'</details>';
 h+='<div class="pills">'+[6,7,8,9].map(function(x){return '<button class="pill'+(x===b?' on':'')+'" data-wb="'+x+'">Band '+x+'</button>';}).join("")+'</div>';
 h+='<div class="card"><div class="between"><b>Band '+b+' answer</b><span class="muted">'+wordCount(txt)+' words</span></div><div style="margin-top:8px">'+paras(txt)+'</div></div>';
 h+='<div class="card hero"><b>Why Band '+b+'?</b><div style="margin-top:6px">'+esc(note)+'</div></div>';
 h+='<div class="row">'+(b>6?'<button class="btn sec" data-wb="'+(b-1)+'">‹ Band '+(b-1)+'</button>':'')+(b<9?'<button class="btn" data-wb="'+(b+1)+'">Band '+(b+1)+' ›</button>':'')+'</div>';
 h+='<button class="btn ghost" id="wlTry">✏️ Try this question yourself</button>';
 app.innerHTML=h;on("back",function(){go({v:"wbank",tab:"lad"});});
 onAll("[data-wb]",function(x){go({v:"wlad",id:id,b:+x.getAttribute("data-wb")});});
 on("wlTry",function(){go(t1?{v:"wt1",id:id}:{v:"essay",i:ei});});
}

/* ----- essay page: model plan + ladder link ----- */
var _vEssay17=vEssay;vEssay=function(){_vEssay17();if(route.v!=="essay")return;var i=route.i;
 if(!J(WB)){loadJSON(WB).then(function(){if(route.v==="essay"&&route.i===i&&!quiz){var y=window.scrollY;render();window.scrollTo(0,y);}},function(){});return;}
 try{var d=J(WB),p=d.plans[i],q=app.querySelector(".card");if(!q)return;var box=document.createElement("div");
  var h='';if(p)h+='<details class="card"><summary>💡 Model plan (try your own first)</summary><div style="margin-top:8px"><div class="muted">Position</div><div>'+esc(p[0])+'</div><div class="muted" style="margin-top:6px">Body paragraph 1</div><div>'+esc(p[1])+'</div><div class="muted" style="margin-top:6px">Body paragraph 2</div><div>'+esc(p[2])+'</div></div></details>';
  if(d.lad["e"+i])h+='<button class="btn ghost" id="esLad">🪜 This question at Band 6, 7, 8 and 9 ›</button>';
  else{var ty=J(ES)[i].type;if(WLAD_T2[ty]!=null)h+='<button class="btn ghost small" id="esLad2">🪜 See a '+esc(ty)+' essay at Band 6–9 ›</button>';}
  box.innerHTML=h;q.parentNode.insertBefore(box,q.nextSibling);
  on("esLad",function(){go({v:"wlad",id:"e"+i,b:6});});on("esLad2",function(){go({v:"wlad",id:"e"+WLAD_T2[J(ES)[i].type],b:6});});
 }catch(er){}};

/* ----- Writing hub: bank button, essay count ----- */
var _vWriting17=vWriting;vWriting=function(){_vWriting17();if(route.v!=="writing")return;try{var b=document.getElementById("wEss");if(!b)return;
 b.textContent="📝 Essay bank: 144 Task 2 questions with marking";var nb=document.createElement("button");nb.className="btn";nb.id="wBank";nb.textContent="📚 Writing question bank: Task 1 + Task 2, Band 6–9 examples";
 b.parentNode.insertBefore(nb,b);nb.onclick=function(){go({v:"wbank"});};}catch(e){}};

/* ----- record criteria from every Writing mark, for the weakness map ----- */
var _markTask17=markTask;markTask=function(task,q,a,chart){return _markTask17(task,q,a,chart).then(function(r){try{if(r&&r.ta!=null){S.wCrit=(S.wCrit||[]).concat([{date:today(),task:task,ta:+r.ta,cc:+r.cc,lr:+r.lr,gra:+r.gra}]).slice(-20);}}catch(e){}return r;});};

/* ----- weakness map ----- */
var WEAK_LES={L:{form:6,note:14,table:14,flow:19,summary:34,sentence:33,mc:11,mc2:11,match:12,map:13,short:33,diagram:35},
 R:{tfng:9,ynng:10,headings:11,info:12,features:37,endings:36,summaryBox:13,summaryText:13,summary:13,mc:14,list:33,sentence:7,short:6,table:34,diagram:35,flow:34,note:34}};
var WEAK_WC={ta:["Task Response / Achievement",13],cc:["Coherence and Cohesion",15],lr:["Lexical Resource",21],gra:["Grammatical Range and Accuracy",22]};
var WEAK_SC={fc:"Fluency and Coherence",lr:"Lexical Resource",gra:"Grammatical Range and Accuracy"};
function weakCls(p){return p==null?'':p>=80?'ok':p<60?'bad':'warn';}
function weakAvg(list,keys){var o={},n=list.length;keys.forEach(function(k){var s=0,c=0;list.forEach(function(x){if(x[k]!=null&&!isNaN(x[k])){s+=+x[k];c++;}});o[k]=c?s/c:null;});o.n=n;return o;}
function vWeak(){
 if(!PTH.d){app.innerHTML=loading("Loading…");pthLoad().then(function(){if(!quiz)render();},function(){PTH.d=PTH.d||{};if(!quiz)render();});return;}
 exInit();p2Init();var rows=qtRows(),seen=rows.filter(function(r){return r.n;});
 var h=v14Back()+'<h1>🗺️ Weakness map</h1><div class="muted">Everything you have done in tests, in one place: full tests, every Listening and Reading question type, and your Writing and Speaking marks. The weakest areas come first.</div>';
 // full tests
 var full={L:[],R:[]};["L","R"].forEach(function(k){(FULLT[k]||[]).forEach(function(p,ix){var id=k+(ix+1),x=S.exams[id];full[k].push({id:id,n:ix+1,x:x});});});
 h+='<h2>📋 Full tests</h2><div class="card">'+["L","R"].map(function(k){return '<div style="margin-bottom:8px"><b>'+SKILLS[k].icon+' '+SKILLS[k].name+'</b><div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;margin-top:6px">'+full[k].map(function(t){return t.x?'<div class="stat" style="text-align:center;padding:6px 2px;min-width:0"><span class="muted" style="font-size:12px">Test '+t.n+'</span><b>'+fb(t.x.band)+'</b><span class="muted" style="font-size:11px">'+t.x.raw+'/40</span></div>':'<div class="stat tap" data-wft="'+k+':'+(t.n-1)+'" role="button" tabindex="0" style="text-align:center;padding:6px 2px;min-width:0"><span class="muted" style="font-size:12px">Test '+t.n+'</span><b style="color:var(--accent);font-size:14px">Take ›</b></div>';}).join("")+'</div></div>';}).join("");
 var part=(S.exHist||[]).filter(function(x){return !x.full;}).length;h+='<div class="muted" style="font-size:13px">'+part+' shorter tests and practice sets also count in the question types below.</div></div>';
 // focus next
 var weak=seen.filter(function(r){return r.n>=3;}).sort(function(a,b){return a.p-b.p;}).slice(0,3);
 if(weak.length){h+='<div class="card hero"><b>🎯 Focus next</b><div class="muted" style="font-size:13px">Your three weakest question types (at least 3 questions answered).</div><ul class="list">'+weak.map(function(r){var ln=WEAK_LES[r.k][r.t],lt=ln?glossLessonTitle(r.k,ln):"";return '<li><div class="between"><div><b>'+SKILLS[r.k].icon+' '+esc(QT[r.k][r.t][0])+'</b><div class="muted" style="font-size:13px">'+r.c+' of '+r.n+' correct</div></div><b class="badc">'+Math.round(r.p*100)+'%</b></div><div class="qtbar"><i class="'+weakCls(Math.round(r.p*100))+'" style="width:'+Math.round(r.p*100)+'%"></i></div><div class="row" style="margin-top:6px">'+(ln?'<button class="btn ghost small" data-wles="'+r.k+ln+'">📘 Lesson '+r.k+ln+(lt?': '+esc(lt):'')+'</button>':'')+'<button class="btn sec small" data-wqt="'+r.k+':'+r.t+'">Practise now</button></div></li>';}).join("")+'</ul></div>';}
 else h+='<div class="note">No weak spots yet: answer at least 3 questions of a type in any Listening or Reading test and it appears here.</div>';
 // map of every type
 ["L","R"].forEach(function(k){var rs=rows.filter(function(r){return r.k===k;}).sort(function(a,b){return (a.p==null?2:a.p)-(b.p==null?2:b.p);});
  h+='<h2>'+SKILLS[k].icon+' '+SKILLS[k].name+': every question type</h2><div class="skillgrid">'+rs.map(function(r){var pc=r.p==null?null:Math.round(r.p*100),cls=weakCls(pc),bg=cls==='ok'?'var(--ok)':cls==='bad'?'var(--bad)':cls==='warn'?'var(--warn)':'var(--line)';
   return '<div class="card tap" data-wqt="'+k+':'+r.t+'" role="button" tabindex="0" style="border-left:5px solid '+bg+'"><b style="font-size:14px">'+esc(QT[k][r.t][0])+'</b><div class="between" style="margin-top:4px"><span class="muted" style="font-size:12px">'+(r.n?r.c+'/'+r.n:'not tried')+'</span><b class="'+(cls==='ok'?'okc':cls==='bad'?'badc':'')+'">'+(pc==null?'–':pc+'%')+'</b></div><div class="qtbar"><i class="'+cls+'" style="width:'+(pc||0)+'%"></i></div></div>';}).join("")+'</div>';});
 // writing
 var wc=weakAvg((S.wCrit||[]).slice(-5),["ta","cc","lr","gra"]),wb=(S.wBands||[]).slice(-5);
 h+='<h2>✍️ Writing</h2><div class="card">';
 if(wc.n){var wk=Object.keys(WEAK_WC).filter(function(k){return wc[k]!=null;}).sort(function(a,b){return wc[a]-wc[b];});
  h+='<div class="muted" style="font-size:13px">Average of your last '+wc.n+' marked answers, weakest first.</div><ul class="list">'+wk.map(function(k,ix){var lt=glossLessonTitle("W",WEAK_WC[k][1]);return '<li><div class="between"><span>'+WEAK_WC[k][0]+'</span><b class="'+(ix===0?'badc':'')+'">'+fb(Math.round(wc[k]*2)/2)+'</b></div><div class="qtbar"><i class="'+(wc[k]>=7?'ok':wc[k]<6?'bad':'warn')+'" style="width:'+Math.round(wc[k]/9*100)+'%"></i></div>'+(ix===0?'<button class="btn ghost small" data-wles="W'+WEAK_WC[k][1]+'">📘 Lesson W'+WEAK_WC[k][1]+(lt?': '+esc(lt):'')+'</button>':'')+'</li>';}).join("")+'</ul>';}
 else if(wb.length)h+='<div>Latest Writing bands: <b>'+wb.map(function(x){return fb(x.band);}).join(" · ")+'</b></div><div class="muted" style="font-size:13px">Your next marked answer will also show which criterion is weakest.</div>';
 else h+='<div class="muted">No Writing marks yet.</div>';
 h+='<button class="btn sec small" id="wkWB">📚 Writing question bank</button></div>';
 // speaking
 var sc=weakAvg((S.spMocks||[]).slice(-5),["fc","lr","gra"]);
 h+='<h2>🗣️ Speaking</h2><div class="card">';
 if(sc.n){var sk=Object.keys(WEAK_SC).filter(function(k){return sc[k]!=null;}).sort(function(a,b){return sc[a]-sc[b];});
  h+='<div class="muted" style="font-size:13px">Average of your last '+sc.n+' Speaking tests, weakest first.</div><ul class="list">'+sk.map(function(k,ix){return '<li><div class="between"><span>'+WEAK_SC[k]+'</span><b class="'+(ix===0?'badc':'')+'">'+fb(Math.round(sc[k]*2)/2)+'</b></div><div class="qtbar"><i class="'+(sc[k]>=7?'ok':sc[k]<6?'bad':'warn')+'" style="width:'+Math.round(sc[k]/9*100)+'%"></i></div></li>';}).join("")+'</ul>';}
 else h+='<div class="muted">No Speaking tests yet.</div>';
 h+='<button class="btn sec small" id="wkSp">🎙️ Speaking test</button></div>';
 h+='<div class="muted" style="font-size:13px">Green 80% and over (Band 7+ for Writing and Speaking), red under 60% (under Band 6).</div>';
 app.innerHTML=h;v14BindBack();
 onAll("[data-wqt]",function(e){var p=e.getAttribute("data-wqt").split(":");EX=null;go({v:"extype",k:p[0],t:p[1]});});
 onAll("[data-wles]",function(e){var x=e.getAttribute("data-wles");go({v:"slesson",k:x.charAt(0),n:+x.slice(1)});});
 onAll("[data-wft]",function(e){var p=e.getAttribute("data-wft").split(":");go({v:"extest",k:p[0],i:+p[1]});});
 on("wkWB",function(){go({v:"wbank"});});on("wkSp",function(){SM=null;go({v:"smock"});});
}
/* IELTS hub coach tools + Me page + search */
V14T.splice(3,0,["weak","🗺️","Weakness map","All your tests: weakest areas first"]);
V14T.splice(5,0,["wbank","📚","Writing question bank","Task 1 and 2, Band 6–9 examples"]);
SRCH_PAGES.push(["Writing question bank","wbank"],["Weakness map","weak"]);
try{window.__ieltsTest.x17={fakeMark:function(){_markTask17=function(tk,q,a){return Promise.resolve({text:a,task:tk,q:q,ta:6,cc:6.5,lr:5.5,gra:6,band:6,why:{ta:"ok"},fixes:[{wrong:"rents rose",right:"rents increased",why:"More precise word choice",topic:0},{wrong:"Overall Singapore",right:"Overall, Singapore",why:"Comma after a linking word",topic:0}]});};},go:function(r){go(r);},wb:function(){return J(WB);},setCrit:function(){S.wCrit=[{date:"2026-01-01",task:"Task 2",ta:6,cc:6.5,lr:5.5,gra:6}];S.spMocks=[{date:"2026-01-01",fc:6,lr:5.5,gra:6,band:6}];},setQt:function(){exInit();S.qtypes["R:tfng"]={c:2,n:8};S.qtypes["L:map"]={c:3,n:6};S.qtypes["R:headings"]={c:5,n:6};S.exams.L1={date:"2026-01-01",raw:28,band:6.5,mode:"exam"};}};}catch(e){}

/* ================= Speaking bank by Part and type + Band 6–9 examples ================= */
var SB="content/sbank.json";
var SB_CATS=["Person","Place","Object","Experience or event","Media","Activity, skill or goal"];
var SB_P3=["Opinion","Comparing","Reasons","Future and prediction","Solutions","Advantages and disadvantages","Explaining"];
var SB_TIPS={"Part 1":"Short, natural answers of 2–3 sentences: answer, give a reason, add a detail. Don't learn answers by heart.",
 "Person":"Say who, how you know them, one story that shows what they are like, then why they matter to you.","Place":"Where it is, how to get there, what you see and do, then why it is special. Use descriptive adjectives.",
 "Object":"What it is, when you got it, how you use it, and how life would be different without it.","Experience or event":"Tell a story in the past: set the scene, what happened, how you felt, why you remember it.",
 "Media":"Say what it is about briefly, then focus on your reaction and why it stayed with you.","Activity, skill or goal":"Describe what it involves, how you started or will start, and why it matters to you.",
 "Opinion":"Give a clear view, a reason, an example, and if possible the other side.","Comparing":"Contrast past and present (or two options) using comparatives and 'whereas', 'compared with'.",
 "Reasons":"Give two reasons and explain one of them more deeply.","Future and prediction":"Use 'I expect', 'I doubt', 'is likely to', and say why you think so.",
 "Solutions":"Suggest two or three solutions and explain how each would work.","Advantages and disadvantages":"Cover both sides with an example each, and say which side is stronger.",
 "Explaining":"Define or explain the idea, then support it with an example from your own country."};
function sbLadFor(part,typ){var d=J(SB);if(!d)return null;for(var k in d.lad){var o=d.lad[k];if(o.part===part&&(o.type===typ||(part==="Part 1")))return k;}return null;}
function vSBank(){
 if(!ensureJSON([SPK,SB],render))return;var d=J(SPK),b=J(SB),tab=route.tab||"p1",ty=route.ty;
 var nq=d.p1.reduce(function(a,t){return a+t.qs.length;},0),n3=d.p2.reduce(function(a,c){return a+c.p3.length;},0);
 var h=backBtn("Speaking")+'<h1>🗣️ Speaking question bank</h1><div class="muted">'+nq+' Part 1 questions in '+d.p1.length+' topics · '+d.p2.length+' Part 2 cue cards · '+n3+' Part 3 questions. Every one has a Band 8 model answer.</div>';
 h+='<div class="pills">'+[["p1","Part 1"],["p2","Part 2"],["p3","Part 3"],["lad","🪜 Band 6–9 examples"]].map(function(x){return '<button class="pill'+(x[0]===tab?' on':'')+'" data-tab="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
 if(tab==="p1"){var lk=sbLadFor("Part 1");
  h+='<div class="card"><b>💡 Part 1: interview (4–5 minutes)</b><div class="muted" style="margin-top:4px">'+esc(SB_TIPS["Part 1"])+'</div>'+(lk?'<button class="btn ghost small" data-slad="'+lk+'">🪜 See Part 1 at Band 6, 7, 8 and 9 ›</button>':'')+'</div><div class="card"><ul class="list">'+d.p1.map(function(t,i){return '<li class="tap" data-i="'+i+'"><div class="between"><span>'+esc(t.topic)+'</span><span class="muted">'+t.qs.length+' questions ›</span></div></li>';}).join("")+'</ul></div>';}
 else if(tab==="p2"){if(SB_CATS.indexOf(ty)<0)ty=SB_CATS[0];var lk2=sbLadFor("Part 2",ty);
  h+='<div class="pills">'+SB_CATS.map(function(c){var n=b.cats.filter(function(x){return x===c;}).length;return '<button class="pill'+(c===ty?' on':'')+'" data-ty="'+esc(c)+'">'+esc(c)+' '+n+'</button>';}).join("")+'</div>';
  h+='<div class="card"><b>💡 '+esc(ty)+'</b><div class="muted" style="margin-top:4px">'+esc(SB_TIPS[ty]||"")+'</div>'+(lk2?'<button class="btn ghost small" data-slad="'+lk2+'">🪜 See a '+esc(ty.toLowerCase())+' card at Band 6, 7, 8 and 9 ›</button>':'<button class="btn ghost small" data-slad="p2-6">🪜 See a Part 2 talk at Band 6–9 ›</button>')+'</div>';
  h+='<div class="card"><ul class="list">'+d.p2.map(function(c,i){return [c,i];}).filter(function(x){return b.cats[x[1]]===ty;}).map(function(x){return '<li class="tap" data-i="'+x[1]+'"><div class="between"><span>'+esc(x[0].t)+'</span><span>›</span></div></li>';}).join("")+'</ul></div>';}
 else if(tab==="p3"){if(SB_P3.indexOf(ty)<0)ty=SB_P3[0];var lk3=sbLadFor("Part 3",ty);
  h+='<div class="pills">'+SB_P3.map(function(c){var n=0;b.p3t.forEach(function(r){r.forEach(function(x){if(x===c)n++;});});return '<button class="pill'+(c===ty?' on':'')+'" data-ty="'+esc(c)+'">'+esc(c)+' '+n+'</button>';}).join("")+'</div>';
  h+='<div class="card"><b>💡 '+esc(ty)+' questions</b><div class="muted" style="margin-top:4px">'+esc(SB_TIPS[ty]||"")+'</div>'+(lk3?'<button class="btn ghost small" data-slad="'+lk3+'">🪜 See this type at Band 6, 7, 8 and 9 ›</button>':'')+'</div>';
  var li='';d.p2.forEach(function(c,i){c.p3.forEach(function(q,j){if(b.p3t[i][j]===ty)li+='<li class="tap" data-i="'+i+'"><div>'+esc(q)+'</div><div class="muted" style="font-size:12px;margin-top:2px">From: '+esc(c.t)+' ›</div></li>';});});
  h+='<div class="card"><ul class="list">'+li+'</ul></div>';}
 else{h+='<div class="muted">One example for each part and type, answered at Band 6, 7, 8 and 9. Listen with 🔊, then compare: what does the higher band add?</div>';
  ["Part 1","Part 2","Part 3"].forEach(function(p){h+='<h2>'+p+'</h2><div class="card"><ul class="list">'+Object.keys(b.lad).filter(function(k){return b.lad[k].part===p;}).map(function(k){var o=b.lad[k],q=p==="Part 1"?o.topic:p==="Part 2"?d.p2[o.card].t:o.q;return '<li class="tap" data-slad="'+k+'"><div class="between"><b>'+esc(o.type)+'</b><span class="muted">Band 6 · 7 · 8 · 9 ›</span></div><div class="muted" style="font-size:13px;margin-top:2px">'+esc(q)+'</div></li>';}).join("")+'</ul></div>';});}
 app.innerHTML=h;
 on("back",function(){go({v:"skill",k:"S",sec:"practice"});});
 onAll("[data-tab]",function(e){go({v:"sbank",tab:e.getAttribute("data-tab")});});
 onAll("[data-ty]",function(e){go({v:"sbank",tab:tab,ty:e.getAttribute("data-ty")});});
 onAll("[data-i]",function(e){go({v:tab==="p1"?"sp1":"sp2",i:+e.getAttribute("data-i")});});
 onAll("[data-slad]",function(e){go({v:"slad",id:e.getAttribute("data-slad"),b:6});});
}
function vSLad(){
 if(!ensureJSON([SPK,SB],render))return;var d=J(SPK),o=J(SB).lad[route.id],b=route.b||6;if(!o){go({v:"sbank",tab:"lad"});return;}
 var txt=o["B"+b],h=backBtn("Band 6–9 examples")+'<div class="muted">Speaking '+o.part+' · '+esc(o.type)+'</div><h1>Band 6 → 9: '+esc(o.part==="Part 1"?o.topic:o.type)+'</h1>';
 if(o.part==="Part 2")h+=cardHTML(d.p2[o.card]);else if(o.part==="Part 3")h+='<div class="card"><b>'+esc(o.q)+'</b><div class="muted" style="margin-top:4px">From the discussion after: '+esc(d.p2[o.card].t)+'</div></div>';
 h+='<div class="pills">'+[6,7,8,9].map(function(x){return '<button class="pill'+(x===b?' on':'')+'" data-sb="'+x+'">Band '+x+'</button>';}).join("")+'</div>';
 if(o.part==="Part 1")h+='<div class="card"><b>Band '+b+' answers</b>'+o.q.map(function(q,i){return '<div style="margin-top:10px"><div class="muted">'+esc(q)+'</div><div>'+esc(txt[i]||"")+'</div>'+sayBtn(txt[i]||"","🔊 Listen")+'</div>';}).join("")+'</div>';
 else h+='<div class="card"><div class="between"><b>Band '+b+' '+(o.part==="Part 2"?'talk':'answer')+'</b><span class="muted">'+wordCount(txt)+' words</span></div><div style="margin-top:8px">'+paras(txt)+'</div>'+sayBtn(txt.replace(/\n+/g," "),"🔊 Listen")+'</div>';
 h+='<div class="card hero"><b>Why Band '+b+'?</b><div style="margin-top:6px">'+esc(o["N"+b])+'</div><div class="muted" style="font-size:13px;margin-top:6px">Pronunciation is the fourth criterion. A transcript cannot show it, so listen and copy the rhythm and stress.</div></div>';
 h+='<div class="row">'+(b>6?'<button class="btn sec" data-sb="'+(b-1)+'">‹ Band '+(b-1)+'</button>':'')+(b<9?'<button class="btn" data-sb="'+(b+1)+'">Band '+(b+1)+' ›</button>':'')+'</div>';
 h+='<button class="btn ghost" id="slTry">🎤 Practise this '+(o.part==="Part 1"?'topic':'card')+' yourself</button>';
 app.innerHTML=h;bindSay();on("back",function(){go({v:"sbank",tab:"lad"});});
 onAll("[data-sb]",function(x){go({v:"slad",id:route.id,b:+x.getAttribute("data-sb")});});
 on("slTry",function(){go(o.part==="Part 1"?{v:"sp1",i:+route.id.split("-")[1]}:{v:"sp2",i:o.card});});
}
/* ladder link on Part 1 / Part 2 practice pages */
var _vSP1_17=vSP1;vSP1=function(){_vSP1_17();if(route.v!=="sp1")return;if(!J(SB)){loadJSON(SB).then(function(){if(route.v==="sp1"&&!quiz)render();},function(){});return;}
 try{var k=sbLadFor("Part 1");if(!k)return;var bt=document.createElement("button");bt.className="btn ghost";bt.textContent="🪜 How Part 1 answers sound at Band 6, 7, 8 and 9";bt.onclick=function(){go({v:"slad",id:k,b:6});};app.appendChild(bt);}catch(e){}};
var _vSP2_17=vSP2;vSP2=function(){_vSP2_17();if(route.v!=="sp2")return;if(!J(SB)){loadJSON(SB).then(function(){if(route.v==="sp2"&&!quiz)render();},function(){});return;}
 try{var b=J(SB),cat=b.cats[route.i],k=sbLadFor("Part 2",cat)||"p2-6";var bt=document.createElement("button");bt.className="btn ghost";bt.textContent="🪜 A "+cat.toLowerCase()+" card at Band 6, 7, 8 and 9";bt.onclick=function(){go({v:"slad",id:k,b:6});};
  var h2=[].filter.call(app.querySelectorAll("h2"),function(x){return x.textContent.indexOf("Part 3")===0;})[0];if(h2)app.insertBefore(bt,h2);else app.appendChild(bt);}catch(e){}};
SRCH_PAGES.push(["Speaking question bank","sbank"]);
