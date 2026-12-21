/* ================= v18: Writing and Speaking UI/UX ================= */
(function(){var st=document.createElement("style");st.textContent=[
'body.wfz nav#nav{display:none!important}body.wfz #app{padding-bottom:24px}',
'.wfbar{position:sticky;top:0;z-index:6;background:var(--bg);display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--line)}',
'.wfbar .grow{flex:1;min-width:0;display:flex;gap:10px;align-items:center;justify-content:center;font-variant-numeric:tabular-nums}',
'.wfclock{font-weight:700;font-size:17px}.wfclock.late{color:var(--bad)}.wfwc{font-size:14px}.wfwc.ok{color:var(--ok)}.wfwc.low{color:var(--warn)}',
'.wfq{max-height:42vh;overflow:auto;margin:8px 0;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--card)}',
'.wfq .card{border:none;padding:0;margin:8px 0;box-shadow:none}',
'.wfta{width:100%;min-height:58vh;font-size:16px;line-height:1.6}',
'.wfseg{display:flex;border:1.5px solid var(--line);border-radius:10px;overflow:hidden;margin:6px 0}.wfseg button{flex:1;font:inherit;font-size:14px;padding:8px;border:none;background:var(--card);color:var(--text);cursor:pointer}.wfseg button.on{background:var(--accent);color:#fff;font-weight:600}',
'.bldbox{margin:10px 0}.bldbox label{font-size:13px;font-weight:600}.bldbox textarea{min-height:90px;margin-top:4px}',
'.chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}#app button.chip{width:auto!important;margin:0!important;min-height:0!important;box-shadow:none!important;font:inherit;font-size:13px!important;padding:5px 10px!important;border-radius:16px!important;border:1px dashed var(--accent)!important;background:transparent!important;color:var(--accent)!important;cursor:pointer;font-weight:500}',
'.wmk.c-ta{background:rgba(220,38,38,.14);border-bottom-color:#dc2626}.wmk.c-cc{background:rgba(217,119,6,.16);border-bottom-color:#d97706}.wmk.c-lr{background:rgba(124,58,237,.14);border-bottom-color:#7c3aed}.wmk.c-gra{background:rgba(37,99,235,.14);border-bottom-color:#2563eb}',
'.wmk{cursor:pointer}.wmleg{display:flex;flex-wrap:wrap;gap:8px;font-size:12px;margin-top:6px}.wmleg span{display:inline-flex;align-items:center;gap:4px}.wmleg i{display:inline-block;width:12px;height:12px;border-radius:3px}',
'.wmpop{margin-top:8px;border-left:4px solid var(--accent);background:var(--bg);border-radius:8px;padding:8px 10px;font-size:14px}',
'.cmpw{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px}.cmpw>div{flex:0 0 88%;scroll-snap-align:start;border:1.5px solid var(--line);border-radius:12px;padding:10px 12px;background:var(--card);font-size:15px;line-height:1.6}',
'@media(min-width:760px){.cmpw{display:grid;grid-template-columns:1fr 1fr}.cmpw>div{flex:none}}',
'.tsent{background:rgba(13,148,136,.14);border-radius:3px}.ovp{border-left:3px solid var(--accent);padding-left:8px}.ovtag{font-size:11px;font-weight:700;color:var(--accent);letter-spacing:.03em}',
'.erm{border-radius:16px;padding:16px;background:linear-gradient(160deg,var(--card),var(--bg));border:1.5px solid var(--line);text-align:center;margin:8px 0}',
'.eravt{width:56px;height:56px;border-radius:50%;margin:0 auto 6px;display:flex;align-items:center;justify-content:center;font-size:30px;background:var(--bg);border:2px solid var(--accent)}',
'body.smroom .timer{width:132px;height:132px;margin:10px auto;border-radius:50%;border:6px solid var(--accent);display:flex;align-items:center;justify-content:center;font-size:34px}',
'.flip{perspective:1000px;margin:8px 0;cursor:pointer}.flip .fin{position:relative;transition:transform .5s;transform-style:preserve-3d;display:grid}.flip.on .fin{transform:rotateY(180deg)}',
'.flip .ff,.flip .fb{grid-area:1/1;backface-visibility:hidden;-webkit-backface-visibility:hidden}.flip .fb{transform:rotateY(180deg)}.flip .ff>.card,.flip .fb>.card{margin:0;height:100%;box-sizing:border-box}',
'body.smroom .timer:empty::before{content:"🎧";font-size:40px}.fhint{font-size:12px;color:var(--accent);font-weight:600;margin-top:6px}',
'.trx .fl{background:rgba(217,119,6,.22);border-radius:3px}.trx .rp{background:rgba(220,38,38,.18);border-radius:3px}',
'.shs{font-size:20px;line-height:1.5;font-weight:600;text-align:center;padding:14px 6px}',
'.stbar{display:flex;gap:6px;flex-wrap:wrap;margin:6px 0}.stbar .tag{font-size:12px}',
'.star{font:inherit;border:1.5px solid var(--line);background:var(--card);border-radius:20px;padding:6px 12px;cursor:pointer;color:var(--text)}.star.on{border-color:#f59e0b;background:rgba(245,158,11,.12)}',
'.ladsticky{position:sticky;top:0;z-index:5;background:var(--bg);padding-top:4px}',
'.entry{display:flex;gap:12px;align-items:center}.entry .big{font-size:28px}'
].join("");document.head.appendChild(st);})();

/* ---------- shared helpers ---------- */
var _render18=render;render=function(){var b=document.body;if(b&&b.classList){b.classList.toggle("wfz",route.v==="wfocus"||(route.v==="smock"&&SM&&SM.state==="run"));b.classList.toggle("smroom",route.v==="smock");}if(route.v!=="wfocus")wfStopClock();_render18();};
function wStarKey(k){return k;}
function isStar(k){return !!(S.wStar&&S.wStar[k]);}
function starBtn(k){return '<button class="star'+(isStar(k)?' on':'')+'" data-star="'+esc(k)+'">'+(isStar(k)?'⭐ Saved':'☆ Save')+'</button>';}
function bindStar(){onAll("[data-star]",function(e){var k=e.getAttribute("data-star");S.wStar=S.wStar||{};if(S.wStar[k])delete S.wStar[k];else S.wStar[k]=today();save();e.classList.toggle("on",!!S.wStar[k]);e.textContent=S.wStar[k]?'⭐ Saved':'☆ Save';toast(S.wStar[k]?"Saved to your list":"Removed");});}
function draftKey(k,id){return k+":"+id;}
function getDraft(key){return S.wDraft&&S.wDraft[key];}
var WDT={};
function putDraft(key,text){clearTimeout(WDT[key]);WDT[key]=setTimeout(function(){S.wDraft=S.wDraft||{};if(String(text||"").trim().length<3){delete S.wDraft[key];}else S.wDraft[key]={t:String(text).slice(0,6000),d:today(),w:wordCount(text)};var ks=Object.keys(S.wDraft);if(ks.length>20){ks.sort(function(a,b){return (S.wDraft[a].d<S.wDraft[b].d)?-1:1;});delete S.wDraft[ks[0]];}save();},700);}
function dropDraft(key){if(S.wDraft&&S.wDraft[key]){delete S.wDraft[key];save();}}
function spDoneKey(k){return S.spDone&&S.spDone[k];}

