from lib import *
P1="""Clerk: Good morning, Greenfield Lost Property Office.
Woman: Hello. I left a bag on a bus yesterday and I'm hoping someone handed it in.
Clerk: I'll take some details. Could I have your name?
Woman: Yes, it's Amira Haddad. H, A, double D, A, D.
Clerk: Thank you. Which bus were you on?
Woman: The number 38, going towards the train station.
Clerk: And roughly what time?
Woman: I got off at about quarter to six in the evening.
Clerk: Can you describe the bag?
Woman: It's a small backpack, dark green, with a brown leather strap on the front.
Clerk: And what was inside it?
Woman: My laptop, which is the main thing I'm worried about, a blue umbrella, and a library book. Oh, and my glasses, in a black case.
Clerk: Was there anything with your name on it?
Woman: The library book has my library card inside it, I think.
Clerk: That helps. Now, I can see a green backpack was handed in by the driver on the 38 last night. But I can't release it without proof of identity. You'll need to bring your passport or your driving licence.
Woman: I'll bring my passport. Where are you?
Clerk: We're on the ground floor of the bus station, next to the ticket machines. We're open from eight till four, Monday to Friday, but we're closed for lunch between twelve and one.
Woman: Is there a fee?
Clerk: There's a handling charge of three pounds for items of value, such as laptops and phones.
Woman: That's fine. Can someone else collect it for me? I'm working all week.
Clerk: Yes, if they bring a signed letter from you and their own identification, as well as a copy of yours.
Woman: OK. My brother will probably come on Thursday.
Clerk: Fine. We keep items for three months, so there's no rush. Can I take a phone number in case there's a problem?
Woman: It's 0161 492 7708.
Clerk: 0161 492 7708. Thank you."""
P2="""Presenter: Good evening, and welcome to this information session about the new community garden on Mill Lane. I'm Kofi Mensah, the project coordinator.
The garden opened in April on land that used to be a car park. The council agreed to give us the land for free for ten years, and most of the money for the work came from a local supermarket, although residents also raised a few thousand pounds through events.
At the moment we have thirty-two individual plots, and every one of them is taken. There's a waiting list, but we expect about six plots to become free in the autumn. Plots cost twenty-five pounds a year, and that includes water and the use of all the tools. If you receive benefits, the cost is reduced to ten pounds.
There are a few rules. You must visit your plot at least once a week during the growing season, because weeds spread quickly to other people's plots. You can grow fruit, vegetables or flowers, but you can't plant trees, as their roots cause problems. And we don't allow chemical sprays of any kind.
Now, besides the individual plots, there are several shared areas. The herb garden is near the main gate, and anyone can pick from it. Next to it is the children's area, where local primary schools come on Wednesday mornings. The greenhouse is used mainly for growing seedlings in spring, which we then sell to raise money. Behind the greenhouse you'll find the compost bins, and we ask all members to bring their kitchen waste here. And in the far corner there's a wildlife pond, which was dug by volunteers last summer and already has frogs in it.
Finally, we hold a volunteer day on the first Saturday of every month. No experience is needed, and we provide lunch. The next one will focus on building a new shed for storing tools."""
P3="""Lecturer: So, Jack and Mei, you wanted to discuss your research project on sleep and memory.
Jack: Yes. We've finished collecting the data, but we're not sure how to explain some of the results.
Lecturer: Remind me of the design.
Mei: We had sixty first-year students learn a list of thirty words in the evening. Half of them then slept normally, and the other half stayed awake until three in the morning. The next day everyone was tested.
Lecturer: And the result?
Jack: The group who slept remembered about twenty per cent more words, which is what we predicted.
Lecturer: So what's the problem?
Mei: Well, in the second test, a week later, the difference between the groups had almost disappeared.
Lecturer: Interesting. What do you think explains that?
Jack: One idea is that the students who stayed awake caught up on sleep over the following nights.
Mei: But I think it might be because some of them studied the words again. We didn't tell them not to.
Lecturer: That's a design weakness, then. How could you check it?
Mei: We could send a short questionnaire asking whether they looked at the list again.
Lecturer: Good. Now, did you have any trouble with recruitment?
Jack: Not really. We offered a free coffee voucher, and we had more volunteers than we needed. The bigger problem was that several students in the awake group fell asleep before three.
Lecturer: How did you handle that?
Jack: We removed them from the results, which left us with twenty-six in that group.
Lecturer: Make sure you explain that clearly. Now, the literature review. Which studies are you including?
Mei: The main one is the study from 2006 that found sleep protects memories from interference. We also want to include a recent study on naps.
Lecturer: Fine. And your discussion section?
Jack: We'll suggest that future studies should use a longer list and measure sleep with a wristband rather than asking students.
Lecturer: Sensible. The deadline is the twelfth of May. Send me a draft a week before."""
P4="""Lecturer: This afternoon I'd like to look at a question that architects and city planners are asking more and more: can tall buildings be made of wood?
For more than a century, tall buildings have been made of steel and concrete. But producing these materials releases large amounts of carbon dioxide. Cement production alone is responsible for around eight per cent of global emissions. Wood, by contrast, stores carbon: a tree absorbs carbon dioxide as it grows, and that carbon stays locked in the timber for as long as the building stands.
The material that has made tall wooden buildings possible is called cross-laminated timber. It's made by gluing layers of wood together, with each layer at a right angle to the one below. This makes panels that are extremely strong and that don't bend or split easily. They're made in factories and delivered ready to fit, so construction is quicker and quieter than with concrete. In one case in Vienna, a floor was completed every week.
The obvious concern is fire. Surprisingly, large timber panels perform well in fires. The outside burns and forms a layer of charcoal, which protects the wood inside, so the structure keeps its strength for a long time. Steel, on the other hand, can suddenly lose its strength at high temperatures.
There are other challenges, though. Wood is light, which is an advantage for foundations, but it means wooden buildings can move in strong winds, so engineers add heavy concrete floors near the top. Moisture is another problem: the timber must be kept dry during construction, otherwise it can rot.
The tallest wooden building at the time of this lecture is in Milwaukee in the United States, at eighty-seven metres. It's actually a mix: wooden structure with a concrete core containing the lifts and stairs.
Critics point out that the benefits depend on how the forests are managed. If trees are cut faster than they grow back, wood is not a sustainable choice. So certification of forests is essential."""
T={"id":"L6","skill":"L","title":"Listening Test 6","parts":[
{"n":1,"title":"Part 1","about":"A phone call to a lost property office","text":P1,"groups":[
 gap("form",1,6,"Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Name: Amira {1}\nBus number: {2}\nTime: about 5.45 pm\nBag: small backpack, dark {3}, with a brown {4} strap\nContents: laptop, blue umbrella, library book, {5} in a black case\nPhone: 0161 492 {6}",
 [(["haddad"],"H, A, double D, A, D"),(["38","thirty-eight"],"The number 38"),(["green"],"dark green"),(["leather"],"a brown leather strap on the front"),(["glasses"],"my glasses, in a black case"),(["7708"],"It's 0161 492 7708.")],title="Lost property report"),
 gap("note",7,10,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "• Proof of identity: bring a passport or driving {7}\n• Office: ground floor of the bus station, next to the ticket {8}\n• Fee: £{9} for items of value\n• Items are kept for three {10}",
 [(["licence","license"],"your passport or your driving licence"),(["machines"],"next to the ticket machines"),(["3","three"],"a handling charge of three pounds"),(["months"],"We keep items for three months")],title="Collecting the bag")]},
{"n":2,"title":"Part 2","about":"An information session about a community garden","text":P2,"groups":[
 mc(11,14,"Choose the correct letter, A, B or C.",[
 ("Before the garden, the land was",["a school field.","a car park.","a supermarket."],1,"on land that used to be a car park"),
 ("Most of the money for the garden came from",["the council.","residents' events.","a local business."],2,"most of the money for the work came from a local supermarket"),
 ("How many plots are expected to become free in the autumn?",["six","ten","thirty-two"],0,"we expect about six plots to become free in the autumn"),
 ("What is NOT allowed in the garden?",["growing flowers","planting trees","using the tools"],1,"you can't plant trees")]),
 sel("match",15,19,"What is each area of the garden used for? Choose FIVE answers from the box and write the correct letter, A–G, next to Questions 15–19.",ABC(["anyone can pick from it","visited by schools","growing seedlings to sell","storing tools","collecting kitchen waste","home to frogs","selling vegetables"]),[
 ("herb garden","A","anyone can pick from it"),("children's area","B","where local primary schools come on Wednesday mornings"),("greenhouse","C","growing seedlings in spring, which we then sell"),("compost bins","E","bring their kitchen waste here"),("pond","F","already has frogs in it")]),
 gap("sentence",20,20,"Complete the sentence below. Write ONE WORD ONLY.",1,
 "The next volunteer day will focus on building a new {20}.",
 [(["shed"],"building a new shed for storing tools")])]},
{"n":3,"title":"Part 3","about":"Two students discuss their research on sleep and memory","text":P3,"groups":[
 gap("note",21,24,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "• Participants: {21} first-year students\n• Task: learn a list of 30 words in the evening\n• Awake group stayed up until {22} am\n• Result: sleep group remembered about {23}% more words\n• After one {24}, the difference had almost disappeared",
 [(["60","sixty"],"We had sixty first-year students"),(["3","three"],"stayed awake until three in the morning"),(["20","twenty"],"remembered about twenty per cent more words"),(["week"],"a week later")],title="Sleep and memory study"),
 mc(25,28,"Choose the correct letter, A, B or C.",[
 ("Mei thinks the second result may be because some students",["slept more on later nights.","studied the words again.","forgot to come to the test."],1,"some of them studied the words again"),
 ("What was the main problem with the awake group?",["Too few volunteered.","Some fell asleep too early.","Some left the study."],1,"several students in the awake group fell asleep before three"),
 ("How many students were left in the awake group?",["26","30","34"],0,"which left us with twenty-six in that group"),
 ("The students will suggest that future studies should measure sleep",["in a laboratory.","with a wristband.","with a questionnaire."],1,"measure sleep with a wristband")]),
 gap("short",29,30,"Answer the questions below. Write NO MORE THAN TWO WORDS AND/OR A NUMBER for each answer.",2,
 "What did the students offer volunteers? a free coffee {29}\nWhen is the project deadline? {30} May",
 [(["voucher"],"We offered a free coffee voucher"),(["12","twelfth","12th","the twelfth"],"The deadline is the twelfth of May.")])]},
{"n":4,"title":"Part 4","about":"A lecture on tall buildings made of wood","text":P4,"groups":[
 gap("summary",31,35,"Complete the summary below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Steel and concrete release large amounts of carbon dioxide; cement alone causes about {31}% of global emissions. Wood stores {32}. Cross-laminated timber is made by {33} layers of wood together at right angles. Panels are made in {34}, so building is quicker and quieter. In Vienna, one {35} was completed every week.",
 [(["8","eight"],"around eight per cent of global emissions"),(["carbon"],"Wood, by contrast, stores carbon"),(["gluing"],"by gluing layers of wood together"),(["factories"],"They're made in factories"),(["floor"],"a floor was completed every week")],title="Wooden skyscrapers"),
 mc(36,40,"Choose the correct letter, A, B or C.",[
 ("In a fire, large timber panels",["lose their strength suddenly.","form a protective layer of charcoal.","must be covered with steel."],1,"forms a layer of charcoal, which protects the wood inside"),
 ("Why do engineers add concrete floors near the top?",["to reduce movement in the wind","to make the building cheaper","to protect against fire"],0,"wooden buildings can move in strong winds, so engineers add heavy concrete floors near the top"),
 ("During construction, the timber must be kept",["cool.","dry.","covered in oil."],1,"the timber must be kept dry during construction"),
 ("The building in Milwaukee",["is made only of wood.","has a concrete core.","is taller than 100 metres."],1,"wooden structure with a concrete core"),
 ("According to critics, wood is only sustainable if",["buildings are small.","forests are well managed.","it is imported."],1,"the benefits depend on how the forests are managed")])]}]}
out(T,"../site/content/exam-l6.json")
