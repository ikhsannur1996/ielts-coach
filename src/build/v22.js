/* ================= v22: like the real test ================= */
/* A computer-test screen (navigator, flags, highlight + notes, settings, full screen),
   real timing rules, strict marking notes, Computer/Paper format, exam-day flow, result summary. */
(function(){var st=document.createElement("style");st.textContent=[
'body.cdx nav#nav{display:none!important}body.cdx #app{padding-bottom:84px}',
'@media (min-width:768px){body.cdx .wrap{margin-left:auto!important;margin-right:auto!important}}',
'#cdNav{position:fixed;left:0;right:0;bottom:0;z-index:30;background:var(--card);border-top:1px solid var(--line);display:flex;align-items:center;gap:8px;padding:6px 10px calc(6px + env(safe-area-inset-bottom));box-shadow:0 -2px 10px rgba(0,0,0,.06)}',
'#cdNav .cdnq{flex:1;min-width:0;display:flex;gap:4px;overflow-x:auto;align-items:center;scrollbar-width:thin;padding:2px 0}',
'#cdNav .cdnr{display:flex;gap:6px;align-items:center;flex:0 0 auto}',
'.cdpl{font-size:11px;font-weight:700;color:var(--muted);padding:0 4px 0 8px;white-space:nowrap}.cdpl:first-child{padding-left:0}',
'.cdq{flex:0 0 auto;min-width:30px;height:30px;border-radius:6px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:600 12px system-ui;position:relative;cursor:pointer;padding:0 4px}',
'.cdq.ans{background:var(--accent-soft);border-color:var(--accent);color:var(--accent)}',
'.cdq.cur{outline:2px solid var(--accent);outline-offset:1px}.cdq.other{opacity:.75}.cdq:disabled{opacity:.35;cursor:not-allowed}',
'.cdq.flag::after{content:"";position:absolute;top:-3px;right:-3px;width:9px;height:9px;border-radius:50%;background:var(--warn);border:1px solid var(--card)}',
'.qn.cdfl{background:var(--warn)!important;color:#fff!important}',
'.cdaa{margin-left:auto;font-weight:700}.exbar .cdaa+.exclock,.exbar .cdaa+.tag{margin-left:6px}',
'.cdopt{position:fixed;right:12px;top:58px;z-index:40;width:min(340px,calc(100vw - 24px));box-shadow:0 6px 24px rgba(0,0,0,.18)}',
'.cdopt .pills{margin:4px 0 10px}.cdchk{display:flex;gap:8px;align-items:center;font-size:14px;margin:6px 0}',
'body.cdfs1 .rpass,body.cdfs1 .qg,body.cdfs1 .cdw textarea,body.cdfs1 .erm{font-size:1.14em}',
'body.cdfs2 .rpass,body.cdfs2 .qg,body.cdfs2 .cdw textarea,body.cdfs2 .erm{font-size:1.3em}',
'body.cdct-bw{--bg:#fff;--card:#fff;--text:#000;--muted:#333;--line:#999;--accent-soft:#eee}',
'body.cdct-wb{--bg:#000;--card:#000;--text:#fff;--muted:#ddd;--line:#666;--accent:#7fd8ea;--accent-soft:#1a1a1a}',
'body.cdct-yb{--bg:#000;--card:#000;--text:#ffeb3b;--muted:#e6d64a;--line:#776d1a;--accent:#ffeb3b;--accent-soft:#2a2600}',
'body.cdct-wb input,body.cdct-wb select,body.cdct-wb textarea,body.cdct-yb input,body.cdct-yb select,body.cdct-yb textarea{background:#111;color:inherit;border-color:var(--line)}',
'body.cdx:not(.cdpace) #ptBar{display:none}',
'.cdtabs{display:flex;gap:6px;margin:8px 0}.cdtabs button{flex:1}',
'@media (max-width:767px){.xsplit.cdm.show-p .xsR{display:none}.xsplit.cdm.show-q .xsL{display:none}}',
'@media (min-width:768px){.xsplit.cdd{gap:0}.cddiv{cursor:col-resize;align-self:stretch;position:sticky;top:58px;height:calc(100vh - 160px);display:flex;align-items:center;justify-content:center;touch-action:none}.cddiv::before{content:"";width:4px;height:48px;border-radius:2px;background:var(--line)}.cddiv:hover::before{background:var(--accent)}.xsplit.cdd .xsL{padding-right:10px}.xsplit.cdd .xsR{padding-left:10px;max-height:calc(100vh - 150px);overflow:auto}body.cdx .xsL .rpass{max-height:calc(100vh - 190px)}}',
'#cdSel{position:fixed;z-index:45;display:flex;gap:4px;background:var(--card);border:1px solid var(--line);border-radius:10px;padding:4px;box-shadow:0 4px 16px rgba(0,0,0,.18);max-width:calc(100vw - 16px);flex-wrap:wrap}',
'#cdSel button{border:0;background:var(--bg);color:var(--text);border-radius:7px;padding:6px 10px;font:600 13px system-ui;cursor:pointer}',
'#cdSel input{flex:1;min-width:160px;border:1px solid var(--line);border-radius:7px;padding:6px 8px;font:14px system-ui;background:var(--bg);color:var(--text)}',
'#cdSel .cdnote{max-width:280px;font-size:14px;padding:4px 6px}',
'mark.uhl{background:#ffe680;color:inherit;border-radius:2px}mark.unote{background:#bfe3ff;color:inherit;border-bottom:2px solid #3d8fd6;cursor:pointer;border-radius:2px}',
'body.cdct-wb mark.uhl,body.cdct-yb mark.uhl{background:#806c00}body.cdct-wb mark.unote,body.cdct-yb mark.unote{background:#123d60}',
'.cdban{position:sticky;top:50px;z-index:7;border-radius:10px;padding:8px 12px;margin:6px 0;font-weight:600;display:flex;justify-content:space-between;gap:8px;align-items:center;background:var(--accent-soft);color:var(--accent)}',
'.cdban.warn{background:var(--warn-soft);color:var(--warn)}.cdban b{font-variant-numeric:tabular-nums;font-size:18px}',
'.exclock.cdfl{animation:cdfl 1s 3}@keyframes cdfl{50%{background:var(--warn);color:#fff}}',
'.cdwhy{display:inline-block;margin-left:6px;font-size:12px;font-weight:600;color:var(--bad);background:var(--bad-soft);border-radius:6px;padding:1px 6px}',
'.cdw .cdwt{display:flex;gap:6px;margin:8px 0}.cdw .cdwt button{flex:1}.cdw textarea{min-height:52vh}.cdw .xsL .card{max-height:calc(100vh - 210px);overflow:auto}',
'.cdhq{font-size:14px;color:var(--muted);margin:6px 0}.cdhq button{margin-top:4px}',
'.trf{padding:0;overflow:hidden}.trf .trh{background:var(--accent);color:#fff;padding:12px 16px}.trf .trh b{font-size:17px}.trf .trb{padding:14px 16px}',
'.trf .trg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px 14px;font-size:14px}.trf .trg span{color:var(--muted)}',
'.trf .trs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) minmax(0,1.3fr);gap:8px;margin:14px 0}',
'.trf .trs div{border:1px solid var(--line);border-radius:10px;padding:8px;text-align:center}.trf .trs b{display:block;font-size:24px}.trf .trs .ov{border:2px solid var(--accent);background:var(--accent-soft)}.trf .trs .ov b{font-size:30px;color:var(--accent)}',
'@media (max-width:520px){.trf .trs{grid-template-columns:repeat(2,minmax(0,1fr))}.trf .trs .ov{grid-column:span 2}}',
'@media print{nav#nav,#back,.btn,.toast,#cdNav{display:none!important}.wrap{margin:0!important;max-width:none!important;padding:0!important}.trf{border:1px solid #999}}'
].join("\n");document.head.appendChild(st);})();

