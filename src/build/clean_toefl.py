import json,re,sys
PAIRS=[
 (r"### TOEFL trap","### Exam trap"),(r"#### 🎯 TOEFL tips","#### 🎯 Exam tips"),(r"TOEFL tips","Exam tips"),
 (r"### The golden rule for TOEFL","### The golden rule"),
 (r"the TOEFL Structure section","grammar questions"),(r"TOEFL Structure","grammar tests"),
 (r"TOEFL Reading and Structure","academic reading and writing"),(r"TOEFL reading passages","academic reading passages"),
 (r"TOEFL texts","academic texts"),(r"Common TOEFL phrases","Common academic phrases"),(r"Other pairs on TOEFL","Other pairs to know"),
 (r"on TOEFL ITP","in exams"),(r"TOEFL ITP","exam"),
 (r"TOEFL stands for Test of English as a Foreign Language\.","IELTS stands for International English Language Testing System."),
 (r"safe TOEFL answer","safe answer"),(r"a TOEFL favorite","an exam favourite"),(r"in TOEFL\b","in exams"),(r"on TOEFL\b","in exams"),
 (r"This is the key TOEFL point","This is the key point"),(r"Many TOEFL errors","Many errors"),(r"Many TOEFL sentence-completion questions","Many sentence-completion questions"),
 (r"TOEFL tests","Exams test"),(r"TOEFL loves","Exams love"),(r"TOEFL likes","Exams like"),(r"TOEFL often changes","Exams often change"),(r"TOEFL swaps","Exams swap"),(r"TOEFL mostly tests","Exams mostly test"),
 (r"Every year TOEFL tests","Exams often test"),(r"TOEFL-style","Exam-style"),(r"In TOEFL,","In exams,"),(r"TOEFL often","Exams often"),(r"TOEFL uses","exams use"),(r"TOEFL repeats","exams repeat"),(r"\(very TOEFL\)","(very common in exams)"),(r"TOEFL also tests","Exams also test"),(r"group of TOEFL errors","group of common errors"),(r"TOEFL checks","Exams check"),(r"on the TOEFL","in exams"),
]
def fix(s):
    for a,b in PAIRS: s=re.sub(a,b,s)
    return s
def walk(o):
    if isinstance(o,str): return fix(o)
    if isinstance(o,list): return [walk(x) for x in o]
    if isinstance(o,dict): return {k:walk(v) for k,v in o.items()}
    return o
for f in sys.argv[1:]:
    s=open(f).read()
    if f.endswith('.json'):
        d=json.loads(s);d=walk(d);open(f,'w').write(json.dumps(d,ensure_ascii=False,separators=(',',':')))
    else:
        open(f,'w').write(fix(s))
    s=open(f).read();left=[m.start() for m in re.finditer('TOEFL',s)]
    print(f,'left',len(left));[print('   ',s[max(0,i-60):i+60].replace('\n',' ')) for i in left[:12]]