/* ---------- Writing: full-screen exam editor (route wfocus) ---------- */
var WFZ={clock:null};
function wfStopClock(){if(WFZ.clock){clearInterval(WFZ.clock);WFZ.clock=null;}}
function wfCtx(){var k=route.k,id=route.id;
 if(k==="t1"){var it=wbItem(id);if(!it)return null;var st=WT1D[id]=WT1D[id]||{text:"",v1:null,showM:false};return {k:k,id:id,st:st,min:150,mins:20,title:"Task 1 · "+wt1Name(it.type),q:it.q,ins:"Summarise the information by selecting and reporting the main features, and make comparisons where relevant. Write at least 150 words.",vis:wt1Charts(it),type:it.type,back:{v:"wt1",id:id},dk:draftKey("t1",id)};}
 var i=+id,e=J(ES)&&J(ES)[i];if(!e)return null;var s2=ESD[i]=ESD[i]||{plan:{},text:"",v1:null,v2:null};return {k:k,id:i,st:s2,min:250,mins:40,title:"Task 2 · "+e.type,q:e.q,ins:"Write at least 250 words.",vis:"",type:e.type,back:{v:"essay",i:i},dk:draftKey("e",i)};}
var BLD_T1=[["Introduction","Paraphrase the question in one sentence."],["Overview","Two main features or trends. No numbers."],["Body 1","Details for one group, with figures and comparisons."],["Body 2","Details for the other group, with figures and comparisons."]];
var BLD_T2=[["Introduction","Paraphrase the question and give your position."],["Body 1","Main idea → explanation → example."],["Body 2","Main idea → explanation → example."],["Conclusion","Sum up and restate your position."]];
var PH_T1={chart:[["The chart illustrates ","The graph shows how ","The table compares ","between 2000 and 2020"],["Overall, it is clear that ","The most striking feature is that ",", while "],["rose sharply from … to …","fell slightly to ","remained stable at ","reached a peak of ","more than doubled","accounted for ","compared with ",", whereas "],["By contrast, ","Similarly, ","the lowest figure was ","a quarter of ","just over half of "]],
 map:[["The maps show how … changed between … and …"],["Overall, the area has become more ","The most noticeable change is "],["was replaced by ","has been converted into ","was demolished to make way for ","was constructed to the north of ","remains unchanged"],["In addition, ","Meanwhile, ","to the east of "]],
 process:[["The diagram illustrates how ","The diagram shows the stages in "],["Overall, there are … stages, beginning with … and ending with …"],["First, ","is collected and then ","After this, ","Once … has been …, it is "],["Next, ","Finally, ","is packaged and sent to "]]};
var PH_T2=[["It is often argued that ","I firmly believe that ","This essay will discuss both views before ","I partly agree with this view because "],["The main reason is that ","For example, ","As a result, ","This means that ","In my country, "],["On the other hand, ","Admittedly, ","However, ","A further point is that ","For instance, "],["In conclusion, ","Overall, I believe that ","To sum up, although … , I would argue that "]];
function wfPhrases(c,ix){if(c.k==="t2")return PH_T2[ix]||[];var g=c.type==="map"?"map":c.type==="process"?"process":"chart";return PH_T1[g][ix]||[];}
function vWFocus(){
 if(!ensureJSON([WB,ES],render))return;p2Init();var c=wfCtx();if(!c){go({v:"wbank"});return;}var st=c.st;
 if(!st.text){var dr=getDraft(c.dk);if(dr)st.text=dr.t;}
 st.mode=st.mode||"free";if(st.qOpen==null)st.qOpen=!st.text;
 var secs=c.k==="t1"?BLD_T1:BLD_T2;
 var h='<div class="wfbar"><button class="back" id="wfX" style="margin:0">‹ Exit</button><div class="grow"><span class="wfclock" id="wfClock">'+c.mins+':00</span><span class="wfwc" id="wfWc"></span></div><button class="btn small" id="wfDone" style="margin:0;width:auto;padding:8px 14px">'+(sample?'Submit':'Done')+'</button></div>';
 h+='<button class="btn ghost small" id="wfQ" style="margin-top:8px">'+(st.qOpen?'▲ Hide the question':'▼ Show the question')+'</button>';
 if(st.qOpen)h+='<div class="wfq"><div class="muted" style="font-size:12px">'+esc(c.title)+'</div><p style="margin:4px 0;font-weight:600">'+esc(c.q)+'</p><div class="muted" style="font-size:13px">'+esc(c.ins)+'</div>'+c.vis+'</div>';
 h+='<div class="wfseg"><button data-wfm="free" class="'+(st.mode==="free"?'on':'')+'">✍️ Free writing</button><button data-wfm="bld" class="'+(st.mode==="bld"?'on':'')+'">🧱 Paragraph builder</button></div>';
 if(st.mode==="free")h+='<textarea class="wfta" id="wfA" placeholder="Write here. Your draft is saved automatically.">'+esc(st.text)+'</textarea>';
 else{var parts=st.text?st.text.split(/\n\s*\n/):[];while(parts.length<secs.length)parts.push("");if(parts.length>secs.length)parts=parts.slice(0,secs.length-1).concat([parts.slice(secs.length-1).join("\n\n")]);
  h+=secs.map(function(s,ix){return '<div class="bldbox"><label>'+(ix+1)+'. '+esc(s[0])+' <span class="muted" style="font-weight:400">· '+esc(s[1])+'</span></label><textarea data-bld="'+ix+'" placeholder="'+esc(s[1])+'">'+esc(parts[ix])+'</textarea><div class="chips">'+wfPhrases(c,ix).map(function(p){return '<button class="chip" data-ph="'+esc(p)+'" data-bi="'+ix+'">+ '+esc(p.trim())+'</button>';}).join("")+'</div></div>';}).join("");}
 h+='<div class="muted" style="font-size:12px;margin-top:6px" id="wfSaved">Draft saves automatically on this device and in your account.</div>';
 app.innerHTML=h;window.scrollTo(0,0);
 var upd=function(){var n=wordCount(st.text),el=document.getElementById("wfWc");if(el){el.textContent=n+" / "+c.min+" words";el.className="wfwc "+(n>=c.min?"ok":"low");}putDraft(c.dk,st.text);};
 var ta=document.getElementById("wfA");if(ta){ta.oninput=function(){st.text=ta.value;upd();};}
 var boxes=document.querySelectorAll("[data-bld]"),last=0;
 var join=function(){var a=[].map.call(boxes,function(b){return b.value.trim();});while(a.length&&!a[a.length-1])a.pop();st.text=a.join("\n\n");upd();};
 boxes.forEach(function(b){b.oninput=join;b.onfocus=function(){last=+b.getAttribute("data-bld");};});
 onAll("[data-ph]",function(e){var ix=+e.getAttribute("data-bi"),b=boxes[ix],p=e.getAttribute("data-ph");if(!b)return;var s=b.selectionStart!=null&&document.activeElement===b?b.selectionStart:b.value.length;var pre=b.value.slice(0,s),sp=pre&&!/\s$/.test(pre)?" ":"";b.value=pre+sp+p+b.value.slice(s);b.focus();var np=(pre+sp+p).length;try{b.setSelectionRange(np,np);}catch(er){}join();});
 upd();
 if(!WFZ.end||WFZ.key!==c.dk){WFZ.key=c.dk;WFZ.end=null;}
 var ck=document.getElementById("wfClock");var tick=function(){if(!WFZ.end){ck.textContent=c.mins+":00 ▶";return;}var s=Math.round((WFZ.end-Date.now())/1000),neg=s<0,a=Math.abs(s);ck.textContent=(neg?"+":"")+Math.floor(a/60)+":"+("0"+a%60).slice(-2);ck.className="wfclock"+(neg?" late":"");};
 wfStopClock();tick();WFZ.clock=setInterval(function(){if(!document.getElementById("wfClock")){wfStopClock();return;}tick();},500);
 ck.style.cursor="pointer";ck.title="Start or restart the timer";ck.onclick=function(){WFZ.end=Date.now()+c.mins*60000;tick();toast(c.mins+" minutes. Go!");};
 if(!WFZ.end&&!st.text){WFZ.end=Date.now()+c.mins*60000;tick();}
 on("wfQ",function(){st.qOpen=!st.qOpen;render();});
 onAll("[data-wfm]",function(e){st.mode=e.getAttribute("data-wfm");render();});
 on("wfX",function(){go(c.back);});
 on("wfDone",function(){if(sample&&wordCount(st.text)<(c.k==="t1"?60:80)){toast("Write a little more first.");return;}var b=c.back;WFZ.end=null;go(b);if(sample)setTimeout(function(){var s=document.getElementById(c.k==="t1"?"wtSub":"esSub");if(s)s.click();},250);});
}
/* entry buttons + drafts on the Task 1 and essay pages */
function wfEntryBtn(k,id){return '<button class="btn" data-wfgo="'+k+':'+id+'">✍️ Write in exam mode (full screen, timer, builder)</button>';}
function wfBindEntry(){onAll("[data-wfgo]",function(e){var p=e.getAttribute("data-wfgo").split(":");go({v:"wfocus",k:p[0],id:p[1]});});}
var _vWT1_18=vWT1;vWT1=function(){var it=J(WB)&&wbItem(route.id),st=it&&(WT1D[it.id]=WT1D[it.id]||{text:"",v1:null,showM:false});
 if(st&&!st.text&&!st.v1){var dr=getDraft(draftKey("t1",it.id));if(dr)st.text=dr.t;}
 _vWT1_18();if(route.v!=="wt1"||!it)return;try{
 var dk=draftKey("t1",it.id);if(st.v1){clearTimeout(WDT[dk]);dropDraft(dk);}
 var ta=document.getElementById("wtA");if(ta){var d=document.createElement("div");d.innerHTML=wfEntryBtn("t1",it.id)+(getDraft(dk)?'<div class="muted" style="font-size:13px">📝 Draft restored from '+esc(getDraft(dk).d)+'.</div>':'');ta.parentNode.insertBefore(d,ta);var o=ta.oninput;ta.oninput=function(){o&&o.call(ta);putDraft(dk,ta.value);};}
 var h1=app.querySelector("h1");if(h1){var sb=document.createElement("div");sb.innerHTML=starBtn("t1:"+it.id);h1.parentNode.insertBefore(sb,h1.nextSibling);}
 if(st.v1)wCmpInsert(st.text,it.model,"Band 8 model",true);
 wfBindEntry();bindStar();}catch(e){}};
