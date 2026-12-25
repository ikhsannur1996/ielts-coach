from lib import *
P1="""Receptionist: Good morning, Pinewood Summer Camp, Rachel speaking.
Caller: Hi, I'd like to book a place for my son at the summer camp.
Receptionist: Of course. Can I take your son's name?
Caller: Yes, it's Daniel Hughes. H-U-G-H-E-S.
Receptionist: Thank you. And how old is Daniel?
Caller: He's just turned ten.
Receptionist: That's fine. The camp is for children aged eight to twelve. Which week would you like? We run four weeks in July and August.
Caller: The first week of August, if possible.
Receptionist: Let me check... yes, that week still has places. The cost is a hundred and forty pounds for the week, which includes lunch but not the trip on the Friday.
Caller: How much is the trip?
Receptionist: It's an extra fifteen pounds, and this year they're going to the aquarium.
Caller: He'll love that. What time does the camp start and finish each day?
Receptionist: The day runs from nine until four, but you can drop children off from half past eight at no extra cost.
Caller: Good. Is there anything he needs to bring?
Receptionist: A water bottle and a sun hat, and on the Wednesday they go swimming, so he'll need a towel. We provide everything else.
Caller: And how do I pay?
Receptionist: You can pay online, but we do need a deposit of thirty pounds today to hold the place. The rest is due by the twentieth of July.
Caller: That's fine. Can I give you my card number now?
Receptionist: Yes, go ahead. Oh, and one last thing - does Daniel have any allergies we should know about?
Caller: Yes, he's allergic to peanuts.
Receptionist: I'll make a note of that. Thank you."""
P2="""Good morning, everyone, and welcome to Thornby Nature Reserve. My name's Alan, and I'll give you some information before you set off.
First, a little background. The reserve was farmland until the 1970s, when it was bought by a local charity and allowed to return to nature. It's now one of the best places in the region to see water birds. People sometimes expect to see deer here, but in fact the animals we're best known for are the otters, which returned to the river about ten years ago.
Now, some practical points. The reserve is open every day except Christmas Day. Entry is free, but we do ask for donations, and the car park costs three pounds for the whole day. There's a cafe by the entrance, which is open until four, and toilets both here and at the far hide.
We have three marked trails. The blue trail is the shortest, at about one kilometre, and it's flat and suitable for wheelchairs. The red trail is three kilometres and takes you up the hill, where you'll get the best views. The green trail is the longest, at five kilometres, and it can be very muddy, so please wear suitable boots.
A few rules. Dogs are welcome, but they must be kept on a lead at all times, because of the ground-nesting birds. Please don't pick any plants or feed the birds. And if you're cycling, you can only use the main path, not the trails.
Let me tell you about the hides, where you can watch wildlife without being seen. The River Hide is the closest, just five minutes from here, and it's the best place to see the otters, usually early in the morning. The Lake Hide is larger and has been recently rebuilt, with big windows and information boards; it's very popular with families. The Wood Hide is the quietest and the furthest away, and it's the only one where you're likely to see woodpeckers. Finally, the Tower Hide is closed at the moment while we repair the steps, but it should reopen next month.
Right, if you have any questions, I'll be here until lunchtime. Enjoy your visit."""
P3="""Tutor: Come in, Sophie and Raj. How's the report on your geography field trip going?
Sophie: Quite well, though we've had a few problems with the data.
Tutor: Tell me about that.
Raj: We measured the river in three places, but on the second day it rained heavily, so the readings from the middle site aren't reliable.
Tutor: I see. Can you still use them?
Sophie: We think so, but we'll explain in the report that they should be treated with caution.
Tutor: That's the right approach. Now, what about the structure? Have you decided on your sections?
Raj: We've got an introduction, then methods, results and a conclusion.
Tutor: What about a literature review?
Sophie: Oh, we weren't sure if we needed one.
Tutor: For this kind of report, yes. Put it after the introduction and before the methods. It doesn't need to be long.
Raj: OK, we'll add that.
Tutor: Good. Now let's talk about your results. You've got a lot of numbers. How are you presenting them?
Sophie: We were going to put everything in tables.
Tutor: Tables are fine for the raw figures, but for the changes over the three days, I'd use a line graph. It'll be much easier to follow.
Raj: Right.
Tutor: And remember to label your diagrams clearly. Last year a lot of students lost marks for that.
Sophie: We'll be careful.
Tutor: Now, I want to check you each understand the parts you're writing. Sophie, you're doing the methods section, is that right?
Sophie: Yes, and Raj is writing the results.
Raj: And we're doing the conclusion together.
Tutor: What about the introduction?
Sophie: Raj wrote that already.
Tutor: Good. And who's checking the references?
Sophie: That's me.
Tutor: Excellent. One more thing - the deadline. It's officially the end of the month, but if you need a few more days, let me know by Friday, not afterwards.
Raj: Thanks, we'll aim for the end of the month.
Tutor: Great. Send me a draft when you can."""
P4="""Lecturer: Today we're looking at vertical farming - growing food in stacked layers indoors, often inside cities. It's an idea that has attracted a great deal of attention, and I want to look at both its promise and its problems.
Let's start with why people are interested. By 2050, nearly seventy per cent of the world's population is expected to live in cities, far from where most food is grown. Transporting food over long distances is expensive and produces a lot of carbon dioxide. A vertical farm in the middle of a city could supply fresh vegetables just a few streets from where they're eaten.
There are other advantages too. Because the plants are grown indoors, under artificial light, they don't depend on the weather, so there can be a harvest every week of the year. Pests are rare indoors, which means farmers can use far fewer chemicals. And vertical farms use a fraction of the water of ordinary farms, because the water is recycled rather than draining into the soil. Some farms claim to use as little as five per cent of the water a traditional farm would need.
So why isn't everyone doing it? The biggest problem is energy. Sunlight is free, but electric lighting is not, and running the lights and air conditioning in a vertical farm is extremely expensive. This is why most vertical farms grow only leafy greens, such as lettuce and herbs, which grow quickly and don't need much light. You won't see vertical farms growing wheat or rice, because those crops would simply cost too much.
The high costs also mean that the vegetables are often more expensive than those from ordinary farms, so for now they appeal mainly to wealthy customers. Critics argue that until the price of renewable energy falls much further, vertical farming cannot help the people who most need cheap food.
Looking ahead, researchers are working on more efficient lights, and some farms are being built next to power stations to use waste heat and energy. Whether vertical farming becomes a serious part of our food supply, or remains a luxury, will depend above all on the cost of energy."""
T={"id":"L7","skill":"L","title":"Listening Test 7","parts":[
{"n":1,"title":"Part 1","about":"A phone call to book a place at a summer camp","text":P1,"groups":[
 gap("form",1,6,"Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Child's name: Daniel {1}\nAge: {2}\nWeek chosen: first week of {3}\nCost: GBP {4} (includes lunch)\nTrip (extra GBP 15): to the {5}\nDeposit needed today: GBP {6}",
 [(["hughes"],"it's Daniel Hughes."),(["ten","10"],"He's just turned ten."),(["august"],"The first week of August, if possible."),(["140"],"a hundred and forty pounds for the week"),(["aquarium"],"they're going to the aquarium"),(["30","thirty"],"we do need a deposit of thirty pounds today")],
 title="Pinewood Summer Camp: booking"),
 gap("note",7,10,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Bring: a water bottle and a sun {7}\nFor swimming on Wednesday: a {8}\nRest of the fee due by {9} July\nAllergy to note: {10}",
 [(["hat"],"A water bottle and a sun hat"),(["towel"],"he'll need a towel"),(["20th","twentieth","20"],"The rest is due by the twentieth of July."),(["peanuts"],"he's allergic to peanuts")])]},
{"n":2,"title":"Part 2","about":"A guide gives information about a nature reserve","text":P2,"groups":[
 mc(11,14,"Choose the correct letter, A, B or C.",[
 ("The reserve is best known for its",["water birds.","deer.","otters."],2,"the animals we're best known for are the otters"),
 ("The car park",["is free.","costs three pounds a day.","is closed on Christmas Day."],1,"the car park costs three pounds for the whole day"),
 ("Which trail is suitable for wheelchairs?",["the blue trail","the red trail","the green trail"],0,"it's flat and suitable for wheelchairs"),
 ("Cyclists are allowed to",["use all the trails.","use only the main path.","cycle anywhere."],1,"you can only use the main path, not the trails")]),
 multi("mc2",15,"Which TWO rules does the speaker mention?",["Dogs must be kept on a lead.","Cycling is not allowed.","Visitors must not pick plants.","The cafe closes at five.","Children must be supervised."],[0,2],"they must be kept on a lead at all times|Please don't pick any plants"),
 sel("match",17,20,"What does the speaker say about each hide? Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 17-20.",
 ABC(["It is the best place to see otters.","It has recently been rebuilt.","It is temporarily closed.","It is the quietest.","It is only five minutes from the entrance.","It is popular with families."]),
 [("River Hide","A","it's the best place to see the otters"),("Lake Hide","B","has been recently rebuilt"),("Wood Hide","D","The Wood Hide is the quietest"),("Tower Hide","C","the Tower Hide is closed at the moment")])]},
{"n":3,"title":"Part 3","about":"Two students discuss a field trip report with their tutor","text":P3,"groups":[
 mc(21,25,"Choose the correct letter, A, B or C.",[
 ("Why are the readings from the middle site unreliable?",["A machine broke.","It rained heavily.","They ran out of time."],1,"it rained heavily, so the readings from the middle site aren't reliable"),
 ("Where does the tutor say the literature review should go?",["after the introduction","after the methods","in the conclusion"],0,"Put it after the introduction and before the methods"),
 ("How does the tutor suggest showing the changes over three days?",["in a table","in a line graph","in a diagram"],1,"for the changes over the three days, I'd use a line graph"),
 ("Why did students lose marks last year?",["poor conclusions","unclear labels on diagrams","handing work in late"],1,"a lot of students lost marks for that"),
 ("What does the tutor say about the deadline?",["It cannot be changed.","Students must ask for extra time by Friday.","It is the end of next month."],1,"if you need a few more days, let me know by Friday")]),
 sel("match",26,30,"Who will write each part of the report? Choose the correct letter, A, B or C, next to Questions 26-30.",[["A","Sophie"],["B","Raj"],["C","both students"]],
 [("the methods section","A","you're doing the methods section"),("the results section","B","Raj is writing the results"),("the conclusion","C","we're doing the conclusion together"),("the introduction","B","Raj wrote that already"),("the references","A","And who's checking the references?")])]},
{"n":4,"title":"Part 4","about":"A lecture on vertical farming","text":P4,"groups":[
 gap("note",31,36,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Why vertical farming is attractive\n- by 2050, about {31} per cent of people will live in cities\n- transporting food produces a lot of carbon {32}\n- indoors, there can be a harvest every {33} of the year\n- farmers can use far fewer {34} because pests are rare\n- the water is {35}, so very little is used\nMain problem\n- the high cost of {36}",
 [(["70","seventy"],"nearly seventy per cent of the world's population"),(["dioxide"],"produces a lot of carbon dioxide"),(["week"],"a harvest every week of the year"),(["chemicals"],"use far fewer chemicals"),(["recycled"],"the water is recycled"),(["energy"],"The biggest problem is energy.")],
 title="Vertical farming"),
 gap("summary",37,40,"Complete the summary below. Write ONE WORD ONLY for each answer.",1,
 "Most vertical farms grow only leafy {37} such as lettuce, because these grow quickly. Wheat and rice are not grown because they would cost too {38}. The vegetables are often more {39} than those from ordinary farms, so they appeal mainly to wealthy customers. The future of vertical farming depends above all on the cost of {40}.",
 [(["greens"],"grow only leafy greens, such as lettuce"),(["much"],"those crops would simply cost too much"),(["expensive"],"the vegetables are often more expensive"),(["energy"],"depend above all on the cost of energy")],
 title="Vertical farming: problems")]}]}
import sys
out(T,sys.argv[1] if len(sys.argv)>1 else "exam-l7.json")
