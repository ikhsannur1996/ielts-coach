/* ---------- v32: run standalone (e.g. Cloudflare Pages) when window.claude is absent ----------
   In the claude.ai Artifact host, window.claude exists: behaviour is unchanged.
   Served as a plain static site (no window.claude): progress saves to localStorage,
   and AI features (New practice by Claude / feedback / marking) are used only if the
   deployer sets window.IELTS_AI_ENDPOINT (a backend that proxies to the Claude API). */
(function(){
 function mkLocalDB(ns){
  ns=ns||"ic2";
  function snap(p){var raw=null;try{raw=localStorage.getItem(ns+":"+p);}catch(e){}var d=null;try{d=raw?JSON.parse(raw):null;}catch(e){d=null;}
   return {exists:!!d,data:function(){return d;},metadata:{fromCache:false,hasPendingWrites:false}};}
  return {doc:function(p){return {
    get:function(){return Promise.resolve(snap(p));},
    set:function(b){return new Promise(function(res,rej){try{localStorage.setItem(ns+":"+p,JSON.stringify(b));res();}catch(e){rej(e);}});},
    onSnapshot:function(cb,err){try{cb(snap(p));}catch(e){if(err)err(e);}return function(){};}
  };}};
 }
 function mkRawHttp(url){return {json:function(prompt,opts){
   var o=opts||{},init={method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({prompt:prompt,modelTier:o.modelTier||"default"})};
   if(o.signal)init.signal=o.signal;
   return fetch(url,init).then(function(r){if(!r.ok)throw {code:r.status===429?"rate_limited":"upstream_error",message:"HTTP "+r.status};return r.json();});
 }};}
 window.__ic2LocalDB=mkLocalDB;window.__ic2RawHttp=mkRawHttp;
 if(typeof boot==="function"){
  var _boot=boot;
  boot=function(){
   if(window.claude&&window.claude.use)return _boot();
   var inFrame=true;try{inFrame=window.top!==window.self;}catch(e){inFrame=true;}
   var limit=inFrame?25:3;
   if(bootTries<limit){bootTries++;setTimeout(boot,200);return;}
   try{db=mkLocalDB("ic2");}catch(e){db=null;}
   who={u:null,id:null,owner:true};window.__ieltsWho=who;
   try{if(window.IELTS_AI_ENDPOINT&&typeof wrapSample==="function")sample=wrapSample(mkRawHttp(window.IELTS_AI_ENDPOINT));}catch(e){}
   if(!db){loaded=true;clearTimeout(bootTimer);bootDone();return;}
   startState();
  };
 }
})();
