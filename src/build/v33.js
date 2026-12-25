/* ---------- v33: Dictionary (every word used in the app, with meanings) ---------- */
var DICT="content/dictionary.json";
var DQ={q:"",letter:""};
var DEXTRA={};   /* session cache for Claude look-ups of words not in the file */

function dicIndex(D){
 if(D._keys)return;
 D._keys=D.words.map(function(e){return e.w.toLowerCase();});
 D._map={};D._keys.forEach(function(k,i){if(D._map[k]==null)D._map[k]=i;});
}
function dicFind(D,q){
 dicIndex(D);q=q.toLowerCase();
 var out=[],seen={};
 function push(i,note){if(i==null||seen[i])return;seen[i]=1;out.push({e:D.words[i],note:note});}
 if(D._map[q]!=null)push(D._map[q],"");
 var a=(D.alias||{})[q];
 if(a!=null&&D._map[a]!=null)push(D._map[a],"form of “"+a+"”");
 var i,k;
 for(i=0;i<D._keys.length&&out.length<60;i++){k=D._keys[i];if(k!==q&&k.indexOf(q)===0)push(i,"");}
 for(i=0;i<D._keys.length&&out.length<60;i++){k=D._keys[i];if(k.indexOf(q)>0)push(i,"");}
 return out;
}
function dicCard(e,note){
 var lv=e.lv?'<span class="tag">'+esc(e.lv)+'</span> ':'';
 var p=e.p?'<span class="tag">'+esc(e.p)+'</span> ':'';
 return '<div class="card">'
  +'<div class="between"><b style="font-size:18px">'+esc(e.w)+'</b>'+sayBtn(e.w,"🔊")+'</div>'
  +(e.ipa?'<div class="muted">'+esc(e.ipa)+'</div>':'')
  +(note?'<div class="muted">'+esc(note)+'</div>':'')
  +'<div style="margin-top:4px">'+p+lv+'</div>'
  +'<div style="margin-top:6px">'+esc(e.d)+'</div>'
  +(e.syn?'<div class="muted" style="margin-top:4px">Synonym: '+esc(e.syn)+'</div>':'')
  +(e.ex?'<div class="muted" style="margin-top:4px">“'+esc(e.ex)+'”</div>':'')
  +'<button class="btn sec" data-dadd="'+esc(e.w)+'" style="margin-top:8px">'+(inBank(e.w)?'✓ In My words':'➕ Add to My words')+'</button>'
  +'</div>';
}
function dicAddBank(e){
 if(inBank(e.w)){toast("Already in My words");return;}
 S.wordBank=S.wordBank||[];
 S.wordBank.push({w:e.w,d:"my",stage:0,due:today(),added:today(),v:{w:e.w,pos:e.p||"",ipa:e.ipa||"",stress:"",meaning:e.d||"",syn:e.syn||"",ex:e.ex||"",lv:e.lv||"",my:1,src:"Dictionary"}});
 save();toast("Added to My words");
}
function dicBindRes(D){
 bindSay();
 onAll("[data-dadd]",function(el){
  var w=el.getAttribute("data-dadd"),lw=w.toLowerCase();
  dicIndex(D);
  var e=(D._map[lw]!=null)?D.words[D._map[lw]]:DEXTRA[lw];
  if(e){dicAddBank(e);el.textContent="✓ In My words";}
 });
 on("dicAsk",function(){
  var q=(DQ.q||"").trim();if(!q)return;
  var box=document.getElementById("dicRes");
  if(typeof sample==="undefined"||!sample){return;}
  box.insertAdjacentHTML("afterbegin",'<div class="card" id="dicAskWrap">Looking up “'+esc(q)+'” with Claude…</div>');
  sample.json('Define the English word or phrase "'+q+'" for an IELTS learner. Return JSON only: {"w":"the word","pos":"part of speech","ipa":"IPA or empty","meaning":"one clear sentence","ex":"one example sentence"}',{modelTier:"quick"}).then(function(r){
   if(route.v!=="dictionary")return;
   var e={w:r.w||q,p:r.pos||"",ipa:r.ipa||"",d:r.meaning||"",ex:r.ex||"",s:"claude"};
   DEXTRA[q.toLowerCase()]=e;
   var wrap=document.getElementById("dicAskWrap");if(wrap)wrap.outerHTML=dicCard(e,"from Claude (not in the offline dictionary)");
   dicBindRes(D);
  },function(){var wrap=document.getElementById("dicAskWrap");if(wrap)wrap.innerHTML="Could not look that up. Try again when online.";});
 });
}
function dicRenderRes(D){
 var box=document.getElementById("dicRes");if(!box)return;
 var q=(DQ.q||"").trim().toLowerCase(),h="";
 if(q){
  var list=dicFind(D,q);
  if(list.length){
   h='<div class="muted">'+list.length+(list.length>=60?"+":"")+' result'+(list.length>1?"s":"")+'</div>'+list.map(function(x){return dicCard(x.e,x.note);}).join("");
  }else{
   h='<div class="card">No match in the app dictionary for “'+esc(q)+'”.'
     +((typeof sample!=="undefined"&&sample)?'<div style="margin-top:8px"><button class="btn sec" id="dicAsk">Look it up with Claude</button></div>':'<div class="muted" style="margin-top:6px">Only words used in the app are in the offline dictionary.</div>')
     +'</div>';
  }
 }else if(DQ.letter){
  dicIndex(D);
  var lt=DQ.letter.toLowerCase(),ls=[];
  for(var i=0;i<D.words.length&&ls.length<120;i++){if(D._keys[i].charAt(0)===lt)ls.push(D.words[i]);}
  h='<div class="muted">'+ls.length+(ls.length>=120?"+":"")+' words starting with “'+esc(DQ.letter.toUpperCase())+'”</div>'+ls.map(function(e){return dicCard(e,"");}).join("");
 }else{
  h='<div class="card">Type a word above, or tap a letter, to see its meaning, example and pronunciation.</div>';
 }
 box.innerHTML=h;dicBindRes(D);
}
function vDictionary(){
 var h=backBtn("Learn")+'<h1>📖 Dictionary</h1>';
 if(!J(DICT)){
  app.innerHTML=h+'<div class="card">Loading the dictionary…</div>';
  on("back",function(){go({v:"learn"});});
  loadJSON(DICT).then(function(){if(route.v==="dictionary")render();},function(){
   if(route.v!=="dictionary")return;
   app.innerHTML=h+'<div class="card">Could not load the dictionary. Check your connection.<div style="margin-top:8px"><button class="btn" id="dicRetry">Retry</button></div></div>';
   on("back",function(){go({v:"learn"});});on("dicRetry",function(){delete EXD[DICT];render();});
  });
  return;
 }
 var D=J(DICT);
 h+='<div class="muted">'+D.n+' words from across the app — meanings, examples and pronunciation.</div>';
 h+='<input id="dicQ" type="search" class="dinput" placeholder="Search a word…" value="'+esc(DQ.q||"")+'" autocomplete="off" autocapitalize="off" spellcheck="false" style="margin:8px 0">';
 var A="ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
 h+='<div style="display:flex;flex-wrap:wrap;gap:4px;margin-bottom:8px">'+A.map(function(c){return '<button class="pill'+(DQ.letter===c&&!DQ.q?" on":"")+'" data-dl="'+c+'">'+c+'</button>';}).join("")+'</div>';
 h+='<div id="dicRes"></div>';
 app.innerHTML=h;
 on("back",function(){go({v:"learn"});});
 var inp=document.getElementById("dicQ");
 if(inp){
  inp.oninput=function(){DQ.q=inp.value;DQ.letter="";dicRenderRes(D);};
  inp.onkeydown=function(ev){if(ev.key==="Enter")ev.preventDefault();};
 }
 onAll("[data-dl]",function(el){DQ.letter=el.getAttribute("data-dl");DQ.q="";if(inp)inp.value="";onAll("[data-dl]",null);
  document.querySelectorAll("[data-dl]").forEach(function(b){b.classList.toggle("on",b.getAttribute("data-dl")===DQ.letter);});
  dicRenderRes(D);});
 dicRenderRes(D);
 if(inp&&(DQ.q||!DQ.letter))inp.focus();
}

/* add a Dictionary card to the Learn hub */
var _vLearn33=vLearn;
vLearn=function(){
 _vLearn33();
 if(route&&route.v!=="learn")return;
 var grids=document.querySelectorAll(".skillgrid");
 if(grids&&grids[0]){
  var card=document.createElement("div");
  card.className="card tap";card.setAttribute("role","button");card.tabIndex=0;
  card.innerHTML='<div class="big">📖</div><b>Dictionary</b><div class="muted">'+esc("Every word used in the app, with meanings")+'</div>';
  card.onclick=function(){go({v:"dictionary"});};
  grids[0].appendChild(card);
 }
};

/* tab highlight: Dictionary lives under Learn */
var _tabOf33=tabOf;
tabOf=function(r){if(r&&r.v==="dictionary")return "learn";return _tabOf33(r);};

/* test hook */
try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x33=function(){var D=J(DICT);return {loaded:!!D,n:D?D.n:0,words:D?D.words.length:0,alias:D?Object.keys(D.alias||{}).length:0};};}catch(e){}