function cdO(){S.cd=S.cd||{};var o=S.cd;if(o.mode!=="paper")o.mode="cd";if(o.fs==null)o.fs=0;if(!o.ct)o.ct="std";if(o.real==null)o.real=true;return o;}
var CD_PAGES={exam:1,mockw:1,smock:1};
function cdInExam(){var v=route&&route.v;if(v==="exam")return !!(EX&&!EX.done&&EX.mode==="exam");if(v==="mockw")return !!MWD.end&&cdO().real;if(v==="smock")return !!(SM&&SM.state==="run");return false;}
function cdBody(){try{var o=cdO(),b=document.body,inx=cdInExam(),onPage=!!CD_PAGES[route&&route.v];
 b.classList.toggle("cdx",inx);b.classList.toggle("cdpace",!!o.pace);
 b.classList.remove("cdfs1","cdfs2","cdct-bw","cdct-wb","cdct-yb");
 if(onPage){if(o.fs)b.classList.add("cdfs"+o.fs);if(o.ct!=="std")b.classList.add("cdct-"+o.ct);}
 if(!inx)cdExitFs();var op=document.getElementById("cdOpt");if(op&&!onPage)op.remove();if(!onPage||route.v!=="exam")cdSelHide();}catch(e){}}
function cdFs(){try{var d=document.documentElement;if(!document.fullscreenElement&&d.requestFullscreen){var p=d.requestFullscreen();if(p&&p.catch)p.catch(function(){});}}catch(e){}}
function cdExitFs(){try{if(document.fullscreenElement&&document.exitFullscreen){var p=document.exitFullscreen();if(p&&p.catch)p.catch(function(){});}}catch(e){}}
function cdFlash(){var c=document.getElementById("exClock");if(!c)return;c.classList.remove("cdfl");void c.offsetWidth;c.classList.add("cdfl");}
function cdMMSS(s){s=Math.max(0,Math.round(s));return Math.floor(s/60)+":"+("0"+s%60).slice(-2);}

/* ---- settings: text size, colours, pacing ---- */
function cdOptsBtn(){var bar=app.querySelector(".exbar");if(!bar||bar.querySelector("#cdAa"))return;var b=document.createElement("button");b.id="cdAa";b.className="btn ghost small cdaa";b.textContent="Aa";b.setAttribute("aria-label","Text size and colours");b.onclick=cdOptsOpen;var clk=bar.querySelector(".exclock,.tag");bar.insertBefore(b,clk||null);}
function cdOptsOpen(){var o=cdO(),old=document.getElementById("cdOpt");if(old){old.remove();return;}
 var pill=function(attr,val,lab,on){return '<button class="pill'+(on?' on':'')+'" data-'+attr+'="'+val+'">'+lab+'</button>';};
 var d=document.createElement("div");d.id="cdOpt";d.className="cdopt card";
 d.innerHTML='<div class="between"><b>Settings</b><button class="btn ghost small" id="cdOx" aria-label="Close">✕</button></div>'+
  '<div class="muted">Text size</div><div class="pills">'+[[0,"A"],[1,"A+"],[2,"A++"]].map(function(x){return pill("cdfs",x[0],x[1],o.fs===x[0]);}).join("")+'</div>'+
  '<div class="muted">Colours</div><div class="pills">'+[["std","Standard"],["bw","Black on white"],["wb","White on black"],["yb","Yellow on black"]].map(function(x){return pill("cdct",x[0],x[1],o.ct===x[0]);}).join("")+'</div>'+
  (route.v==="exam"&&EX&&EX.skill==="R"&&EX.end?'<label class="cdchk"><input type="checkbox" id="cdPace"'+(o.pace?' checked':'')+'> Show the passage pacing guide (not in the real test)</label>':'')+
  '<div class="muted" style="margin-top:4px">Format: '+(o.mode==="paper"?"📝 Paper":"💻 Computer")+'</div>';
 document.body.appendChild(d);
 document.getElementById("cdOx").onclick=function(){d.remove();};
 d.querySelectorAll("[data-cdfs]").forEach(function(b){b.onclick=function(){o.fs=+b.getAttribute("data-cdfs");save();cdBody();d.remove();cdOptsOpen();};});
 d.querySelectorAll("[data-cdct]").forEach(function(b){b.onclick=function(){o.ct=b.getAttribute("data-cdct");save();cdBody();d.remove();cdOptsOpen();};});
 var pc=document.getElementById("cdPace");if(pc)pc.onchange=function(){o.pace=pc.checked;save();cdBody();};}

