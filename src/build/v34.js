/* ---------- v34: Dictionary — Known/Learning marks + CEFR level & status filters ---------- */
/* supersedes the v33 Dictionary view functions (same route `dictionary`). */
DQ.lvl="";DQ.stat="";DQ.lim=200;
function dicStatVal(w){return (S.dicStat||{})[(w||"").toLowerCase()]||0;}  /* 0 none, 2 known. Learning = word is in My words (inBank). */
function dicSetStat(w,v){S.dicStat=S.dicStat||{};var k=(w||"").toLowerCase();if(dicStatVal(w)===v)delete S.dicStat[k];else S.dicStat[k]=v;save();}
function dicStatCounts(){var k=0,m=S.dicStat||{};for(var w in m){if(m[w]===2)k++;}return {k:k,l:(S.wordBank||[]).length};}

function dicCard(e,note){
 var w=e.w,st=dicStatVal(w);
 var lv=e.lv?'<span class="tag">'+esc(e.lv)+'</span> ':'';
 var p=e.p?'<span class="tag">'+esc(e.p)+'</span> ':'';
 return '<div class="card">'
  +'<div class="between"><b style="font-size:18px">'+esc(w)+'</b>'+sayBtn(w,"🔊")+'</div>'
  +(e.ipa?'<div class="muted">'+esc(e.ipa)+'</div>':'')
  +(note?'<div class="muted">'+esc(note)+'</div>':'')
  +'<div style="margin-top:4px">'+p+lv+'</div>'
  +'<div style="margin-top:6px">'+esc(e.d)+'</div>'
  +(e.syn?'<div class="muted" style="margin-top:4px">Synonym: '+esc(e.syn)+'</div>':'')
  +(e.ex?'<div class="muted" style="margin-top:4px">“'+esc(e.ex)+'”</div>':'')
  +'<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'
   +'<button class="pill'+(st===2?' on':'')+'" data-dstat="2|'+esc(w)+'">✓ Known</button>'
   +'<button class="pill'+(inBank(w)?' on':'')+'" data-dadd="'+esc(w)+'">'+(inBank(w)?'✓ In My words':'➕ Add to My words')+'</button>'
  +'</div></div>';
}
function dicMatch(e){
 if(DQ.lvl&&e.lv!==DQ.lvl)return false;
 if(DQ.stat){var known=dicStatVal(e.w)===2,inb=inBank(e.w);
  if(DQ.stat==="known"&&!known)return false;
  if(DQ.stat==="learning"&&!inb)return false;
  if(DQ.stat==="new"&&(known||inb))return false;}
 return true;
}
function dicBindRes(D){
 bindSay();
 onAll("[data-dadd]",function(el){
  var w=el.getAttribute("data-dadd"),lw=w.toLowerCase();dicIndex(D);
  var e=(D._map[lw]!=null)?D.words[D._map[lw]]:DEXTRA[lw];
  if(e&&!inBank(w)){dicAddBank(e);dicRenderRes(D);dicUpdateCounts();}
 });
 onAll("[data-dstat]",function(el){
  var parts=el.getAttribute("data-dstat").split("|"),v=+parts[0],w=parts.slice(1).join("|");
  dicSetStat(w,v);dicRenderRes(D);dicUpdateCounts();
 });
 on("dicMore",function(){DQ.lim=(DQ.lim||200)+200;dicRenderRes(D);});
 on("dicAsk",function(){
  var q=(DQ.q||"").trim();if(!q||typeof sample==="undefined"||!sample)return;
  var box=document.getElementById("dicRes");
  box.insertAdjacentHTML("afterbegin",'<div class="card" id="dicAskWrap">Looking up “'+esc(q)+'” with Claude…</div>');
  sample.json('Define the English word or phrase "'+q+'" for an IELTS learner. Return JSON only: {"w":"the word","pos":"part of speech","ipa":"IPA or empty","meaning":"one clear sentence","ex":"one example sentence","cefr":"A1|A2|B1|B2|C1|C2"}',{modelTier:"quick"}).then(function(r){
   if(route.v!=="dictionary")return;
   var e={w:r.w||q,p:r.pos||"",ipa:r.ipa||"",d:r.meaning||"",ex:r.ex||"",lv:(/^(A1|A2|B1|B2|C1|C2)$/.test(r.cefr||"")?r.cefr:""),s:"claude"};
   DEXTRA[q.toLowerCase()]=e;
   var wrap=document.getElementById("dicAskWrap");if(wrap)wrap.outerHTML=dicCard(e,"from Claude (not in the offline dictionary)");
   dicBindRes(D);
  },function(){var wrap=document.getElementById("dicAskWrap");if(wrap)wrap.innerHTML="Could not look that up. Try again when online.";});
 });
}
function dicUpdateCounts(){
 var el=document.getElementById("dicCounts");if(!el)return;var c=dicStatCounts();
 el.textContent=c.k+" known · "+c.l+" in My words";
}
function dicRenderRes(D){
 var box=document.getElementById("dicRes");if(!box)return;
 var q=(DQ.q||"").trim().toLowerCase(),h="",list=[],capped=false,CAP=150;
 if(q){
  dicFind(D,q).forEach(function(x){if(dicMatch(x.e))list.push(x);});
  if(list.length)h='<div class="muted">'+list.length+(list.length>=60?"+":"")+' result'+(list.length>1?"s":"")+'</div>'+list.map(function(x){return dicCard(x.e,x.note);}).join("");
  else h='<div class="card">No match for “'+esc(q)+'”'+(DQ.lvl||DQ.stat?' with these filters':'')+'.'
    +((!DQ.lvl&&!DQ.stat&&typeof sample!=="undefined"&&sample)?'<div style="margin-top:8px"><button class="pill" id="dicAsk">Look it up with Claude</button></div>':'')
    +'</div>';
 }else{
  dicIndex(D);
  var lt=DQ.letter?DQ.letter.toLowerCase():"",lim=DQ.lim||200,total=0;
  for(var i=0;i<D.words.length;i++){var e=D.words[i];if(lt&&D._keys[i].charAt(0)!==lt)continue;if(!dicMatch(e))continue;total++;if(list.length<lim)list.push({e:e});}
  var label=(DQ.letter?'“'+DQ.letter.toUpperCase()+'”':'')+(DQ.lvl?(DQ.letter?" · ":"")+DQ.lvl:"")+(DQ.stat?(DQ.letter||DQ.lvl?" · ":"")+({learning:"In My words",known:"Known","new":"Not marked"}[DQ.stat]):"");
  h='<div class="muted">'+total+' words'+(label?" · "+esc(label):"")+'</div>'+list.map(function(x){return dicCard(x.e,"");}).join("")
   +(total>list.length?'<button class="btn sec" id="dicMore" style="margin:8px 0">Show more ('+(total-list.length)+' left)</button>':'');
 }
 box.innerHTML=h;dicBindRes(D);
}
function vDictionary(){
 var h=backBtn("Learn")+'<h1>📖 Dictionary</h1>';
 if(!J(DICT)){
  app.innerHTML=h+'<div class="card">Loading the dictionary…</div>';on("back",function(){go({v:"learn"});});
  loadJSON(DICT).then(function(){if(route.v==="dictionary")render();},function(){
   if(route.v!=="dictionary")return;
   app.innerHTML=h+'<div class="card">Could not load the dictionary. Check your connection.<div style="margin-top:8px"><button class="btn" id="dicRetry">Retry</button></div></div>';
   on("back",function(){go({v:"learn"});});on("dicRetry",function(){delete EXD[DICT];render();});
  });
  return;
 }
 var D=J(DICT),c=dicStatCounts();
 h+='<div class="muted">'+D.n+' common words — meanings, examples, pronunciation and a CEFR level. <span id="dicCounts">'+c.k+' known · '+c.l+' learning</span></div>';
 h+='<input id="dicQ" type="search" class="dinput" placeholder="Search a word…" value="'+esc(DQ.q||"")+'" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin:8px 0">';
 var pill=function(val,cur,attr,txt){return '<button class="pill'+(cur===val?" on":"")+'" data-'+attr+'="'+val+'">'+txt+'</button>';};
 h+='<div class="muted" style="margin:2px 0">Level</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px">'
   +pill("","",'dlvl',"All")+["A1","A2","B1","B2","C1","C2"].map(function(l){return pill(l,DQ.lvl,'dlvl',l);}).join("")+'</div>';
 h+='<div class="muted" style="margin:2px 0">Status</div><div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:6px">'
   +pill("",DQ.stat,'dstatf',"All")+pill("known",DQ.stat,'dstatf',"✓ Known")+pill("learning",DQ.stat,'dstatf',"📘 In My words")+pill("new",DQ.stat,'dstatf',"◻ New")+'</div>';
 var A="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
 h+='<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px">'+pill("",DQ.letter,'dl',"A–Z")+A.map(function(ch){return pill(ch,DQ.letter,'dl',ch);}).join("")+'</div>';
 h+='<div id="dicRes"></div>';
 app.innerHTML=h;on("back",function(){go({v:"learn"});});
 var inp=document.getElementById("dicQ");
 if(inp){inp.oninput=function(){DQ.q=inp.value;DQ.lim=200;dicRenderRes(D);};inp.onkeydown=function(ev){if(ev.key==="Enter")ev.preventDefault();};}
 var reflect=function(attr,val){document.querySelectorAll("[data-"+attr+"]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-"+attr)===val);});};
 onAll("[data-dl]",function(el){DQ.letter=el.getAttribute("data-dl");DQ.q="";DQ.lim=200;if(inp)inp.value="";reflect("dl",DQ.letter);dicRenderRes(D);});
 onAll("[data-dlvl]",function(el){DQ.lvl=el.getAttribute("data-dlvl");DQ.lim=200;reflect("dlvl",DQ.lvl);dicRenderRes(D);});
 onAll("[data-dstatf]",function(el){DQ.stat=el.getAttribute("data-dstatf");DQ.lim=200;reflect("dstatf",DQ.stat);dicRenderRes(D);});
 dicRenderRes(D);
}
try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x34=function(){var D=J(DICT);var byLv={};if(D)D.words.forEach(function(e){byLv[e.lv]=(byLv[e.lv]||0)+1;});return {n:D?D.n:0,byLv:byLv,stat:dicStatCounts()};};}catch(e){}
