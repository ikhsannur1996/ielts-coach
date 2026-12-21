/* ---------- v9: grammar flashcards, cheat sheets, dictation, search, study path, focus ---------- */
var _tabOf9=tabOf;tabOf=function(r){var m={gflash:"grammar",cheat:"grammar",dict:"ielts",search:"home",path:"home"};return r&&m[r.v]?m[r.v]:_tabOf9(r);};

/* 12. grammar and pattern flashcards (spaced: boxes 1-5) */
var GF_BOX=[0,1,2,4,8,16];
function gfInit(){if(!S.gflash||typeof S.gflash!=="object"||Array.isArray(S.gflash))S.gflash={};S.gflash.c=S.gflash.c||{};if(!S.gflash.day||S.gflash.day.d!==today())S.gflash.day={d:today(),n:0};return S.gflash;}
function gfDoneToday(){var g=gfInit();return g.day.n>=10||!!g.day.fin;}
function gfTopicsOpen(){var g=S.g||{},mx=Math.max(1,g.cur||1),o={};for(var n=1;n<=mx;n++)o[n]=1;(g.passed||[]).forEach(function(n){o[n]=1;});return o;}
function gfDeck(pool){var g=gfInit(),open=gfTopicsOpen(),td=today(),seen={},due=[],fresh=[];
 pool.forEach(function(x){if(x.t==="we"||!x.o||x.o[x.a]==null||!open[x.gt])return;var k=hashq(x.q);if(seen[k])return;seen[k]=1;var c=g.c[k];if(c){if(c.due<=td)due.push(x);}else fresh.push(x);});
 return shuffle(due).concat(shuffle(fresh)).slice(0,10);}
var GFS=null;
function vGflash(){
 app.innerHTML=backBtn("Grammar")+'<h1>🃏 Flashcards</h1>'+loading("Shuffling your cards…");on("back",function(){go({v:"grammar"});});
 gPool().then(function(pool){if(route.v!=="gflash")return;if(!GFS||GFS.d!==today()||!GFS.cards.length||GFS.i>=GFS.cards.length&&route.again){GFS={d:today(),cards:gfDeck(pool),i:0,flip:false,ok:0};}gfDraw();},function(){app.innerHTML=backBtn("Grammar")+'<div class="card">The cards could not be loaded. Try again later.</div>';on("back",function(){go({v:"grammar"});});});
}
function gfDraw(){
 var g=gfInit(),h=backBtn("Grammar")+'<h1>🃏 Flashcards</h1>';
 if(!GFS.cards.length){h+='<div class="card">No cards are due. Study a new grammar topic to unlock more cards.</div>';app.innerHTML=h;on("back",function(){go({v:"grammar"});});return;}
 if(GFS.i>=GFS.cards.length){if(!g.day.fin){g.day.fin=1;save();}h+='<div class="card" style="text-align:center"><div class="big">🎉</div><b>'+GFS.ok+' of '+GFS.cards.length+' remembered</b><div class="muted">Cards you missed come back tomorrow. The ones you knew come back later and later.</div></div><button class="btn" id="gfMore">10 more cards</button><button class="btn sec" id="gfDone">Done</button>';
  app.innerHTML=h;on("back",function(){go({v:"grammar"});});on("gfDone",function(){go({v:"home"});});on("gfMore",function(){GFS=null;go({v:"gflash",again:1});});return;}
 var x=GFS.cards[GFS.i],tt=(GR.list||[]).filter(function(t){return t.n===x.gt;})[0];
 h+='<div class="between"><span class="tag">'+(tt?esc(tt.cat)+' · '+esc(tt.title):esc(x.lab||'Grammar'))+'</span><span class="muted">'+(GFS.i+1)+' / '+GFS.cards.length+'</span></div><div class="progress"><div style="width:'+Math.round(GFS.i/GFS.cards.length*100)+'%"></div></div>';
 h+='<div class="card gfc" id="gfCard" role="button" tabindex="0"><div style="font-size:19px;font-weight:600">'+esc(x.q)+'</div>'+(GFS.flip?'<hr><div style="font-size:20px;color:var(--ok);font-weight:700">'+esc(x.o[x.a])+'</div>'+(x.e?'<div class="muted" style="margin-top:6px">'+esc(x.e)+'</div>':''):'<div class="muted" style="margin-top:14px">Say the answer in your head, then tap to turn the card.</div>')+'</div>';
 h+=GFS.flip?'<div class="row"><button class="btn sec" id="gfNo">❌ Not yet</button><button class="btn" id="gfYes">✅ I knew it</button></div>':'<button class="btn" id="gfFlip">Show answer</button>';
 app.innerHTML=h;on("back",function(){go({v:"grammar"});});
 var flip=function(){GFS.flip=true;gfDraw();};on("gfFlip",flip);var c=document.getElementById("gfCard");if(c&&!GFS.flip)c.onclick=flip;
 var mark=function(ok){var k=hashq(x.q),cur=g.c[k]||{b:0},b=ok?Math.min(5,cur.b+1):1;g.c[k]={b:b,due:addDays(today(),GF_BOX[b])};g.day.n++;if(ok){GFS.ok++;addXP(1);}if(g.day.n===10){addXP(5);logAct("Grammar","Grammar flashcards",GFS.ok,GFS.cards.length);}var ks=Object.keys(g.c);if(ks.length>1500)ks.slice(0,ks.length-1500).forEach(function(k2){delete g.c[k2];});GFS.i++;GFS.flip=false;save();gfDraw();};
 on("gfYes",function(){mark(true);});on("gfNo",function(){mark(false);});
}

