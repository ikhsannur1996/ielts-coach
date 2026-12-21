import json
PARA_RAW="""increase sharply|rise dramatically
a significant decline|a considerable fall
the majority of|most
a small proportion of|a minority of
approximately|roughly
at the same time|simultaneously
because of|owing to
as a result|consequently
however|nevertheless
in addition|furthermore
for example|for instance
the elderly|older people
youngsters|young people
children|minors
employees|staff
employer|company
the government|the authorities
city|urban area
countryside|rural area
cheap|inexpensive
expensive|costly
important|crucial
dangerous|hazardous
enough|sufficient
help|assist
show|demonstrate
use|utilise
buy|purchase
need|require
try|attempt
begin|commence
end|conclude
build|construct
make worse|exacerbate
reduce|cut down on
get rid of|eliminate
find out|discover
look into|investigate
set up|establish
go up|rise
go down|fall
keep|retain
think about|consider
deal with|tackle
point out|indicate
carry out|conduct
depend on|rely on
take part in|participate in
a lot of|a great deal of
very big|enormous
very small|tiny
old|ancient
new|novel
fast|rapid
slow|gradual
often|frequently
rarely|seldom
always|invariably
mainly|primarily
nearly|almost
only|solely
whole|entire
main|principal
clear|evident
possible|feasible
likely|probable
unusual|uncommon
common|widespread
harmful|detrimental
useful|beneficial
problem|issue
reason|cause
result|outcome
aim|goal
way|method
job|occupation
money|funds
pay|salary
rule|regulation
law|legislation
study|research
idea|concept
change|alter
choose|select
allow|permit
stop|prevent
improve|enhance
get|obtain
give|provide
say|state
ask|enquire
answer|respond
hide|conceal
show clearly|reveal
watch|observe
grow|expand
shrink|contract
mix|combine
divide|separate
damage|harm
protect|safeguard
save|conserve
waste|squander
earn|make a living
travel to work|commute
house|dwelling
food|nourishment
illness|disease
doctor|physician
weather|climate conditions
plants and animals|wildlife
pollution|contamination
rubbish|waste
car|vehicle
plane|aircraft
ship|vessel
phone|mobile device
computer|digital device
knowledge|expertise
skill|ability
character|personality
behaviour|conduct
habit|routine
famous|well known
rich|wealthy
poor|disadvantaged
strong|powerful
weak|fragile
worldwide|global
local|regional
nearby|neighbouring
far away|distant
in the past|previously
nowadays|currently
in the future|in years to come
before|prior to
after|following
at first|initially
finally|eventually
suddenly|abruptly
""".strip().split("\n")
PARA=[l.split("|") for l in PARA_RAW]
SB=[
 ["t1","Task 1 · Introduction",["The [bar chart] illustrates [the number of] [X] in [five countries] between [2000] and [2020].","The [table] compares [X] in terms of [Y] in [2010].","The [line graph] shows how [X] changed over a [20]-year period, from [2000] to [2020].","The [diagram] illustrates the process by which [X] is produced.","The [two maps] show how [the town of X] changed between [1990] and the present day."]],
 ["t1","Task 1 · Overview",["Overall, [X] increased considerably, while [Y] fell over the period.","It is clear that [X] was by far the most popular [category] throughout the period.","Overall, the most striking feature is the dramatic rise in [X].","In general, [X] and [Y] followed opposite trends.","Overall, the process consists of [six] main stages, beginning with [X] and ending with [Y].","Overall, the area became much more [residential / developed], with [X] replacing [Y]."]],
 ["t1","Task 1 · Going up",["[X] rose steadily from [10%] to [25%].","There was a sharp increase in [X], which reached [500] in [2015].","[X] climbed dramatically, almost doubling to [80].","[X] saw a gradual rise over the period.","[X] grew rapidly after [2010], peaking at [90] in [2018]."]],
 ["t1","Task 1 · Going down",["[X] fell significantly, from [60] to [35].","There was a steady decline in [X] over the period.","[X] dropped sharply to a low of [5] in [2012].","[X] decreased slightly to around [20%].","By [2020], [X] had halved to [30]."]],
 ["t1","Task 1 · No change and ups and downs",["[X] remained stable at about [40] throughout the period.","[X] stayed relatively constant, at around [15%].","[X] fluctuated between [20] and [30] before levelling off.","After a period of fluctuation, [X] finally stabilised at [50].","[X] was broadly unchanged, at just under [10]."]],
 ["t1","Task 1 · Comparing",["[X] was considerably higher than [Y], at [60%] compared with [25%].","[X] was twice as high as [Y].","In contrast, [Y] accounted for only [10%].","[X] and [Y] were similar, at [30] and [32] respectively.","The figure for [X] was the highest of the [five] countries, whereas [Y] had the lowest.","[X] overtook [Y] in [2010] and remained ahead for the rest of the period."]],
 ["t1","Task 1 · Proportions and numbers",["[X] accounted for the largest share, at [40%].","Just over a quarter of [people] [did X].","Approximately two thirds of [X] came from [Y].","The proportion of [X] who [did Y] was slightly under [half].","[X] made up a relatively small percentage, roughly [one in ten]."]],
 ["t1","Task 1 · Process",["In the first stage, [raw materials] are [collected].","After that, [the mixture] is [heated] to [100°C].","Once [X] has been [cooled], it is [packaged].","At the next stage, [X] is transported to [Y].","Finally, [the product] is [delivered] to [shops].","The process is cyclical, so [X] is then [reused]."]],
 ["t1","Task 1 · Maps",["The [forest] was cleared to make way for [housing].","A new [road] was constructed to the [north] of the [village].","The [school] was extended, and a [car park] was added next to it.","The [farmland] in the [east] was replaced by [a shopping centre].","The [bridge] remained unchanged, but the [harbour] was redeveloped."]],
 ["t2","Task 2 · Introduction",["It is often argued that [X]. This essay will discuss both views before giving my own opinion.","In recent years, [X] has become increasingly common in many countries.","Some people believe that [X], while others argue that [Y].","Although [X] has some advantages, I believe the disadvantages are more significant.","I strongly agree that [X], for the reasons explained below."]],
 ["t2","Task 2 · Giving your opinion",["In my view, [X] is the better approach.","I firmly believe that [X] should [Y].","From my perspective, the benefits of [X] clearly outweigh the drawbacks.","Personally, I would argue that [X].","I am convinced that [X] is the most effective solution."]],
 ["t2","Task 2 · Showing the other side",["Admittedly, [X] can [Y].","It is true that [X]; however, [Y].","While some argue that [X], this view ignores [Y].","Supporters of [X] point out that [Y].","Although this argument has some merit, [X]."]],
 ["t2","Task 2 · Causes",["One major reason for this is [X].","This trend can largely be attributed to [X].","[X] is mainly caused by [Y].","A further factor is that [X].","This is partly because [X]."]],
 ["t2","Task 2 · Effects",["As a result, [X].","This can lead to [X].","Consequently, [people] may [Y].","The most serious consequence is [X].","This has had a significant impact on [X]."]],
 ["t2","Task 2 · Examples",["For example, in [Indonesia], [X].","A good example of this is [X].","This is clearly illustrated by [X].","For instance, [many companies] now [X].","Research has shown that [X]."]],
 ["t2","Task 2 · Adding and contrasting",["Furthermore, [X].","In addition to this, [X].","Not only does [X], but it also [Y].","On the other hand, [X].","In contrast, [X].","Despite [X], [Y]."]],
 ["t2","Task 2 · Solutions",["One effective solution would be to [X].","Governments could address this problem by [X].","Another measure would be to [X].","If [X] were introduced, [Y] would [Z].","This could be achieved by [X]."]],
 ["t2","Task 2 · Conclusion",["In conclusion, although [X], I believe that [Y].","To sum up, the advantages of [X] outweigh its disadvantages.","In conclusion, both [X] and [Y] have a role to play.","Overall, I am convinced that [X], provided that [Y].","To conclude, [X] is a serious problem, but it can be solved by [Y]."]]]
