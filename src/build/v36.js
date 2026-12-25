/* ---------- v36: stored full breakdowns for every L/R test question ----------
   content/exam-xpl.json holds a breakdown D for every test question, keyed
   "<testId>_<n>". xcExam already renders a complete card from D (evidence, why,
   per-option "why the others are wrong", rule). This stage loads that file and
   feeds it into the same XPL.c slot the Claude/db breakdowns use, so the full
   card shows instantly and offline. Claude's deeper layer stays optional online. */
var XPS=null, XPSload=false;
function xplEnsureStatic(cb){
 if(XPS){cb&&cb();return;}
 if(XPSload)return;
 XPSload=true;
 loadJSON("content/exam-xpl.json").then(function(d){XPS=d||{};if(cb)cb();},function(){XPS={};if(cb)cb();});
}

xplShow=function(n){
 var out=document.getElementById("xplOut");if(!out)return;XPL.open=n;
 document.querySelectorAll("[data-xpl]").forEach(function(b){b.classList.toggle("on",+b.getAttribute("data-xpl")===n);});
 var c=xplCtx(n);if(!c){out.innerHTML="";return;}
 var head='<div class="card" style="margin-top:10px"><div class="qn">Question '+n+'</div><div style="font-weight:600;margin:4px 0">'+esc(c.text)+'</div>'
  +((c.g.in==="mc"||c.g.in==="multi")?'<div class="xco">'+c.opts.map(function(o,i){return '<div>'+"ABCDEFG"[i]+'. '+esc(o)+'</div>';}).join("")+'</div>':'');
 var key=xplKey(n);
 var fromClaude=!!XPL.c[key];
 var D=XPL.c[key]||(XPS&&XPS[key]);
 if(D){
  var foot=(!fromClaude&&typeof sample!=="undefined"&&sample)?'<button class="btn sec small" id="xplUp" style="margin-top:10px">✨ Deeper explanation from Claude</button>':'';
  out.innerHTML=head+xcExam(c,n,D,foot)+'</div>';
  if(foot)on("xplUp",function(){var b=document.getElementById("xplUp");if(b)b.outerHTML='<div class="muted xcw8">⏳ Claude is writing a deeper explanation…</div>';
   xplGet(n).then(function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);},function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);});});
  return;
 }
 // static file not loaded yet: show the key-based card now, swap in the stored one when it arrives
 var up=(typeof sample!=="undefined"&&sample)?'<button class="btn sec small" id="xplUp" style="margin-top:10px">✨ Deeper explanation from Claude</button>':'';
 out.innerHTML=head+xcExam(c,n,null,up)+'</div>';
 if(up)on("xplUp",function(){var b=document.getElementById("xplUp");if(b)b.outerHTML='<div class="muted xcw8">⏳ Claude is writing a deeper explanation…</div>';
  xplGet(n).then(function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);},function(){if(XPL.open===n&&document.getElementById("xplOut"))xplShow(n);});});
 xplEnsureStatic(function(){if(XPL.open===n&&document.getElementById("xplOut")&&XPS&&XPS[key])xplShow(n);});
};

try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x36=function(){return {loaded:!!XPS,n:XPS?Object.keys(XPS).length:0};};}catch(e){}
