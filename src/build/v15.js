/* ---------- v15: ready-made banks first, Claude only as a last resort; background preloading ---------- */
/* 1. one in-memory copy of every content file, so a file is downloaded once per visit */
var PRE={c:{},p:{}};
(function(){var f0=window.fetch;if(!f0)return;
 window.fetch=function(u,o){try{var s=typeof u==="string"?u:"";if(s&&!o&&/^(content|audio)\/[^?#]+\.(json|md)$/.test(s)){
  if(PRE.c[s]!=null){var t=PRE.c[s];return Promise.resolve(t===false?new Response("",{status:404}):new Response(t,{status:200,headers:{"Content-Type":"application/json"}}));}
  if(!PRE.p[s])PRE.p[s]=f0.call(window,s).then(function(r){if(!r.ok){PRE.c[s]=false;delete PRE.p[s];return null;}return r.text().then(function(t){PRE.c[s]=t;delete PRE.p[s];return t;});},function(e){delete PRE.p[s];throw e;});
  return PRE.p[s].then(function(t){return t==null?new Response("",{status:404}):new Response(t,{status:200,headers:{"Content-Type":"application/json"}});});}}catch(e){}
  return f0.apply(window,arguments);};})();
function preGet(u){return fetch(u).then(function(r){return r.ok?r.json():null;}).catch(function(){return null;});}
/* 2. background preloading while the learner reads: core files first, then the next lessons */
var PRE_CORE=["content/grammar.json","content/paths.json","content/placement.json","content/structure.json","content/pw.json","content/models.json","content/speaking.json","content/essays.json","content/bands.json","content/exam-l1.json","content/exam-r1.json","content/exam-extra.json","content/p3.json","content/diag.json","content/mock-writing.json","content/bank/index.json"];
function preIdle(fn){(window.requestIdleCallback||function(f){return setTimeout(f,400);})(fn,{timeout:3000});}
function preQueue(list){var i=0;(function step(){if(i>=list.length)return;var u=list[i++];if(PRE.c[u]!=null){step();return;}preIdle(function(){fetch(u).then(function(){},function(){}).then(function(){setTimeout(step,120);});});})();}
function preNextLessons(){try{if(!PTH.d)return;var l=[];["L","R","W","S"].forEach(function(k){var nx=pthNext(k);if(nx){l.push(nx.n>32?"content/pl5/"+k+".json":"content/pl/"+k+nx.n+".json");if(nx.n<32)l.push("content/pl/"+k+(nx.n+1)+".json");}});
 var g=S.topic||1;l.push("content/gl/T"+g+".json","content/gq/T"+g+".json");preQueue(l);}catch(e){}}
setTimeout(function(){preQueue(PRE_CORE);setTimeout(function(){pthLoad().then(preNextLessons,function(){});},2500);},1500);

/* 3. Grammar lessons: ready-made file first (content/gl/T<n>.json) */
var _gGenLesson15=gGenLesson;gGenLesson=function(n){if(GR.gen[n])return GR.gen[n];
 var p=preGet("content/gl/T"+n+".json").then(function(d){if(d&&d.secs&&d.secs.rules&&Array.isArray(d.bank)&&d.bank.length){d.by="bank";GR.lessons[n]=d;return d;}delete GR.gen[n];return _gGenLesson15(n);});
 GR.gen[n]=p;p.catch(function(){delete GR.gen[n];});return p;};
/* 4. Grammar questions: ready-made bank first (content/gq/T<n>.json), Claude only for what is missing */
var GQB={};
function gqLoad(n){if(GQB[n])return GQB[n];GQB[n]=preGet("content/gq/T"+n+".json").then(function(d){return d&&Array.isArray(d.q)?d.q:[];});return GQB[n];}
var _gGenQs15=gGenQs;gGenQs=function(topics,count,diff,extra){
 var ts=topics&&topics.length?topics:shuffle(Array.from({length:GN()},function(_,i){return i+1;})).slice(0,8),df=diff||(S.g&&S.g.diff)||"exam";
 return Promise.all(ts.map(gqLoad)).then(function(pools){var all=[];pools.forEach(function(p,i){p.forEach(function(x){all.push(Object.assign({},x,{gt:ts[i]}));});});
  var seen=S.g&&S.g.seen||[],inB={};(topics||[]).forEach(function(t){var L=GR.lessons&&GR.lessons[t];(L&&L.bank||[]).forEach(function(b){inB[b.q]=1;});}),fresh=all.filter(function(x){return seen.indexOf(hashq(x.q))<0&&!inB[x.q];}),pref=fresh.filter(function(x){return (x.d||"exam")===df;}),rest=fresh.filter(function(x){return (x.d||"exam")!==df;});
  var got=shuffle(pref).concat(shuffle(rest)).slice(0,count).map(function(x){return {q:String(x.q),o:x.o.map(String),a:x.a,e:String(x.e||""),t:x.t==="we"?"we":"sc",s:"G",gt:x.gt};});
  if(got.length>=count)return got;
  return _gGenQs15(topics,count-got.length,diff,extra).then(function(q){return got.concat(q);},function(e){if(got.length>=Math.min(count,3))return got;throw e;});});};
window.__ieltsTest.x15={PRE:PRE,gqLoad:gqLoad};
/* 5. Topic quizzes and tests: merge the topic's question bank into the lesson once, so quizzes rarely need Claude */
var _gLesson15=gLesson;gLesson=function(n){return _gLesson15(n).then(function(L){if(!L||L.__gq)return L;return gqLoad(n).then(function(q){var have={},add=[];(L.bank||[]).forEach(function(b){have[b.q]=1;});q.forEach(function(x){if(x&&x.q&&!have[x.q]&&Array.isArray(x.o)){have[x.q]=1;add.push({q:String(x.q),o:x.o.map(String),a:x.a,e:String(x.e||""),t:x.t==="we"?"we":"sc",s:"G",gt:n});}});var L2=Object.assign({},L,{bank:(L.bank||[]).concat(add),__gq:1});GR.lessons[n]=L2;return L2;},function(){return L;});});};