/* 13a. cheat sheets */
var CHEAT={
 tenses:{t:"Tenses",cols:["Tense","Form","Use","Example","Signal words"],rows:[
  ["Present simple","V / V+s","facts, habits, timetables","Water boils at 100°C.","always, usually, every day"],
  ["Present continuous","am/is/are + V-ing","now, temporary, trends","More people are working from home.","now, currently, these days"],
  ["Present perfect","have/has + V3","past to now, result now","Prices have risen since 2010.","since, for, already, yet, so far"],
  ["Present perfect continuous","have/has been + V-ing","activity up to now, duration","She has been studying for two hours.","for, since, all day"],
  ["Past simple","V2","finished past time","Sales fell in 2015.","yesterday, in 2015, ago, last year"],
  ["Past continuous","was/were + V-ing","in progress at a past moment","I was reading when he called.","while, when, at 8 pm yesterday"],
  ["Past perfect","had + V3","earlier past before another past","By 2000, the figure had doubled.","by + past time, before, already"],
  ["Past perfect continuous","had been + V-ing","duration before a past point","They had been waiting for an hour.","for, before, until"],
  ["Future simple","will + V","predictions, decisions now","The population will reach 10 billion.","tomorrow, in 2050, probably"],
  ["Be going to","am/is/are going to + V","plans, evidence now","It is going to rain.","look, tonight, next week"],
  ["Future continuous","will be + V-ing","in progress at a future time","This time tomorrow I will be flying.","this time next week, at noon"],
  ["Future perfect","will have + V3","finished before a future time","By 2030, sales will have doubled.","by 2030, by the time"]]},
 patterns:{t:"Key patterns",cols:["Pattern","Form","Example"],rows:[
  ["Zero conditional","If + present, present","If you heat ice, it melts."],
  ["First conditional","If + present, will + V","If the government invests, crime will fall."],
  ["Second conditional","If + past, would + V","If cities had more parks, people would be healthier."],
  ["Third conditional","If + had V3, would have V3","If they had planned better, the project would have succeeded."],
  ["Passive","be + V3 (+ by …)","The data was collected in 2020."],
  ["Relative clause","noun + who/which/that/whose + clause","Students who sleep well perform better."],
  ["Reduced relative","noun + V-ing / V3","The figures shown in the chart …"],
  ["Comparison","-er than / more … than / the most","Rail travel is cheaper than flying."],
  ["Double comparative","the more …, the more …","The more you practise, the better you get."],
  ["Cleft sentence","It is … that …","It is education that changes lives."],
  ["Inversion","Not only + aux + S + V, but also …","Not only does it save money, but it also saves time."],
  ["Noun clause","What / That / Whether + clause as subject","What matters most is consistency."]]},
 linking:{t:"Linking words",cols:["Purpose","Words and phrases"],rows:[
  ["Adding","moreover, furthermore, in addition, also, as well as"],
  ["Contrast","however, whereas, while, on the other hand, nevertheless, although"],
  ["Cause","because, since, as, due to, owing to, as a result of"],
  ["Result","therefore, consequently, as a result, thus, so"],
  ["Example","for example, for instance, such as, in particular"],
  ["Sequence","firstly, secondly, then, after that, finally"],
  ["Concession","admittedly, it is true that …, despite, in spite of"],
  ["Conclusion","in conclusion, to sum up, overall, all things considered"]]},
 task1:{t:"Writing Task 1 language",cols:["Use","Phrases"],rows:[
  ["Overview","Overall, it is clear that … / The most striking feature is …"],
  ["Up","rose, increased, grew, climbed (sharply, steadily, slightly)"],
  ["Down","fell, decreased, dropped, declined (dramatically, gradually)"],
  ["No change","remained stable, stayed the same, levelled off, plateaued"],
  ["Up and down","fluctuated around …, varied between … and …"],
  ["Peak and low","peaked at …, reached a high of …, hit a low of …"],
  ["Compare","… was twice as high as …, … compared with …, whereas …"],
  ["Proportion","accounted for, made up, a quarter, the majority, a minority"]]},
 task2:{t:"Writing Task 2 language",cols:["Use","Phrases"],rows:[
  ["Introduce view","It is often argued that … / Some people believe that …"],
  ["Your opinion","I strongly believe that … / In my view, … / I partly agree that …"],
  ["Reason","The main reason is that … / This is largely because …"],
  ["Example","A clear example of this is … / This can be seen in …"],
  ["Hedge","tend to, are likely to, may, in many cases, to some extent"],
  ["Counter-argument","Opponents may argue that …; however, …"],
  ["Solution","One effective solution would be to … / Governments should …"],
  ["Conclude","In conclusion, although …, I believe that …"]]}
};
function vCheat(){
 var k=CHEAT[route.k]?route.k:"tenses",c=CHEAT[k];
 var h=backBtn("Grammar")+'<h1>📄 Cheat sheets</h1><div class="pills" style="flex-wrap:wrap">'+Object.keys(CHEAT).map(function(x){return '<button class="pill'+(x===k?' on':'')+'" data-ck="'+x+'">'+esc(CHEAT[x].t)+'</button>';}).join("")+'</div>';
 h+='<div class="card repv"><h1>'+esc(c.t)+'</h1><div class="tbl"><table><tr>'+c.cols.map(function(x){return '<th>'+esc(x)+'</th>';}).join("")+'</tr>'+c.rows.map(function(r){return '<tr>'+r.map(function(x,i){return '<td>'+(i===0?'<b>'+esc(x)+'</b>':esc(x))+'</td>';}).join("")+'</tr>';}).join("")+'</table></div></div>';
 h+='<div class="row"><button class="btn sec" id="chPr">🖨️ Print or save as PDF</button><button class="btn sec" id="chDl">⬇️ Download all sheets</button></div>';
 app.innerHTML=h;on("back",function(){go({v:"grammar"});});
 onAll("[data-ck]",function(e){go({v:"cheat",k:e.getAttribute("data-ck")});});
 on("chPr",function(){document.body.classList.add("printrep");setTimeout(function(){try{window.print();}catch(e){}document.body.classList.remove("printrep");},50);});
 on("chDl",function(){var b='<h1>IELTS Coach · Cheat sheets</h1>'+Object.keys(CHEAT).map(function(x){var c2=CHEAT[x];return '<h2>'+esc(c2.t)+'</h2><table><tr>'+c2.cols.map(function(y){return '<th>'+esc(y)+'</th>';}).join("")+'</tr>'+c2.rows.map(function(r){return '<tr>'+r.map(function(y){return '<td>'+esc(y)+'</td>';}).join("")+'</tr>';}).join("")+'</table>';}).join("");
  var doc=repDoc("week").replace(/<body>[\s\S]*<\/body>/,'<body>'+b+'</body>');fileSave("ielts-cheat-sheets.html",doc).then(function(x){toast(x==="ok"?"Cheat sheets saved.":"Download is not available here.");});});
}