STORIES=[
 ["helper","A person who helped or taught you",["Person"],"Who: a teacher, relative or friend who helped you once.|The moment: one specific day or situation.|What they did: two concrete actions.|Result: what changed for you.|Feeling: why you are still grateful."],
 ["admire","A person you admire",["Person"],"Who: someone you know or a famous person.|What they do or did that is special.|One story that shows their character.|What you learned from them.|How they influence you now."],
 ["place","A place you love",["Place"],"Where it is and how you got there.|What it looks like: 3 details (sounds, colours, people).|What you do there.|One memory from a visit.|Why it is special to you."],
 ["trip","A trip or journey",["Experience or event","Place"],"Where and when, who with.|How you travelled.|One problem or surprise on the way.|The best moment.|What you learned or felt."],
 ["challenge","A challenge or a time you were proud",["Experience or event","Activity, skill or goal"],"The situation and why it was difficult.|What you did step by step.|A moment you nearly gave up.|The result.|How it changed you."],
 ["celebration","A celebration or important event",["Experience or event"],"What it was, when, where.|Who was there.|What happened: food, clothes, activities.|A funny or emotional moment.|Why you remember it."],
 ["object","An object that matters to you",["Object","Media"],"What it is and what it looks like.|Where you got it (gift, bought, inherited).|How you use it.|A memory connected to it.|Why it matters."],
 ["skill","A skill or hobby you learned",["Activity, skill or goal","Media"],"What the skill is.|When and how you started.|Who helped you or what resources you used.|A difficulty you had.|How it helps you now and your next goal."]]
json.dump({"para":PARA,"sb":SB,"stories":STORIES},open("site/content/x20.json","w"),ensure_ascii=False,separators=(",",":"))
print(len(PARA),sum(len(x[2]) for x in SB),len(STORIES))
