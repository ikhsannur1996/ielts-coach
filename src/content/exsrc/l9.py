from lib import *
P1="""Organiser: Hello, Riverside Charity Run, Megan speaking.
Caller: Hi, I'd like to enter the run next month. Can I register over the phone?
Organiser: Yes, of course. Which distance would you like - the five kilometre or the ten?
Caller: The ten kilometre, please.
Organiser: Great. Can I take your name?
Caller: It's Paul Oakley. O-A-K-L-E-Y.
Organiser: Thank you, Paul. And your date of birth, so we put you in the right age group?
Caller: The ninth of March, 1995.
Organiser: Lovely. The entry fee for the ten kilometre is eighteen pounds, and that includes a T-shirt and a medal at the finish.
Caller: Do I choose the T-shirt size now?
Organiser: Yes, we have small, medium and large.
Caller: Medium, please.
Organiser: Done. Now, the run raises money for the children's hospital, and we ask each runner to collect at least twenty-five pounds in sponsorship, though of course more is welcome.
Caller: No problem. Where exactly does it start?
Organiser: It starts in Victoria Park, by the main gates, at nine o'clock. Please arrive by half past eight to collect your number.
Caller: And is there parking?
Organiser: The park car park gets very full, so we recommend coming by train. The station is a five-minute walk away.
Caller: Good idea. Is there anywhere to leave bags?
Organiser: Yes, there's a free bag-drop tent near the start, run by volunteers.
Caller: Perfect. How will I get my number?
Organiser: We'll post it to you, along with some safety pins, about a week before.
Caller: Great, thank you very much."""
P2="""Thank you all for coming to hear about Greencross, our city's new bike-sharing scheme, which launches next week. I'm here to explain how it works and to answer your questions.
First, the basics. There will be five hundred bikes at eighty docking stations across the city. To use a bike, you unlock it with our app, ride it where you like, and return it to any station. It couldn't be simpler.
Now, people often ask about cost. The first thirty minutes of every journey are completely free, which is enough for most trips in the city centre. After that, it's one pound for each additional half hour. If you think you'll use the bikes a lot, there's a yearly pass for forty pounds, which gives you the first hour free every time.
A word about safety. The bikes have lights that come on automatically in the dark, and they're fitted with a bell and a basket. We don't provide helmets, I'm afraid, as they're difficult to share hygienically, so we'd advise regular users to bring their own.
Let me clear up a few misunderstandings. Some people think the bikes are electric. In fact, these first bikes are ordinary ones, though we do plan to add electric bikes next year. Others worry that the bikes will be left blocking the pavements, but in fact they must be returned to a docking station, or the app will keep charging you.
Now I'd like to tell you about four of the docking stations that may be useful to you. The Market Square station is the largest, with space for forty bikes, and it's right in the centre, so it's often empty by nine in the morning as commuters take the bikes. The Hospital station is new and was added after staff requested it. The University station is the busiest in the evenings, when students head home. And the Riverside station is the most scenic, next to the park, and is popular with families at the weekend. We're also planning a station at the railway station, but that won't open until the spring."""
P3="""Tutor: Hi, Ella and Sam. You wanted to go over your marketing assignment.
Ella: Yes. We have to create a marketing plan for a new product, and we've chosen a reusable water bottle.
Tutor: A sensible choice - there's lots of real information you can draw on. Who's your target customer?
Sam: We were going to aim at everyone, really.
Tutor: That's usually a mistake. A plan aimed at everyone ends up appealing to no one. Pick a clear group.
Ella: We could focus on students, then. They're price-conscious and care about the environment.
Tutor: Much better. Now, how are you going to research the market?
Sam: We thought we'd look at what competitors are already selling.
Tutor: Good, but don't stop there. I'd also run a short survey of students, to find out what they'd actually pay.
Ella: Right. And for the plan itself, we were going to focus mainly on advertising.
Tutor: Advertising matters, but remember the marketing mix is wider than that. Price, the product itself, and where it's sold are just as important. Don't let advertising crowd out the rest.
Sam: Understood. How long should the presentation be?
Tutor: Twelve minutes, and you'll be marked as a group, so make sure the work is shared fairly.
Ella: We're planning to design a logo as well. Is that worth doing?
Tutor: Definitely - a strong brand image will impress the examiners. Just don't spend so long on it that you neglect the figures.
Sam: And should we include a budget?
Tutor: Yes, that's essential. A plan with no costs isn't a real plan.
Tutor: So, how are you splitting the work? Sam, what are you taking on?
Sam: I'll do the market research and the survey.
Ella: And I'll design the logo and the slides.
Sam: I'll also work out the budget.
Ella: And we'll both write the main plan.
Tutor: Who's presenting the introduction?
Ella: I'll do that, and Sam will do the conclusion.
Tutor: Sounds well balanced. Good luck."""
P4="""Lecturer: This week we're looking at a material so common that we barely notice it: glass. From windows to screens to the lenses that let us see the stars, glass has shaped the modern world, and its story is longer and stranger than you might think.
Glass occurs naturally. When lightning strikes sand, or when a volcano erupts, the heat can fuse sand into glass. Early humans used a natural volcanic glass called obsidian to make sharp tools and weapons, long before anyone learned to make glass themselves.
The first man-made glass appeared in the Middle East around four thousand years ago, but it was not transparent; it was coloured and used mainly for jewellery and small bottles. The great breakthrough came with the Romans, who discovered how to blow glass using a hollow iron tube. This made glass much cheaper and faster to produce, and for the first time ordinary people could own glass cups and jars.
For centuries, though, clear window glass remained a luxury. The finest was made in Venice, on the island of Murano, where the glassmakers were so important that they were forbidden to leave, in case they gave away their secrets.
The next great leap was scientific. In the seventeenth century, people realised that curved pieces of glass, or lenses, could bend light. This led to two inventions that transformed science: the telescope, which let astronomers study distant planets, and the microscope, which revealed a hidden world of tiny living things.
In the twentieth century, a British engineer named Alastair Pilkington invented a way of making perfectly flat glass by floating it on a bed of molten metal. This 'float glass' process is still used for almost all window glass today.
And glass is far from finished. The thin glass on your phone is specially toughened to resist scratches, and researchers are developing glass that can bend without breaking, and even glass that stores digital data for thousands of years. A material we think of as fragile may turn out to be one of the most durable we have."""
T={"id":"L9","skill":"L","title":"Listening Test 9","parts":[
{"n":1,"title":"Part 1","about":"A phone call to enter a charity run","text":P1,"groups":[
 gap("form",1,6,"Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Distance: {1} kilometre\nRunner's name: Paul {2}\nDate of birth: {3} March 1995\nEntry fee: GBP {4}\nT-shirt size: {5}\nSponsorship to collect: at least GBP {6}",
 [(["ten","10"],"The ten kilometre, please."),(["oakley"],"It's Paul Oakley."),(["9th","ninth","9"],"The ninth of March, 1995."),(["18","eighteen"],"The entry fee for the ten kilometre is eighteen pounds"),(["medium"],"Medium, please."),(["25"],"collect at least twenty-five pounds in sponsorship")],
 title="Riverside Charity Run: entry"),
 gap("note",7,10,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Start: Victoria Park, by the main {7}, at 9 a.m.\nArrive by 8:30 to collect your {8}\nTravel: come by {9} (station 5 minutes away)\nBags: free bag-drop tent run by {10}",
 [(["gates"],"by the main gates, at nine o'clock"),(["number"],"arrive by half past eight to collect your number"),(["train"],"we recommend coming by train"),(["volunteers"],"near the start, run by volunteers")])]},
{"n":2,"title":"Part 2","about":"A talk about a new bike-sharing scheme","text":P2,"groups":[
 mc(11,14,"Choose the correct letter, A, B or C.",[
 ("To unlock a bike, you use",["a card.","the app.","a key."],1,"you unlock it with our app"),
 ("The first thirty minutes of each journey",["cost one pound.","are free.","need a pass."],1,"The first thirty minutes of every journey are completely free"),
 ("What does the yearly pass give you?",["free bikes for a year","the first hour free each time","a free helmet"],1,"which gives you the first hour free every time"),
 ("What does the scheme NOT provide?",["lights","a bell","helmets"],2,"We don't provide helmets")]),
 multi("mc2",15,"Which TWO wrong beliefs does the speaker correct?",["People think the bikes are electric.","People think the bikes are free.","People think the bikes can be left anywhere.","People think there are too few stations.","People think the app is hard to use."],[0,2],"Some people think the bikes are electric|the bikes will be left blocking the pavements"),
 sel("match",17,20,"What does the speaker say about each docking station? Choose FOUR answers from the box and write the correct letter, A-F, next to Questions 17-20.",
 ABC(["It is the largest.","It was added at staff request.","It is busiest in the evening.","It is popular with families.","It has not opened yet.","It is next to the railway."]),
 [("Market Square station","A","The Market Square station is the largest"),("Hospital station","B","was added after staff requested it"),("University station","C","is the busiest in the evenings"),("Riverside station","D","is popular with families at the weekend")])]},
{"n":3,"title":"Part 3","about":"Two students discuss a marketing assignment with their tutor","text":P3,"groups":[
 mc(21,25,"Choose the correct letter, A, B or C.",[
 ("Why does the tutor say aiming at everyone is a mistake?",["It is too expensive.","It appeals to no one.","It takes too long."],1,"A plan aimed at everyone ends up appealing to no one"),
 ("What does the tutor suggest in addition to studying competitors?",["a student survey","interviews with shops","a focus group"],0,"I'd also run a short survey of students"),
 ("What does the tutor warn about the plan?",["It focuses too much on advertising.","It has no target group.","It is too short."],0,"Don't let advertising crowd out the rest"),
 ("What does the tutor say about designing a logo?",["It is a waste of time.","It will impress the examiners.","It should be done first."],1,"a strong brand image will impress the examiners"),
 ("Why must they include a budget?",["to win marks for maths","because a plan without costs is not real","because it is quick"],1,"A plan with no costs isn't a real plan")]),
 sel("match",26,30,"Who will do each task? Choose the correct letter, A, B or C, next to Questions 26-30.",[["A","Sam"],["B","Ella"],["C","both students"]],
 [("the market research","A","I'll do the market research and the survey"),("the logo","B","I'll design the logo and the slides"),("the budget","A","I'll also work out the budget"),("the main plan","C","we'll both write the main plan"),("the introduction","B","I'll do that, and Sam will do the conclusion")])]},
{"n":4,"title":"Part 4","about":"A lecture on the history of glass","text":P4,"groups":[
 gap("note",31,36,"Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.",1,
 "Natural glass\n- forms when {31} strikes sand, or from volcanoes\n- early humans used volcanic glass called {32} for tools\nMan-made glass\n- first made in the Middle East about {33} years ago; it was coloured, not clear\n- the {34} learned to blow glass with an iron tube, making it cheaper\n- the best clear glass was made in {35}, where makers could not leave\nScience\n- curved glass {36} were found to bend light",
 [(["lightning"],"When lightning strikes sand"),(["obsidian"],"a natural volcanic glass called obsidian"),(["4000"],"around four thousand years ago"),(["romans"],"The great breakthrough came with the Romans"),(["venice"],"The finest was made in Venice"),(["lenses"],"curved pieces of glass, or lenses, could bend light")],
 title="The history of glass"),
 gap("summary",37,40,"Complete the summary below. Write ONE WORD ONLY for each answer.",1,
 "Lenses led to two great inventions: the {37}, used to study distant planets, and the microscope. In the twentieth century, Alastair Pilkington made perfectly flat glass by floating it on molten {38}; this process is still used for window glass. Today, phone glass is {39} to resist scratches, and scientists are even making glass that can store {40} for thousands of years.",
 [(["telescope"],"the telescope, which let astronomers study distant planets"),(["metal"],"floating it on a bed of molten metal"),(["toughened"],"is specially toughened to resist scratches"),(["data"],"glass that stores digital data for thousands of years")],
 title="Glass in science and today")]}]}
import sys
out(T,sys.argv[1] if len(sys.argv)>1 else "exam-l9.json")
