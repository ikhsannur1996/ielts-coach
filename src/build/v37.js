/* ---------- v37: stored per-option reasons for grammar/quiz questions ----------
   Grammar and quiz items already show their written explanation, corrected
   sentence and highlighted sentence offline (xcBasic). This stage adds the
   per-option "why the other options are wrong" to that same base card, from a
   static file content/quiz-xpl.json keyed by hashq(q + "|" + options), so it
   renders instantly and offline with no Claude. Claude's deeper layer (the
   colour-coded S/V/O breakdown) stays an optional button. */
var QZX=null, QZXload=false;
function qzxKey(it){try{return "q"+hashq(it.q+"|"+it.o.join("|"));}catch(e){return null;}}
function qzxEnsure(){
 if(QZX||QZXload)return;
 QZXload=true;
 loadJSON("content/quiz-xpl.json").then(function(d){QZX=d||{};try{refreshXc();}catch(e){}},function(){QZX={};});
}
function refreshXc(){ // re-render any open xc cards once the store arrives
 if(!QZX)return;
 Object.keys(XC.reg||{}).forEach(function(id){var el=document.getElementById(id);if(el){try{el.innerHTML=xcBody(id);}catch(e){}}});
}

if(typeof xcBasic==="function" && typeof pthExpl==="function"){
 var _xcBasic36=xcBasic;
 xcBasic=function(it,a,o){
  o=o||{};
  if(!QZX)qzxEnsure();
  var D=(QZX&&it&&it.o&&it.o.length>1)?QZX[qzxKey(it)]:null;
  if(!D)return _xcBasic36(it,a,o);
  // rebuild the same base x the original makes, then enrich with stored fields
  var x={q:it.q,o:it.o,a:it.a,sec:o.sec||xcSec(it,o.src),why:it.e,foot:o.foot||"",rev:o.rev,rule:it.gt?xcRule(it.gt):"",ok:o.ok};
  var v=/^"(.+?)"\s*(?:\((.+?)\))?:\s*(.*?)\.?\s*Example:\s*(.+)$/.exec(String(it.e||""));
  if(v){x.sec="Vocabulary"+(v[2]?" · "+v[2].replace(/\s*\/.*$/,""):"");x.why="";x.hack=v[1]+" = "+v[3];var i=v[4].toLowerCase().indexOf(v[1].toLowerCase().slice(0,Math.max(4,v[1].length-2)));
   if(i>=0){var j=i;while(j<v[4].length&&/[\w' -]/.test(v[4][j])&&(j<i+v[1].length||/[\w']/.test(v[4][j])))j++;x.ev=[{t:v[4].slice(0,i),r:""},{t:v[4].slice(i,j),r:"",x:true},{t:v[4].slice(j),r:""}];}}
  else if(it.t==="we"||/\{[A-D]:/.test(it.q)){x.ev=String(it.q).split(/(\{[A-D]:[^}]*\})/).map(function(p){var m=/^\{([A-D]):([^}]*)\}$/.exec(p);return m?{t:m[2],r:"",x:"ABCD".indexOf(m[1])===it.a}:{t:p,r:""};});}
  else x.ev=xcSentence(it.q,String(it.o[it.a]));
  if(D.wrong)x.wrong=D.wrong;
  if(D.why&&!v)x.why=D.why;
  if(D.fixed)x.fixed=D.fixed;
  return pthExpl(x,a,GX_ROLES);
 };
}

try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x37=function(it){return {loaded:!!QZX,n:QZX?Object.keys(QZX).length:0,key:it?qzxKey(it):null};};}catch(e){}