/* ---- question navigator + flag for review ---- */
function cdQList(){var L=[];EX.parts.forEach(function(p,pi){p.groups.forEach(function(g){for(var n=g.q[0];n<=g.q[1];n++)L.push({n:n,pi:pi,g:g});});});return L;}
function cdAnswered(x){var g=x.g;if(g.in==="multi"){var u=EX.ans["m"+g.q[0]]||[];return (x.n-g.q[0])<u.length;}var v=EX.ans[x.n];return v!=null&&v!=="";}
function cdLocked(pi){return EX.skill==="L"&&EX.mode==="exam"&&pi!==EX.cur;}
function cdNavHTML(){var L=cdQList(),h='',last=-1,nA=0,nF=0;
 L.forEach(function(x){if(x.pi!==last){last=x.pi;h+='<span class="cdpl">'+(EX.skill==="R"?"Passage ":"Part ")+(EX.parts[x.pi].i+1)+'</span>';}var a=cdAnswered(x),f=EX.flag&&EX.flag[x.n];if(a)nA++;if(f)nF++;
  h+='<button class="cdq'+(a?' ans':'')+(f?' flag':'')+(x.n===EX.qcur?' cur':'')+(x.pi!==EX.cur?' other':'')+'" data-cdq="'+x.n+'"'+(cdLocked(x.pi)?' disabled':'')+' aria-label="Question '+x.n+(a?', answered':'')+(f?', flagged':'')+'">'+x.n+'</button>';});
 return '<div class="cdnq">'+h+'</div><div class="cdnr"><span class="muted" style="font-size:12px">'+nA+'/'+L.length+(nF?' · 🚩'+nF:'')+'</span><button class="btn ghost small" id="cdFlag" aria-pressed="'+!!(EX.qcur&&EX.flag&&EX.flag[EX.qcur])+'">🚩 Review</button></div>';}
function cdQEl(n){var e=document.querySelector('[data-n="'+n+'"]')||document.querySelector('[data-mc="'+n+'"]');
 if(!e){var g=null;EX.parts.forEach(function(p){p.groups.forEach(function(x){if(x.in==="multi"&&n>=x.q[0]&&n<=x.q[1])g=x;});});if(g)e=document.querySelector('[data-mm="'+g.q[0]+'"]');}
 return e;}
function cdQnOf(n){var e=cdQEl(n);if(!e)return null;var row=e.closest(".gap")||e.closest(".qrow")||e.closest(".qg");if(row&&row.classList.contains("gap"))return row.querySelector(".qn");var qr=e.closest(".qg");if(!qr)return null;return [].filter.call(qr.querySelectorAll(".qn"),function(q){return q.textContent===String(n)||q.textContent.indexOf(n+"–")===0;})[0]||null;}
function cdGoQ(n){var e=cdQEl(n);if(!e)return;var sp=app.querySelector(".xsplit.cdm");if(sp){sp.classList.remove("show-p");sp.classList.add("show-q");cdTabsSync();}
 var row=e.closest(".qrow")||e.closest(".gap")||e;row.scrollIntoView({block:"center",behavior:"smooth"});if(/^(INPUT|SELECT)$/.test(e.tagName))setTimeout(function(){try{e.focus({preventScroll:true});}catch(x){}},250);}
function cdNavUpdate(){var nav=document.getElementById("cdNav");if(!nav||!EX||EX.done)return;var sc=nav.querySelector(".cdnq"),x=sc?sc.scrollLeft:0;nav.innerHTML=cdNavHTML();var s2=nav.querySelector(".cdnq");if(s2)s2.scrollLeft=x;cdNavBind(nav);cdFlagMarks();}
function cdNavBind(nav){
 nav.querySelectorAll("[data-cdq]").forEach(function(b){b.onclick=function(){if(b.disabled)return;var n=+b.getAttribute("data-cdq"),x=cdQList().filter(function(y){return y.n===n;})[0];if(!x)return;EX.qcur=n;
  if(x.pi!==EX.cur){stopSpeak();EX.cur=x.pi;renderExamKeep();setTimeout(function(){cdGoQ(n);},60);}else{cdGoQ(n);cdNavUpdate();}};});
 var f=nav.querySelector("#cdFlag");if(f)f.onclick=function(){if(!EX.qcur){toast("Tap a question first, then flag it.");return;}EX.flag=EX.flag||{};EX.flag[EX.qcur]=!EX.flag[EX.qcur];if(!EX.flag[EX.qcur])delete EX.flag[EX.qcur];cdNavUpdate();};
 var cur=nav.querySelector(".cdq.cur");if(cur&&cur.scrollIntoView){var sc=nav.querySelector(".cdnq"),l=cur.offsetLeft-sc.offsetLeft;if(l<sc.scrollLeft||l>sc.scrollLeft+sc.clientWidth-40)sc.scrollLeft=Math.max(0,l-sc.clientWidth/2);}}
function cdFlagMarks(){document.querySelectorAll(".qn.cdfl").forEach(function(q){q.classList.remove("cdfl");});Object.keys(EX.flag||{}).forEach(function(n){var q=cdQnOf(+n);if(q)q.classList.add("cdfl");});}
function cdQOfTarget(t){if(!t||!t.closest)return null;var e=t.closest("[data-n],[data-mc],[data-mm]");if(!e)return null;return +(e.getAttribute("data-n")||e.getAttribute("data-mc")||e.getAttribute("data-mm"));}
["focusin","click"].forEach(function(ev){document.addEventListener(ev,function(e){if(route.v!=="exam"||!EX||EX.done)return;var n=cdQOfTarget(e.target);if(n&&n!==EX.qcur){EX.qcur=n;}setTimeout(cdNavUpdate,0);},false);});
["input","change"].forEach(function(ev){document.addEventListener(ev,function(){if(route.v==="exam"&&EX&&!EX.done)setTimeout(cdNavUpdate,0);},false);});

