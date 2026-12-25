from lib import *
P1="""Agent: Good afternoon, Coastline Cottages, how can I help?
Woman: Hello, I saw one of your cottages online and I'd like to book it for a week.
Agent: Certainly. Which one were you interested in?
Woman: The one called Seaview, in the village of Portloe.
Agent: Ah yes, that's one of our most popular. Can I take your name?
Woman: It's Karen Doyle - D-O-Y-L-E.
Agent: Thank you. And which week were you thinking of?
Woman: The week beginning the sixth of September.
Agent: Let me see... I'm afraid that week is already booked. The week after, from the thirteenth, is free though.
Woman: That works for us. How many does it sleep?
Agent: Seaview sleeps six, in three bedrooms. The price for that week is six hundred and fifty pounds.
Woman: And is there anything extra to pay?
Agent: There's a cleaning fee of forty pounds, and if you want to bring a dog, that's an extra twenty-five pounds.
Woman: We won't have a dog, but my parents might visit. Is there parking?
Agent: Yes, there's space for two cars at the cottage, and more in the village square.
Woman: Great. What about the beach - how far is it?
Agent: It's about a ten-minute walk, straight down the hill.
Woman: Lovely. And when can we arrive?
Agent: Check-in is from three o'clock on the Saturday, and we ask guests to leave by ten the following Saturday.
Woman: One more question - is the cottage heated? September can be chilly.
Agent: Yes, there's central heating, and a wood-burning stove in the living room, with logs provided.
Woman: Perfect. I'll go ahead and book it.
Agent: Wonderful. I'll just need a deposit of one hundred pounds to confirm."""
P2="""Hello, and thanks for coming to this open day at the new Riverside Leisure Centre. I'm Priya, the manager, and I'll tell you a bit about what we offer before you have a look round.
The centre opened just three weeks ago, replacing the old swimming baths that many of you will remember. It cost twelve million pounds to build, most of which came from the local council, with the rest raised by community groups.
Let me start with the pool. It's a twenty-five metre pool with six lanes, and there's a separate small pool for toddlers. The main pool is open from six in the morning, which is earlier than the old one, so people can swim before work. On Monday and Wednesday evenings, two lanes are kept for adults only.
Upstairs we have the fitness suite, with the latest equipment, and two studios for classes such as yoga and dance. All our classes are free for members in the first month. After that, most classes are included in membership, but a few specialist ones, like the climbing sessions, cost extra.
Speaking of climbing, our climbing wall is the tallest in the county, at twelve metres. It's suitable for beginners and experts, but everyone must attend a short safety session before their first climb.
The cafe on the ground floor serves hot food until eight in the evening, and we've made a point of keeping the prices low, because we want families to be able to afford to eat here.
Now, membership. There are three types. The Standard membership gives you the gym and the pool. The Plus membership adds all the classes, and the Family membership covers two adults and up to three children. If you join today, there's no joining fee, which normally costs thirty pounds.
Finally, let me mention some of the activities we run. The early-morning swim club meets at six and is aimed at serious swimmers training for competitions. The after-school club is for children aged five to eleven and is always fully booked, so do put your name on the list early. The over-sixties group meets on Tuesday afternoons and is as much about socialising as exercise, with tea and biscuits afterwards. The weekend family sessions let parents and children use the pool together with inflatable games. There's also a lunchtime relaxation class, which is new and still has plenty of spaces."""
P3="""Tutor: Right, Hannah and Leo, you wanted to talk through your ideas for the group psychology project.
Hannah: Yes. We've got three possible topics, but we can't decide.
Leo: The first idea is about how music affects concentration while studying.
Tutor: That's a popular area. The difficulty is that it's been done so many times, it might be hard to find anything new.
Hannah: That's what worried us. The second idea is about whether people remember things better if they write by hand or type.
Tutor: Now that's more interesting, and quite topical. The challenge there would be designing a fair test.
Leo: And the third is about how the colour of a room affects mood.
Tutor: Hmm. The problem with that one is measuring mood reliably. It's harder than it sounds.
Hannah: So you'd recommend the handwriting one?
Tutor: I think it's the strongest, yes. Now, how would you collect your data?
Leo: We thought we'd use a questionnaire.
Tutor: For this, I'd actually suggest an experiment rather than a questionnaire. Give people something to learn, then test them. A questionnaire would only tell you what people believe, not what actually happens.
Hannah: That makes sense.
Tutor: How many participants were you thinking of?
Leo: About twenty.
Tutor: I'd aim for at least thirty if you can, so your results mean something.
Hannah: OK. And how long should the written report be?
Tutor: Three thousand words, not including the appendices. And don't forget ethical approval - you'll need consent forms from everyone.
Leo: Right. When's it due?
Tutor: The end of term, but I'd like to see a plan in two weeks.
Tutor: Now, who's doing what? Hannah, are you happy to design the experiment?
Hannah: Yes, I'll do that.
Leo: And I'll organise the participants and book the room.
Hannah: I'll also write the introduction.
Leo: And I'll do the results section, since I'm better at statistics.
Tutor: And the discussion?
Hannah: We'll write that together.
Tutor: Perfect. That sounds like a good plan."""
P4="""Lecturer: Today I want to talk about something you probably have on your table at home but rarely think about: salt. For most of history, salt was one of the most valuable substances on Earth, and its story tells us a lot about trade, power and even language.
Let's start with why it mattered so much. Before refrigerators, salt was the main way of preserving food. Meat and fish could be kept for months if they were packed in salt, which meant people could survive the winter and sailors could travel long distances. A reliable supply of salt was therefore essential to any community.
Because it was so valuable, salt was often used in place of money. Roman soldiers, for example, were sometimes paid partly in salt, and our word 'salary' comes from the Latin word for salt. In parts of Africa, salt was once traded for gold, weight for weight.
Salt also shaped where cities grew. Many towns were founded near natural salt springs or mines, and some still carry old words for salt in their names. The Austrian city of Salzburg, for instance, means simply 'salt town'.
How was salt obtained? There were three main methods. The oldest was simply to collect it from the sea, by letting sea water evaporate in shallow pools in hot countries. The second was to dig it out of the ground, from deposits left by ancient seas; some of these mines were enormous. The third was to pump water into underground salt and then boil away the water, a method used in cooler, wetter countries.
Governments were quick to see that, because everyone needed salt, taxing it was an easy way to raise money. Such taxes were deeply unpopular. In France, the hated salt tax was one of the causes of the revolution of 1789. And in India, Gandhi's famous march to the sea in 1930, to make salt without paying tax, became a turning point in the struggle for independence.
Today, of course, salt is cheap, and we produce far more than we need. But its history reminds us that something we now take for granted was once worth fighting, and even dying, for."""
T={"id":"L8","skill":"L","title":"Listening Test 8","parts":[
{"n":1,"title":"Part 1","about":"A phone call to book a holiday cottage","text":P1,"groups":[
 gap("form",1,6,"Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Customer name: Karen {1}\nCottage: Seaview, in the village of {2}\nWeek beginning: {3} September\nPrice for the week: GBP {4}\nCleaning fee: GBP {5}\nDeposit to confirm: GBP {6}",
 [(["doyle"],"It's Karen Doyle"),(["portloe"],"in the village of Portloe"),(["13th","thirteenth","13"],"The week after, from the thirteenth, is free"),(["650"],"six hundred and fifty pounds"),(["40","forty"],"There's a cleaning fee of forty pounds"),(["100"],"a deposit of one hundred pounds to confirm")],
 title="Coastline Cottages: booking"),
 gap("note",7,10,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "The cottage sleeps {7} people\nParking: space for {8} cars at the cottage\nThe beach is a {9}-minute walk away\nHeating: central heating and a wood-burning {10}",
 [(["six","6"],"Seaview sleeps six, in three bedrooms"),(["two","2"],"there's space for two cars at the cottage"),(["ten","10"],"It's about a ten-minute walk"),(["stove"],"a wood-burning stove in the living room")])]},
{"n":2,"title":"Part 2","about":"A talk about a new leisure centre","text":P2,"groups":[
 mc(11,15,"Choose the correct letter, A, B or C.",[
 ("The leisure centre opened",["three weeks ago.","three months ago.","last year."],0,"The centre opened just three weeks ago"),
 ("Most of the money to build it came from",["community groups.","the local council.","national government."],1,"most of which came from the local council"),
 ("The main pool opens at",["six in the morning.","eight in the morning.","nine in the morning."],0,"The main pool is open from six in the morning"),
 ("Which activity costs members extra?",["yoga classes","climbing sessions","using the gym"],1,"like the climbing sessions, cost extra"),
 ("Before climbing for the first time, everyone must",["pay a fee.","attend a safety session.","book online."],1,"everyone must attend a short safety session before their first climb")]),
 sel("match",16,20,"What does the speaker say about each activity? Choose FIVE answers from the box and write the correct letter, A-F, next to Questions 16-20.",
 ABC(["It is for competitive swimmers.","It is always full.","It includes refreshments.","It is for very young children only.","Parents and children take part together.","It still has places available."]),
 [("the early-morning swim club","A","aimed at serious swimmers training for competitions"),("the after-school club","B","is always fully booked"),("the over-sixties group","C","with tea and biscuits afterwards"),("the weekend family sessions","E","let parents and children use the pool together"),("the lunchtime relaxation class","F","still has plenty of spaces")])]},
{"n":3,"title":"Part 3","about":"Two students choose a psychology project with their tutor","text":P3,"groups":[
 mc(21,25,"Choose the correct letter, A, B or C.",[
 ("What is the problem with the first topic?",["It is too difficult.","It has been studied many times.","It is not interesting."],1,"it's been done so many times"),
 ("The tutor says the challenge of the handwriting topic is",["finding participants.","designing a fair test.","measuring memory."],1,"The challenge there would be designing a fair test"),
 ("Why does the tutor advise against the room-colour topic?",["Mood is hard to measure.","It is too expensive.","It has no value."],0,"The problem with that one is measuring mood reliably"),
 ("Instead of a questionnaire, the tutor recommends",["interviews.","an experiment.","observation."],1,"I'd actually suggest an experiment rather than a questionnaire"),
 ("How many participants does the tutor advise?",["at least twenty","at least thirty","about fifty"],1,"I'd aim for at least thirty if you can")]),
 sel("match",26,30,"Who will do each task? Choose the correct letter, A, B or C, next to Questions 26-30.",[["A","Hannah"],["B","Leo"],["C","both students"]],
 [("design the experiment","A","are you happy to design the experiment?"),("organise the participants","B","I'll organise the participants and book the room"),("write the introduction","A","I'll also write the introduction"),("do the results section","B","I'll do the results section"),("write the discussion","C","We'll write that together")])]},
{"n":4,"title":"Part 4","about":"A lecture on the history of salt","text":P4,"groups":[
 gap("note",31,36,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Why salt was valuable\n- before fridges, it was the main way of {31} food\n- it allowed people to survive the {32} and sailors to travel far\nSalt as money\n- the word '{33}' comes from the Latin for salt\n- in Africa, salt was traded for {34}, weight for weight\nSalt and cities\n- towns grew near salt springs or {35}\n- 'Salzburg' means 'salt {36}'",
 [(["preserving"],"salt was the main way of preserving food"),(["winter"],"people could survive the winter"),(["salary"],"our word 'salary' comes from the Latin word for salt"),(["gold"],"salt was once traded for gold"),(["mines"],"founded near natural salt springs or mines"),(["town"],"means simply 'salt town'")],
 title="The history of salt"),
 gap("summary",37,40,"Complete the summary below. Write ONE WORD ONLY for each answer.",1,
 "There were three ways to obtain salt: letting sea water {37} in shallow pools; digging it from underground {38} left by ancient seas; or pumping water into underground salt and then {39} away the water. Because everyone needed salt, governments taxed it, and in France the salt tax helped to cause the {40} of 1789.",
 [(["evaporate"],"by letting sea water evaporate in shallow pools"),(["deposits"],"from deposits left by ancient seas"),(["boil"],"then boil away the water"),(["revolution"],"one of the causes of the revolution of 1789")],
 title="Getting and taxing salt")]}]}
import sys
out(T,sys.argv[1] if len(sys.argv)>1 else "exam-l8.json")
