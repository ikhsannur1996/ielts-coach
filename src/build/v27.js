/* ===== v27: in-page confirm dialog (fixes "a question that can't be shown here") ===== */
/* The artifact host cannot display the browser's native confirm()/prompt()/alert().
   When the exam (and a few other screens) called confirm() on Leave/Finish, the host
   showed "This artifact asked you a question that can't be shown here." This stage adds
   an in-page confirm modal (uiConfirm) and re-binds every confirm() call site to use it.
   Wrappers only; no routes added, no view logic rewritten. */
(function(){var st=document.createElement("style");st.textContent=[
'.uiov{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:60;display:flex;align-items:center;justify-content:center;padding:20px}',
'.uidlg{background:var(--card);color:var(--text);border:1px solid var(--line);border-radius:14px;max-width:360px;width:100%;padding:18px 18px 16px;box-shadow:0 12px 44px rgba(0,0,0,.32)}',
'.uidlg h3{margin:0 0 8px;font-size:18px}',
'.uidlg p{margin:0 0 16px;color:var(--text);font-size:15px}',
'.uidlg .uirow{display:flex;gap:10px}',
'.uidlg .btn{margin:0;flex:1}'
].join("\n");document.head.appendChild(st);})();

function uiConfirm(msg,onYes,opts){
 opts=opts||{};
 var prev=document.getElementById("uiConfirmOv");if(prev)prev.remove();
 var ov=document.createElement("div");ov.className="uiov";ov.id="uiConfirmOv";
 ov.innerHTML='<div class="uidlg" role="dialog" aria-modal="true" aria-label="'+esc(opts.title||"Please confirm")+'">'+
  '<h3>'+esc(opts.title||"Please confirm")+'</h3><p>'+esc(msg)+'</p>'+
  '<div class="uirow"><button class="btn ghost" id="uiNo">'+esc(opts.no||"Cancel")+'</button>'+
  '<button class="btn" id="uiYes">'+esc(opts.yes||"OK")+'</button></div></div>';
 document.body.appendChild(ov);
 var onKey=function(e){if(e.key==="Escape")close();};
 function close(){try{ov.remove();}catch(e){}document.removeEventListener("keydown",onKey);}
 ov.querySelector("#uiNo").onclick=close;
 ov.querySelector("#uiYes").onclick=function(){close();if(onYes)onYes();};
 ov.addEventListener("click",function(e){if(e.target===ov)close();});
 document.addEventListener("keydown",onKey);
 setTimeout(function(){try{ov.querySelector("#uiYes").focus();}catch(e){}},30);
 return ov;
}

/* ---- re-bind each confirm() call site to the in-page dialog ---- */
function cdFinishLogic(){
 var blank=(typeof countBlank==="function")?countBlank():0,fl=Object.keys((EX&&EX.flag)||{}).length,msg=[];
 if(blank)msg.push(blank+" question"+(blank===1?" is":"s are")+" not answered");
 if(fl)msg.push(fl+" "+(fl===1?"is":"are")+" flagged for review");
 var done=function(){if(EX)EX.revEnd=0;finishExam();};
 if(msg.length)uiConfirm(msg.join(" and ")+". Finish anyway?",done,{yes:"Finish",title:"Finish test"});else done();
}
function cdBindExam(){
 if(!EX||EX.done)return;
 var lv=document.getElementById("exLeave");
 if(lv)lv.onclick=function(){var keep=!EX.mock&&!EX.onDone;
  uiConfirm(keep?"Leave this test? Your answers are saved. You can continue it later from Today's plan.":"Leave this test? Your answers will be lost.",
   function(){if(keep&&typeof pauseNow==="function")pauseNow();var b=EX.back;EX=null;go(b);},{yes:"Leave test",title:"Leave test"});};
 var fin=document.getElementById("exFinish");
 if(fin)fin.onclick=cdFinishLogic;
}
if(typeof vExam==="function"){var _vExam27=vExam;vExam=function(){var r=_vExam27.apply(this,arguments);try{if(route.v==="exam")cdBindExam();}catch(e){}return r;};}

if(typeof vSMock==="function"){var _vSMock27=vSMock;vSMock=function(){var r=_vSMock27.apply(this,arguments);try{var b=document.getElementById("smLeave");if(b)b.onclick=function(){uiConfirm("Leave the interview? Your answers will be lost.",function(){if(typeof smStopAll==="function")smStopAll();var m=SM&&SM.mock;SM=null;go(m?{v:"mock"}:{v:"skill",k:"S",sec:"practice"});},{yes:"Leave",title:"Leave interview"});};}catch(e){}return r;};}

if(typeof vExaminer==="function"){var _vExaminer27=vExaminer;vExaminer=function(){var r=_vExaminer27.apply(this,arguments);try{var b=document.getElementById("lxLeave");if(b)b.onclick=function(){
 var done=function(){stopSpeak();try{clearInterval(lxClock.t);}catch(e){}LX=null;go({v:"ielts"});};
 if(LX&&LX.turns.length&&LX.st!=="review")uiConfirm("Leave the interview? Your answers will be lost.",done,{yes:"Leave",title:"Leave interview"});else done();};}catch(e){}return r;};}

if(typeof vPronTest==="function"){var _vPronTest27=vPronTest;vPronTest=function(){var r=_vPronTest27.apply(this,arguments);try{var b=document.getElementById("prLeave");if(b)b.onclick=function(){if(typeof prStopAll==="function")prStopAll();uiConfirm("Leave the pronunciation check?",function(){PT=null;go({v:"pron"});},{yes:"Leave",title:"Leave check"});};}catch(e){}return r;};}

if(typeof vMistakes==="function"){var _vMistakes27=vMistakes;vMistakes=function(){var r=_vMistakes27.apply(this,arguments);try{var b=document.getElementById("mClear");if(b)b.onclick=function(){uiConfirm("Delete all saved mistakes?",function(){S.mistakes=[];save();render();},{yes:"Delete",title:"Clear notebook"});};}catch(e){}return r;};}

try{window.__ieltsTest=window.__ieltsTest||{};window.__ieltsTest.x27=function(){return {uiConfirm:typeof uiConfirm==="function"};};}catch(e){}