/* ---- passage / questions layout ---- */
function cdTabsSync(){var sp=app.querySelector(".xsplit.cdm"),t=app.querySelector(".cdtabs");if(!sp||!t)return;var q=sp.classList.contains("show-q");t.querySelectorAll("button").forEach(function(b){var on=(b.getAttribute("data-cdp")==="q")===q;b.className="btn small"+(on?"":" ghost");});EX.pane=q?"q":"p";}
function cdSplit(){var sp=app.querySelector(".xsplit");if(!sp||sp.classList.contains("cdm"))return;sp.classList.add("cdm","show-"+(EX.pane||"p"));
 var t=document.createElement("div");t.className="cdtabs";t.innerHTML='<button data-cdp="p">📄 Passage</button><button data-cdp="q">❓ Questions</button>';sp.parentNode.insertBefore(t,sp);
 t.querySelectorAll("button").forEach(function(b){b.onclick=function(){sp.classList.remove("show-p","show-q");sp.classList.add("show-"+b.getAttribute("data-cdp"));cdTabsSync();window.scrollTo(0,sp.offsetTop-60);};});cdTabsSync();
 var mq=window.matchMedia("(min-width:768px)");t.style.display=mq.matches?"none":"";
 var L=sp.querySelector(".xsL"),R=sp.querySelector(".xsR");if(!L||!R)return;
 var dv=document.createElement("div");dv.className="cddiv";dv.setAttribute("role","separator");dv.setAttribute("aria-label","Drag to resize");sp.insertBefore(dv,R);sp.classList.add("cdd");
 var setF=function(f){f=Math.min(0.72,Math.max(0.28,f));EX.split=f;sp.style.gridTemplateColumns=mq.matches?"minmax(0,"+f+"fr) 14px minmax(0,"+(1-f)+"fr)":"";};setF(EX.split||0.52);
 dv.addEventListener("pointerdown",function(e){e.preventDefault();var r=sp.getBoundingClientRect();var mv=function(ev){setF((ev.clientX-r.left)/r.width);};var up=function(){document.removeEventListener("pointermove",mv);document.removeEventListener("pointerup",up);};document.addEventListener("pointermove",mv);document.addEventListener("pointerup",up);});}

/* ---- highlight and notes on the passage ---- */
var CDSEL=null,cdSelT=null;
function cdSelHide(){var e=document.getElementById("cdSel");if(e)e.remove();}
function cdPass(){return app.querySelector(".rpass");}
function cdPassSave(){var p=cdPass();if(p&&EX){EX.phtml=EX.phtml||{};EX.phtml[EX.cur]=p.innerHTML;}}
function cdUnwrap(m){var p=m.parentNode;if(!p)return;while(m.firstChild)p.insertBefore(m.firstChild,m);p.removeChild(m);}
function cdSelBox(rect,html){cdSelHide();var d=document.createElement("div");d.id="cdSel";d.innerHTML=html;document.body.appendChild(d);
 var top=rect.top-d.offsetHeight-8;if(top<8)top=rect.bottom+8;var left=Math.min(window.innerWidth-d.offsetWidth-8,Math.max(8,rect.left));d.style.top=top+"px";d.style.left=left+"px";
 d.addEventListener("mousedown",function(e){if(e.target.tagName!=="INPUT")e.preventDefault();});return d;}
function cdSelCheck(){if(route.v!=="exam"||!EX||EX.done)return;var s=window.getSelection();if(!s||s.isCollapsed||!s.rangeCount){var ex=document.getElementById("cdSel");if(ex&&!ex.querySelector("input")&&!ex.querySelector(".cdnote"))cdSelHide();return;}
 var r=s.getRangeAt(0),p=cdPass();if(!p||!p.contains(r.commonAncestorContainer)||s.toString().trim().length<2)return;CDSEL=r.cloneRange();
 var d=cdSelBox(r.getBoundingClientRect(),'<button data-cs="hl">🖍 Highlight</button><button data-cs="note">📝 Note</button><button data-cs="clr">✕ Clear</button>');
 d.querySelectorAll("[data-cs]").forEach(function(b){var act=function(e){e.preventDefault();var a=b.getAttribute("data-cs");if(a==="hl")cdWrap("uhl");else if(a==="clr")cdClear();else cdNoteAsk(r.getBoundingClientRect());};b.addEventListener("click",act);});}
function cdWrap(cls,note){if(!CDSEL)return;var r=CDSEL,m=document.createElement("mark");m.className=cls;if(note){m.setAttribute("data-note",note);m.title=note;}
 try{r.surroundContents(m);}catch(e){try{var f=r.extractContents();m.appendChild(f);r.insertNode(m);}catch(x){}}
 try{window.getSelection().removeAllRanges();}catch(e){}CDSEL=null;cdSelHide();cdPassSave();}
function cdClear(){var p=cdPass();if(!p||!CDSEL)return;var r=CDSEL;[].slice.call(p.querySelectorAll("mark.uhl,mark.unote")).forEach(function(m){try{if(r.intersectsNode(m))cdUnwrap(m);}catch(e){}});try{window.getSelection().removeAllRanges();}catch(e){}CDSEL=null;cdSelHide();cdPassSave();}
function cdNoteAsk(rect){var d=cdSelBox(rect,'<input id="cdNoteIn" placeholder="Type a note…" maxlength="200"><button id="cdNoteOk">Save</button>');var i=document.getElementById("cdNoteIn");setTimeout(function(){try{i.focus();}catch(e){}},30);
 var ok=function(){var v=i.value.trim();if(!v){cdSelHide();return;}cdWrap("unote",v);};document.getElementById("cdNoteOk").onclick=ok;i.onkeydown=function(e){if(e.key==="Enter"){e.preventDefault();ok();}if(e.key==="Escape")cdSelHide();};}
function cdNoteShow(m){var d=cdSelBox(m.getBoundingClientRect(),'<div class="cdnote">📝 '+esc(m.getAttribute("data-note")||"")+'</div><button id="cdNoteDel">Delete note</button><button id="cdNoteX">Close</button>');
 document.getElementById("cdNoteDel").onclick=function(){cdUnwrap(m);cdSelHide();cdPassSave();};document.getElementById("cdNoteX").onclick=cdSelHide;}