/* 13b. dictation for Listening */
var DICT=[
 ["1","My surname is Harrington, that's H-A-R-R-I-N-G-T-O-N."],["1","The course starts on the fourteenth of March."],["1","Please call me on 0412 785 309."],["1","The fee is forty-five pounds per week."],["1","The meeting point is outside the library at half past nine."],["1","My postcode is BH7 4QT."],["1","We need a room for three nights from Friday."],["1","The address is 27 Station Road, near the bridge."],["1","The cheapest option is the family ticket."],["1","Lunch is not included, so bring a packed meal."],
 ["2","Visitors should collect their passes from the main reception."],["2","The museum is closed on Mondays except during school holidays."],["2","Parking is free for the first two hours."],["2","The new sports centre will open in early September."],["2","Members get a fifteen per cent discount on all courses."],["2","The guided walk takes approximately ninety minutes."],["2","Please switch off your mobile phones during the performance."],["2","The café on the second floor serves hot meals until three."],["2","Volunteers are needed to help with the summer festival."],["2","The swimming pool is being repaired until the end of the month."],
 ["3","The researchers collected data from over two thousand participants."],["3","Our tutor suggested that we narrow the focus of the project."],["3","The results were significantly higher than we had predicted."],["3","Deforestation has a considerable impact on local rainfall."],["3","The study found a strong correlation between sleep and memory."],["3","Renewable energy accounts for a growing proportion of electricity."],["3","The lecture will examine the economic consequences of urbanisation."],["3","Early civilisations depended heavily on agricultural surpluses."],["3","The experiment was repeated to ensure the findings were reliable."],["3","Coral reefs are particularly vulnerable to rising sea temperatures."]];
