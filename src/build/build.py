import re,sys
src=open('artifact-files/aa22e277-11a4-439c-98d2-613898457dff/index.html').read()
toefl=open('artifact-files/db07c968-7573-4f7e-8be8-2339f62f72c0/index.html').read().split('\n')
v3=open('build/v3.js').read()+'\n'+open('build/v4.js').read()+'\n'+open('build/v6.js').read()+'\n'+open('build/v7.js').read()+'\n'+open('build/v8.js').read()+'\n'+open('build/v9.js').read()+'\n'+open('build/v10.js').read()+'\n'+open('build/v11.js').read()+'\n'+open('build/v12.js').read()+'\n'+open('build/v13.js').read()+'\n'+open('build/v14.js').read()+'\n'+open('build/v15.js').read()+'\n'+open('build/v16.js').read()+'\n'+open('build/v17.js').read()+'\n'+open('build/v18.js').read()+'\n'+open('build/v19.js').read()+'\n'+open('build/v20.js').read()+'\n'+open('build/v21.js').read()+'\n'+open('build/v22.js').read()
def rep(old,new,count=1):
    global src
    n=src.count(old)
    assert n==count,(old[:80],n)
    src=src.replace(old,new)
rep("if(J(TESTS.L[0])&&S.exams.L1)h+='<div class=\"note\">You have already taken Listening Test 1 and Reading Test 1, so your score may be higher than on a new test. More tests will be added.</div>';","if(J(TESTS.L[0])&&fullAllTaken())h+='<div class=\"note\">You have already taken every full Listening and Reading test in the app, so your score may be higher than on a new test.</div>';else if(S.exams.L1||S.exams.R1)h+='<div class=\"note\">The mock uses a Listening and Reading test you have not taken yet.</div>';")
# 1 theme
rep(':root{--bg:#f7f7f5;--card:#fff;--text:#1d1d1b;--muted:#6b6b66;--line:#e3e2dd;--accent:#2f5bd3;--accent-soft:#e8eefc;',':root{--bg:#f7f7f5;--card:#fff;--text:#1d1d1b;--muted:#6b6b66;--line:#e3e2dd;--accent:#0e6b7f;--accent-soft:#e1f1f4;')
rep('--accent:#7d9cf0;--accent-soft:#232c45;','--accent:#5cc3d8;--accent-soft:#17323a;')
theme_css='\n'.join(toefl[167:171])
extra_css=theme_css+'''
nav button{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media (max-width:767px){nav button{font-size:10px;padding:8px 0 10px}nav button span{font-size:19px}}
.gmap{display:grid;grid-template-columns:repeat(auto-fill,minmax(40px,1fr));gap:6px;margin:6px 0 12px}
.gm{font:inherit;font-size:13px;font-weight:600;padding:9px 0;border-radius:8px;border:1.5px solid var(--line);background:var(--card);color:var(--muted);cursor:pointer}
.gm.ok{background:var(--ok-soft);border-color:var(--ok);color:var(--ok)}
.gm.warn{background:var(--warn-soft);border-color:var(--warn);color:var(--warn)}
.gm.bad{background:var(--bad-soft);border-color:var(--bad);color:var(--bad)}
.gm.cur{outline:2.5px solid var(--accent);outline-offset:1px}
.xr{line-height:2.6}
.xrp{display:inline-flex;flex-direction:column;align-items:center;border-bottom:3px solid;padding:0 3px;margin:0 2px;line-height:1.4}
.xrp small{font-size:11px;font-weight:700}
u.we{text-decoration-thickness:2px;text-underline-offset:3px}
sup.we{font-size:11px;font-weight:700;color:var(--accent);margin-left:1px}
.qclock{font-weight:700;font-variant-numeric:tabular-nums;color:var(--warn);text-align:right;margin:-6px 0 8px}
.skillgrid .card.tap:focus{outline:2px solid var(--accent)}
.ring44{display:flex;align-items:center;gap:14px}.ring44 svg{flex:0 0 auto}.ring44 .rt{font-weight:700;font-size:15px}.ring44 .rs{font-size:13px;color:var(--muted)}
.score{font-size:44px;font-weight:800;line-height:1.1}
.sgrid{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}.sgrid .stat{min-width:0;text-align:center;padding:8px 4px}
.mesaved{display:inline-flex;align-items:center;gap:8px;font:inherit;font-size:12px;color:var(--muted);margin:14px 0 4px;padding:4px 6px;border:0;background:none;cursor:pointer;text-align:left}.mesaved::before{content:"";width:10px;height:10px;border-radius:50%;background:var(--ok);flex:none}.mesaved.busy::before{background:var(--warn)}.mesaved.bad::before{background:var(--bad)}.mesaved.bad{color:var(--bad)}
#saveSig,#wsaveSig{display:none!important}
.vlvl{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.vlvi{display:flex;align-items:center;gap:8px;padding:10px 12px;border:1.5px solid var(--line);border-radius:12px;cursor:pointer;background:var(--card)}.vlvi.on{border-color:var(--accent,#0f766e);background:color-mix(in srgb,var(--accent,#0f766e) 10%,var(--card))}.vlvi input{width:20px;height:20px;margin:0;accent-color:var(--accent,#0f766e)}.vlvi span{font-size:13px}
.bmkb{font:inherit;font-size:13px;font-weight:600;padding:4px 10px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--text);cursor:pointer}.bmkb.on{border-color:#d97706;color:#b45309;background:#fef3c7}
.repv h1{font-size:22px;color:var(--accent)}.repv .m{color:var(--muted)}.repv table{border-collapse:collapse;width:100%;font-size:14px}.repv th,.repv td{border:1px solid var(--line);padding:6px 8px;text-align:left}.repv .g{display:grid;grid-template-columns:repeat(2,1fr);gap:8px}.repv .g div{border:1px solid var(--line);border-radius:12px;padding:10px;text-align:center}.repv .g b{display:block;font-size:22px;color:var(--accent)}.repv .g span{font-size:12px;color:var(--muted)}.repv .bars{display:flex;gap:6px;align-items:flex-end;height:120px}.repv .bars div{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;font-size:11px;color:var(--muted)}.repv .bars i{display:block;width:100%;background:var(--accent);border-radius:6px 6px 0 0;min-height:2px}.repv .bars em{font-style:normal}
@media print{body.printrep *{visibility:hidden!important}body.printrep .repv,body.printrep .repv *{visibility:visible!important}body.printrep .repv{position:absolute;left:0;top:0;width:100%;border:0;box-shadow:none}}
#srchBtn{position:fixed;top:4px;right:28px;width:34px;height:34px;border-radius:50%;border:1px solid var(--line);background:var(--card);font-size:16px;cursor:pointer;z-index:6;display:flex;align-items:center;justify-content:center;padding:0}
.gfc{min-height:180px;display:flex;flex-direction:column;justify-content:center;text-align:center;cursor:pointer}
.tgrid{display:grid;gap:12px}.tgrid>.card{margin:0}@media (min-width:768px){.tgrid{grid-template-columns:1fr 1fr}}
.plist li{padding-top:9px;padding-bottom:9px}.plist li .muted{font-size:13px}
.rcrow{display:flex;gap:8px;flex-wrap:wrap}.rcrow .dinput{flex:1 1 180px;width:auto;min-width:0}
h1.rch{font-size:24px;margin:4px 0 6px}
.rcbar{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 4px}.rcbar .btn.small{margin:0}.rcclk{font-variant-numeric:tabular-nums;font-size:17px}.rcfs{margin-left:auto;display:flex;gap:6px}.rcfs .pill{padding:5px 11px}
.rcbody{font-family:Georgia,"Source Serif 4","Times New Roman",serif;line-height:1.75;padding:16px 18px}.rcbody p{margin:0 0 1em}.rcbody p:last-child{margin:0}
.rcbody .w{cursor:pointer;border-radius:3px}@media (hover:hover){.rcbody .w:hover{background:var(--accent-soft)}}
.rcbody .w.v,.rcv{text-decoration:underline dotted var(--accent);text-underline-offset:4px;text-decoration-thickness:2px}
.rcbody .w.s,.rcs{background:var(--warn-soft);border-radius:3px}.rcbody .w.act{background:var(--accent);color:#fff}
.rcadd{font:inherit;font-size:13px;font-weight:600;padding:5px 10px;border-radius:999px;border:1.5px solid var(--line);background:var(--card);color:var(--text);cursor:pointer;white-space:nowrap}.rcadd.on{border-color:transparent;color:var(--ok);background:none;cursor:default}
.rctbl{overflow-x:auto;border:1px solid var(--line);border-radius:12px;background:var(--card)}.rctbl td{vertical-align:top}.rclist .rcadd{flex:none}
#rcPop{display:none;position:fixed;z-index:8;left:0;right:0;bottom:calc(58px + env(safe-area-inset-bottom));margin:0;border-radius:16px 16px 0 0;box-shadow:0 -6px 24px rgba(0,0,0,.18);max-height:60vh;overflow:auto}
@media (min-width:768px){#rcPop{right:auto;bottom:auto;width:340px;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,.18)}}
.stepper{display:flex;align-items:center;gap:8px}.stepper button{font:inherit;font-weight:700;width:38px;height:38px;border-radius:10px;border:1.5px solid var(--line);background:var(--card);color:var(--text);cursor:pointer}.stepper b{min-width:44px;text-align:center;font-size:18px}
.plist li{display:flex;gap:10px;align-items:flex-start}.plist .pck{flex:none;margin-top:2px}
.skillgrid .card.tap b{display:block}
#saveSig{position:fixed;top:8px;right:10px;width:10px;height:10px;padding:0;border:0;border-radius:50%;background:var(--ok);font-size:0;cursor:pointer;z-index:6}
#saveSig::before{content:"";position:absolute;inset:-12px}
#saveSig.busy{background:var(--warn)}
#saveSig.bad{background:var(--bad);width:14px;height:14px;box-shadow:0 0 0 3px var(--bad-soft);animation:sigp 1.2s infinite}
@keyframes sigp{50%{opacity:.45}}
@media (min-width:768px){#saveSig{position:static;margin-top:auto;margin-bottom:16px;width:auto;height:auto;border-radius:999px;font-size:12px;padding:4px 10px;background:var(--card);color:var(--muted);border:1px solid var(--line);align-self:center}#saveSig::before{display:none}#saveSig.bad{width:auto;height:auto;background:var(--bad-soft);color:var(--bad);border-color:var(--bad);box-shadow:none}}
'''
rep('<div class="wrap" id="app"><div class="spinner"></div></div>','<div class="wrap" id="app"><div class="spinner"></div></div>\n<div class="wrap" id="wapp" style="display:none"></div>')
rep('</style>\n</head>',extra_css+'</style>\n</head>')
# 2 nav
nav_old=src[src.index('<nav id="nav">'):src.index('</nav>')+6]
src=src.replace(nav_old,'''<nav id="nav">
<button data-v="home" class="on"><span>🏠</span>Today</button>
<button data-v="words"><span>🔤</span>Words</button>
<button data-v="grammar"><span>✏️</span>Grammar</button>
<button data-v="ielts"><span>🎓</span>IELTS</button>
<button data-v="me"><span>📈</span>Me</button>
</nav>''')
# 3 go
m=re.search(r'var tab=\{home:"home".*?\}\[r\.v\];',src); assert m
src=src.replace(m.group(0),'var tab=tabOf(r);')
rep('function go(r){stopTimer();','function go(r){if(r&&r.v==="skills")r={v:{listening:1,reading:1,writing:1,speaking:1}[CURTAB]?CURTAB:"ielts"};if(wordsRoute(r))return;stopTimer();')
# 4 render map
rep(' var f={home:vHome,',' applyTheme();\n var f={home:vHome,rcoach:vRcoach,gflash:vGflash,cheat:vCheat,dict:vDict,search:vSearch,path:vPath,spath:vSPath,slesson:vSLesson,pplace:vPPlace,journey:vJourney,gloss:vGloss,about:vAbout,wbank:vWBank,wt1:vWT1,wlad:vWLad,weak:vWeak,slad:vSLad,wfocus:vWFocus,shadow:vShadow,hist:vHist,wbank_lad:vWBankLad,wcourse:vWCourse,progress:vProgress,trf:vTrf,lsprint:vLSprint,psprint:vPSprint,wphr:vWPhr,story:vStory,pronrep:vPronRep,examiner:vExaminer,countdown:vCountdown,qtypes:vQtypes,mwords:vMwords,welcome:vWelcome,mreport:vMreport,remind:vRemind,audio:vAudio,simrules:vSimRules,outs:vOuts,est:vEst,report:vReport,archive:vArchive,arc:vArc,bank:vBank,bmk:vBmk,ielts:vIelts,achieve:vAchieve,backup:vBackup,listening:vListening,reading:vReading,speaking:vSpeaking,gmap:vGmap,gxray:vGxray,grw:vGrw,models:vModels,model:vModel,plan:vPlan,bands:vBands,')
# 5 quiz
rep('''h+='<div style="font-size:18px;font-weight:600;margin:6px 0 10px">'+esc(it.q)+'</div>';''','''h+='<div style="font-size:18px;font-weight:600;margin:6px 0 10px">'+qFmt(it.q)+'</div>';''')
rep(''' app.innerHTML=h;bindSay();
 on("play",function(){speakScript(pass,0.95);});''',''' app.innerHTML=h;bindSay();quizExtras();
 on("play",function(){speakScript(pass,0.95);});''')
