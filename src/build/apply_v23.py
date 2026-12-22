"""Apply v23 (one explanation card for the whole app) to site/index.html and site/words.js.

  python3 src/build/apply_v23.py
It replaces the old inline explanations with calls to the card functions in
v23.js, then inserts v23.js before the boot code. Run it once: it stops if
v23 is already in the file."""
import pathlib, re
root = pathlib.Path(__file__).resolve().parents[2]
html = root / "site/index.html"; words = root / "site/words.js"
t = html.read_text(); w = words.read_text(); stage = (root / "src/build/v23.js").read_text()
assert stage.splitlines()[0].strip() not in t, "already applied"

def sub(s, old, new, n=1):
    assert s.count(old) == n, (s.count(old), old[:120])
    return s.replace(old, new)

# --- quiz question, quiz result, mistake notebook ---
t = sub(t, """'<div class="expl">'+(picked===it.a?'✅ Correct. ':'❌ Not quite. ')+esc(it.e)+'</div><button""", """xcQuiz(it,picked)+'<button""")
t = sub(t, """+(x.a!=null?(x.a>=0?'<div style="color:var(--bad)">Your answer: '+esc(x.it.o[x.a])+'</div>':'<div style="color:var(--bad)">Time ran out</div>'):'')+'<div style="color:var(--ok)">Correct: '+esc(x.it.o[x.it.a])+'</div><div class="muted" style="margin-top:4px">'+esc(x.it.e)+'</div></div>'""",
  """+xcItem(x.it,x.a,{src:x.it.gt?"":cfg.title,ctx:x.it.p>=0&&quiz.passages?quiz.passages[x.it.p]:""})+'</div>'""")
t = sub(t, """<div style="color:var(--ok)">✓ '+esc(m.o[m.a])+'</div><div class="muted">'+esc(m.e)+'</div></div>'""", """<details class="xcd"><summary>✓ '+esc(m.o[m.a])+'</summary>'+xcItem(m,m.a,{rev:1,sec:m.src||"Quiz",src:m.src})+'</details></div>'""")
# --- archive, bookmarks, flashcards, placement ---
t = sub(t, """+(it.u!=null&&!ok?'<div style="color:var(--bad)">Your answer: '+esc(it.o[it.u])+'</div>':'')+'<div style="color:var(--ok)">Correct: '+esc(it.o[it.a])+'</div>'+(it.e?'<div class="muted" style="margin-top:4px">'+esc(it.e)+'</div>':'')+'</div>'""", """+xcItem(it,it.u,{src:it.gt?"":a.title})+'</div>'""")
t = sub(t, """+'<div style="color:'+(q.ok?'var(--ok)':'var(--bad)')+'">Your answer: '+(q.u?esc(q.u):'<i>blank</i>')+'</div>'+(!q.ok?'<div style="color:var(--ok)">Correct: '+esc(q.c)+'</div>':'')+(q.ev?'<div class="muted" style="margin-top:4px">Proof in the text: “'+esc(q.ev)+'”</div>':'')+'</div>'""", """+xcSaved(q,a.skill)+'</div>'""")
t = sub(t, """+'</div><div style="color:var(--ok)">Answer: '+esc(b.c||"")+'</div>'+(b.ev?'<div class="muted">Proof: “'+esc(b.ev)+'”</div>':''):""", """+'</div>'+xcSaved(b,b.skill):""")
t = sub(t, """<div style="color:var(--ok)">Answer: '+esc(b.o[b.a])+'</div>'+(b.e?'<div class="muted">'+esc(b.e)+'</div>':'')""", """<details class="xcd"><summary>✓ '+esc(b.o[b.a])+'</summary>'+xcItem(b,b.a,{rev:1,src:b.gt?"":b.src})+'</details>'""")
t = sub(t, """(x.e?'<div class="muted" style="margin-top:6px">'+esc(x.e)+'</div>':'')""", """'<div class="muted" style="margin-top:6px">'+esc(x.e||"")+'</div>'""")
t = sub(t, """'<div class="expl">'+(a===x.a?'✅ ':'❌ ')+esc(x.e)+'</div>'+(x.say?""", """xcItem(x,a,{sec:PTH_NAME[k]+" · Level "+x.lv,ctx:x.say||x.text||""})+(x.say?""")
# --- sentence builder and rewrite drill ---
t = sub(t, """'<div class="expl">'+(SBS.checked?'✅ Correct.':'❌ Model order: <b>'+esc(it)+'.</b>')+'</div>""", """xcard({sec:"Writing · Sentence order",st:SBS.checked?"r":"w",you:SBS.checked?"Your order is correct.":"Your order is not correct.",ans:SBS.checked?"":esc(it)+"."})+'""")
t = sub(t, """h+='<div class="expl">'+(r.ok?'✅ ':'❌ ')+esc(r.feedback)+'</div><div class="card"><b>Model answer</b><p>'+esc(t.model)+'</p></div>""", """h+='<div class="card">'+(GRW.ans?fxCard({wrong:GRW.ans,right:t.model,why:r.feedback},{sec:"Grammar · Sentence rewriting",yl:r.ok?"Your sentence (correct)":"Your sentence",rl:"Model answer",ok:r.ok}):'<b>Model answer</b><p>'+esc(t.model)+'</p>')+'</div>""")
# --- corrections in Writing and Speaking feedback ---
FX = """r.fixes.map(function(f){return '<div style="margin:8px 0"><div style="color:var(--bad)"><s>'+esc(f.wrong)+'</s></div><div style="color:var(--ok)">'+esc(f.right)+'</div><div class="muted">'+esc(f.why)+'</div></div>';}).join("")"""
L = t.split("\n"); n = 0
for i, l in enumerate(L):
    if FX in l:
        n += 1
        o = "" if "h+='<h3>Corrections" in l and "sample" not in l and i > 1000 and i < 1100 else (',{sp:k==="S"}' if i < 1000 else ",{sp:1}")
        L[i] = l.replace(FX, "fxCards(r.fixes" + o + ")")