var _vEssay18=vEssay;vEssay=function(){var i=route.i,e=J(ES)&&J(ES)[i];if(e){var st=ESD[i]=ESD[i]||{plan:{},text:"",v1:null,v2:null};if(!st.text&&!st.v1){var dr=getDraft(draftKey("e",i));if(dr)st.text=dr.t;}}
 _vEssay18();if(route.v!=="essay"||!e)return;try{var st2=ESD[i],dk=draftKey("e",i);if(st2.v1&&!st2.rewriting){clearTimeout(WDT[dk]);dropDraft(dk);}
 var ta=document.getElementById("esA");if(ta){var d=document.createElement("div");d.innerHTML=wfEntryBtn("t2",i)+(getDraft(dk)?'<div class="muted" style="font-size:13px">📝 Draft restored from '+esc(getDraft(dk).d)+'.</div>':'');ta.parentNode.insertBefore(d,ta);var o=ta.oninput;ta.oninput=function(){o&&o.call(ta);putDraft(dk,ta.value);};}
 var h1=app.querySelector("h1");if(h1){var sb=document.createElement("div");sb.innerHTML=starBtn("e:"+i);h1.parentNode.insertBefore(sb,h1.nextSibling);}
 if(st2.v1){var L=J(WB)&&J(WB).lad["e"+i];var up=st2.v1.up&&st2.v1.up.text;if(L)wCmpInsert(st2.text,L.B8,"Band 8 model",false);else if(up)wCmpInsert(st2.text,up,"Your essay one band higher",false);}
 wfBindEntry();bindStar();}catch(er){}};

/* ---------- Writing: compare side by side ---------- */
function cmpParas(t,t1){return String(t||"").split(/\n\s*\n/).filter(function(p){return p.trim();}).map(function(p,i){var m=p.match(/^[\s\S]*?[.!?](\s|$)/),first=m?m[0]:p,rest=p.slice(first.length);var ov=t1&&i===1;return '<p style="margin:0 0 10px"'+(ov?' class="ovp"':'')+'>'+(ov?'<span class="ovtag">OVERVIEW</span><br>':'')+'<span class="tsent">'+esc(first)+'</span>'+esc(rest)+'</p>';}).join("");}
function wCmpHTML(mine,model,label,t1){return '<div class="card"><b>↔️ Compare side by side</b><div class="muted" style="font-size:13px">Highlighted: the first sentence of each paragraph'+(t1?' and the overview':'')+'. '+(window.innerWidth<760?'Swipe left to see the '+esc(label.toLowerCase())+'.':'')+'</div><div class="cmpw" style="margin-top:8px"><div><div class="ovtag">YOURS · '+wordCount(mine)+' words</div>'+cmpParas(mine,t1)+'</div><div><div class="ovtag">'+esc(label.toUpperCase())+' · '+wordCount(model)+' words</div>'+cmpParas(model,t1)+'</div></div></div>';}
function wCmpInsert(mine,model,label,t1){if(!mine||!model)return;var d=document.createElement("div");d.innerHTML=wCmpHTML(mine,model,label,t1);var ref=document.getElementById("wtAgain")||document.getElementById("esRe")||document.getElementById("esModel");if(ref)ref.parentNode.insertBefore(d.firstChild,ref);else app.appendChild(d.firstChild);}

/* ---------- Writing: feedback inside the text, coloured by criterion ---------- */
var CRIT={ta:["Task","#dc2626"],cc:["Coherence","#d97706"],lr:["Vocabulary","#7c3aed"],gra:["Grammar","#2563eb"]};
function fxCrit(f){if(f.crit&&CRIT[f.crit])return f.crit;var w=(String(f.why||"")+" "+String(f.right||"")).toLowerCase();
 if(/link|cohes|paragraph|connect|transition|order of ideas|referenc|repetit.*idea/.test(w))return "cc";
 if(/word choice|vocab|collocat|spelling|formal|informal|word form|more precise|natural word|wrong word|repetit/.test(w))return "lr";
 if(/overview|task|question|position|off-topic|relevant|data|figure|opinion|main feature|answer the/.test(w))return "ta";
 return "gra";}
