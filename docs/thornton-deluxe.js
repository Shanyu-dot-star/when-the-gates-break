// English adaptation of the supplied cumulative John Thornton script.
// JD01R is the second pay dispute. Keep it distinct so Back and History
// preserve both answers and cannot offer another pay rise on the return.
(() => {
  "use strict";

  const role = window.GATES_ROLES.thornton;
  const previousAssessment = role.assess;
  role.version = "deluxe";
  role.start = "JD01";
  role.card = "Your workers want higher pay. Can you afford to give it to them?";
  role.bio = "You own Marlborough Mills. Six weeks into the strike, a bill is about to fall due.";
  role.canon = "The confrontation draws on Chapter 22. The accounts, private conversations and alternate outcomes belong to this adaptation.";

  const narrator = (bg, text, actor = "none") => ({ speaker: "narrator", bg, actor, text });
  const john = (bg, text) => ({ speaker: "thornton", bg, actor: "thornton", text });
  const thought = (bg, text) => ({ speaker: "inner", bg, actor: "thornton", text });
  const mother = (bg, text) => ({ speaker: "mrs-thornton", bg, actor: "mother", text });
  const fanny = (bg, text) => ({ speaker: "fanny", bg, actor: "fanny", text });
  const margaret = (bg, text) => ({ speaker: "margaret", bg, actor: "urgent", text });
  const worker = (bg, text) => ({ speaker: "crowd", bg, actor: "crowd", text });
  const expanded = (line, ...more) => ({ ...line, more });
  // Preserve complete exchanges inside the current beat, with no spoilers from later scenes.
  function beat(line, ...rest) {
    const more = [...(line.more || []), ...rest.flatMap(({more = [], ...dialogue})=>[dialogue,...more])];
    return more.length ? { ...line, more } : line;
  }
  const part = (title,lines) => lines.map(line=>({ ...line, title }));
  const doorway = () => ({ ...narrator("doorway", "", "mother"), interact: "mother" });
  const windowView = () => ({ ...narrator("parlour", "", null), interact: "window" });

  const accounts = [
    { label: "The bill", text: "Fourteen days to pay. I’ve turned it over twice. The date is still the same." },
    { label: "The ledger", text: "A single day with the mill idle costs me a quarter of the profit I make in three months." }
  ];

  const opening = [
    narrator("study", "The strike in Milton has lasted six weeks. The machines are cold. At ten at night, a lamp still burns in John Thornton’s study.", "thornton"),
    narrator("bills", "John looks at the list of losses on his desk. He turns over a bill due in fourteen days, then turns it back."),
    doorway(),
    mother("doorway", "John, are you going to sleep tonight?"),
    john("study", "Mother, the bill is due in fourteen days. Every idle day costs me a quarter of three months’ profit."),
    mother("doorway", "Then what will you do? We can’t afford the wages they want."),
    expanded(
      john("study", "I can pay them. But the mill won’t last till spring if I do. Then their jobs will be gone for good."),
      mother("doorway", "Do they know that?"),
      john("study", "They won’t listen to me.")
    ),
    mother("doorway", "Then stand firm. I’ve buried one man who spent more than he could afford. I won’t bury a son for the same reason."),
    expanded(
      thought("study", "Father… Mother’s right. I built this mill. I have to keep it open. But I know what hunger can drive a man to do."),
      thought("bills", "She doesn’t know what I count each night. How many more weeks can those families hold out?"),
      narrator("twilight", "His mother leaves. Slow footsteps pass in the lane. John blows out the lamp. In bed he lies awake, thinking about the strike.")
    )
  ];

  const wait = {
    label: "Let the strike go on",
    theme: "duty",
    result: "The mill stays idle. Families run short of food, and more people gather in the streets each night.",
    insight: "John can afford to wait. A family running out of food may have to accept low wages just to buy bread.",
    next: "JD03",
    after: [
      john("study", "I won’t give way. Let them strike. I can wait."),
      expanded(
        narrator("twilight", "More days pass. The mill stands idle. Food runs low in the workers’ homes. At night, people gather in the lanes."),
        narrator("study", "A servant reports a larger crowd at the end of the lane. Strangers have been asking about the mill gates."),
        john("study", "Very well. You may go."),
        thought("dinner", "At dinner they said I ought to send for the soldiers. Something will happen tomorrow.")
      ),
      thought("study", "If they turn violent, they’ll lose in a night all the sympathy they’ve earned in six weeks. That would suit me.")
    ]
  };

  const hire = {
    label: "Bring in workers from Ireland",
    theme: "duty",
    result: "The new workers arrive from the docks. By evening, John can hear the protests from upstairs.",
    insight: "The mill can run again. For the people outside, each new arrival could mean one fewer job to return to.",
    next: "JD03",
    after: [
      john("study", "I can’t let the mill stand idle. I’ll bring in workers from Ireland to take their places."),
      narrator("gates", "Word travels overnight. In the morning, people gather at the gates to watch the new workers arrive from the docks.", "crowd"),
      narrator("twilight", "By evening, John hears crying and angry shouts from below. He watches from upstairs, as uneasy as anyone on the street.", "thornton")
    ]
  };

  const raise = {
    label: "Raise the workers’ pay",
    theme: "care",
    result: "The strike ends and work resumes. Once the higher wages are paid, little profit remains.",
    insight: "The higher wage brings the workers back. John still has to find enough money to keep paying it next month.",
    next: "JD02",
    after: [
      john("study", "I’ll give them the higher wages they ask for."),
      narrator("mill", "The strike ends. The machines start up, the gates clear and the streets are quiet for a few days.")
    ]
  };

  const first = {
    title: "Six Weeks on Strike",
    bg: "study",
    actor: "thornton",
    lines: opening,
    explore: accounts,
    question: "Your workers want higher wages. What will you do?",
    options: [wait, hire, raise]
  };

  const cost = {
    title: "The Cost of Higher Pay",
    bg: "bills",
    actor: "thornton",
    lines: [
      mother("study", "Look at the ledger, John. How much is left this month?"),
      expanded(
        narrator("bills", "His mother pushes the ledger across the desk. John looks down at the figures and says nothing. The mill’s profit has fallen."),
        mother("study", "Give way once and they’ll ask again. Give it to them once and you’ll have to give it every time.")
      )
    ],
    explore: [{ label: "This month’s accounts", text: "The machines are running again, but there’s little left after I pay the wages." }],
    question: "Higher wages have cut your profit. How will you cover the extra cost?",
    options: [
      {
        label: "Cut wages back to the old rate",
        theme: "duty",
        result: "John takes back the pay rise. The workers demand it again.",
        insight: "The cut brings costs down at once. It also gives the workers a reason to doubt the next promise John makes.",
        next: "JD01R",
        after: [
          john("bills", "At this rate the mill will close. I have to cut wages back to what they were."),
          thought("study", "I gave way once. Now I’ve done something worse. To them I’m a man who breaks his word.")
        ]
      },
      {
        label: "Charge more for the cloth",
        theme: "duty",
        result: "Prices rise. Even with more money in their pockets, families still can’t afford what they need.",
        insight: "John keeps his promise to pay higher wages. Can the workers buy more food if prices go up too?",
        next: "JD01R",
        after: [
          john("mill", "I’ll charge more for our cloth. That will cover the extra wages."),
          thought("study", "A few extra shillings in their pockets. A few extra shillings on the price of everything. I’ve taken back what I gave.")
        ]
      }
    ]
  };

  function renewedDispute(cut) {
    return {
      title: "The Strike Returns",
      bg: "gates",
      actor: "thornton",
      lines: [
        narrator("gates", cut
          ? "The workers have barely had time to spend their higher wages before John takes the rise back. They gather again to demand higher pay."
          : "Prices have risen as fast as wages. Families still can’t make ends meet, and the workers protest again.", "crowd")
      ],
      question: "The workers are on strike again. What will you do now?",
      options: [wait, hire]
    };
  }

  // Mother remembers the original decision, even if a pay rise later failed.
  // The workers speak about replacements only if John actually hired them.
  function circumstances(trail) {
    const answers = Object.fromEntries(trail.map(item => [item.scene, item.index]));
    return {
      raised: answers.JD01 === 2,
      cut: answers.JD02 === 0,
      hired: (answers.JD01R ?? answers.JD01) === 1
    };
  }

  const letter = [
    expanded(
      narrator("twilight", "Eleven at night. The street below John’s window is busier than ever. He draws his candle closer and begins a letter.", "thornton"),
      thought("study", "The other mill owners warned me. They mean to frighten me with a riot. Perhaps they have nothing else left to try.")
    ),
    john("study", "To the magistrates of Milton. I fear for the mill and the houses nearby. Please send cavalry to Marlborough Street by two tomorrow afternoon."),
    expanded(
      narrator("bills", "John folds the letter, smooths it flat and presses the seal down."),
      thought("study", "One riot, and all those weeks the union has kept the strike going will count for nothing.")
    ),
    doorway()
  ];

  function herReply({ raised, hired }) {
    if (raised) return [
      mother("doorway", "John, stand up for yourself. Every time you give way, they ask for more. What have you written tonight?"),
      john("study", "A letter. I’ve sent for soldiers."),
      mother("doorway", "At last… you’ve done one thing right.")
    ];
    if (hired) return [
      narrator("study", "As his mother comes in, John slips the letter under the inkwell. He tells her about the Irish workers staying at the mill.", "thornton"),
      mother("doorway", "Be ready, John. The local men won’t take kindly to strangers."),
      john("study", "I know. That’s why I wrote this."),
      mother("doorway", "You’d already thought of that.")
    ];
    return [
      mother("doorway", "Don’t soften now. If they choose to riot, that’s their affair. You needn’t give way."),
      john("study", "I haven’t. I’ve sent for soldiers."),
      mother("doorway", "Then let them see tomorrow who runs this street.")
    ];
  }

  const afternoon = [
    narrator("parlour", "Just after two the next afternoon, John comes home from the mill. Footsteps grow louder. Above the shouting he hears his own name.", "thornton"),
    windowView(),
    narrator("blinds", "No hiss of steam, no clatter of machines. Only a distant roar. A sharp crack splits the window. A pebble lands at John’s feet."),
    expanded(
      fanny("sofa", "Mother! They’re here! They’re really here! What shall we do?"),
      narrator("sofa", "John’s sister Fanny has run upstairs as if someone were at her heels. She falls onto the sofa, sobbing.", "fanny"),
      mother("sofa", "Keep away from the window, dear."),
      fanny("sofa", "But what shall we do?")
    ),
    beat({ ...john("parlour", "We wait. I wrote to the magistrates last night."), sfx:"knock" },
    expanded(
      { ...narrator("barred", "A blow shakes the house. A picture in the hall hangs crooked. A second blow falls, harder still. The bar groans."), sfx: "knock" },
      narrator("stairs", "Servants hurry between hall and kitchen with news. The bar is holding. More people are pressing into the lane.")
    ),
    thought("stairs", "How long will it hold? Twenty minutes? Ten? I asked for soldiers before two. It’s a quarter past and they’re still not here.")),
    expanded(
      narrator("parlour", "By the window stands Margaret Hale, her hair blown loose, her skirt dusty. John sees pity on her pale face.", "urgent"),
      thought("parlour", "Miss Hale… Margaret! How did she get here? Now she’s trapped with us."),
      john("parlour", "I’m sorry, Miss Hale. You’ve come at an unfortunate time. I’m afraid you may share our danger."),
      margaret("parlour", "I know I shouldn’t have come. These workers…")
    ),
    beat(
      { ...john("parlour", "Mother, wouldn’t you and Fanny be safer in the back rooms?"), sfx: "knock" },
      narrator("stairs", "At the third blow, dust falls from the doorframe.")
    ),
    beat(mother("parlour", "I stay here. Where you are, there I stay!"),
    expanded(
      fanny("sofa", "They’ve surrounded the back yard!"),
      narrator("parlour", "The maids flee to the attic. Margaret stands alone beside the window nearest the mill. The colour has come back to her cheeks.", "urgent"),
      mother("parlour", "John, when will the soldiers be here?"),
      john("parlour", "In twenty minutes."),
      fanny("sofa", "Listen! They’re pushing at the gates! They’re almost through!")
    )),
    narrator("gates", "Wood cracks. The mill gates fall. The crowd pours into the yard outside the house. Fanny faints in her mother’s arms.", "crowd"),
    expanded(
      john("stairs", "Mother, take Fanny upstairs. You’ll be safer there. Miss Hale, you should go up too."),
      narrator("stairs", "Footsteps fill the yard below. The low growl outside the walls is worse than the shouting."),
      john("parlour", "I’m sorry you’ve been caught up in this, Miss Hale. It can’t last long. The soldiers will be here in a few minutes.")
    ),
    windowView()
  ];

  function challenge(hired) {
    return [
      narrator("blinds", "John steps up to the window. The moment the people below catch sight of him, their shouts rise to a roar.", "thornton"),
      ...(hired ? [
        john("parlour", "Let them shout! I only hope my Irish workers aren’t terrified by that noise. Hold on for five more minutes, Miss Hale."),
        margaret("parlour", "Don’t worry about me. What happens in five minutes? Can’t you do something to calm these poor people?")
      ] : []),
      john("parlour", "The soldiers will be here directly, and that will bring them to reason."),
      margaret("parlour", "To reason! What kind of reason?"),
      john("parlour", "The only kind that will stop them turning into wild beasts."),
      expanded(
        margaret("parlour", "Go down and face them, Mr. Thornton, if you’re not a coward. Speak to your workers kindly. Talk to them as equals."),
        ...(hired ? [margaret("parlour", "Those poor strangers are there because you brought them here. Go and save them.")] : []),
        margaret("parlour", "Speak to your workmen as if they were human beings. Don’t let the soldiers hurt these desperate men. I recognise one of them.")
      )
    ];
  }

  function demand(hired, bg) {
    return worker(bg, hired
      ? "Send the Irish workers back! You’re giving our jobs away. Every shilling they earn comes out of our children’s mouths!"
      : "Raise our wages! We can’t feed our families. What does a pound of bread cost? What do we earn in a day?");
  }

  const lateArrival = [
    narrator("yard", "Only after the yard has cleared does John hear hooves on the street. The cavalry has arrived."),
    expanded(
      thought("yard", "Five minutes too late. They got away just in time. I wish they’d seen those soldiers."),
      thought("yard", "If they knew how close they came, perhaps they’d learn to respect authority.")
    ),
    thought("steps", "Every choice I made led here. As the owner of this mill, what should I have protected?")
  ];

  // John either refuses, hesitates or has already refused from behind the door.
  const intervention = [
    expanded(
      narrator("steps", "At the back, men are slipping off their wooden clogs. Margaret steps in front of John, her shoulders trembling.", "urgent"),
      margaret("steps", "No violence! There are so many of you. He’s only one man!"),
      narrator("steps", "For a moment the men hesitate, their clogs still in their hands.", "crowd")
    ),
    margaret("steps", "Go home quietly. The soldiers are nearly here. Whatever your troubles are, they can be put right!"),
    expanded(narrator("entrance", "A wooden clog flies past Margaret and strikes the doorframe.", "urgent"),
      margaret("steps", "Please! Don’t ruin your cause by violence. You don’t know what you’re doing.")),
    narrator("steps", "A stone grazes Margaret’s forehead and cheek. John catches her as she falls. Blood runs down her face.", "faint"),
    john("steps", "Well done! Hundreds against one! A woman begs you to listen, for your own sakes, and you turn your anger on her!"),
    beat(narrator("wall", "The shouting stops. A few people slip out through the gates.", "crowd"),
      worker("steps", "That stone was meant for you! You hid behind a woman!"),
      expanded(
      narrator("entrance", "John lowers Margaret onto the step, her head against the doorframe.", "faint"),
      john("entrance", "Can you rest here a moment?")
    )),
    narrator("steps", "John leaves Margaret resting on the step, then walks down into the crowd and folds his arms.", "thornton"),
    john("steps", "Here I am. No woman to shield me now. Whatever you do to me, you won’t change my decision."),
    narrator("wall", "The workers turn away. Perhaps they can hear the soldiers coming."),
    ...lateArrival
  ];

  function waitInside(hired) {
    return {
      title: "Behind the Door",
      text: "John refuses from inside. By the time he reaches the steps, the crowd has stopped listening. Margaret is hurt as she shields him. The soldiers arrive after the workers leave.",
      lines: [
        john("parlour", "I won’t go out. The letter has gone. We need only wait for the cavalry."),
        narrator("barred", "Margaret glares at him. John drops the bar back into place and stands with his back to the door. It shakes behind him.", "thornton"),
        demand(hired, "barred"),
        john("barred", "You don’t give the orders here!"),
        { ...fanny("stairs", "The door! It’s giving way!"), sfx: "knock" },
        narrator("entrance", "The door gives way. John stumbles back, then goes out onto the steps. The cavalry is nowhere in sight.", "thornton"),
        narrator("steps", "A few minutes ago the workers would have listened to his voice, even in anger. Now they shout him down.", "crowd"),
        ...intervention
      ]
    };
  }

  function confrontation(context) {
    return {
      title: "Margaret at the Window",
      bg: "parlour",
      actor: "thornton",
      quote: role.scenes.J04.quote,
      lines: [...part("A Letter at Eleven", [...letter, ...herReply(context)]),
        ...part("The Crowd Approaches", afternoon), ...challenge(context.hired)],
      question: "Will you go out to face the workers?",
      options: [
        {
          label: "Stay inside and wait for the cavalry",
          result: "The door gives way before help comes. John steps outside too late to be heard.",
          theme: "duty",
          insight: "John waits for the soldiers he asked for in his letter. The workers hear him refuse their demand through the closed door.",
          next: "end",
          ending: waitInside(context.hired)
        },
        {
          label: "Take Margaret’s advice and go out",
          result: "John opens the door. The people nearest the steps draw back enough for one worker to speak.",
          theme: "listen",
          insight: "Going outside lets a worker speak to John directly. Margaret has also asked John to answer him as an equal.",
          next: "JD04",
          after: [
            john("stairs", "I’ll go. Come downstairs with me, Miss Hale, and bar the door behind me. My mother and sister need that protection."),
            margaret("stairs", "Oh, Mr. Thornton! I don’t know… Perhaps I was wrong…"),
            expanded(
              narrator("entrance", "John opens the door. Margaret fastens it behind him, then hurries after him.", "urgent"),
              thought("entrance", context.hired
                ? "Where does she find the courage? She has no mill, no ledger, no sixty men to feed. Yet here she stands."
                : "Where does she find the courage? She has no mill, no ledger. Yet here she stands.")
            )
          ]
        }
      ]
    };
  }

  function onTheSteps(hired) {
    return {
      title: "On the Steps",
      bg: "steps",
      actor: "thornton",
      lines: [
        narrator("steps", "The front row steps back a little. John sees old men, young men, even boys. Every face is angry. Every face is hungry.", "crowd"),
        worker("steps", "Thornton! You’ve come out at last."),
        demand(hired, "steps")
      ],
      explore: [
        { label: "The front row", text: "They’ve made just enough room for someone to step forward." },
        { label: "The door", text: "Mother and Fanny are upstairs. I asked Miss Hale to bar the door behind me." }
      ],
      question: hired
        ? "The workers want you to send the Irish workers away. How will you answer?"
        : "The workers want higher wages. How will you answer?",
      options: [
        {
          label: "Refuse their demand",
          result: "John refuses. The crowd shouts him down and Margaret steps between them.",
          theme: "duty",
          insight: hired
            ? "John stands by the people he hired. The workers asking about their own jobs hear only who has the power to decide."
            : "John knows what a pay rise would cost his mill. He tells the workers who decides their wages, but never shares the figures.",
          next: "end",
          ending: {
            title: "A Flat Refusal",
            text: "John’s refusal brings another roar. A stone grazes Margaret as she intervenes. John faces the crowd alone, and the workers scatter before the cavalry arrives.",
            lines: [
              john("steps", "Never! You don’t give the orders here."),
              narrator("steps", "For a moment the workers were ready to hear him. Now the shouting breaks out again.", "crowd"),
              ...intervention
            ]
          }
        },
        {
          label: "Hesitate, unsure what to say",
          result: "John hesitates. The workers mistake his silence for delay or contempt.",
          theme: "listen",
          insight: "John needs time to think. From the front row it looks as if he’s stalling. From farther back it looks as if he won’t even speak to them.",
          next: "end",
          ending: {
            title: "A Moment of Silence",
            text: "The crowd grows louder while John searches for words. Margaret is struck as she tries to calm the workers. They leave before the cavalry reaches the yard.",
            lines: [
              john("steps", "I… I don’t know how to answer you."),
              narrator("steps", "Those nearest think he’s playing for time. Those farther back think he despises them. The noise rises.", "crowd"),
              margaret("steps", "Say something. Anything. Don’t just stand there."),
              narrator("steps", "John folds his arms. His face is pale. He stands as still as stone.", "thornton"),
              ...intervention
            ]
          }
        },
        {
          label: "Threaten never to hire them again",
          result: "The front row falls back. Margaret challenges John and stands between him and the workers.",
          theme: "duty",
          insight: "John can threaten to shut people out of the mill. Margaret asks whose hands he expects to run it tomorrow.",
          next: "end",
          ending: {
            title: "Who Will Run the Mill?",
            text: "In this alternate ending, Margaret challenges John’s threat and shields him. The workers leave her unharmed. In the novel, a stone strikes her.",
            lines: [
              john("steps", "The cavalry is coming! This is a riot. I’ll never employ any of you in this mill again!"),
              narrator("steps", "The front row draws back. Someone mutters. Farther back, people look at one another.", "crowd"),
              margaret("steps", "How can you say that? These people depend on your mill. Take away their living today and who will run your machines tomorrow?"),
              narrator("steps", "Without waiting for an answer, Margaret steps between John and the workers, her arms outstretched.", "urgent"),
              thought("steps", "Her shoulders are shaking. I wish I could take those words back. Everything I’ve built depends on the very people standing here."),
              narrator("wall", "The yard falls quiet. Margaret still shields John as the first workers slip away through the gates. The others follow.", "urgent"),
              ...lateArrival
            ]
          }
        }
      ]
    };
  }

  Object.assign(role.scenes, {
    JD01: first,
    JD02: cost,
    JD01R: renewedDispute(true),
    JD03: confrontation({ raised: false, hired: false }),
    JD04: onTheSteps(false)
  });

  role.resolve = (id, trail = []) => {
    const context = circumstances(trail);
    if (id === "JD01R") return renewedDispute(context.cut);
    if (id === "JD03") return confrontation(context);
    if (id === "JD04") return onTheSteps(context.hired);
    return role.scenes[id];
  };

  role.assess = run => {
    if (run.trail[0]?.scene !== "JD01") return previousAssessment(run);
    const { raised, cut, hired } = circumstances(run.trail);
    const last = run.trail.at(-1);
    const waited = last.scene === "JD03";
    const firstAction = raised
      ? cut
        ? "You raised wages, then took the rise back when profits fell."
        : "You raised wages and charged more for cloth. Higher prices swallowed the extra pay."
      : "";
    const finalPolicy = hired
      ? "You hired workers from Ireland. Outside the house, the strikers demanded that you send them away."
      : "You let the strike continue. Outside the house, the workers asked how a day’s wages could feed a family.";
    const evidence = [firstAction, finalPolicy].filter(Boolean).join(" ");
    const priority = hired
      ? "The people John hired need his protection. The people they replaced still need a living."
      : raised
        ? "The workers have already seen a pay rise disappear. Why should they trust the next promise?"
        : "John knows a day’s lost profit to the penny. The workers know the price of bread.";
    const response = [
      {
        focus: "You left the door closed",
        detail: "You trusted the soldiers to arrive in time. The workers heard John refuse from behind the door. By the time he came outside they had stopped listening.",
        tradeoff: "Waiting kept a door between John and the crowd. It also cost him the chance to speak while they still wanted an answer.",
        reflection: "Go out when Margaret asks. What does the first worker say when he finally has John’s attention?"
      },
      {
        focus: "You went out and said no",
        detail: "You took Margaret’s advice to face the workers. They made room for a speaker, but John’s reply told them only who was in charge.",
        tradeoff: priority,
        reflection: "Try Boucher’s story. What does a refusal mean at his table that John cannot see from the steps?"
      },
      {
        focus: "You went out without an answer",
        detail: "You paused when the worker spoke. The men nearest John thought he was buying time. Those at the back thought he looked down on them.",
        tradeoff: priority,
        reflection: "Try a direct refusal. What changes when the workers hear a clear answer, even one they dislike?"
      },
      {
        focus: "You threatened to shut the workers out",
        detail: "Your threat made the front row step back. Margaret then asked the question John had left out of his accounts. Who would run the machines tomorrow?",
        tradeoff: "John can decide whom to employ. Even a mill he built himself depends on the people he threatened to turn away.",
        reflection: "Try Boucher’s story. What does the threat of losing a job mean to a family already going hungry?"
      }
    ][waited ? 0 : last.index + 1];
    return { ...response, evidence };
  };
})();
