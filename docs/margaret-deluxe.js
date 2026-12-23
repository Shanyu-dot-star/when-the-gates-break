// Margaret Hale — English adaptation of the supplied cumulative script.
// The bedside reply is saved independently of the four assessment decisions.
// Old readers retain the same MD01–MD04 choices, scene IDs and weights.
(() => {
  "use strict";
  const role = window.GATES_ROLES.margaret;
  const previousAssessment = role.assess;
  role.version = "deluxe";
  role.start = "MD01";
  role.card = "You visit Mrs. Thornton to borrow a water bed for your sick mother. A crowd gathers at the mill gates.";
  role.canon = "Two lines come from Chapter 22. This adaptation adds new dialogue, memories of the South and choices for Margaret.";

  const line = (speaker, bg, actor, text, sfx) => ({speaker, bg, actor, text, ...(sfx ? {sfx} : {})});
  const tell = (bg, text, _subject, sfx) => line("narrator", bg, "none", text, sfx);
  const think = (bg, text, _subject, sfx) => line("inner", bg, "none", text, sfx);
  const say = (bg, text, actor = "urgent") => line("margaret", bg, actor, text);
  const john = (bg, text, sfx) => line("thornton", bg, "thornton", text, sfx);
  const mrsT = (text, sfx) => line("mrs-thornton", "window-v6", "mother", text, sfx);
  const fanny = text => line("fanny", "sofa-v6", "fanny", text);
  const dixon = (bg, text) => line("dixon", bg, "dixon", text);
  const worker = text => line("crowd", "yard-v6", "crowd", text);
  const part = (title, lines) => lines.map(item => ({ ...item, title }));
  const object = (inspect, bg, memory) => ({ ...tell(bg, ""), inspect, memory });
  const excerpt = text => ({
    text, by: "Margaret Hale", chapter: "Chapter 22",
    href: "https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/"
  });
  const speech = excerpt("Speak to your workmen as if they were human beings.");
  const plea = excerpt("He is one man, and you are many");

  const mama = text => line("mrs-hale", "m00", "mrs-hale", text);
  const atBed = text => say("m00", text, "evening");
  const bedside = (id, label, memory) => ({ ...object(id, "m00", memory), bedroom: true, label });
  role.prelude = {
    question: "What will you say to your mother?",
    options: [
      {
        label: "“Shall we talk about our garden again?”",
        after: [
          atBed("Do you remember the honeysuckle by the window? It grew so fast that Papa said he’d have to cut half of it away."),
          mama("He could never bring himself to do it. In the end, I cut it back myself."),
          tell("m00", "Mother tries to turn over. Her smile fades, and you slip a hand under her shoulder.")
        ]
      },
      {
        label: "“Mama, where does it hurt?”",
        after: [
          mama("It’s hard to say. I’ve been lying here so long that even the creases in the sheet hurt."),
          atBed("Let me lift your shoulder a little. Is that better?"),
          tell("m00", "She nods. As you pull your hand away, she frowns again.")
        ]
      },
      {
        label: "“I miss home too, Mama.”",
        after: [
          atBed("Some mornings I still expect to hear Papa’s footsteps on the gravel path below my window."),
          mama("I thought you’d made friends here and no longer wanted to go back."),
          atBed("I do want to go back. But if I left, I’d miss Bessy too."),
          tell("m00", "Mother squeezes your hand and holds it for a long time before she lets go.")
        ]
      }
    ]
  };
  const replies = [
    "She smiled when we talked about the garden. Then she tried to turn over, and the pain came back.",
    "She felt better when I lifted her shoulder. A water bed could support her all night.",
    "Mama asked if she’d sleep better back home. I told her how much I missed it and forgot to ask about her pain."
  ];
  // The room is one stop in the story. Its four markers are independent and optional.
  const bedroom = [
    bedside("medicine", "Medicine bottle", [
      tell("m00", "You push the cork back into the bottle. Your fingers still smell of the bitter medicine."),
      think("parsonage", "In Helstone I took soup to the sick. They’d often fall asleep as I read to them. I’d pick up my basket, close the door softly and run home."),
      think("m00", "But when Mama closes her eyes, I lean closer to check that she’s still breathing.")
    ]),
    bedside("bread", "Bread on the supper tray", [
      tell("m00", "The crust has gone hard. You gather up the crumbs with your fingertip."),
      think("parsonage", "I used to give away a loaf and come home so proud of my empty basket. Did I ever ask what the family would eat the next day?"),
      think("m00", "Has little Jack, Boucher’s son, had anything to eat tonight?")
    ]),
    bedside("window", "Half-open window", [
      think("m00", "I told Bessy how the sunlight fell on the ferns in Helstone, wave after wave, like the sea. I waited for her to ask me what the sea was like.", "none", "leaves"),
      think("garden", "Instead, she asked if there was a spot high in the woods where she could breathe deeply."),
      tell("m00", "The wind smells of coal smoke. You draw the window almost shut.")
    ]),
    bedside("stone", "White pebble on the book", [
      tell("m00", "You turn the flat white pebble over. There’s still a faint scratch underneath.", "none", "pebble"),
      think("garden", "We had a gravel path in the garden at Helstone. As a child, I’d try to kick this pebble from the steps to the gate. Just as I got close, it would veer into the flower bed."),
      think("m00", "I thought Mama had thrown it away when we moved. She must have wanted to keep a little piece of home too.")
    ])
  ];
  function atHome(seen, preludeChoice) {
    const chosen = role.prelude.options[preludeChoice];
    return part("At Mother’s Bedside", [
      tell("m00", "The strike has lasted six weeks. You’ve just come home from dinner. Before you take off your shawl, you hear Mother call softly from her room."),
      tell("m00", "You help her turn over and reach behind her to smooth the sheet. It’s already smooth."),
      mama("Margaret, do you think I’d sleep better at night if we still lived in Helstone?"),
      tell("m00", "She looks at you and waits for an answer."),
      { ...line("question", "m00", "none", role.prelude.question), prelude: true },
      ...(chosen?.after || []),
      tell("m00", "Mother closes her eyes. Dixon tiptoes in with the supper tray."),
      dixon("m00", "Miss, I need to talk to you. Let’s wait until your mother falls asleep."),
      ...bedroom,
      dixon("m00", "The doctor says a water bed would make it less painful for your mother to turn over at night. Perhaps we could borrow one."),
      { ...atBed(replies[preludeChoice] || "A water bed?"), reply: replies },
      dixon("m00", "Mrs. Thornton knows a lot of people. She might know someone who could lend us one."),
      atBed("I’ll go and ask her tomorrow. Tonight we’ll take turns sitting up with Mama."),
      ...(seen.includes("stone") ? [tell("m00", "Before you put out the light, you place the white pebble back on the page Mother was reading, with the scratch facing down.")] : [])
    ]);
  }

  const arrival = part("At the Mill Gates", [
    { ...tell("porter", "It’s just past two the next afternoon. Several men hurry along the mill wall. You ask for Mrs. Thornton, and the porter opens the gate just enough to let you in.", "none", "footsteps"), nextDay: true },
    line("gatekeeper", "porter", "gatekeeper", "Quickly, miss! Come in!", "bolt"),
    object("gate", "gates", [
      tell("gates", "You’ve just stepped inside when someone knocks twice on the iron gate. The porter doesn’t turn round.", "none", "knock"),
      think("gates", "He didn’t even ask my name. How did he know he could let me in?")
    ])
  ]);

  function upstairs(seen) {
    const greeting = [
      mrsT("Miss Hale! Is your mother any better?"),
      say("window-v6", seen.includes("medicine")
        ? "The medicine helps her sleep, but the pain wakes her whenever she turns over. Do you know where I could borrow a water bed?"
        : "It hurts Mother to lie down. The doctor suggested a water bed. Do you know anyone who could lend us one?"),
      mrsT("I know someone who has one. I’ll send a servant to ask as soon as it’s quiet outside.")
    ];
    return [
      ...greeting.map(item => ({ ...item, intact: true })),
      tell("window-v6", "A stone hits the window and breaks the glass. Shards scatter across the floor.", "mother"),
      fanny("They’re here, Mother! They’re pushing at the gates!"),
      john("window-v6", "I’ve sent for the soldiers. We’ll wait for them.", "knock")
    ];
  }

  function gathering(seen, preludeChoice) {
    const opened = seen.includes("window");
    return {
      title: "In the Drawing Room",
      bg: "window-v6", actor: "urgent",
      lines: [...atHome(seen, preludeChoice), ...arrival, ...upstairs(seen)],
      question: "A stone has broken the window. What will you do first?",
      options: [
        {
          label: "Move Fanny away from the broken window",
          theme: "care", next: "MD02",
          result: "You lead Fanny away from the window. She holds on to your hand.",
          insight: "You can help Fanny move to safety. The people at the gate have little room to move.",
          after: [
            say("sofa-v6", "Fanny, come here. Get away from the glass."),
            tell("sofa-v6", "You lead her over to the wall. She grips your hand so tightly that her nails dig into your skin."),
            fanny("They can’t see us now, can they?"),
            say("sofa-v6", "No, they can’t."),
            think("sofa-v6", "She’s relieved. I am too. But I’ve heard the same man ask three times where John Thornton is.")
          ]
        },
        {
          label: "Look for familiar faces in the crowd",
          theme: "listen", next: "MD02",
          result: "You recognise a man near the front, but you can’t hear what he’s shouting.",
          insight: "You know his face, but you can’t tell whether he wants the crowd to move forward or stop.",
          after: [
            ...(opened ? [
              think("window-v6", "Bessy said she was most afraid when she couldn’t breathe. The people down there are packed so tightly together. Is her father among them?"),
              say("window-v6", "Let me look. I might know some of them.")
            ] : [say("window-v6", "Let me get to the window. I might know some of them.")]),
            tell("window-v6", "You see a man you often pass near the Higgins family’s house. He turns to shout to the people behind him."),
            think("window-v6", "Is he telling them to keep going or to stop? He’s so close, but I can’t make out a word.")
          ]
        },
        {
          label: "Warn Thornton that people are getting crushed",
          theme: "duty", next: "MD02",
          result: "You call Thornton to the window. He already knows who is shouting.",
          insight: "You want Thornton to notice the danger outside. He already recognises a voice in the crowd.",
          after: [
            say("window-v6", "Mr. Thornton, come and see! The people in front are being crushed against the gate!"),
            john("window-v6", "I see them. Please step back, Miss Hale."),
            say("window-v6", "They’re calling your name."),
            tell("window-v6", "He turns to you. You realise he’s been listening all along. He even knows who’s leading the shouting.", "thornton"),
            think("window-v6", "He knows them. How did they speak to one another at the mill?")
          ]
        }
      ]
    };
  }

  function beforeTheSoldiers(first, seen) {
    const reply = [
      "I told Fanny the crowd couldn’t see us. But listen. Will that door hold for twenty minutes?",
      "I can see them shouting, but I can’t hear the words. Can you tell what they want?",
      "Whose voice did you recognise? Does he speak to you like that at the mill?"
    ][first];
    return {
      title: "Before the Soldiers Arrive",
      bg: "window-v6", actor: "urgent", quote: speech,
      lines: [
        { ...mrsT("John, when will the soldiers be here?", "knock"), familyHere: true },
        { ...john("window-v6", "In twenty minutes."), familyHere: true },
        tell("sofa-v6", "Fanny’s knees give way. Mrs. Thornton helps her out of the room. As the door shuts, the shouting below sounds clearer.", "fanny"),
        john("stairs-v6", "It’s dangerous here, Miss Hale. You should go upstairs too."),
        say("window-v6", reply),
        john("window-v6", "They want me to send the Irish workers home. Those men are inside the mill now."),
        ...(seen.includes("gate") ? [
          think("door-v6", "I felt safe when I heard the porter bolt the gate. How did the Irish workers feel when they heard it?")
        ] : [])
      ],
      question: "Thornton is about to go downstairs. What will you ask him to do?",
      options: [
        {
          label: "Ask him to wait for the soldiers",
          theme: "care", next: "MD03",
          result: "Thornton asks what will happen to his family if the door breaks before the soldiers arrive.",
          insight: "You worry about Thornton going out alone. He worries about the people inside the house.",
          after: [
            say("window-v6", "Please wait. What if you go out alone and they turn on you?"),
            john("window-v6", "What if the door breaks before the soldiers arrive? My mother and sister are upstairs."),
            tell("door-v6", "He steps aside. You hear the doorframe crack."),
            think("door-v6", "I thought we could just wait a little longer. But do the people pressed against the door have any room to step back?")
          ]
        },
        {
          label: "Ask him to speak to his workers",
          theme: "listen", next: "MD03",
          result: "He agrees at once and asks you to bolt the door behind him.",
          insight: "You ask Thornton to speak to his workers. He trusts you to keep his mother and sister safe while he goes outside.",
          after: [
            say("window-v6", speech.text + " Go now, while they can still hear you."),
            john("stairs-v6", "I’ll go. Come downstairs with me and bolt the door behind me. We need to keep my mother and sister safe."),
            think("stairs-v6", "He agreed so quickly. I thought I’d have to beg him to go.")
          ]
        },
        {
          label: "Ask him to protect the Irish workers",
          theme: "duty", next: "MD03",
          result: "Thornton promises to keep the Irish workers safe.",
          insight: "You speak up for the men inside the mill. The strikers outside may hear Thornton’s promise as a refusal to help them.",
          after: [
            say("window-v6", "Those men came here to work. They may not have known about the strike. You must keep them safe."),
            john("window-v6", "I brought them here. I won’t hand them over."),
            think("stairs-v6", "He said it so quietly I could barely hear him. The strikers may just hear him say no again.")
          ]
        }
      ]
    };
  }

  function atTheDoor(second, seen) {
    return {
      title: "A Face in the Crowd",
      bg: "yard-v6", actor: "urgent",
      lines: [
        tell("door-v6", "Thornton opens the door and steps outside alone. You rest a hand on the bolt. The crowd falls silent. You hear his heel scrape the stone."),
        think("door-v6", second === 1
          ? "I asked him to go. Now he’s trusting me to bolt the door behind him."
          : "If I bolt the door, who will let him back in?"),
        worker("Thornton! Are you going to send the Irish workers home?"),
        john("yard-v6", "Never! You don’t give the orders here."),
        tell("yard-v6", "The shouting rises. A man stumbles into the front row and reaches for someone’s shoulder. You see his face.", "boucher"),
        think("yard-v6", "Boucher!"),
        think("yard-v6", seen.includes("bread")
          ? "Mama left a slice of bread last night. If I shared it among his children, how much would each child get?"
          : "The last time I saw him, he could barely speak as he tried to tell me about his children.")
      ],
      question: "You spot Boucher in the crowd. What will you do?",
      options: [
        {
          label: "Ask Boucher to think of his family",
          theme: "care", next: "MD04",
          result: "Boucher asks who you think he came for. The crowd pushes him away.",
          insight: "You hope his children will give him a reason to go home. His reply suggests they’re the reason he came.",
          after: [
            say("yard-v6", "Boucher! Think of your wife! Think of the children!"),
            line("boucher", "yard-v6", "boucher", "Miss, who do you think I came here for?"),
            tell("yard-v6", "The people behind him push him away before he can say another word."),
            think("yard-v6", "Why did I think the children would make him go home?")
          ]
        },
        {
          label: "Ask the crowd to step back",
          theme: "listen", next: "MD04",
          result: "One man repeats your warning, but the crowd keeps pushing forward.",
          insight: "A man in the front row helps others hear you. Even so, the people behind him keep pushing.",
          after: [
            say("yard-v6", "Please step back! The people in front can hardly stand!"),
            tell("yard-v6", "A man in the front row turns and shouts your words to the others.", "crowd"),
            think("yard-v6", "Someone heard me! But the crowd is still pushing forward.")
          ]
        },
        {
          label: "Watch Boucher before you speak",
          theme: "duty", next: "MD04",
          result: "You watch Boucher as another man bends down on the far side of the crowd.",
          insight: "You want to understand what Boucher is doing before you judge him. As you watch him, you miss what another man is doing.",
          after: [
            think("yard-v6", "Wait. When Boucher reached out, was he pushing someone or trying not to fall?"),
            tell("yard-v6", "You keep looking for Boucher. On the other side of the crowd, someone bends down."),
            think("yard-v6", "I kept watching the one face I knew. I never saw what the others were doing.")
          ]
        }
      ]
    };
  }
  // No one is named as the thrower. The retrospective belongs to a later time.
  const onTheSteps = [
    { ...tell("yard-v6", "A wooden clog flies past your ear. Someone behind you calls your name. A stone hits your forehead."), impact: true },
    tell("yard-v6", "You feel warmth at the corner of your eye. There’s blood on your fingers. The steps seem to drop away. Someone catches you.", "none", "silence"),
    john("yard-v6", "Hundreds of you against one man! She begged you to listen for your own good, and you turned on her!"),
    line("crowd", "yard-v6", "none", "That stone was meant for you! You hid behind a woman!"),
    tell("yard-v6", "You want to tell Thornton you can stand. Your lips move, but you can’t speak."),
    tell("jt-views-3", "The people closest to you step back. You hear footsteps fade towards the gates. Mr. Thornton calls your name again. He sounds so far away.")
  ];
  const lookingBack = text => ({ ...think("jt-views-3", text, "none"), title: "Looking Back", retrospective: true });

  function recollections(first, second, third, last) {
    const opening = [
      "I led Fanny away from the broken window to keep her safe. Then I went out to face the crowd myself.",
      "I was only one flight of stairs away. I had to go down to the steps to hear what they were shouting.",
      "At first I just wanted Thornton to look outside. Later I wanted him to come back in."
    ][first];
    const closing = [
      "I remember stretching out my arms. Could the people at the very back even see me?",
      "One man heard me and lowered his arm. I still remember him.",
      "I tried to pull him inside, and he tried to send me back. We were trying to protect each other."
    ][last];
    return [
      lookingBack(opening),
      ...(second === 1 ? [lookingBack("I asked him to go out and speak to them. What if I’d bolted the door behind him?")] : []),
      ...(third === 0 ? [lookingBack("Boucher asked me who I thought he’d come for. I had no answer.")] : []),
      lookingBack(closing)
    ];
  }

  function theStone(first, second, third) {
    const approach = [
      "Boucher disappears into the crowd. A few steps away, another man bends down and picks up a stone.",
      "The man who repeated your warning ducks. You follow his gaze and see another man holding a stone.",
      "The man stands up again. You can’t see his face, but you see a stone in his hand."
    ][third];
    function ending(last, action, lines) {
      return {
        title: "On the Steps",
        text: action + " A stone strikes you. As someone catches you, the workers begin to leave. You hear Thornton calling your name.",
        lines: [...lines, ...onTheSteps, ...recollections(first, second, third, last)]
      };
    }
    return {
      title: "A Moment on the Steps",
      bg: "raised", actor: "urgent", quote: plea,
      lines: [
        tell("yard-v6", approach),
        tell("raised", "The man with the stone raises his arm and aims at Thornton. Thornton is still looking at the worker who spoke to him."),
        think("raised", "Thornton hasn’t seen the stone!")
      ],
      question: "A man is about to throw a stone at Thornton. What will you do first?",
      options: [
        {
          label: "Step in front of Thornton",
          theme: "care", next: "end",
          result: "You step between Thornton and the crowd and spread your arms.",
          insight: "You can shield Thornton with your body, but the crowd can barely hear you ask them to stop.",
          ending: ending(0, "You step in front of Thornton and spread your arms.", [
            tell("yard-v6", "You hurry down the last step, turn and stretch out your arms. It takes a moment to catch your breath.", "urgent"),
            say("yard-v6", "No violence! " + plea.text + "!"),
            think("yard-v6", "I thought I shouted. Why does it sound like a whisper, even to me?")
          ])
        },
        {
          label: "Shout for the man to stop",
          theme: "listen", next: "end",
          result: "One man lowers his arm. You step in front of Thornton before you can shout again.",
          insight: "One man hears you, but the man with the stone still has his arm raised. You have to act quickly.",
          ending: ending(1, "One man lowers his arm when you shout. You step in front of Thornton.", [
            say("yard-v6", "Stop! For your own sakes, don’t let this ruin what you’re fighting for!"),
            tell("raised", "One man lowers his arm. The man with the stone keeps his arm raised. You step in front of Thornton before you can shout again.", "urgent"),
            think("yard-v6", "I’m a step closer now. Surely he can see me.")
          ])
        },
        {
          label: "Try to pull Thornton back inside",
          theme: "duty", next: "end",
          result: "Thornton turns away as you reach for him. You step between him and the crowd.",
          insight: "You see the stone. Thornton sees you standing in danger. Each of you tries to protect the other.",
          ending: ending(2, "You reach for Thornton. He turns aside and you step between him and the crowd.", [
            say("yard-v6", "Mr. Thornton, come back! Quickly!"),
            john("yard-v6", "Go away! You have no business here."),
            say("yard-v6", "I have every right to be here. You haven’t seen what I’ve seen!"),
            tell("yard-v6", "You reach for him. He turns aside and you step between him and the crowd.", "urgent"),
            think("yard-v6", "He still thinks I’m afraid of the shouting.")
          ])
        }
      ]
    };
  }

  function answers(trail) {
    const chosen = Object.fromEntries(trail.map(item => [item.scene, item.index]));
    return [chosen.MD01 ?? 0, chosen.MD02 ?? 0, chosen.MD03 ?? 0, chosen.MD04 ?? 0];
  }

  Object.assign(role.scenes, {
    MD01: gathering([]), MD02: beforeTheSoldiers(0, []),
    MD03: atTheDoor(0, []), MD04: theStone(0, 0, 0)
  });

  role.resolve = (id, trail = [], seen = [], preludeChoice = null) => {
    const [first, second, third] = answers(trail);
    if (id === "MD01") return gathering(seen, preludeChoice);
    if (id === "MD02") return beforeTheSoldiers(first, seen);
    if (id === "MD03") return atTheDoor(second, seen);
    if (id === "MD04") return theStone(first, second, third);
    return role.scenes[id];
  };

  role.assess = run => {
    if (run.trail[0]?.scene !== "MD01") return previousAssessment(run);
    const [first, second, third, last] = answers(run.trail);
    const inside = [
      "You led Fanny away from the broken window. The way she gripped your hand told you how frightened she was.",
      "You recognised a man from the Higgins family’s neighbourhood. You couldn’t tell if he wanted the crowd to move forward or stop.",
      "You called Thornton to the window. He had already recognised a voice in the crowd."
    ][first];
    const outside = [
      "You asked Thornton to wait. He asked what would happen to his family if the door broke before the soldiers arrived.",
      "You asked Thornton to speak to his workers. He agreed and trusted you to bolt the door behind him.",
      "You asked Thornton to protect the Irish workers. He promised to keep them safe. The strikers heard him refuse to send them home."
    ][second];
    const turningPoint = [
      "You reminded Boucher of his children, hoping he’d go home. His reply suggested that he’d come because they were hungry.",
      "You asked the crowd to step back. One man repeated your warning, but the people behind him kept pushing.",
      "You waited to see if Boucher was pushing someone or trying to stay on his feet. You missed another man bending down."
    ][third];
    return {
      focus: [
        "You stepped between Thornton and the crowd",
        "You shouted to stop the man with the stone",
        "You tried to get Thornton back inside"
      ][last],
      detail: [
        "You spread your arms to shield Thornton. Later, you wondered how many people in the crowd could see you.",
        "One man lowered his arm, but the man with the stone kept his arm raised. You stepped in front of Thornton before you could shout again.",
        "Thornton tried to send you away as you reached for him. Each of you thought the other was in danger."
      ][last],
      evidence: inside + " " + outside,
      tradeoff: turningPoint,
      reflection: [
        "What did Boucher know about his family’s needs that you couldn’t see from the steps?",
        "How might people at the front and back of the crowd hear your warning differently?",
        "What do you think Boucher was trying to do when he reached for someone’s shoulder?"
      ][third]
    };
  };
})();
