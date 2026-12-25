/* ---------- v35: every stored question shows its full explanation instantly, offline (no "Claude is writing") ----------
   The v23 "xc" layer already builds a complete breakdown from each question's own data (answer key +
   evidence for L/R tests via xcExam; the written explanation + highlighted sentence for grammar/quiz via
   xcBasic). Until now a deeper Claude layer auto-loaded on top, showing "Claude is writing/adding…".
   This stage stops that auto-call: the built-in card shows at once and works offline; Claude's deeper
   layer becomes an optional button, shown only when the app runs on claude.ai (sample available). */

/* L/R test detailed explanations: show the key-based card at once; offer Claude's deeper layer online. */
if(typeof xplShow==="function"){
 xplShow=function(n){
  var out=document.getElementById("xplOut");if(!out)return;XPL.open=n;
  document.querySelectorAll("[data-xpl]").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-xpl")===n);});
  var c=xplCtx(n);if(!c){out.innerHTML="";return;}
  var head='<div class="card" style="margin-top:10px"><div class="qn">Question '+n+'</div><div style="font-weight:600;margin:4px 0">'+esc(c.text)+'</div>'
   +((c.g.in==="mc"||c.g.in==="multi")?'<div class="xco">'+c.opts.map(function(o,i){return '<div>'+"ABCDEFG"[i]+'. '+esc(o)+'</div>';}).join("")+'</div>':'');
  var key=xplKey(n);
  if(XPL.c[key]){out.innerHTML=head+xcExam(c,n,XPL.c[key])+'</div>';return;}
  var up=(typeof sample!=="undefined"&&sample)?'<button class="btn sec small" id="xplUp" style="margin-top:10px">✨ Deeper explanation from Claude</button>':'';
  out.innerHTML=head+xcExam(c,n,null,up)+'</div>';
  on("xplUp",function(){var b=document.getElementById("xplUp");if(b)b.outerHTML='<div class="muted xcw8">⏳ Claude is writing a deeper explanation…</div>';
   xplGet(n).then(function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);},function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);});});
 };
}

/* Grammar and other quiz explanations: show the built-in card at once; no auto-Claude, no offline nag. */
if(typeof xcBody==="function"){
 xcBody=function(id){var r=XC.reg[id],it=r.it,o=r.o,D=GXP.c[r.key];if(D)return xcFull(it,r.a,o,D,r.g);
  var foot=r.st==="busy"?'<div class="muted xcw8">⏳ Claude is writing a deeper breakdown…</div>':
   ((typeof sample!=="undefined"&&sample)?'<button type="button" class="btn sec small" data-xcg="'+id+'" style="margin-top:10px">'+(r.st==="err"?'Try again':'✨ Deeper breakdown from Claude')+'</button>':'');
  return xcBasic(it,r.a,{sec:o.sec,src:o.src,ok:o.ok,rev:o.rev,foot:foot});
 };
}

/* Stop the deeper Claude layer from auto-loading on a wrong grammar answer (that was the "Claude is
   writing" the learner saw). The built-in card already explains it; Claude stays one tap away online. */
if(typeof quizExtras==="function"&&typeof _quizExtras12==="function"){
 quizExtras=function(){try{_quizExtras12.apply(this,arguments);}catch(e){}};
}

try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x35=function(){return {ok:typeof xcExam+"/"+typeof xcBasic};};}catch(e){}
