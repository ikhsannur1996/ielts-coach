/* ---------- v30: more full exam tests (L7-9, R7-9) + rotating writing mock ---------- */
try{
["L","R"].forEach(function(k){[7,8,9].forEach(function(n){
 var u="content/exam-"+k.toLowerCase()+n+".json";
 if(FULLT[k].indexOf(u)<0)FULLT[k].push(u);
 if(TESTS[k].indexOf(u)<0)TESTS[k].push(u);
 if(PRE_CORE.indexOf(u)<0)PRE_CORE.push(u);
});});
}catch(e){}
try{
 var _vMockW30=vMockW;
 vMockW=function(){
  try{
   var d=J(MW);
   if(d&&d.sets&&d.sets.length){
    if(MWD.set==null)MWD.set=Math.floor(Math.random()*d.sets.length);
    var s=d.sets[MWD.set]||d.sets[0];
    if(s&&s.t1&&s.t2){d.t1=s.t1;d.t2=s.t2;}
   }
  }catch(e){}
  return _vMockW30.apply(this,arguments);
 };
}catch(e){}
try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x30=function(){return {L:FULLT.L.length,R:FULLT.R.length,mwSets:(J(MW)&&J(MW).sets||[]).length};};}catch(e){}