wupMark=function(text,fixes){var segs=[{t:text,f:-1}];
 (fixes||[]).forEach(function(f,fi){var w=String(f.wrong||"").trim();if(w.length<2)return;
  for(var i=0;i<segs.length;i++){var s=segs[i];if(s.f>=0)continue;var j=s.t.indexOf(w);if(j<0)j=s.t.toLowerCase().indexOf(w.toLowerCase());if(j<0)continue;
   segs.splice(i,1,{t:s.t.slice(0,j),f:-1},{t:s.t.slice(j,j+w.length),f:fi},{t:s.t.slice(j+w.length),f:-1});break;}});
 return segs.map(function(s){if(s.f<0)return esc(s.t);var f=fixes[s.f],c=fxCrit(f);return '<mark class="wmk c-'+c+'" data-fxi="'+s.f+'" data-fxw="'+esc(f.wrong||"")+'" data-fxr="'+esc(f.right||"")+'" data-fxy="'+esc(f.why||"")+'" data-fxc="'+c+'">'+esc(s.t)+'<sup>'+(s.f+1)+'</sup></mark>';}).join("");};
function wmLegend(){return '<div class="wmleg">'+Object.keys(CRIT).map(function(k){return '<span><i style="background:'+CRIT[k][1]+'"></i>'+CRIT[k][0]+'</span>';}).join("")+'</div>';}
var _markHTML18=markHTML;markHTML=function(r,t2){var h=_markHTML18(r,t2);try{h=h.replace('Tap a highlight to see the fix.</div>','Tap a highlight to see the fix. Colours show the criterion.</div>'+wmLegend()).replace(/(<div class="wmtext">[\s\S]*?<\/div>)/,'$1<div class="wmpop" style="display:none"></div>');}catch(e){}return h;};
document.addEventListener("click",function(ev){var m=ev.target&&ev.target.closest&&ev.target.closest(".wmk[data-fxc]");if(!m)return;var card=m.closest(".card"),pop=card&&card.querySelector(".wmpop");if(!pop)return;var c=m.getAttribute("data-fxc");
 pop.style.display="block";pop.style.borderLeftColor=CRIT[c][1];pop.innerHTML='<div class="muted" style="font-size:12px;font-weight:700;color:'+CRIT[c][1]+'">'+(+m.getAttribute("data-fxi")+1)+' · '+CRIT[c][0].toUpperCase()+'</div><div><s>'+esc(m.getAttribute("data-fxw"))+'</s> → <b>'+esc(m.getAttribute("data-fxr"))+'</b></div>'+(m.getAttribute("data-fxy")?'<div class="muted" style="margin-top:2px">'+esc(m.getAttribute("data-fxy"))+'</div>':'');});

/* ---------- Writing hub: progress by criterion + history link ---------- */
function critChart(list){var W=340,H=150,L=28,R=330,T=10,B=128,n=list.length,X=function(i){return n>1?L+i*(R-L)/(n-1):(L+R)/2;},Y=function(v){return B-((v-4)/5)*(B-T);};
 var g='<svg viewBox="0 0 '+W+' '+H+'" width="100%" role="img" aria-label="Writing bands by criterion">';[4,5,6,7,8,9].forEach(function(v){g+='<line x1="'+L+'" x2="'+R+'" y1="'+Y(v)+'" y2="'+Y(v)+'" stroke="var(--line)"/><text x="'+(L-6)+'" y="'+(Y(v)+4)+'" font-size="10" text-anchor="end" fill="var(--muted)">'+v+'</text>';});
 Object.keys(CRIT).forEach(function(k){var pts=list.map(function(x,i){return X(i)+","+Y(Math.max(4,Math.min(9,+x[k]||4)));}).join(" ");g+='<polyline fill="none" stroke="'+CRIT[k][1]+'" stroke-width="2.2" points="'+pts+'"/>';list.forEach(function(x,i){g+='<circle cx="'+X(i)+'" cy="'+Y(Math.max(4,Math.min(9,+x[k]||4)))+'" r="3" fill="'+CRIT[k][1]+'"/>';});});
 return g+'</svg>';}
var _vWriting18=vWriting;vWriting=function(){_vWriting18();if(route.v!=="writing")return;try{var ref=document.getElementById("wEss");if(!ref)return;var l=(S.wCrit||[]).slice(-10),d=document.createElement("div");
 var h='<div class="card"><b>📈 Writing by criterion</b>';if(l.length){var last=l[l.length-1];h+='<div class="muted" style="font-size:13px">Your last '+l.length+' marked answers.</div>'+critChart(l)+'<div class="wmleg">'+Object.keys(CRIT).map(function(k){return '<span><i style="background:'+CRIT[k][1]+'"></i>'+(k==="ta"?"Task":CRIT[k][0])+' '+fb(last[k])+'</span>';}).join("")+'</div>';}else h+='<div class="muted" style="font-size:13px;margin-top:4px">Get a Task 1 or Task 2 answer marked and your four criterion bands appear here.</div>';
 h+='<button class="btn ghost small" id="wHist">🗂️ My answers and bands</button></div>';d.innerHTML=h;ref.parentNode.insertBefore(d,ref.nextSibling);on("wHist",function(){go({v:"hist",k:"W"});});}catch(e){}};

/* ---------- Speaking: exam room, model playback, transcript check ---------- */
var _vSMock18=vSMock;vSMock=function(){_vSMock18();if(route.v!=="smock"||!SM||SM.state!=="run")return;try{
 var it=SM.items[SM.i],card=app.querySelector(".card");if(!card)return;var p=card.querySelector("p");var rep=document.getElementById("smRep");
 var box=document.createElement("div");box.className="erm";box.innerHTML='<div class="eravt">🧑‍🏫</div><div class="muted" style="font-size:12px">Examiner · '+esc(it.part)+' · question '+(SM.i+1)+' of '+SM.items.length+'</div><p style="font-size:18px;font-weight:600;margin:8px 0">'+esc(it.q)+'</p>';
 if(rep)box.appendChild(rep);card.parentNode.replaceChild(box,card);
 var nx=document.getElementById("smNext");if(nx){nx.style.fontSize="17px";nx.style.padding="14px";}}catch(e){}};