assert n == 5, n
t = "\n".join(L)
t = sub(t, FX.replace("r.fixes.map", "(r.fixes||[]).map"), "fxCards(r.fixes)")
i = t.index("""(r.fixes||[]).map(function(f){var tn=+f.topic;return"""); j = t.index("""+'</div>';}).join("")""", i)
t = t[:i] + """fxCards(r.fixes,{extra:function(f){var tn=+f.topic;return tn>=1&&tn<=45?'<button class="btn ghost small" data-gt="'+tn+'">📘 Lesson: Topic '+tn+' · '+esc(topicTitle(tn))+'</button>':'';}})""" + t[j + len("""+'</div>';}).join("")"""):]
OLD = r'\"wrong\":string,\"right\":string,\"why\":string'
c = t.count(OLD); assert c >= 7, c
t = t.replace(OLD, OLD + r',\"check\":string (a short question to ask yourself when you check your work, max 12 words),\"rule\":string (the general rule with one short example, max 20 words)')
i = t.index("""pop.innerHTML='<div class="muted" style="font-size:12px"""); j = t.index("});", i)
t = t[:i] + """pop.innerHTML=fxCard({wrong:m.getAttribute("data-fxw"),right:m.getAttribute("data-fxr"),why:m.getAttribute("data-fxy"),crit:c});""" + t[j:]
t = sub(t, """<div style="margin:6px 0"><b>You:</b> '+esc(t.a||"")+'</div><div style="color:var(--ok)"><b>Band '+fb(Math.min(9,Math.floor(r.band)+1))+':</b> '+esc(x.text)+'</div><div class="muted">'+esc(x.why||"")+'</div></div>'""", """<div class="xcp"><small>You said</small>'+esc(t.a||"")+'</div><div class="xcp ok"><small>Band '+fb(Math.min(9,Math.floor(r.band)+1))+'</small>'+esc(x.text)+'</div>'+(x.why?'<div class="xck">💡 '+esc(x.why)+'</div>':'')+'</div>'""")
# --- "Your turn" feedback in path lessons ---
t = sub(t, r'''\"fix\":[2 to 4 short, specific corrections or improvements, quoting their words],''', r'''\"fix\":[1 to 3 short, specific improvements that are not simple corrections],\"fixes\":[2 to 4 corrections {\"wrong\":their exact words,\"right\":string,\"why\":string,\"check\":a short question to ask yourself when you check your work,\"rule\":the general rule with one short example}],''')
t = sub(t, "fix:(r&&r.fix||[]).slice(0,5).map(String),", "fix:(r&&r.fix||[]).slice(0,5).map(String),fixes:(Array.isArray(r&&r.fixes)?r.fixes:[]).slice(0,5),")
t = sub(t, """+(fb.better?'<h3>A stronger version""", """+(fb.fixes&&fb.fixes.length?'<h3>Corrections</h3>'+fxCards(fb.fixes,{sp:k==="S"}):'')+(fb.better?'<h3>A stronger version""")
i = t.index("function xplGet(n)"); j = t.index("""if(!o.why)throw {code:"bad"};""", i)
t = t[:j] + "xcExtra(x,o);if(c.g.in==='gap'&&c.opts[1])o.u=c.opts[1];" + t[j:]
B = "/* ---------- Boot ---------- */"
t = sub(t, B, stage.rstrip() + "\n\n" + B)
# --- Words tab ---
w = sub(w, """'<div class="expl">'+(picked===it.a?'✅ Correct. ':'❌ Not quite. ')+esc(it.e)+(it.sec""", """window.__xc?'<div class="expl xcx">'+window.__xc.card({q:it.q,o:it.o,a:it.a,e:it.e,s:"V"},picked,{g:false})+'</div>':'<div class="expl">'+(picked===it.a?'✅ Correct. ':'❌ Not quite. ')+esc(it.e)+(it.sec""")
w = sub(w, """'<div class="muted" style="margin-top:4px">'+esc(it.e)+'</div>')+(mode!=="review\"""", """(window.__xc?window.__xc.card({q:it.q,o:it.o,a:it.a,e:it.e,s:"V"},x.a,{g:false}):'<div class="muted" style="margin-top:4px">'+esc(it.e)+'</div>'))+(mode!=="review\"""")
T = "<title>IELTS Coach</title>"
t = sub(t, T, T + '\n<meta name="claude:search" content="IELTS Academic study app for Indonesian learners aiming for band 6.5 to 9. It has daily routines, grammar and vocabulary lessons, full Listening and Reading tests, Writing and Speaking banks with band examples, and clear explanation cards for every answer. Teal design with bottom tabs, light and dark.">')
html.write_text(t); words.write_text(w); print("applied v23")
