/* ===== v26: Exam chrome styled like the real IELTS Computer-Based test ===== */
/* Builds on the v22 computer-test mode. Does NOT add routes or rewrite v22 logic:
   it only (a) restyles the exam header, timer and question palette to match the real
   IELTS CBT look, (b) rewords the timer as "N minutes left", and (c) adds Back/Next
   question arrows to the palette. All via CSS + thin wrappers, theme-adaptive. */
(function(){var st=document.createElement("style");st.textContent=[
/* ---- top bar: full-width header band with a boxed timer (IELTS CBT) ---- */
'body.cdx .exbar{background:var(--card);border-bottom:1px solid var(--line);margin:0 -16px 10px;padding:9px 16px;box-shadow:0 1px 4px rgba(0,0,0,.05)}',
'@media (min-width:768px){body.cdx .exbar{margin-left:-32px;margin-right:-32px;padding-left:32px;padding-right:32px}}',
'body.cdx .exbar .exttl{font-weight:700}',
'body.cdx .exclock{border:1.5px solid var(--line);border-radius:7px;padding:4px 10px;background:var(--bg);font-size:15px;white-space:nowrap}',
'body.cdx .exclock.low{border-color:var(--bad);color:var(--bad)}',
/* parts/passages picker reads as section tabs */
'body.cdx .pills .pill[data-part]{border-radius:6px}',
/* ---- bottom palette: white bar, square numbers, underline = answered, dark fill = current ---- */
'body.cdx #cdNav{background:var(--card);border-top:1px solid var(--line);box-shadow:0 -1px 8px rgba(0,0,0,.08)}',
'body.cdx #cdNav .cdq{min-width:28px;height:28px;border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:3px;font-weight:600}',
'body.cdx #cdNav .cdq.ans{background:var(--card);border-color:var(--line);color:var(--text);font-weight:700;text-decoration:underline;text-underline-offset:2px}',
'body.cdx #cdNav .cdq.cur{background:var(--text);border-color:var(--text);color:var(--bg);outline:none}',
'body.cdx #cdNav .cdq.cur.ans{color:var(--bg)}',
'body.cdx #cdNav .cdq.flag::after{background:#e8a200;border-color:var(--card)}',
'body.cdx #cdNav .cdpl{color:var(--muted);text-transform:uppercase;letter-spacing:.03em;font-size:10px}',
'body.cdx #cdNav #cdFlag{border-radius:6px}',
/* back / next question arrows */
'body.cdx #cdNav .cdarrow{flex:0 0 auto;min-width:36px;height:30px;border:1px solid var(--line);background:var(--card);color:var(--text);border-radius:6px;font:700 15px system-ui;cursor:pointer;padding:0}',
'body.cdx #cdNav .cdarrow:active{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}',
'body.cdx #cdNav .cdarrow:disabled{opacity:.35;cursor:not-allowed}'
].join("\n");document.head.appendChild(st);})();

/* ---- timer wording: "N minutes left" like the real test ---- */
if(typeof exClock==="function"){
 exClock=function(){var el=document.getElementById("exClock");if(!el||!EX||!EX.end||EX.done)return;
  var s=Math.max(0,Math.round((EX.end-Date.now())/1000));
  if(s>60)el.textContent="\u23f1 "+Math.ceil(s/60)+" minutes left";
  else el.textContent="\u23f1 "+Math.floor(s/60)+":"+("0"+s%60).slice(-2)+" left";
  el.classList.toggle("low",s<300);
  if(s<=0){stopTimer();toast("Time is up.");finishExam();}
 };
}

/* ---- Back / Next question arrows in the palette ---- */
if(typeof cdNavHTML==="function"){
 var _cdNavHTML26=cdNavHTML;
 cdNavHTML=function(){
  var html=_cdNavHTML26();
  var arrows='<button class="cdarrow" id="cdPrevQ" aria-label="Previous question">\u25c0</button><button class="cdarrow" id="cdNextQ" aria-label="Next question">\u25b6</button>';
  return html.replace(/<\/div>\s*$/,arrows+"</div>");
 };
}
function cdMoveQ(dir){
 if(!EX||EX.done||typeof cdQList!=="function")return;
 var L=cdQList();if(!L.length)return;
 var idx=-1;for(var i=0;i<L.length;i++){if(L[i].n===EX.qcur){idx=i;break;}}
 if(idx<0)idx=dir>0?-1:L.length;
 var ni=idx+dir;
 while(ni>=0&&ni<L.length&&typeof cdLocked==="function"&&cdLocked(L[ni].pi))ni+=dir;
 if(ni<0||ni>=L.length)return;
 var x=L[ni];EX.qcur=x.n;
 if(x.pi!==EX.cur){stopSpeak();EX.cur=x.pi;renderExamKeep();setTimeout(function(){cdGoQ(x.n);},60);}
 else{cdGoQ(x.n);cdNavUpdate();}
}
if(typeof cdNavBind==="function"){
 var _cdNavBind26=cdNavBind;
 cdNavBind=function(nav){
  _cdNavBind26(nav);
  var p=nav.querySelector("#cdPrevQ"),n=nav.querySelector("#cdNextQ");
  if(p)p.onclick=function(){cdMoveQ(-1);};
  if(n)n.onclick=function(){cdMoveQ(1);};
 };
}

try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x26=function(){
 return {move:typeof cdMoveQ==="function",
  navHasArrows:typeof cdNavHTML==="function"&&/cdPrevQ/.test(cdNavHTML.toString())};
};}catch(e){}