var _smNext18=smNext;smNext=function(){_smNext18();if(SM)SM.t0=Date.now();};
var _smTalk18=smTalk;smTalk=function(it){_smTalk18(it);if(SM)SM.t0=Date.now();};
var _smSave18=smSave;smSave=function(){var t0=SM&&SM.t0,i=SM&&SM.i;return _smSave18().then(function(){if(SM&&SM.ans[i]&&t0)SM.ans[i].secs=Math.round((Date.now()-t0)/1000);});};
var FILL=["um","uh","er","erm","like","you know","i mean","actually","basically","kind of","sort of"];
function trxHTML(text){var t=String(text||""),fl=0,rp=0;
 var toks=t.split(/(\s+)/),out=[],prev="";
 for(var i=0;i<toks.length;i++){var w=toks[i];if(/^\s+$/.test(w)||!w){out.push(esc(w));continue;}var lw=w.toLowerCase().replace(/[^a-z']/g,"");
  var two=(lw+" "+String(toks[i+2]||"").toLowerCase().replace(/[^a-z']/g,""));
  if(FILL.indexOf(two)>=0&&/^(you|i|kind|sort)$/.test(lw)){out.push('<span class="fl">'+esc(w)+esc(toks[i+1]||"")+esc(toks[i+2]||"")+'</span>');i+=2;fl++;prev="";continue;}
  if(["um","uh","er","erm","like","actually","basically"].indexOf(lw)>=0){out.push('<span class="fl">'+esc(w)+'</span>');fl++;prev=lw;continue;}
  if(lw&&lw===prev){out.push('<span class="rp">'+esc(w)+'</span>');rp++;continue;}
  out.push(esc(w));prev=lw;}
 return {html:out.join(""),fl:fl,rp:rp,w:wordCount(t)};}
function trxCard(text,secs){var r=trxHTML(text);if(!r.w)return '';var wpm=secs&&secs>5?Math.round(r.w/(secs/60)):null;
 var pace=wpm==null?'':wpm<90?'slow: try to keep going without long pauses':wpm>180?'very fast: slow down a little so every word is clear':'a natural speed';
 return '<div class="card trx"><b>🔎 Your transcript</b><div class="stbar"><span class="tag">'+r.w+' words</span>'+(wpm!=null?'<span class="tag">'+wpm+' words per minute</span>':'')+'<span class="tag'+(r.fl>3?' bad':'')+'">'+r.fl+' fillers</span><span class="tag'+(r.rp>2?' bad':'')+'">'+r.rp+' repeats</span></div><div style="line-height:1.7">'+r.html+'</div><div class="muted" style="font-size:12px;margin-top:6px"><span class="fl">orange</span> = filler words (um, like, you know). <span class="rp">red</span> = a word said twice.'+(pace?' Pace: '+pace+'.':'')+'</div></div>';}
function spModelFor(q,part){var d=J(SPK);if(!d)return null;var i,j;
 if(part==="Part 2"){for(i=0;i<d.p2.length;i++)if(d.p2[i].t===q)return SP_MODEL["p2-"+i]&&SP_MODEL["p2-"+i].talk;return null;}
 if(part==="Part 1"){for(i=0;i<d.p1.length;i++)for(j=0;j<d.p1[i].qs.length;j++)if(q.indexOf(d.p1[i].qs[j])>=0){var m=SP_MODEL["p1-"+i];return m&&m.answers&&m.answers[j];}return null;}
 for(i=0;i<d.p2.length;i++)for(j=0;j<d.p2[i].p3.length;j++)if(q.indexOf(d.p2[i].p3[j])>=0){var m3=SP_MODEL["p2-"+i];return m3&&m3.p3&&m3.p3[j];}return null;}
var _vSMockReview18=vSMockReview;vSMockReview=function(){_vSMockReview18();try{spmLoad();document.querySelectorAll("textarea[data-ai]").forEach(function(ta){var i=+ta.getAttribute("data-ai"),a=SM.ans[i];if(!a)return;var m=spModelFor(a.q,a.part),d=document.createElement("div");
  d.innerHTML=(a.url?'<div class="muted" style="font-size:12px;margin-top:6px">▶ Play yourself above, then the model below, and compare.</div>':'')+(m?'<div style="margin-top:6px">'+sayBtn(m,"🔊 Band 8 model")+' <details style="display:inline-block"><summary class="muted" style="font-size:13px">Show model text</summary><div style="font-size:14px;margin-top:4px">'+esc(m)+'</div></details></div>':'')+trxCard(a.text,a.secs);
  ta.parentNode.appendChild(d);ta.addEventListener("change",function(){a.text=ta.value;});});bindSay();}catch(e){}};

/* ---------- Speaking practice pages: flip card, shadowing, transcript check, star, done ---------- */
var SP_PH={"Person":["The person I'd like to talk about is …","I've known them since …","What I admire most is …","They've had a big influence on me because …"],"Place":["The place I have in mind is …","It's located in …","What makes it special is …","I'd recommend it because …"],"Object":["I'm going to talk about …","I got it …","I use it mainly for …","Without it, my life would be …"],"Experience or event":["I'd like to describe a time when …","It happened about … ago","At first I felt …, but then …","Looking back, it taught me …"],"Media":["The … I'd like to talk about is …","It's about …","What struck me was …","It made me think about …"],"Activity, skill or goal":["Something I've always wanted to … is …","It involves …","I first got interested in it when …","It matters to me because …"]};
function spFirstSentence(t){var m=String(t||"").match(/^[\s\S]*?[.!?](\s|$)/);return m?m[0].trim():"";}
var SPT={};
var _bindVt18=bindVt;bindVt=function(){_bindVt18();document.querySelectorAll("textarea[data-vt]").forEach(function(t){var k=t.getAttribute("data-vt"),o=t.oninput;t.oninput=function(){var n=Date.now();SPT[k]=SPT[k]||{a:n};SPT[k].b=n;o&&o.call(t);};});};
function spCheckBtn(){return '<button class="btn ghost" id="spTrx">🔎 Check fillers, repeats and speed</button><div id="spTrxOut"></div>';}
function spBindCheck(prefix){on("spTrx",function(){var o=document.getElementById("spTrxOut"),h="";Object.keys(SPA).filter(function(k){return k.indexOf(prefix)===0&&wordCount(SPA[k])>=3;}).forEach(function(k){var t=SPT[k],secs=t&&t.b>t.a?(t.b-t.a)/1000+2:null;h+=trxCard(SPA[k],secs);});o.innerHTML=h||'<div class="note">Speak or type an answer first.</div>';});}
function spMarkDone(k){S.spDone=S.spDone||{};S.spDone[k]=today();}
var _vSP1_18=vSP1;vSP1=function(){_vSP1_18();if(route.v!=="sp1")return;try{var i=route.i,h1=app.querySelector("h1");if(h1){var sb=document.createElement("div");sb.innerHTML=starBtn("s1:"+i)+(spDoneKey("p1-"+i)?' <span class="tag ok">✓ Practised '+esc(S.spDone["p1-"+i])+'</span>':'');h1.parentNode.insertBefore(sb,h1.nextSibling);}
 var fb0=document.getElementById("spFb");if(fb0){var d=document.createElement("div");d.innerHTML=spCheckBtn()+'<button class="btn ghost" id="spSh">🗣️ Shadow the Band 8 answers, sentence by sentence</button>';fb0.parentNode.insertBefore(d,fb0);}
 spBindCheck("p1-"+i+"-");on("spSh",function(){go({v:"shadow",key:"p1-"+i});});bindStar();
 var dn=document.getElementById("spDone");if(dn){var od=dn.onclick;dn.onclick=function(){spMarkDone("p1-"+i);od&&od();};}}catch(e){}};
var _vSP2_18=vSP2;vSP2=function(){_vSP2_18();if(route.v!=="sp2")return;try{var i=route.i,c=J(SPK).p2[i],cue=app.querySelector(".card.cue"),b=J(SB),cat=b&&b.cats[i];
 if(cue){var m=SP_MODEL["p2-"+i],ph=SP_PH[cat]||SP_PH["Experience or event"];var back='<div class="card"><b>💡 Plan · '+esc(cat||"Part 2")+'</b><ol style="margin:6px 0;padding-left:20px">'+c.say.map(function(s){return '<li>'+esc(s.charAt(0).toUpperCase()+s.slice(1))+': one detail + one example</li>';}).join("")+'<li>'+esc(c.explain.replace(/^and /,"").replace(/^./,function(x){return x.toUpperCase();}))+' (your longest part)</li></ol><b>Useful frames</b><ul style="margin:4px 0;padding-left:20px">'+ph.map(function(x){return '<li>'+esc(x)+'</li>';}).join("")+'</ul>'+(m&&m.talk?'<div class="muted" style="font-size:13px"><b>A Band 8 opening:</b> '+esc(spFirstSentence(m.talk))+'</div>':'')+'<div class="fhint">↺ Tap to see the card again</div></div>';
  var f=document.createElement("div");f.className="flip";f.innerHTML='<div class="fin"><div class="ff">'+cue.outerHTML+'</div><div class="fb">'+back+'</div></div>';cue.parentNode.replaceChild(f,cue);
  var ff=f.querySelector(".ff .card");if(ff){var hn=document.createElement("div");hn.className="fhint";hn.textContent="↻ Tap the card for a plan and useful phrases";ff.appendChild(hn);}
  f.onclick=function(){f.classList.toggle("on");};}
 var h1=app.querySelector("h1");if(h1){var sb=document.createElement("div");sb.innerHTML=starBtn("s2:"+i)+(spDoneKey("p2-"+i)?' <span class="tag ok">✓ Practised '+esc(S.spDone["p2-"+i])+'</span>':'');h1.parentNode.insertBefore(sb,h1.nextSibling);}
 var fb0=document.getElementById("spFb");if(fb0){var d=document.createElement("div");d.innerHTML=spCheckBtn()+'<button class="btn ghost" id="spSh">🗣️ Shadow the Band 8 talk, sentence by sentence</button>';fb0.parentNode.insertBefore(d,fb0);}
 spBindCheck("p2-"+i+"-");on("spSh",function(){go({v:"shadow",key:"p2-"+i});});bindStar();
 var dn=document.getElementById("spDone");if(dn){var od=dn.onclick;dn.onclick=function(){spMarkDone("p2-"+i);od&&od();};}}catch(e){}};

/* ---------- Shadowing (route shadow) ---------- */
var SHD={};
function shSentences(key){var m=SP_MODEL[key];if(!m)return [];var t=key.indexOf("p1-")===0?(m.answers||[]).join(" "):(m.talk||"");return (t.match(/[^.!?]+[.!?]+/g)||[t]).map(function(s){return s.trim();}).filter(Boolean);}
function vShadow(){if(!ensureJSON([SPK],render))return;if(!SPM_OK){app.innerHTML=loading("Loading…");spmLoad().then(function(){if(!quiz)render();});return;}
 var key=route.key,ss=shSentences(key),st=SHD[key]=SHD[key]||{i:0,slow:false,said:{}};var d=J(SPK),p1=key.indexOf("p1-")===0,n=+key.split("-")[1],title=p1?d.p1[n].topic:d.p2[n].t;
 var back=p1?{v:"sp1",i:n}:{v:"sp2",i:n};
 if(!ss.length){app.innerHTML=backBtn("Back")+'<div class="note">No model answer for this one yet.</div>';on("back",function(){go(back);});return;}
 if(st.i>=ss.length)st.i=ss.length-1;var s=ss[st.i];
 var h=backBtn("Back")+'<div class="muted">Shadowing · '+esc(p1?"Part 1":"Part 2")+'</div><h1>🗣️ '+esc(title)+'</h1><div class="muted">Listen to one sentence, then say it out loud straight away, copying the rhythm, stress and linking. Do each sentence 2–3 times.</div>';
 h+='<div class="progress" style="margin-top:10px"><div style="width:'+Math.round((st.i+1)/ss.length*100)+'%"></div></div><div class="muted" style="text-align:center;font-size:13px">Sentence '+(st.i+1)+' of '+ss.length+'</div>';
 h+='<div class="card"><div class="shs">'+esc(s)+'</div><div class="row" style="justify-content:center"><button class="btn" id="shPlay" style="width:auto">▶ Play</button><button class="pill'+(st.slow?' on':'')+'" id="shSlow">🐢 Slow</button>'+(SRC?'<button class="btn sec" id="shSay" style="width:auto">🎙 Say it</button>':'')+'</div><div id="shRes" class="muted" style="text-align:center;margin-top:6px">'+(st.said[st.i]!=null?'Last try: '+st.said[st.i]+'% of words matched':'')+'</div></div>';
 h+='<div class="row">'+(st.i>0?'<button class="btn sec" id="shPrev">‹ Previous</button>':'')+(st.i<ss.length-1?'<button class="btn" id="shNext">Next ›</button>':'<button class="btn" id="shDone">Finish ✓</button>')+'</div>';
 app.innerHTML=h;on("back",function(){stopSpeak();go(back);});
 on("shPlay",function(){speak(s,st.slow?0.7:0.95);});on("shSlow",function(){st.slow=!st.slow;render();});
 on("shPrev",function(){st.i--;render();setTimeout(function(){speak(ss[st.i],st.slow?0.7:0.95);},200);});on("shNext",function(){st.i++;render();setTimeout(function(){speak(ss[st.i],st.slow?0.7:0.95);},200);});
 on("shDone",function(){addXP(10);logAct("Speaking","Shadowing: "+title,null,null);save();toast("+10 XP");st.i=0;go(back);});
 on("shSay",function(){var o=srStart(),r=document.getElementById("shRes");if(!o){r.textContent="The microphone is not available here. Just say it out loud.";return;}r.textContent="Listening… say the sentence now.";
  setTimeout(function(){o.stop();setTimeout(function(){var want=s.toLowerCase().replace(/[^a-z' ]/g,"").split(/\s+/).filter(Boolean),got=o.txt.toLowerCase().replace(/[^a-z' ]/g,"").split(/\s+/).filter(Boolean),hit=0;want.forEach(function(w){var k=got.indexOf(w);if(k>=0){hit++;got.splice(k,1);}});var pc=want.length?Math.round(hit/want.length*100):0;st.said[st.i]=pc;r.textContent=o.txt.trim()?pc+"% of words matched"+(pc>=80?" 👏":". Listen again and repeat."):"I didn't catch anything. Try again a bit louder.";},600);},Math.max(3500,s.split(/\s+/).length*450));});
 if(!st.auto){st.auto=1;setTimeout(function(){if(route.v==="shadow")speak(s,st.slow?0.7:0.95);},300);}
}

/* ---------- History (route hist) ---------- */
function vHist(){if(!ensureJSON([WB,ES,SPK],render))return;p2Init();var k=route.k||"W",ty=route.ty||"all";
 var h=v14Back()+'<h1>🗂️ My answers</h1><div class="muted">Everything you have written or said, with your bands. Tap Retry to try a question again.</div>';
 h+='<div class="wfseg">'+[["W","✍️ Writing"],["S","🗣️ Speaking"]].map(function(x){return '<button data-hk="'+x[0]+'" class="'+(x[0]===k?'on':'')+'">'+x[1]+'</button>';}).join("")+'</div>';
 var rows=[];
 if(k==="W"){var d=J(WB),es=J(ES);Object.keys(S.wt1||{}).forEach(function(id){var it=wbItem(id);if(!it)return;(S.wt1[id]||[]).forEach(function(x){rows.push({ty:"Task 1 · "+wt1Name(it.type),q:it.q,date:x.date,band:x.band,words:x.words,go:{v:"wt1",id:id}});});});
  Object.keys(S.essays||{}).forEach(function(i){var e=es[+i];if(!e)return;(S.essays[i]||[]).forEach(function(x){rows.push({ty:"Task 2 · "+e.type,q:e.q,date:x.date,band:x.band,words:x.words,go:{v:"essay",i:+i}});});});
  Object.keys(S.wDraft||{}).forEach(function(dk){var p=dk.split(":"),dr=S.wDraft[dk];if(p[0]==="t1"){var it=wbItem(p[1]);if(it)rows.push({ty:"Task 1 · "+wt1Name(it.type),q:it.q,date:dr.d,draft:1,words:dr.w,go:{v:"wfocus",k:"t1",id:p[1]}});}else{var e=es[+p[1]];if(e)rows.push({ty:"Task 2 · "+e.type,q:e.q,date:dr.d,draft:1,words:dr.w,go:{v:"wfocus",k:"t2",id:p[1]}});}});}
 else{var sp=J(SPK);(S.spMocks||[]).forEach(function(m){rows.push({ty:m.live?"Live examiner":"Mock interview",q:"Speaking test, Parts 1–3",date:m.date,band:m.band,go:{v:"smock"}});});
  Object.keys(S.spDone||{}).forEach(function(kk){var p=kk.split("-"),n=+p[1];if(p[0]==="p1"&&sp.p1[n])rows.push({ty:"Part 1",q:sp.p1[n].topic,date:S.spDone[kk],go:{v:"sp1",i:n}});if(p[0]==="p2"&&sp.p2[n])rows.push({ty:"Part 2 and 3",q:sp.p2[n].t,date:S.spDone[kk],go:{v:"sp2",i:n}});});}
 var tys=[];rows.forEach(function(r){if(tys.indexOf(r.ty)<0)tys.push(r.ty);});tys.sort();if(ty!=="all"&&tys.indexOf(ty)<0)ty="all";
 if(tys.length>1)h+='<div class="pills">'+["all"].concat(tys).map(function(t){return '<button class="pill'+(t===ty?' on':'')+'" data-hty="'+esc(t)+'">'+(t==="all"?"All":esc(t))+'</button>';}).join("")+'</div>';
 rows=rows.filter(function(r){return ty==="all"||r.ty===ty;}).sort(function(a,b){return a.date<b.date?1:a.date>b.date?-1:0;});
 if(!rows.length)h+='<div class="note">Nothing here yet. Answers you get marked, drafts and practised topics appear here.</div>';
 else h+='<div class="card"><ul class="list">'+rows.map(function(r,ix){return '<li><div class="between"><span class="tag">'+esc(r.ty)+'</span>'+(r.draft?'<span class="tag warn">Draft</span>':r.band!=null&&r.band!==""?'<span class="tag ok">'+fb(r.band)+'</span>':'<span class="tag ok">✓</span>')+'</div><div style="margin-top:4px">'+esc(r.q)+'</div><div class="between" style="margin-top:4px"><span class="muted" style="font-size:12px">'+esc(r.date||"")+(r.words?' · '+r.words+' words':'')+'</span><button class="btn ghost small" data-hgo="'+ix+'" style="width:auto;margin:0">'+(r.draft?'Continue ›':'Retry ›')+'</button></div></li>';}).join("")+'</ul></div>';
 app.innerHTML=h;v14BindBack();onAll("[data-hk]",function(e){go({v:"hist",k:e.getAttribute("data-hk")});});onAll("[data-hty]",function(e){go({v:"hist",k:k,ty:e.getAttribute("data-hty")});});
 onAll("[data-hgo]",function(e){var r=rows[+e.getAttribute("data-hgo")];if(r.go.v==="smock"){SM=null;}go(r.go);});}

/* ---------- Question banks: clear layout with status filters ---------- */
var BK_FILT=[["all","All"],["todo","Not done"],["done","Done"],["star","⭐ Saved"]];
function bkFilterRow(f){return '<div class="pills" style="padding-top:0">'+BK_FILT.map(function(x){return '<button class="pill'+(x[0]===f?' on':'')+'" data-bf="'+x[0]+'" style="font-size:13px;padding:5px 10px">'+x[1]+'</button>';}).join("")+'</div>';}
function bkStatus(done,band,draft,star){return (star?'<span class="tag" title="Saved">⭐</span> ':'')+(draft?'<span class="tag warn">Draft</span> ':'')+(done?'<span class="tag ok">'+(band!=null&&band!==""?fb(band):'✓')+'</span>':'');}
function vWBank(){
 if(!ensureJSON([WB,ES],render))return;p2Init();S.wt1=S.wt1||{};
 var d=J(WB),es=J(ES),tab=route.tab==="t2"?"t2":"t1",ty=route.ty||"all",f=route.f||"all";
 var h=backBtn("Writing")+'<h1>📚 Writing question bank</h1>';
 h+='<div class="card tap entry" id="wbLad" role="button" tabindex="0"><span class="big">🪜</span><div><b>Band 6 → 9 examples</b><div class="muted" style="font-size:13px">The same question answered at Band 6, 7, 8 and 9, for every question type. Start here.</div></div></div>';
 h+='<div class="wfseg">'+[["t1","Task 1 · "+d.t1.length],["t2","Task 2 · "+es.length]].map(function(x){return '<button data-wtab="'+x[0]+'" class="'+(x[0]===tab?'on':'')+'">'+x[1]+'</button>';}).join("")+'</div>';
 var items,doneN=0;
 if(tab==="t1"){items=d.t1.map(function(i){var hs=S.wt1[i.id],dk=draftKey("t1",i.id);return {k:"t1:"+i.id,type:i.type,tl:wt1Name(i.type),q:i.q,done:!!(hs&&hs.length),band:hs&&hs.length?hs[hs.length-1].band:null,draft:!!getDraft(dk),go:{v:"wt1",id:i.id}};});
  var tps=[["all","All types"]].concat(WT1_TYPES);if(ty!=="all"&&!WT1_TYPES.some(function(x){return x[0]===ty;}))ty="all";
  h+='<div class="pills">'+tps.map(function(x){var n=x[0]==="all"?items.length:items.filter(function(i){return i.type===x[0];}).length;return '<button class="pill'+(x[0]===ty?' on':'')+'" data-wty="'+x[0]+'">'+esc(x[1])+' <span style="opacity:.7">'+n+'</span></button>';}).join("")+'</div>';
  if(ty!=="all")h+='<div class="card"><b>💡 How to write a '+esc(wt1Name(ty).toLowerCase())+' report</b><div class="muted" style="margin-top:4px">'+esc(WT1_TIPS[ty]||"")+'</div><button class="btn ghost small" data-wlad="t1-'+ty+'-1">🪜 See a '+esc(wt1Name(ty).toLowerCase())+' at Band 6, 7, 8 and 9 ›</button></div>';}
 else{items=es.map(function(e,i){var hs=S.essays[i];return {k:"e:"+i,type:e.type,tl:e.topic,q:e.q,done:!!(hs&&hs.length),band:hs&&hs.length?hs[hs.length-1].band:null,draft:!!getDraft(draftKey("e",i)),go:{v:"essay",i:i}};});
  if(ty!=="all"&&WT2_TYPES.indexOf(ty)<0)ty="all";
  h+='<div class="pills">'+["all"].concat(WT2_TYPES).map(function(t){var n=t==="all"?items.length:items.filter(function(i){return i.type===t;}).length;return '<button class="pill'+(t===ty?' on':'')+'" data-wty="'+esc(t)+'">'+(t==="all"?"All types":esc(t))+' <span style="opacity:.7">'+n+'</span></button>';}).join("")+'</div>';
  if(ty!=="all")h+='<div class="card"><b>💡 How to answer '+esc(ty)+' questions</b><div class="muted" style="margin-top:4px">'+esc(WT2_TIPS[ty]||"")+'</div>'+(WLAD_T2[ty]!=null?'<button class="btn ghost small" data-wlad="e'+WLAD_T2[ty]+'">🪜 See this type at Band 6, 7, 8 and 9 ›</button>':'')+'</div>';}
 var inType=items.filter(function(i){return ty==="all"||i.type===ty;});doneN=inType.filter(function(i){return i.done;}).length;
 h+='<div class="between" style="margin-top:4px"><span class="muted" style="font-size:13px">'+doneN+' of '+inType.length+' done</span></div>'+bkFilterRow(f);
 var shown=inType.filter(function(i){return f==="all"||(f==="done"&&i.done)||(f==="todo"&&!i.done)||(f==="star"&&isStar(i.k));});
 h+=shown.length?'<div class="card"><ul class="list">'+shown.map(function(i,ix){return '<li class="tap" data-bgo="'+ix+'"><div class="between"><span class="tag">'+esc(i.tl)+'</span><span>'+bkStatus(i.done,i.band,i.draft,isStar(i.k))+'</span></div><div style="margin-top:4px">'+esc(i.q)+'</div></li>';}).join("")+'</ul></div>':'<div class="note">Nothing here with this filter.</div>';
 h+='<div class="muted" style="font-size:12px">Original practice questions in the same style and format as the real test.</div>';
 app.innerHTML=h;on("back",function(){go({v:"writing"});});on("wbLad",function(){go({v:"wbank_lad"});});
 onAll("[data-wtab]",function(e){go({v:"wbank",tab:e.getAttribute("data-wtab")});});
 onAll("[data-wty]",function(e){go({v:"wbank",tab:tab,ty:e.getAttribute("data-wty"),f:f});});
 onAll("[data-bf]",function(e){go({v:"wbank",tab:tab,ty:ty,f:e.getAttribute("data-bf")});});
 onAll("[data-bgo]",function(e){go(shown[+e.getAttribute("data-bgo")].go);});
 onAll("[data-wlad]",function(e){go({v:"wlad",id:e.getAttribute("data-wlad"),b:6});});
}
function vWBankLad(){if(!ensureJSON([WB,ES],render))return;var es=J(ES);
 var h=backBtn("Question bank")+'<h1>🪜 Band 6 → 9 examples</h1><div class="muted">Pick a question type. You will see one question answered four times. Read Band 6 first and move up: each step shows what the examiner rewards.</div>';
 h+='<h2>Task 1 · describe a visual</h2><div class="card"><ul class="list">'+WT1_TYPES.map(function(t){var it=wbItem("t1-"+t[0]+"-1");return '<li class="tap" data-wlad="t1-'+t[0]+'-1"><div class="between"><b>'+esc(t[1])+'</b><span class="muted">›</span></div><div class="muted" style="font-size:13px;margin-top:2px">'+esc(it?it.q:"")+'</div></li>';}).join("")+'</ul></div>';
 h+='<h2>Task 2 · essay</h2><div class="card"><ul class="list">'+WT2_TYPES.map(function(t){var e=es[WLAD_T2[t]];return '<li class="tap" data-wlad="e'+WLAD_T2[t]+'"><div class="between"><b>'+esc(t)+'</b><span class="muted">›</span></div><div class="muted" style="font-size:13px;margin-top:2px">'+esc(e?e.q:"")+'</div></li>';}).join("")+'</ul></div>';
 app.innerHTML=h;on("back",function(){go({v:"wbank"});});onAll("[data-wlad]",function(e){go({v:"wlad",id:e.getAttribute("data-wlad"),b:6});});}
/* ladder pages: sticky band selector, clear back targets */
var _vWLad18=vWLad;vWLad=function(){_vWLad18();if(route.v!=="wlad")return;try{var p=app.querySelector(".pills");if(p){p.classList.add("ladsticky");var hint=document.createElement("div");hint.className="muted";hint.style.fontSize="12px";hint.textContent="Read the answer, then the examiner's note below it. Move up one band at a time.";p.parentNode.insertBefore(hint,p.nextSibling);}on("back",function(){go({v:"wbank_lad"});});}catch(e){}};
var _vSLad18=vSLad;vSLad=function(){_vSLad18();if(route.v!=="slad")return;try{var p=app.querySelector(".pills");if(p)p.classList.add("ladsticky");var o=J(SB).lad[route.id];var tr=document.getElementById("slTry");if(tr&&o&&o.part!=="Part 3"){var b=document.createElement("button");b.className="btn ghost";b.textContent="🗣️ Shadow the Band 8 answer";b.onclick=function(){go({v:"shadow",key:o.part==="Part 1"?route.id:"p2-"+o.card});};tr.parentNode.insertBefore(b,tr.nextSibling);}}catch(e){}};
/* Speaking bank: status filters and markers */
var _vSBank18=vSBank;vSBank=function(){var tab=route.tab||"p1";_vSBank18();if(route.v!=="sbank")return;try{
 var f=route.f||"all",lis=app.querySelectorAll("li[data-i]");if(tab!=="p1"&&tab!=="p2")return;
 var keyOf=function(i){return (tab==="p1"?"p1-":"p2-")+i;},sk=function(i){return (tab==="p1"?"s1:":"s2:")+i;};
 var done=0,list=app.querySelector("ul.list");lis.forEach(function(li){var i=+li.getAttribute("data-i"),dn=!!spDoneKey(keyOf(i)),st=isStar(sk(i));if(dn)done++;
  var right=li.querySelector(".between")||li;var s=document.createElement("span");s.innerHTML=bkStatus(dn,null,false,st);if(right.lastElementChild)right.lastElementChild.insertAdjacentElement("beforebegin",s);else right.appendChild(s);
  var show=f==="all"||(f==="done"&&dn)||(f==="todo"&&!dn)||(f==="star"&&st);if(!show)li.style.display="none";});
 if(list){var c=list.closest(".card"),bar=document.createElement("div");bar.innerHTML='<div class="muted" style="font-size:13px">'+done+' of '+lis.length+' practised</div>'+bkFilterRow(f);c.parentNode.insertBefore(bar,c);
  onAll("[data-bf]",function(e){go({v:"sbank",tab:tab,ty:route.ty,f:e.getAttribute("data-bf")});});}
 var pills=app.querySelector(".pills");if(pills&&!document.getElementById("sbHist")){var b=document.createElement("button");b.className="btn ghost small";b.id="sbHist";b.textContent="🗂️ My answers and bands";b.onclick=function(){go({v:"hist",k:"S"});};pills.parentNode.insertBefore(b,pills.nextSibling);}
}catch(e){}};
V14T.splice(6,0,["hist","🗂️","My answers","Every answer, band and draft"]);
SRCH_PAGES.push(["My answers","hist"],["Band 6–9 examples (Writing)","wbank_lad"]);
try{window.__ieltsTest.x18={go:function(r){go(r);},S:function(){return S;}};}catch(e){}