document.addEventListener("selectionchange",function(){clearTimeout(cdSelT);cdSelT=setTimeout(cdSelCheck,250);});
document.addEventListener("click",function(e){if(route.v!=="exam"||!EX||EX.done)return;var m=e.target.closest&&e.target.closest(".rpass mark.unote");if(m){e.stopPropagation();cdNoteShow(m);return;}
 var box=document.getElementById("cdSel");if(box&&!box.contains(e.target)){var s=window.getSelection();if(!s||s.isCollapsed)cdSelHide();}},true);
function cdPassRestore(){var p=cdPass();if(!p||!EX)return;if(EX.phtml&&EX.phtml[EX.cur]&&!p.getAttribute("data-cdr")){p.innerHTML=EX.phtml[EX.cur];bindHl();}p.setAttribute("data-cdr","1");
 p.querySelectorAll("[data-hl]").forEach(function(sp){var f=sp.onclick;if(!f||f.cd22)return;var g=function(ev){var s=window.getSelection();if(s&&!s.isCollapsed)return;if(ev.target.closest&&ev.target.closest("mark"))return;f.call(this,ev);cdPassSave();};g.cd22=1;sp.onclick=g;});}

/* ---- exam page: put it together ---- */
function cdExam(){if(!EX||EX.done)return;var o=cdO();
 cdOptsBtn();
 if(EX.skill==="R"){cdSplit();cdPassRestore();var tip=[].filter.call(app.querySelectorAll(".xsL .muted"),function(m){return /tap a sentence/i.test(m.textContent);})[0];if(tip)tip.textContent="Tip: select words to highlight them or add a note. Tap a sentence to highlight it all.";}
 var nav=document.createElement("div");nav.id="cdNav";nav.innerHTML=cdNavHTML();app.appendChild(nav);cdNavBind(nav);cdFlagMarks();
 var fin=document.getElementById("exFinish");if(fin)fin.onclick=function(){var blank=countBlank(),fl=Object.keys(EX.flag||{}).length,msg=[];if(blank)msg.push(blank+" question"+(blank===1?" is":"s are")+" not answered");if(fl)msg.push(fl+" "+(fl===1?"is":"are")+" flagged for review");if(msg.length&&!confirm(msg.join(" and ")+". Finish anyway?"))return;EX.revEnd=0;finishExam();};
 cdBanner();}
function cdBanner(){var old=document.getElementById("cdRev");if(!EX||EX.done||!EX.revEnd){if(old)old.remove();return;}var s=(EX.revEnd-Date.now())/1000,paper=cdO().mode==="paper";
 var e=old;if(!e){e=document.createElement("div");e.id="cdRev";var bar=app.querySelector(".exbar");if(!bar)return;bar.parentNode.insertBefore(e,bar.nextSibling);}
 e.className="cdban"+(s<=30?" warn":"");e.innerHTML='<span>'+(paper?'📝 Transfer your answers to the answer sheet. The test ends automatically.':'✅ The recording has finished. Check your answers. The test ends automatically.')+'</span><b>'+cdMMSS(s)+'</b>';}

/* ---- one timer loop for the real-test rules ---- */
function cdTick(){try{var o=cdO();
 if(route.v==="exam"&&EX&&!EX.done){
  if(EX.skill==="L"&&EX.mode==="exam"&&EX.full&&!EX.revEnd&&EX.revEnd!==0){var last=EX.parts.length-1;if(EX.cur===last&&EX.phase[last]==="done"){EX.revEnd=Date.now()+(o.mode==="paper"?10:2)*60000;toast(o.mode==="paper"?"10 minutes to transfer your answers.":"2 minutes to check your answers.");}}
  if(EX.revEnd){cdBanner();if(Date.now()>=EX.revEnd){EX.revEnd=0;toast("Time is up.");finishExam();return;}}
  if(EX.end){var s=(EX.end-Date.now())/1000;if(s<=600&&!EX.w10){EX.w10=1;if(s>540){toast("10 minutes left.");cdFlash();}}if(s<=300&&!EX.w5){EX.w5=1;if(s>240){toast("5 minutes left.");cdFlash();}}}
 }
 if(route.v==="mockw"&&MWD.end&&o.real){var s2=(MWD.end-Date.now())/1000;
  if(s2<=600&&!MWD.w10){MWD.w10=1;if(s2>540){toast("10 minutes left.");cdFlash();}}if(s2<=300&&!MWD.w5){MWD.w5=1;if(s2>240){toast("5 minutes left.");cdFlash();}}
  if(s2<=0)cdWLock(true);}
 if(route.v==="smock"&&SM&&SM.state==="run"&&SM.items[SM.i]){var it=SM.items[SM.i];SM.pst=SM.pst||{};if(!SM.pst[it.part])SM.pst[it.part]=Date.now();var el=document.getElementById("cdPc");
  if(!el){var bar=app.querySelector(".exbar");if(bar){el=document.createElement("span");el.id="cdPc";el.className="muted";el.style.cssText="font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums";var tg=bar.querySelector(".tag");bar.insertBefore(el,tg||null);}}
  if(el)el.textContent=it.part+" · "+cdMMSS((Date.now()-SM.pst[it.part])/1000)+" (real: "+({"Part 1":"4–5","Part 2":"3–4","Part 3":"4–5"})[it.part]+" min)";}
}catch(e){}}
setInterval(cdTick,1000);