var DS=null;
function dictNorm(s){return String(s||"").replace(/\b(?:[A-Za-z]-)+[A-Za-z]\b/g,function(m){return m.replace(/-/g,"");}).toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9' ]+/g," ").replace(/\s+/g," ").trim().split(" ").filter(Boolean);}
function dictDiff(want,got){var a=dictNorm(want),b=dictNorm(got),m=[],i,j;var dp=[];for(i=0;i<=a.length;i++){dp.push([]);for(j=0;j<=b.length;j++)dp[i].push(0);}
 for(i=a.length-1;i>=0;i--)for(j=b.length-1;j>=0;j--)dp[i][j]=a[i]===b[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
 i=0;j=0;while(i<a.length){if(j<b.length&&a[i]===b[j]){m.push([a[i],1]);i++;j++;}else if(j<b.length&&dp[i][j+1]>=dp[i+1][j])j++;else{m.push([a[i],0]);i++;}}
 return {ok:m.filter(function(x){return x[1];}).length,n:a.length,m:m};}
function vDict(){
 var lv=route.lv||"1";
 if(!DS||DS.lv!==lv){var L=shuffle(DICT.filter(function(d){return d[0]===lv;})).slice(0,5);DS={lv:lv,list:L.map(function(d){return d[1];}),i:0,res:[],typed:""};}
 var h=backBtn("IELTS")+'<h1>✍️ Dictation</h1><div class="muted">Listen, then type exactly what you hear. Great for spelling, numbers and Part 1 details.</div><div class="pills">'+[["1","Part 1 · details"],["2","Part 2 · everyday talk"],["3","Parts 3–4 · academic"]].map(function(x){return '<button class="pill'+(lv===x[0]?' on':'')+'" data-dl="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div>';
 if(DS.i>=DS.list.length){var tot=0,ok=0;DS.res.forEach(function(r){tot+=r.n;ok+=r.ok;});var p=tot?Math.round(ok/tot*100):0;
  h+='<div class="card" style="text-align:center"><div class="big">'+(p>=90?'🎉':p>=70?'👍':'💪')+'</div><b style="font-size:26px">'+p+'%</b><div class="muted">'+ok+' of '+tot+' words correct</div></div><button class="btn" id="dAgain">5 new sentences</button>';
  app.innerHTML=h;on("back",function(){go({v:"ielts"});});onAll("[data-dl]",function(e){DS=null;go({v:"dict",lv:e.getAttribute("data-dl")});});on("dAgain",function(){DS=null;vDict();});return;}
 var s=DS.list[DS.i],done=DS.res.length>DS.i;
 h+='<div class="between"><span class="tag">Sentence '+(DS.i+1)+' of '+DS.list.length+'</span></div><div class="card"><div class="row"><button class="btn small" id="dPlay">▶ Play</button><button class="btn sec small" id="dSlow">🐢 Slow</button></div><textarea id="dIn" rows="3" placeholder="Type what you hear…" aria-label="Your dictation"'+(done?' disabled':'')+'>'+esc(DS.typed)+'</textarea>';
 if(done){var r=DS.res[DS.i];h+='<div class="expl"><div><b>'+r.ok+' of '+r.n+' words</b></div><div style="margin-top:6px;line-height:1.9">'+r.m.map(function(w){return '<span style="padding:1px 4px;border-radius:6px;'+(w[1]?'background:color-mix(in srgb,var(--ok) 18%,transparent)':'background:color-mix(in srgb,var(--bad) 18%,transparent);text-decoration:underline')+'">'+esc(w[0])+'</span>';}).join(" ")+'</div><div class="muted" style="margin-top:6px">'+esc(s)+'</div></div><button class="btn" id="dNext">'+(DS.i+1<DS.list.length?'Next sentence':'See my score')+'</button>';}
 else h+='<button class="btn" id="dCheck">Check</button>';
 h+='</div>';
 app.innerHTML=h;bindSay&&bindSay();on("back",function(){stopSpeak();go({v:"ielts"});});
 onAll("[data-dl]",function(e){DS=null;go({v:"dict",lv:e.getAttribute("data-dl")});});
 on("dPlay",function(){speakScript(s,0.95);});on("dSlow",function(){speakScript(s,0.7);});
 var ta=document.getElementById("dIn");if(ta)ta.oninput=function(){DS.typed=ta.value;};
 on("dCheck",function(){var r=dictDiff(s,ta.value);DS.res.push(r);addXP(r.ok===r.n?3:1);if(DS.res.length===DS.list.length){var tot=0,ok=0;DS.res.forEach(function(x){tot+=x.n;ok+=x.ok;});logAct("Listening","Dictation",ok,tot);}save();vDict();});
 on("dNext",function(){DS.i++;DS.typed="";vDict();});
}

/* 14. global search */
var SRCH_PAGES=[["Today","home"],["Words","words"],["Grammar","grammar"],["IELTS","ielts"],["Me","me"],["Listening","listening"],["Reading","reading"],["Writing","writing"],["Speaking","speaking"],["Full mock test","mock"],["Exam-day simulation","simrules"],["Mistake notebook","mistakes"],["Band dashboard","dash"],["Study plan","plan"],["Model answers","models"],["Achievements","achieve"],["How scores work","bands"],["Export and import","backup"],["Test archive","archive"],["Question bank","bank"],["Bookmarks","bmk"],["Band estimator","est"],["Reports","report"],["Grammar flashcards","gflash"],["Cheat sheets","cheat"],["Dictation","dict"],["Outside the app","outs"],["Path to my target band","path"]];
var SRCH={q:"",wl:null};
function srchWords(){if(SRCH.wl)return Promise.resolve(SRCH.wl);return Promise.all(["vocab","phrasal","idioms"].map(function(n){return fetch("content/w/"+n+".json").then(function(r){return r.json();}).catch(function(){return [];});})).then(function(a){var o=[];a.forEach(function(x,i){(x||[]).forEach(function(v){o.push({w:v.w,m:v.meaning,d:["w","pv","id"][i]});});});try{var ws=window.__words&&window.__words.S;((ws&&ws.wordBank)||[]).forEach(function(b){if(b.v&&b.v.meaning)o.push({w:b.w,m:b.v.meaning,d:b.d||"w"});});}catch(e){}SRCH.wl=o;return o;});}
function vSearch(){
 var h='<h1>🔍 Search</h1><input id="srchIn" type="search" placeholder="Search pages, grammar, words, question types, notes…" value="'+esc(SRCH.q)+'" style="width:100%" aria-label="Search"><div id="srchOut"></div>';
 app.innerHTML=h;var inp=document.getElementById("srchIn");inp.focus();var tm=null;
 var run=function(){var q=inp.value.trim().toLowerCase();SRCH.q=inp.value;var out=document.getElementById("srchOut");if(q.length<2){out.innerHTML='<div class="muted" style="margin-top:10px">Type at least 2 letters.</div>';return;}
  var has=function(s){return String(s||"").toLowerCase().indexOf(q)>=0;},res=[];
  SRCH_PAGES.forEach(function(p){if(has(p[0]))res.push(["Page",p[0],"",{v:p[1]}]);});
  (GR.list||[]).forEach(function(t){if(has(t.title)||has(t.cat))res.push(["Grammar",t.n+". "+t.title,t.cat+" · Level "+t.lv,{v:"topic",n:t.n,sec:"rules"}]);});
  ["L","R"].forEach(function(k){Object.keys(QT[k]).forEach(function(t){if(has(QT[k][t][0])||has(QT[k][t][1]))res.push([SKILLS[k].name+" type",QT[k][t][0],QT[k][t][1],{v:"extype",k:k,t:t}]);});});
  Object.keys(CHEAT).forEach(function(k){CHEAT[k].rows.forEach(function(r){if(has(r[0])||has(r.join(" ")))res.push(["Cheat sheet",r[0],CHEAT[k].t,{v:"cheat",k:k}]);});});
  (S.mistakes||[]).forEach(function(m){if(has(m.q))res.push(["Mistake",m.q,m.src||"",{v:"mistakes"}]);});
  (S.bmk||[]).forEach(function(b){if(has(b.q)||has(b.qq))res.push(["Bookmark",b.qq||b.q,b.src||"",{v:"bmk"}]);});
  (S.archive||[]).forEach(function(a){if(has(a.title))res.push(["Archive",a.title,a.date+" · "+a.c+"/"+a.n,{v:"arc",id:a.id}]);});
  var draw=function(wr){var all=res.concat(wr||[]),seen={};all=all.filter(function(r){var k=r[0]+r[1];if(seen[k])return false;seen[k]=1;return true;});
   out.innerHTML=all.length?'<div class="muted" style="margin:8px 0">'+all.length+' result'+(all.length===1?'':'s')+'</div><div class="card"><ul class="list">'+all.slice(0,80).map(function(r,i){return '<li class="tap" data-sr="'+i+'" role="button" tabindex="0"><div class="between"><div><b>'+esc(r[1])+'</b>'+(r[2]?'<div class="muted" style="font-size:13px">'+esc(r[2])+'</div>':'')+'</div><span class="tag">'+esc(r[0])+'</span></div></li>';}).join("")+'</ul></div>':'<div class="muted" style="margin-top:10px">No results for “'+esc(inp.value)+'”.</div>';
   [].forEach.call(out.querySelectorAll("[data-sr]"),function(e){e.onclick=function(){var r=all[+e.getAttribute("data-sr")];if(r[3].v==="words"&&r[3].d&&window.__words){go({v:"words"});}else go(r[3]);};});};
  draw();srchWords().then(function(wl){if(inp.value.trim().toLowerCase()!==q)return;draw(wl.filter(function(w){return has(w.w)||has(w.m);}).slice(0,30).map(function(w){return ["Word",w.w,w.m,{v:"words",d:w.d}];}));});
 };
 inp.oninput=function(){clearTimeout(tm);tm=setTimeout(run,150);};run();
}
function srchBtn(){if(document.getElementById("srchBtn"))return;var b=document.createElement("button");b.id="srchBtn";b.type="button";b.textContent="🔍";b.setAttribute("aria-label","Search");b.title="Search";b.onclick=function(){go({v:"search"});};document.body.appendChild(b);}

/* 15. countdown and study path to the target band */
function pathPlan(){var ov=curOverall(),tg=S.target||7,dl=daysLeft(),wk=dl!=null&&dl>0?Math.max(1,Math.ceil(dl/7)):8,start=ov!=null?ov:Math.max(4.5,tg-1),steps=[],gap=Math.max(0,tg-start);
 for(var i=1;i<=wk;i++){var b=roundBand(start+gap*i/wk);steps.push({w:i,b:b,from:addDays(today(),(i-1)*7)});}
 return {ov:ov,tg:tg,dl:dl,wk:wk,start:start,gap:gap,steps:steps};}
function pathFocus(){var s=bandSeries(),tg=S.target||7,o=[];["L","R","W","S"].forEach(function(k){var b=s[k].length?s[k][s[k].length-1].b:null;o.push({k:k,b:b,g:b==null?null:tg-b});});o.sort(function(a,b){return (b.g==null?9:b.g)-(a.g==null?9:a.g);});return o;}
function pathCard(){var p=pathPlan();return '<div class="card tap" id="pathCard" role="button" tabindex="0"><div class="between"><div><b>🗺️ Path to band '+fb(p.tg)+'</b><div class="muted" style="font-size:13px">'+(p.dl!=null&&p.dl>=0?'Exam in <b>'+p.dl+'</b> day'+(p.dl===1?'':'s')+' · '+p.wk+' week'+(p.wk===1?'':'s'):'Set your exam date in Me for a real countdown')+'</div></div><div style="text-align:right"><div class="muted" style="font-size:13px">Now</div><b style="font-size:22px">'+(p.ov!=null?fb(p.ov):'—')+'</b></div></div><div class="progress" style="margin-top:8px"><div style="width:'+(p.ov!=null?Math.min(100,Math.round((p.ov-4)/(p.tg-4)*100)):0)+'%"></div></div><div class="muted" style="font-size:13px;margin-top:4px">This week aim for '+fb(p.steps[0].b)+'. Tap for the full path.</div></div>';}
function vPath(){
 var p=pathPlan(),f=pathFocus(),h=backBtn("Today")+'<h1>🗺️ Path to band '+fb(p.tg)+'</h1>';
 h+='<div class="card hero"><div class="sgrid" style="grid-template-columns:repeat(3,1fr)"><div class="stat"><b>'+(p.dl!=null&&p.dl>=0?p.dl:'–')+'</b><span class="muted">Days left</span></div><div class="stat"><b>'+(p.ov!=null?fb(p.ov):'—')+'</b><span class="muted">Now</span></div><div class="stat"><b>'+fb(p.tg)+'</b><span class="muted">Target</span></div></div>'+(p.dl==null?'<div class="muted" style="margin-top:6px">No exam date yet, so this plan uses 8 weeks. Set the date in Me.</div>':'')+(p.ov==null?'<div class="muted" style="margin-top:6px">No band yet. Take the diagnostic test for a real starting point.</div>':'')+'</div>';
 h+='<h2>Focus first</h2><div class="card"><ul class="list">'+f.map(function(x,i){return '<li><div class="between"><span>'+(i+1)+'. '+SKILLS[x.k].icon+' '+SKILLS[x.k].name+'</span><span class="tag'+(x.g!=null&&x.g<=0?' ok':' warn')+'">'+(x.b==null?'no band yet':x.g<=0?'on target ('+fb(x.b)+')':fb(x.b)+' → '+fb(p.tg))+'</span></div></li>';}).join("")+'</ul><div class="muted" style="font-size:13px">Spend about half your study time on the top skill until it catches up.</div></div>';
 h+='<h2>Week by week</h2><div class="card"><ul class="list">'+p.steps.map(function(s){var cur=s.from<=today()&&addDays(s.from,6)>=today();return '<li'+(cur?' style="font-weight:700"':'')+'><div class="between"><span>Week '+s.w+' · from '+esc(s.from.slice(5))+(cur?' (this week)':'')+'</span><span class="tag">'+fb(s.b)+'</span></div><div class="muted" style="font-size:13px">'+(s.w===p.steps.length?'Final week: full mock test, rest, and review your mistake notebook.':s.w%4===0?'Take a full mock test and update your bands.':s.w%2===0?'One timed Reading or Listening test plus one marked essay.':'Grammar topic, daily words, and practice on your weakest question type.')+'</div></li>';}).join("")+'</ul></div>';
 h+='<button class="btn sec" id="pathEst">🧮 Try the band estimator</button>';
 app.innerHTML=h;on("back",function(){go({v:"home"});});on("pathEst",function(){go({v:"est"});});
}

/* 16. focus: which skills show on Today */
var FOCUS=[["G","📘","Grammar"],["V","🔤","Words"],["L","🎧","Listening"],["R","📖","Reading"],["W","✍️","Writing"],["S","🗣️","Speaking"]];
function focusOn(k){var f=S.focus;return !f||f[k]!==false;}
function itemSkill(it){var t=String(it.t||"");var pm={Words:"V",Grammar:"G",Listening:"L",Reading:"R",Writing:"W",Speaking:"S"};if(pm[t])return pm[t];if(t==="Review")return null;if(/^Words/.test(t))return "V";if(/^Grammar/.test(t))return "G";if(/^(Writing|Essay)/.test(t))return "W";if(/Listening/.test(t))return "L";if(/Reading/.test(t))return "R";if(/Speaking/.test(t))return "S";var ic={"🎧":"L","📖":"R","✍️":"W","🗣️":"S","📘":"G","📝":"W","🃏":"G"}[it.icon];return ic||null;}
var _routine9=routine;
routine=function(){var base=_routine9(),find=function(re){return base.filter(function(it){return re.test(String(it.t));})[0];};
 var dn=Math.floor(Date.parse(today()+"T00:00:00Z")/864e5),lp=dn%4,rp=dn%3,td=today(),gf=gfInit();
 var miniDone=function(sk){return (S.exHist||[]).some(function(h){return h.date===td&&h.skill===sk&&!h.full&&/^Today:/.test(String(h.title));});};
 var mini=function(sk,i,ttl){return function(){var run=function(){var t=J(TESTS[sk][0]);if(!t)return;startExam({test:t,parts:[i],mode:"practice",title:"Today: "+ttl,back:{v:"home"}});};if(ensureJSON(TESTS[sk],run))run();};};
 var rv=find(/^Review/),wd=find(/^Words/),gr=find(/^Grammar/),wr=find(/^(Writing|Essay)/),items=[];
 var rvSub=rv&&rv.sub!=="Nothing due today"?rv.sub+" · ":"";
 items.push({icon:"🔁",t:"Review",kind:"",sub:rvSub+(rvSub?"flashcards ":"Grammar flashcards ")+Math.min(10,gf.day.n||0)+"/10",done:(!rv||rv.done)&&gfDoneToday(),go:function(){if(rv&&!rv.done)rv.go();else go({v:"gflash"});}});
 if(wd)items.push({icon:"🔤",t:"Words",kind:"",sub:"5 words, 5 phrasal verbs, 5 idioms",done:wd.done,go:wd.go});
 if(gr)items.push({icon:"✏️",t:"Grammar",kind:"",sub:String(gr.t).replace(/^Grammar:\s*/,"")+" · "+String(gr.sub).replace(/ · about.*$/,""),done:gr.done,resume:gr.resume,go:gr.go});
 items.push({icon:"🎧",t:"Listening",kind:"",sub:"Part "+(lp+1)+" mini test · 10 questions",done:miniDone("L"),go:mini("L",lp,"Listening Part "+(lp+1))});
 items.push({icon:"📖",t:"Reading",kind:"",sub:"Passage "+(rp+1)+" mini test · 13–14 questions",done:miniDone("R"),go:mini("R",rp,"Reading Passage "+(rp+1))});
 if(wr)items.push({icon:"✍️",t:"Writing",kind:"",sub:String(wr.t).replace(/^(Writing|Essay bank):\s*/,""),done:wr.done,go:wr.go});
 items.push({icon:"🗣️",t:"Speaking",kind:"",sub:dn%2?"Part 2 cue card · talk for 2 minutes":"Part 1 · 4–5 short answers",done:actToday(["Speaking"]),go:function(){go({v:"sbank",tab:dn%2?"p2":"p1"});}});
 return items.filter(function(it){var k=itemSkill(it);return !k||focusOn(k);});};
function focusHTML(){return '<h2>Focus</h2><div class="card"><div class="muted" style="margin-bottom:6px">Choose which skills show in Today’s routine. Turn one off when you do not need it right now.</div><div class="vlvl">'+FOCUS.map(function(f){var on=focusOn(f[0]);return '<label class="vlvi'+(on?' on':'')+'"><input type="checkbox" data-fc="'+f[0]+'"'+(on?' checked':'')+'><b>'+f[1]+'</b><span>'+f[2]+'</span></label>';}).join("")+'</div></div>';}
var _vMe9=vMe;
vMe=function(){_vMe9();try{if(route.v!=="me")return;var anchor=[].filter.call(app.querySelectorAll("h2"),function(x){return /^Vocabulary level/.test(x.textContent);})[0]||[].filter.call(app.querySelectorAll("h2"),function(x){return /^This month/.test(x.textContent);})[0];var d=document.createElement("div");d.innerHTML=focusHTML();while(d.firstChild)app.insertBefore(d.firstChild,anchor||null);
 [].forEach.call(document.querySelectorAll("[data-fc]"),function(e){e.onchange=function(){S.focus=S.focus||{};var k=e.getAttribute("data-fc");if(!e.checked&&FOCUS.filter(function(f){return focusOn(f[0]);}).length<2){e.checked=true;toast("Keep at least one skill on.");return;}S.focus[k]=e.checked;e.parentNode.className="vlvi"+(e.checked?" on":"");save();};});}catch(e){}};

/* Today additions: path card; Grammar hub links; IELTS hub dictation link */
var _vHome9=vHome;
vHome=function(){_vHome9();try{if(true)throw 0;if(route.v!=="home"||document.getElementById("pathCard"))return;var r=[].filter.call(app.querySelectorAll("h2"),function(x){return /^Today/.test(x.textContent);})[0];var d=document.createElement("div");d.innerHTML=pathCard();var c=d.firstChild;app.insertBefore(c,r||app.firstChild.nextSibling);c.onclick=function(){go({v:"path"});};}catch(e){}};
function addLinks(title,links,at){try{var h1=app.querySelector("h1");if(!h1||document.getElementById("xLinks"))return;if(at==="grid"){var gr=app.querySelector(".skillgrid");if(gr){links.slice().reverse().forEach(function(l){var c=document.createElement("div");c.className="card tap";c.setAttribute("role","button");c.tabIndex=0;c.innerHTML='<div class="big">'+l[1].split(" ")[0]+'</div><b>'+esc(l[1].split(" ").slice(1).join(" "))+'</b><div class="muted">'+esc(l[2])+'</div>';c.onclick=function(){go({v:l[0]});};gr.insertBefore(c,gr.firstChild);});return;}}if(at){var hh=document.createElement("h2");hh.textContent=at;app.appendChild(hh);var d0=document.createElement("div");d0.id="xLinks";d0.className="skillgrid";d0.innerHTML=links.map(function(l){return '<div class="card tap" data-xl="'+l[0]+'" role="button" tabindex="0"><b>'+l[1]+'</b><div class="muted">'+esc(l[2])+'</div></div>';}).join("");app.appendChild(d0);[].forEach.call(d0.querySelectorAll("[data-xl]"),function(e){e.onclick=function(){go({v:e.getAttribute("data-xl")});};});return;}var d=document.createElement("div");d.id="xLinks";d.className="skillgrid";d.style.margin="10px 0";d.innerHTML=links.map(function(l){return '<div class="card tap" data-xl="'+l[0]+'" role="button" tabindex="0"><b>'+l[1]+'</b><div class="muted">'+esc(l[2])+'</div></div>';}).join("");var nx=h1.nextElementSibling;app.insertBefore(d,nx&&nx.className.indexOf("muted")>=0?nx.nextSibling:nx);[].forEach.call(d.querySelectorAll("[data-xl]"),function(e){e.onclick=function(){go({v:e.getAttribute("data-xl")});};});}catch(e){}}
var _vGrammar9=vGrammar;vGrammar=function(){_vGrammar9();if(route.v==="grammar")addLinks("Grammar",[["gflash","🃏 Flashcards",(gfInit().day.n||0)+" of 10 today"],["cheat","📄 Cheat sheets","Tenses, patterns, linking words"]],"grid");};
var _vIelts9=vIelts;vIelts=function(){_vIelts9();if(route.v==="ielts")addLinks("IELTS",[["dict","✍️ Dictation","Listen and type: spelling and numbers"],["simrules","🎓 Exam-day simulation","All four parts in strict order"]],"More practice");};
/* hooks for automated logic tests (read-only helpers) */
window.__ieltsTest={bandFrom:function(r,k){return bandFrom(r,k==="L"?BAND_L:BAND_R);},roundBand:roundBand,overallBand:overallBand,dictDiff:dictDiff,dictNorm:dictNorm,vlvText:vlvText,vlvGet:vlvGet,pathPlan:pathPlan,routine:function(){return routine().map(function(i){return {t:i.t,sub:i.sub,done:!!i.done};});},gfInit:gfInit,GF_BOX:GF_BOX,bmkKey:bmkKey,bmkToggle:bmkToggle,bmkHas:bmkHas,streak:streak,addXP:addXP,xpToday:xpToday,exportData:exportData,markClean:markClean,isDirty:isDirty,sigText:sigText,itemSkill:itemSkill,curOverall:curOverall,today:today,addDays:addDays,save:save,get PFX(){return PFX;}};