rep('''if(wrong.length){h+='<h2>Review your mistakes</h2>'+(cfg.mode!=="mistakes"?'<div class="muted">Saved to your mistake notebook.</div>':'');wrong.forEach(function(x){h+='<div class="card"><div style="font-weight:600">'+esc(x.it.q)+''','''if(wrong.length){h+='<h2>Review your mistakes</h2>'+(cfg.mode!=="mistakes"?'<div class="muted">Saved to your mistake notebook.</div>':'');wrong.forEach(function(x){h+='<div class="card"><div style="font-weight:600">'+qFmt(x.it.q)+''')
rep("'<div style=\"color:var(--bad)\">Your answer: '+esc(x.it.o[x.a])+'</div>'","(x.a>=0?'<div style=\"color:var(--bad)\">Your answer: '+esc(x.it.o[x.a])+'</div>':'<div style=\"color:var(--bad)\">Time ran out</div>')")
# grammar stats for any quiz with gt items (old quizzes ignore)
rep("'</span></div><div style=\"font-weight:600;margin-top:6px\">'+esc(m.q)+'</div>","'</span></div><div style=\"font-weight:600;margin-top:6px\">'+qFmt(m.q)+'</div>")
# 6 Academic only
rep('if(!S.module)S.module="AC";','S.module="AC";')
# 7 module
rep('/* ---------- Boot ---------- */',v3+'\n/* ---------- Boot ---------- */')
rep('models:"writing",model:"writing",','models:"writing",model:"writing",wbank:"writing",wt1:"writing",wlad:"writing",weak:"ielts",slad:"speaking",wfocus:"writing",wbank_lad:"writing",shadow:"speaking",hist:"ielts",wcourse:"writing",progress:"me",lsprint:"listening",psprint:"reading",wphr:"writing",story:"speaking",pronrep:"speaking",')

# ---- v5 backend
oldsave=src[src.index('function save(){\n if(!stateRef)return Promise.resolve();\n var body'):src.index('function hashq(s)')]
src=src.replace(oldsave,'')
src=src.replace('/* ---------- helpers ---------- */','/* ---------- helpers ---------- */\n'+open('build/save5.js').read(),1)
bs=src.index('function bootDone(){');be=src.index('if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot)')
src=src[:bs]+open('build/boot5.js').read()+src[be:]
src=src.replace('backBtn("Skills")','backBtn("Back")')
open('build/index.html','w').write(src)
print(len(src))

src=open('build/index.html').read().replace('24 Part 1 topics · 60 cue cards with Part 3','40 Part 1 topics · 99 cue cards with Part 3');open('build/index.html','w').write(src)