/* ---- strict marking notes on the result page ---- */
function cdLev(a,b){if(a===b)return 0;var m=a.length,n=b.length;if(!m||!n)return m||n;var d=[];for(var i=0;i<=m;i++)d[i]=[i];for(var j=0;j<=n;j++)d[0][j]=j;for(i=1;i<=m;i++)for(j=1;j<=n;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[m][n];}
function cdLimTxt(n){return ["","ONE WORD ONLY","NO MORE THAN TWO WORDS","NO MORE THAN THREE WORDS"][n]||("NO MORE THAN "+n+" WORDS");}
function cdWhy(g,q,u){if(!u)return "";var nu=normA(u);if(g.lim&&wordsNoNum(u)>g.lim+(/per cent/.test(nu)?1:0))return "Over the word limit: "+cdLimTxt(g.lim);
 if(q.a.some(function(a){var x=normA(a);return x.length>3&&cdLev(x.replace(/ /g,""),nu.replace(/ /g,""))<=2;}))return "Spelling mistake: no mark";return "";}
var _vExamResult22=vExamResult;vExamResult=function(){_vExamResult22();try{if(!EX||!EX.res)return;var n=0,seen={};
 EX.parts.forEach(function(p){p.groups.forEach(function(g){if(g.in!=="gap")return;g.qs.forEach(function(q){var r=EX.res.rv[q.n];if(!r||r.ok||seen[q.n])return;var why=cdWhy(g,q,EX.ans[q.n]);if(!why)return;seen[q.n]=1;
  var qn=[].filter.call(app.querySelectorAll(".gap .qn"),function(e){return e.textContent===String(q.n);})[0];if(!qn)return;var s=document.createElement("span");s.className="cdwhy";s.textContent=why;qn.parentNode.appendChild(s);n++;});});});
 if(n){var rev=[].filter.call(app.querySelectorAll("h2"),function(x){return x.textContent==="Review";})[0];if(rev){var d=document.createElement("div");d.className="note";d.textContent="Marked like the real test: "+n+" answer"+(n>1?"s":"")+" lost a mark for spelling or for going over the word limit. Look for the red labels below.";rev.parentNode.insertBefore(d,rev.nextSibling);}}
 if(EX.flag&&Object.keys(EX.flag).length){var fl=Object.keys(EX.flag).map(Number).sort(function(a,b){return a-b;});var ok=fl.filter(function(x){return EX.res.rv[x]&&EX.res.rv[x].ok;}).length;var c=document.createElement("div");c.className="card";c.innerHTML='<b>🚩 Your flagged questions</b><div class="muted">'+fl.join(", ")+' · '+ok+' of '+fl.length+' correct. Flagging the ones you are unsure of, then coming back, is how strong candidates use the review time.</div>';var h2=app.querySelector("h2");if(h2)h2.parentNode.insertBefore(c,h2);}
}catch(e){}};

/* ---- Computer or Paper format, and real-test rules ---- */
function cdModeCard(){var o=cdO();return '<div class="card cdmode"><b>Test format</b><div class="pills" style="margin:6px 0">'+[["cd","💻 Computer"],["paper","📝 Paper"]].map(function(x){return '<button class="pill'+(o.mode===x[0]?' on':'')+'" data-cdm="'+x[0]+'">'+x[1]+'</button>';}).join("")+'</div><div class="muted" style="font-size:13px">'+(o.mode==="paper"?'Paper: 10 minutes at the end of Listening to transfer your answers. No word counter in Writing, so count your words yourself.':'Computer: question navigator, flags, highlighting and notes. 2 minutes at the end of Listening to check your answers. Writing shows a word count.')+'</div><label class="cdchk"><input type="checkbox" id="cdReal"'+(o.real?' checked':'')+'> Real-test rules: full screen, Writing locks at 60:00, Speaking questions are spoken only, no results between sections</label></div>';}
function cdModeInsert(before){if(!before||app.querySelector(".cdmode"))return;var w=document.createElement("div");w.innerHTML=cdModeCard();var c=w.firstChild;before.parentNode.insertBefore(c,before);
 c.querySelectorAll("[data-cdm]").forEach(function(b){b.onclick=function(){cdO().mode=b.getAttribute("data-cdm");save();var y=window.scrollY;render();window.scrollTo(0,y);};});
 var r=c.querySelector("#cdReal");if(r)r.onchange=function(){cdO().real=r.checked;save();};}
document.addEventListener("click",function(e){var t=e.target.closest&&e.target.closest("#tExam,#simNext,[data-step],#smGo,#cdWStart");if(t&&cdO().real)cdFs();},true);
var _mockSet22=mockSet;mockSet=function(k,v){try{if(v&&typeof v==="object")v.fmt=cdO().mode;}catch(e){}return _mockSet22(k,v);};

/* ---- Writing: one 60-minute timer, tasks side by side, locked at the end ---- */
function cdWLock(show){var t=[document.getElementById("mw1"),document.getElementById("mw2")];if(!t[0])return;t.forEach(function(x){if(x)x.readOnly=true;});
 if(show&&!MWD.lockT){MWD.lockT=1;toast("Time is up. Your answers are locked. Submit them for marking.");var sub=document.getElementById("mwSub");if(sub){sub.scrollIntoView({block:"center"});sub.classList.add("pulse");}}}
function cdMockW(){var o=cdO(),t1=document.getElementById("mw1"),t2=document.getElementById("mw2");if(!t1||!t2)return;
 [t1,t2].forEach(function(t){t.spellcheck=false;t.setAttribute("autocorrect","off");t.setAttribute("autocapitalize","off");t.setAttribute("autocomplete","off");});
 if(o.mode==="paper"){["wc1","wc2"].forEach(function(id){var e=document.getElementById(id);if(e)e.style.visibility="hidden";});}
 if(!o.real)return;
 var go1=document.getElementById("mwGo"),tcard=go1&&go1.closest(".card");
 var h2s=[].filter.call(app.querySelectorAll("h2"),function(h){return /^Task [12]$/.test(h.textContent.trim());});if(h2s.length<2)return;
 if(!MWD.end){h2s.forEach(function(h){var c=h.nextElementSibling;h.style.display="none";if(c)c.style.display="none";});[t1,t2,document.getElementById("wc1"),document.getElementById("wc2"),document.getElementById("mwSub")].forEach(function(e){if(e)e.style.display="none";});if(tcard)tcard.style.display="none";
  var s=document.createElement("div");s.className="card";s.innerHTML='<b>Writing: 60 minutes, two tasks</b><ul><li>The tasks appear when the timer starts, like the real test.</li><li>One timer for both tasks. Spend about 20 minutes on Task 1 (150+ words) and 40 minutes on Task 2 (250+ words).</li><li>Spell check is off.'+(o.mode==="paper"?' There is no word counter.':' The word count is shown.')+'</li><li>At 60:00 your answers lock.</li></ul><button class="btn" id="cdWStart">Start the test</button>';
  (tcard||h2s[0]).parentNode.insertBefore(s,tcard||h2s[0]);document.getElementById("cdWStart").onclick=function(){MWD.end=Date.now()+3600000;MWD.w10=MWD.w5=MWD.lockT=0;render();};return;}
 if(tcard)tcard.style.display="none";app.classList.add("wide");
 var box=document.createElement("div");box.className="cdw";var tabs=document.createElement("div");tabs.className="cdwt";box.appendChild(tabs);
 var panes=[0,1].map(function(i){var h=h2s[i],card=h.nextElementSibling,ta=document.getElementById("mw"+(i+1)),wc=document.getElementById("wc"+(i+1));var p=document.createElement("div");p.className="xsplit";var L=document.createElement("div");L.className="xsL";var R=document.createElement("div");R.className="xsR";if(card)L.appendChild(card);R.appendChild(ta);if(wc)R.appendChild(wc);p.appendChild(L);p.appendChild(R);return p;});
 h2s[0].parentNode.insertBefore(box,h2s[0]);panes.forEach(function(p){box.appendChild(p);});h2s.forEach(function(h){h.remove();});
 var show=function(i){MWD.tab=i;panes.forEach(function(p,j){p.style.display=j===i?"":"none";});tabs.innerHTML=[0,1].map(function(j){var n=wordCount((document.getElementById("mw"+(j+1))||{}).value||"");return '<button class="btn small'+(j===i?'':' ghost')+'" data-cdwt="'+j+'">Task '+(j+1)+(o.mode==="paper"?'':' · '+n+' words')+'</button>';}).join("");tabs.querySelectorAll("[data-cdwt]").forEach(function(b){b.onclick=function(){show(+b.getAttribute("data-cdwt"));};});};
 show(MWD.tab||0);[t1,t2].forEach(function(t){t.addEventListener("input",function(){var b=tabs.querySelectorAll("button");if(o.mode!=="paper"&&b.length===2)[t1,t2].forEach(function(x,j){b[j].textContent="Task "+(j+1)+" · "+wordCount(x.value)+" words";});});});
 if(Date.now()>=MWD.end)cdWLock(false);}

/* ---- Speaking: spoken questions only, timing, auto cut-off ---- */
function cdSMock(){if(!SM||SM.state!=="run"||!cdO().real)return;var it=SM.items[SM.i];if(!it||it.card)return;var box=app.querySelector(".erm");if(!box)return;var p=box.querySelector("p");if(!p||p.getAttribute("data-cdh"))return;p.setAttribute("data-cdh","1");p.style.display="none";
 var d=document.createElement("div");d.className="cdhq";d.innerHTML='🔊 The examiner asks the question out loud. In the real test it is not written down.<br><button class="btn ghost small" id="cdShowQ">Show the question</button>';p.parentNode.insertBefore(d,p.nextSibling);
 document.getElementById("cdShowQ").onclick=function(){p.style.display="";d.remove();};}
var _smListen22=smListen;smListen=function(it){if(!cdO().real)return _smListen22(it);var me=SM&&SM.i;
 runTimer(it.sec,"Speak now",function(){if(!SM||SM.i!==me||SM.state!=="run")return;var l=document.getElementById("tmLab");
  if(l)l.textContent=it.card?"Two minutes. The examiner stops you here.":"Time's up. The examiner moves on.";
  try{if(TTS)speak("Thank you.",0.92);}catch(e){}
  setTimeout(function(){if(!SM||SM.i!==me||SM.state!=="run")return;var b=document.getElementById("smNext");if(b)b.click();},2200);});};

/* ---- exam day: no results between sections, next section starts by itself ---- */
var cdSecT=null;
function cdSimBetween(){var sk=EX.skill,nx=sk==="L"?"Reading":sk==="R"?"Writing":null;clearInterval(cdSecT);
 var h='<h1>✅ '+SKILLS[sk].name+' complete</h1><div class="card"><div>Your answers are saved. Results are shown at the end of the exam day, like the real test.</div>'+(nx?'<div class="timer" id="cdNx" style="font-size:30px;margin-top:10px">0:10</div><div class="muted" style="text-align:center">'+nx+' starts by itself</div>':'')+'</div>'+(nx?'<button class="btn" id="cdNxGo">Start '+nx+' now</button><button class="btn ghost" id="cdNxP">Pause here</button>':'<button class="btn" id="cdNxP">Continue</button>');
 app.innerHTML=h;var left=10,goNext=function(){clearInterval(cdSecT);EX=null;S.sim.auto=nx?1:0;save();go({v:"mock"});};
 on("cdNxGo",goNext);on("cdNxP",function(){clearInterval(cdSecT);EX=null;S.sim.auto=0;save();go({v:"mock"});});
 if(nx)cdSecT=setInterval(function(){if(route.v!=="exam"){clearInterval(cdSecT);return;}left--;var e=document.getElementById("cdNx");if(e)e.textContent=cdMMSS(left);if(left<=0)goNext();},1000);}

/* ---- result summary (like a test report) ---- */
function cefrOf(b){return b==null?"–":b>=8.5?"C2":b>=7?"C1":b>=5.5?"B2":b>=4?"B1":"A2";}
function vTrf(){exInit();var ms=S.mocks||[],i=route.i!=null?route.i:ms.length-1,m=ms[i];
 var h=backBtn("Mock test")+'<h1>📄 Result summary</h1>';
 if(!m){app.innerHTML=h+'<div class="card"><div class="muted">Finish a full mock test (all four skills) to get your result summary.</div></div>';on("back",function(){go({v:"mock"});});return;}
 var K=["L","R","W","S"],b=K.map(function(k){return m[k]&&m[k].band;}),avg=b.reduce(function(a,x){return a+(x||0);},0)/4,ov=m.overall!=null?m.overall:roundBand(avg);
 var nm=(typeof who!=="undefined"&&who&&(who.name||who.display_name||who.full_name))||"",fmt=(m.L&&m.L.fmt)||(m.R&&m.R.fmt)||"cd";
 h+='<div class="card trf"><div class="trh"><b>Practice test result</b><div style="font-size:13px;opacity:.9">IELTS Academic format · IELTS Coach</div></div><div class="trb">';
 h+='<div class="trg"><div><span>Candidate</span><br><b>'+esc(nm||"You")+'</b></div><div><span>Test date</span><br><b>'+esc(m.done||m.date||"")+'</b></div><div><span>Module</span><br><b>Academic</b></div><div><span>Format</span><br><b>'+(fmt==="paper"?"Paper":"Computer")+(m.sim?" · exam-day simulation":"")+'</b></div></div>';
 h+='<div class="trs">'+K.map(function(k,j){return '<div><span class="muted">'+SKILLS[k].name+'</span><b>'+fb(b[j])+'</b></div>';}).join("")+'<div class="ov"><span class="muted">Overall band</span><b>'+fb(ov)+'</b><span class="muted">CEFR '+cefrOf(ov)+'</span></div></div>';
 h+='<div class="muted" style="font-size:13px">How the overall band is worked out: ('+b.map(fb).join(" + ")+') ÷ 4 = '+avg.toFixed(3).replace(/0+$/,"").replace(/\.$/,"")+', rounded to the nearest half band = <b>'+fb(ov)+'</b>. A .25 rounds up to .5 and a .75 rounds up to the next whole band.</div>';
 var det=[];if(m.L&&m.L.raw!=null)det.push("Listening "+m.L.raw+"/40");if(m.R&&m.R.raw!=null)det.push("Reading "+m.R.raw+"/40");if(m.W&&m.W.t1!=null)det.push("Writing Task 1 "+fb(m.W.t1)+", Task 2 "+fb(m.W.t2));if(m.W&&m.W.self)det.push("Writing: self-rated");
 if(det.length)h+='<div class="muted" style="font-size:13px;margin-top:6px">'+det.join(" · ")+'</div>';
 h+='</div></div>';
 var gaps=K.map(function(k,j){var t=typeof tgtOf==="function"?tgtOf(k):(S.target||7);return {k:k,b:b[j],t:t,g:(t||0)-(b[j]||0)};}).filter(function(x){return x.b!=null&&x.g>0;}).sort(function(a,c){return c.g-a.g;});
 var wt=typeof weakTypes==="function"?weakTypes(3):[];
 h+='<h2>What to work on</h2><div class="card"><ul class="list">'+(gaps.length?gaps.map(function(x){return '<li><div class="between"><span>'+SKILLS[x.k].icon+' '+SKILLS[x.k].name+'</span><b class="badc">'+fb(x.b)+' → '+fb(x.t)+'</b></div><div class="muted">'+(x.g>=1?'A full band below your target. Make this your main focus.':'Half a band below your target.')+'</div></li>';}).join(""):'<li>Every skill is at or above your target. 🎉</li>')+wt.map(function(w){var kk=w.k.split(":");return '<li class="tap" data-wt="'+esc(w.k)+'"><div class="between"><span>'+esc(QT[kk[0]][kk[1]][0])+'</span><b class="badc">'+Math.round(w.p*100)+'%</b></div><div class="muted">'+SKILLS[kk[0]].name+' question type · tap to practise</div></li>';}).join("")+'</ul></div>';
 if(ms.length>1)h+='<h2>Other results</h2><div class="card"><ul class="list">'+ms.map(function(x,j){return {x:x,j:j};}).reverse().map(function(o){return '<li class="tap" data-trf="'+o.j+'"><div class="between"><span>'+esc(o.x.done||o.x.date||"")+(o.j===i?' · shown':'')+'</span><b>'+fb(o.x.overall)+'</b></div></li>';}).join("")+'</ul></div>';
 h+='<div class="note">A practice estimate from this app, not an official IELTS Test Report Form. Listening and Reading use the published raw-score tables. Writing and Speaking come from marking against the public band descriptors.</div><button class="btn" id="trfPrint">🖨 Print or save as PDF</button>';
 app.innerHTML=h;on("back",function(){go({v:"mock"});});on("trfPrint",function(){try{window.print();}catch(e){}});
 onAll("[data-trf]",function(e){go({v:"trf",i:+e.getAttribute("data-trf")});});
 onAll("[data-wt]",function(e){var kk=e.getAttribute("data-wt").split(":");go({v:"extype",k:kk[0],t:kk[1]});});}
var _tabOf22=tabOf;tabOf=function(r){return r&&r.v==="trf"?"ielts":_tabOf22(r);};
SRCH_PAGES.push(["Result summary (mock test)","trf"]);
function cdTrfBtn(where){if(!where||app.querySelector("#cdTrf"))return;var b=document.createElement("button");b.id="cdTrf";b.className="btn sec";b.textContent="📄 Result summary";b.onclick=function(){go({v:"trf"});};where.parentNode.insertBefore(b,where.nextSibling);}

/* ---- hook into every render ---- */
var _vExam22=vExam;vExam=function(){var r=_vExam22.apply(this,arguments);try{if(route.v==="exam"&&EX){
 if(EX.done&&EX.mock&&S.sim&&S.sim.on&&cdO().real){cdSimBetween();}
 else if(!EX.done)cdExam();}cdBody();}catch(e){}return r;};
var _render22=render;render=function(){var r=_render22.apply(this,arguments);try{var v=route&&route.v;
 if(v==="mockw")cdMockW();
 if(v==="smock")cdSMock();
 if(v==="extest"){var t=document.getElementById("tExam");if(t)cdModeInsert(t);}
 if(v==="simrules"){var s=document.getElementById("simStart");if(s)cdModeInsert(s);}
 if(v==="mock"){if(S.sim&&S.sim.on){var nx=document.getElementById("simNext");if(nx&&S.sim.auto){S.sim.auto=0;save();setTimeout(function(){var b=document.getElementById("simNext");if(b&&route.v==="mock")b.click();},400);}var arc=document.getElementById("simArc");if(arc)cdTrfBtn(arc);}
  else{var first=app.querySelector("[data-step]");if(first){var card=first.closest(".card");if(card)cdModeInsert(card);}var lr=[].filter.call(app.querySelectorAll("h2"),function(x){return x.textContent==="Latest result";})[0];if(lr&&lr.nextElementSibling)cdTrfBtn(lr.nextElementSibling);}}
 cdBody();}catch(e){}return r;};

try{window.__ieltsTest.x22={go:function(r){go(r);},S:function(){return S;},EX:function(){return EX;},MWD:function(){return MWD;},SM:function(){return SM;},why:cdWhy,lev:cdLev,cefr:cefrOf,tick:cdTick,o:cdO};}catch(e){}
