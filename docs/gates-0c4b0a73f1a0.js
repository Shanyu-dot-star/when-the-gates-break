/* content.js */
// Homepage, prologue, story guide and shared text.
window.GATES_CONTENT = {
  title: "When the Gates Break",
  home: {
    heading: ["When the", "Gates Break"],
    setting: "Milton, England · The 1850s",
    lead: "A mill owner, a worker and a newcomer face the same strike. Whose story will you follow?",
    caption: "Marlborough Mills",
    begin: "Start the story",
    guide: "Story guide",
    overviewTitle: "The story in a minute",
    overview: [
      "Workers at a cotton mill go on strike for higher pay. The owner hires workers from Ireland to keep the mill open. A crowd gathers at his gates.",
      "Choose a character and decide what they do. Each choice shows what happens next. At the end, see what mattered most in your decisions."
    ]
  },
  prologue: {
    heading: "Before the Gates Break",
    stages: [
      {
        name: "The Strike",
        image: "silence",
        motion: "settle",
        cut: "dissolve",
        text: [
          "Word has spread through Milton. John Thornton has brought workers from Ireland to keep the mill open during the strike."
        ]
      },
      {
        name: "A Family Waits",
        image: "boucher-room",
        motion: "rise",
        cut: "track",
        text: [
          "John Boucher is out on strike. His wife is ill, and his children have almost nothing left to eat."
        ]
      },
      {
        name: "At the Gates",
        image: "gathering",
        motion: "tilt",
        cut: "gates",
        text: [
          "Margaret Hale comes to borrow a water bed for her sick mother. A crowd is gathering outside the mill gates."
        ],
        closing: ["Whose story will you follow?"]
      }
    ]
  },
  selection: {
    heading: "Choose a character",
    description: "The mill workers are on strike for higher pay. Whose story will you follow?"
  },
  ui: {
    skip: "Skip intro",
    continue: "Continue",
    choosePerspective: "Choose a character",
    choose: "What will you do?",
    questionNext: "See the question",
    choicesNext: "Show choices",
    sceneTap: "Or tap anywhere on the scene",
    previousScreen: "Previous screen",
    lastOutcome: "What happened last",
    guide: "Story guide",
    history: "My history",
    backToCharacters: "Back to characters",
    previous: "Previous decision",
    quote: "Read the original line",
    explore: "Look around",
    soundUnavailable: "The sound could not play.",
    choiceFeedback: "What happened?",
    changeChoice: "Change choice",
    nextDecision: "Next decision",
    seeResults: "See my results",
    results: "Your results",
    choices: "Review each choice",
    overall: "Overall assessment",
    assessmentEvidence: "What you chose",
    assessmentTradeoff: "What you had to weigh",
    assessmentReplay: "A question to consider",
    ending: "How the story ends",
    replay: "Play again",
    another: "Try another character"
  },
  endings: {
    thornton: "The yard clears before the soldiers arrive. Margaret falters by the door. You catch her and carry her inside.",
    boucher: "A stone hits Margaret as she shields Thornton. You and the other workers leave the yard. Jack still needs food.",
    margaret: "You step between Thornton and the crowd. A stone grazes your face. The crowd pulls back and Thornton carries you inside."
  },
  images: {
    street: "Marlborough Mills behind its iron gates",
    silence: "Brick houses and mill chimneys along a quiet Milton street",
    gathering: "Workers gathering outside the mill gates",
    breaking: "The crowd pushing against the mill gates as they give way",
    helstone: "A rose beside the garden path in Helstone",
    thornton: "John Thornton",
    boucher: "John Boucher",
    margaret: "Margaret Hale",
    mill: "A loom in a cotton mill",
    home: "A bowl and a piece of bread on a kitchen table",
    higgins: "Two workers talking at a kitchen table",
    steps: "The stone steps outside a brick house in the mill yard",
    parsonage: "Margaret talking to her father beside his desk",
    carriage: "A Milton street seen through a carriage window",
    "factory-office": "An open order book on a mill office desk",
    "drawing-room": "The drawing-room window overlooking the mill yard",
    dinner: "Guests at dinner in the Thorntons’ dining room",
    bessy: "Margaret sitting with Bessy in the Higgins home",
    "thornton-study": "Letters on a desk in Thornton’s study at night",
    "thornton-steps": "Thornton facing the crowd from the front steps",
    "thornton-after": "Thornton steadying Margaret in the doorway as the crowd leaves",
    "boucher-room": "John Boucher and his child in their worn family home",
    "helstone-home": "Margaret beside the garden door of her home in Helstone",
    "boucher-jack": "Jack in his worn coat at the family table",
    "thornton-letter": "A sealed note beside a ledger in Thornton’s study",
    "higgins-hearth": "Higgins and Boucher talking beside a hearth",
    "loom-close": "Cotton threads and a wooden shuttle in the mill",
    "milton-passage": "A cobbled passage leading to the main street in Milton",
    "gate-detail": "The iron fittings of the wooden mill gates",
    "helstone-wind": "Margaret by the garden door as the curtain stirs",
    "thornton-mother": "Mrs. Thornton at the study table, about to speak with her son",
    "yard-retreat": "Workers leaving through the mill gates as the yard empties"
  },
  cinema: {
    effects: {
      street: { ratio: 2, moves: ["lantern", "pedestrian"] },
      silence: { ratio: 1.77683, moves: ["lantern", "pedestrian"] },
      "boucher-room": { moves: ["lantern", "wind"] },
      "boucher-jack": { moves: ["lantern", "wind"] },
      home: { ratio: 1.33333, moves: ["lantern"] },
      "higgins-hearth": { moves: ["lantern"] },
      "helstone-home": { moves: ["wind"] },
      "helstone-wind": { moves: ["wind"] },
      helstone: { ratio: 1, moves: ["wind"] },
      "milton-passage": { moves: ["lantern", "pedestrian"] },
      carriage: { moves: ["lantern", "wind"] },
      bessy: { moves: ["lantern"] },
      dinner: { moves: ["lantern"] },
      "thornton-study": { moves: ["lantern"] },
      "thornton-letter": { moves: ["lantern"] },
      "thornton-mother": { moves: ["lantern"] },
      gathering: { ratio: 1.77683, moves: ["lantern"] },
      breaking: { ratio: 1.77683, moves: ["lantern"] },
      "yard-retreat": { moves: ["pedestrian", "lantern"] }
    },
    cuts: {
      quiet: ["dissolve", "focus", "dissolve"],
      table: ["focus", "dissolve", "page"],
      street: ["track", "focus", "track"],
      letter: ["page", "focus", "dissolve"],
      mill: ["threads", "track", "threads"],
      crowd: ["gates", "focus", "dots"],
      retreat: ["focus", "dissolve", "dissolve"]
    },
    direction: {
      boucher: {
        home: { feel: "table", side: "left", question: "boucher-jack", questionSide: "right", choices: "home" },
        neighbors: { feel: "quiet", side: "right", narration: "higgins-hearth", question: "higgins", choices: "boucher-room" },
        work: { feel: "quiet", side: "left", pose: "alert", question: "higgins-hearth", choices: "street" },
        higgins: { feel: "quiet", side: "right", narration: "higgins-hearth", question: "higgins", choices: "boucher-jack" },
        news: { feel: "street", side: "left", pose: "alert", actorMotion: "wind", narration: "milton-passage", question: "gathering", choices: "silence" },
        yard: { feel: "crowd", side: "right", pose: "alert", actorMotion: "wind", question: "breaking", choices: "gate-detail" }
      },
      margaret: {
        helstone: { feel: "quiet", side: "left", actorMotion: "wind", question: "helstone-wind", choices: "parsonage" },
        garden: { feel: "retreat", side: "right", actorMotion: "wind", question: "helstone-wind", choices: "helstone-home" },
        milton: { feel: "street", side: "left", actorMotion: "wind", question: "milton-passage", choices: "silence" },
        classics: { feel: "letter", side: "right", choices: "factory-office" },
        invitation: { feel: "quiet", side: "left", question: "mill" },
        "mill-tour": { feel: "mill", side: "right", question: "loom-close" },
        meeting: { feel: "street", side: "left", actorMotion: "wind", question: "factory-office" },
        "meeting-bessy": { feel: "street", side: "right", actorMotion: "wind", question: "milton-passage", choices: "bessy" },
        higgins: { feel: "quiet", side: "left", question: "higgins-hearth", choices: "loom-close" },
        "boucher-visit": { feel: "table", side: "right", question: "home", choices: "boucher-room" },
        dinner: { feel: "quiet", side: "left" },
        errand: { feel: "street", side: "right", pose: "alert", actorMotion: "wind", question: "steps", choices: "gathering" },
        window: { feel: "crowd", side: "left", pose: "alert", actorMotion: "wind", question: "gate-detail", choices: "thornton-steps" }
      },
      thornton: {
        preparations: { feel: "letter", side: "left", question: "thornton-letter", choices: "thornton-study" },
        mother: { feel: "table", side: "right", narration: "thornton-mother", question: "thornton-letter", choices: "thornton-study" },
        gates: { feel: "crowd", side: "left", pose: "alert", question: "gate-detail", choices: "breaking" },
        confrontation: { feel: "crowd", side: "right", pose: "alert", actorMotion: "wind", question: "gathering", choices: "steps" },
        doorstep: { feel: "retreat", side: "left", question: "yard-retreat", choices: "drawing-room" }
      }
    }
  },
  sounds: {
    "gates-approach": { label: "Play the crowd and gate sounds", file: "gates-approach.wav" },
    "late-soldiers": { label: "Play the soldiers’ distant footsteps", file: "late-soldiers.wav" }
  },
  guide: {
    heading: "Story guide",
    intro: "This story is based on a scene from Elizabeth Gaskell’s North and South. Here’s what you need to know before you start.",
    cards: [
      { title: "Why did the workers stop?", text: "They want better pay. By stopping work together, they hope the mill owner will listen. This is called a strike." },
      { title: "Why are people at the gates?", text: "Thornton has hired workers from Ireland to keep the mill open. The strikers worry about losing their jobs. The new workers need jobs too." },
      { title: "Where is the mill?", text: "Marlborough Mills is a cotton factory in Milton, an English town in the novel. Thornton’s house is beside the mill yard." }
    ],
    howTitle: "How to play",
    how: "Tap to finish a line, then tap again to continue. In Thornton’s story, turn with the arrows and touch the objects in the room. In Look around, use Show objects for a hint. Use Back to revisit a line or change a choice before you finish. Each story ends with its own assessment. Open My history to read it again in this browser.",
    sourceTitle: "Read the book",
    sources: [
      { label: "The strike and Boucher’s family · Chapter 19", href: "https://pressbooks.library.torontomu.ca/northandsouth/chapter/19/" },
      { label: "What happens at the gates · Chapter 22", href: "https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/" },
      { label: "North and South · Full book", href: "https://www.gutenberg.org/ebooks/4276" }
    ]
  }
};

;
/* thornton.js */
window.GATES_ROLES ??= {};

window.GATES_ROLES.thornton = {
  name: "John Thornton",
  role: "Mill owner",
  card: "The people you brought to keep the mill open are now sheltering inside.",
  bio: "You own the mill. The workers you hired from Ireland are under your protection.",
  bioLine: "A mill owner responsible for keeping Marlborough Mills running.",
  start: "T01",
  resumeScenes: { strike: "gates", orders: "gates", wages: "gates" },
  resumeOptions: { gates: [0, 0, 1] },
  reflection: "Why do you think the workers turned back?",
  canon: "The study, John’s thoughts and his mother’s last words come from the adapted script. The exchanges at the window and on the steps draw on Chapter XXII.",
  scenes: {
    // Keep these original scene IDs available for readers resuming an older save.
    preparations: {
      title: "The Night Before Riot",
      setting: "Thornton’s study · Night",
      image: "thornton-study",
      motion: "settle",
      caption: "Night falls over Milton, and the workers from Ireland shelter upstairs at the mill. A letter asking for soldiers lies on your desk.",
      text: [
        "Night falls over Milton. The men are talking in every street. The Irish hands cower in the mill upper‑room. No one knows what the dawn will bring.",
        "Your mother and sister are in the house. A letter asking the magistrate for soldiers lies on your desk."
      ],
      question: "How will you prepare for what might happen tonight?",
      explore: [
        { label: "Read the street report", text: "People are gathering in the streets. There is talk of driving the workers you hired out of town." },
        { label: "Look out of the window", text: "A faint light burns in the mill’s upper room. Voices carry from the street below." },
        { label: "Read the letter", text: "You have written to the magistrate asking for soldiers. The letter is ready to send." }
      ],
      options: [
        {
          label: "Send the request for help at once",
          result: "You send the letter to the magistrate. You believe the soldiers are your best chance of keeping order. When your mother enters, she sees the place where the letter was.",
          theme: "duty",
          insight: "You put order first and leave less room for a conversation with the strikers.",
          art: "thornton-study",
          next: "mother"
        },
        {
          label: "Hold the letter and leave room to negotiate",
          result: "You keep the letter on your desk. You hope it can stay there, and that there will still be time to talk before anyone is hurt. Your mother finds you listening at the window.",
          theme: "listen",
          insight: "You allow time to talk, even though waiting could delay help.",
          art: "thornton-study",
          next: "mother"
        },
        {
          label: "Think through the cost of hiring the new workers",
          result: "You know their arrival has angered the strikers. You also fear the mill could fail if work stops. Your mother finds you caught between those two thoughts.",
          theme: "care",
          insight: "You see a cost on both sides of your hiring decision.",
          art: "thornton-study",
          next: "mother"
        }
      ]
    },
    mother: {
      title: "A Word from Your Mother",
      setting: "Thornton’s study · Late evening",
      image: "thornton-study",
      motion: "left",
      caption: "Your mother asks you to protect the mill and the family name. She warns you against letting your feelings for Margaret sway you.",
      text: [
        "Your mother comes into the study. She asks you to protect the mill and the family’s name.",
        "She warns you against letting sympathy or your feelings for Margaret sway your judgment."
      ],
      question: "How will you answer your mother?",
      explore: [
        {
          label: "Listen to your mother",
          text: "She wants to know whether you will hold your ground.",
          byTheme: {
            duty: "You sent for soldiers. Now your mother wants to know whether you will hold your ground until they come.",
            listen: "You have left the letter on your desk. Your mother wants to know how long you can wait.",
            care: "You cannot put either danger out of your mind. Your mother asks which matters more to you tonight."
          }
        }
      ],
      options: [
        {
          label: "Tell her you will stand by the mill",
          result: "You tell her that you will stand by the mill and the family. As you go upstairs, the footsteps outside grow heavier. After a restless night you wake to shouts.",
          theme: "duty",
          insight: "You reassure your mother while keeping your worries to yourself.",
          art: "thornton-study",
          next: "gates"
        },
        {
          label: "Tell her what worries you",
          result: "You tell her that the workers upstairs are afraid and that the people outside are angry. The footsteps in the street grow louder. When you finally sleep, it is only until the shouting wakes you.",
          theme: "care",
          insight: "You share the cost you see for both groups.",
          art: "thornton-study",
          next: "gates"
        },
        {
          label: "Give her a brief answer and change the subject",
          result: "You put off talking about Margaret and leave the study. You sleep badly, listening to the footsteps in the distance. By morning, the shouts outside are close.",
          theme: "listen",
          insight: "Putting off the discussion leaves your mother without an answer.",
          art: "thornton-study",
          next: "gates"
        }
      ]
    },
    gates: {
      title: "The Gates Are Shaken",
      setting: "Thornton’s drawing room · Morning",
      image: "drawing-room",
      motion: "right",
      sound: "gates-approach",
      caption: "Margaret comes to borrow a water-bed for her sick mother. As the gates shake under the crowd’s blows, she urges you to go down and speak to them.",
      text: [
        "Margaret has come to borrow a water-bed for her sick mother. “They are at the gates!” The wooden gates shake under the crowd’s blows.",
        "Margaret looks out over the yard. “Go down and face them like a man…Speak to your workmen as if they were human beings.”"
      ],
      question: "Will you face the crowd or wait for the soldiers?",
      explore: [
        { label: "Look through the window", text: "The crowd surges against the wooden gates. A man near the front catches your eye. You don’t know him." },
        { label: "Look toward the door", text: "The door opens onto the front steps. If you go out, someone will have to bar it behind you." },
        { label: "Look at Fanny", text: "Fanny is trembling. She cannot bring herself to speak." },
        { label: "Look at your mother", text: "Your mother is angry at the workers and insists that wages will not rise. You can see that she is worried too." }
      ],
      options: [
        {
          label: "Go outside to face the crowd",
          result: "Margaret’s words move you. You do not expect to reach an agreement, but you ask her to bar the door behind you and go out to face the people at the gates.",
          theme: "listen",
          insight: "You face the workers even though you doubt an agreement is possible.",
          art: "thornton-steps",
          next: "confrontation"
        },
        {
          label: "Wait a little longer for the soldiers",
          result: "You believe the crowd will not listen. When Margaret moves toward the door, you fear for her safety. You go out first and ask her to bar the door behind you.",
          theme: "duty",
          insight: "You plan to wait for order to be restored, then see a danger you cannot ignore.",
          art: "thornton-steps",
          next: "confrontation"
        }
      ]
    },
    confrontation: {
      title: "Confrontation at the Mill Yard",
      setting: "The front steps · Mill yard",
      image: "thornton-steps",
      motion: "rise",
      caption: "The gates have fallen. From the stone steps, you refuse the crowd’s demand to send the Irish workers away.",
      text: [
        "You stand on the stone steps. The gates have fallen, and the crowd fills the yard.",
        "People shout for you to send the Irish workers away. You refuse. The shouting grows louder."
      ],
      question: "How will you address the crowd after refusing its demand?",
      explore: [
        { label: "Look at the crowd", text: "The people nearest the steps look angry. More workers press forward behind them." },
        { label: "Look at the mill windows", text: "You can just make out the shapes of the workers sheltering on the upper floor." },
        { label: "Watch the man at the front", text: "The man you noticed from the window is still near the front of the crowd." },
        { label: "Look back toward the house", text: "You think of your mother and Fanny behind the door." },
        { label: "Look for Margaret", text: "Amid the shouting, you can hear Margaret trying to speak." }
      ],
      options: [
        {
          label: "Defend your right to hire the workers",
          result: "You tell them that hiring at the mill is your decision. Their voices drown yours out. Margaret runs down and puts herself between you and the crowd. A stone grazes her forehead.",
          theme: "duty",
          insight: "You defend your authority. The crowd still hears no answer about what it came to demand.",
          art: "thornton-steps",
          next: "doorstep"
        },
        {
          label: "Explain why you need to keep the mill open",
          result: "You try to explain why the mill must keep running. You still refuse to send the Irish workers away. Your words are lost in the noise. Margaret steps in front of you and is struck by a stone.",
          theme: "listen",
          insight: "You try to explain your decision, but the shouting keeps your reply from reaching most people.",
          art: "thornton-steps",
          next: "doorstep"
        },
        {
          label: "Ask the crowd to leave before soldiers come",
          result: "You keep your voice steady and warn that soldiers are coming. The crowd does not go. Margaret comes down to the steps and shields you. A stone grazes her forehead.",
          theme: "care",
          insight: "You try to give people a chance to leave. The crowd presses closer even after your warning.",
          art: "thornton-steps",
          next: "doorstep"
        }
      ]
    },
    doorstep: {
      title: "The Mob Melts Away",
      setting: "The doorstep · The yard clears",
      image: "thornton-after",
      motion: "tilt",
      sound: "late-soldiers",
      caption: "Margaret grows pale, and the crowd backs away. Boucher disappears with the others before you hear the soldiers’ equipment in the distance.",
      text: [
        "Margaret grows pale and goes faint. The people nearest the gate begin to back away. Boucher mutters to himself and disappears with the others.",
        "You hear the distant clank of the soldiers’ equipment. The yard has already emptied."
      ],
      question: "Why do you think Margaret stepped in front of you?",
      explore: [
        { label: "Look down at Margaret", text: "Her face is pale. You remember how quickly she put herself between you and the crowd." },
        { label: "Look up at the yard", text: "The people who pressed against the steps a moment ago are now scattering." },
        { label: "Listen toward the street", text: "The soldiers have come too late to stop what happened." }
      ],
      options: [
        {
          label: "Think she came out because she cares for you",
          result: "You hold Margaret as the last of the crowd disappears. You keep returning to the moment she ran down the steps. You wonder whether she came because she cares for you.",
          theme: "care",
          insight: "Her action tells you she wanted to protect you. It does not settle what she felt.",
          art: "thornton-after",
          next: "end"
        },
        {
          label: "Remember why she asked you to speak",
          result: "You hold Margaret while the yard grows quiet. You remember her asking you to speak to the workers as people. You wonder whether that was part of why she stood between you and the crowd.",
          theme: "listen",
          insight: "You compare her actions with what she said before you went outside.",
          art: "thornton-after",
          next: "end"
        }
      ]
    }
  }
};

(() => {
  const role = window.GATES_ROLES.thornton;

  // John Thornton, supplied script v1.0. The numbered exchanges correspond to
  // its cross-perspective list. Dialogue checked against Oxford 1982, pp. 175–180.
  // The short route and optional longer dialogue share the same lines.
  const challenge = { speaker: "margaret", actor: "urgent", text: "Go down this instant, if you are not a coward. Go down and face them like a man." };
  const appeal = { speaker: "margaret", actor: "urgent", text: "Speak to your workmen as if they were human beings. Speak to them kindly." };
  const answer = { speaker: "thornton", actor: "urgent", shared: 13, text: "I will go. Perhaps I may ask you to accompany me downstairs, and bar the door behind me; my mother and sister will need that protection." };
  const parlour = [
    { speaker: "thornton", shared: 1, text: "I’m sorry, Miss Hale, you have visited us at this unfortunate moment, when, I fear, you may be involved in whatever risk we have to bear." },
    { speaker: "thornton", actor: "mother", text: "Mother! hadn’t you better go into the back rooms?" },
    { speaker: "mrs-thornton", actor: "mother", shared: 2, text: "I stop here! Where you are, there I stay." },
    { speaker: "margaret", text: "Where are the poor imported work-people? In the factory there?" },
    { speaker: "thornton", shared: 3, text: "Yes! I left them cowered up in a small room, at the head of a back flight of stairs…" },
    { speaker: "thornton", text: "But it is not them—it is me they want." },
    { speaker: "mrs-thornton", actor: "mother", text: "When can the soldiers be here?" },
    { speaker: "thornton", actor: "mother", shared: 4, text: "Supposing Williams got straight off when I told him, and hadn’t to dodge about amongst them—it must be twenty minutes yet." },
    { speaker: "mrs-thornton", actor: "mother", text: "Twenty minutes!" },
    { speaker: "thornton", shared: 5, text: "Shut down the windows instantly, mother, the gates won’t bear such another shock. Shut down that window, Miss Hale." },
    { speaker: "narrator", text: "Margaret shuts her window, then helps Mrs. Thornton with hers. The street falls silent." },
    { speaker: "fanny", actor: "fanny", text: "Are they gone?" },
    { speaker: "thornton", actor: "fanny", shared: 6, text: "Gone! Listen!" },
    { speaker: "narrator", actor: "mother", text: "The gates fall. Fanny faints in her mother’s arms. Mrs. Thornton carries her away." },
    { speaker: "thornton", shared: 7, text: "Thank God! Had you not better go upstairs, Miss Hale?" },
    { speaker: "margaret", text: "No!" },
    { speaker: "thornton", shared: 8, text: "Never mind! I am very sorry you should have been entrapped into all this alarm; but it cannot last long now…" },
    { speaker: "margaret", actor: "urgent", text: "Oh, God! there is Boucher. I know his face, though he is livid with rage,—he is fighting to get to the front—look! look!" },
    { speaker: "thornton", actor: "urgent", shared: 9, text: "Who is Boucher?" },
    { speaker: "narrator", actor: "urgent", text: "John comes to the window. The men see him and yell. He draws back." },
    { speaker: "thornton", actor: "urgent", shared: 10, text: "Let them yell! In five minutes more—" },
    { speaker: "thornton", actor: "urgent", text: "I only hope my poor Irishmen are not terrified out of their wits by such a fiendlike noise. Keep up your courage for five minutes, Miss Hale." },
    { speaker: "margaret", actor: "urgent", text: "Don’t be afraid for me. But what in five minutes? Can you do nothing to soothe these poor creatures? It is awful to see them." },
    { speaker: "thornton", actor: "urgent", shared: 11, text: "The soldiers will be here directly, and that will bring them to reason." },
    { speaker: "margaret", actor: "urgent", text: "To reason! What kind of reason?" },
    { speaker: "thornton", actor: "urgent", shared: 12, text: "The only reason that does with men that make themselves into wild beasts. By heaven! they’ve turned to the mill-door!" },
    challenge,
    appeal,
    answer,
    { speaker: "margaret", actor: "urgent", text: "Oh! Mr. Thornton! I do not know—I may be wrong—only—" }
  ];

  Object.assign(role.scenes, {
    T01: {
      title: "The Open Ledger",
      setting: "John’s study · Night",
      image: "thornton-study",
      motion: "settle",
      caption: "After dinner, you open your ledger to the same page for the third time. Your mother stands in the doorway.",
      lines: [
        { speaker: "narrator", text: "After dinner, you open your ledger to the same page for the third time. Your mother stands in the doorway." },
        { speaker: "inner", text: "At dinner I put the year’s output a little too high. Here’s the real figure, in my own hand." },
        { speaker: "inner", text: "The first bill is due in fourteen days. One day with the machines idle costs me a quarter of three months’ net profit." },
        { speaker: "inner", text: "My workers are on strike. The sixty people I brought from Ireland are afraid to leave the mill. I pay for their bread myself." },
        { speaker: "mrs-thornton", text: "How much did that dinner cost you?" },
        { speaker: "thornton", text: "What it had to." },
        { speaker: "mrs-thornton", text: "I asked you how much." },
        { speaker: "narrator", text: "You name the sum. Your mother pushes the door a little wider." },
        { speaker: "mrs-thornton", pause: 650, text: "Your father gave me that answer once. He put it better." },
        { speaker: "mrs-thornton", text: "I’ve buried one man who spent more than he could afford. I won’t bury a son for the same reason." },
        { speaker: "thornton", pause: 700, text: "Mother, I’m not him." },
        { speaker: "mrs-thornton", text: "I know. That’s why I’m standing here in the doorway and you’re sitting at that desk." }
      ],
      branchId: "t01_mother_choice",
      question: "What stays with you after your mother’s warning?",
      options: [
        {
          label: "She’s right. I spent too much.",
          result: "I know what the dinner cost. I know when the bill falls due. I should have spent less.",
          theme: "duty",
          insight: "You test the warning against the figures. The dinner is one expense John could control while the mill stood idle.",
          art: "thornton-study", next: "T02"
        },
        {
          label: "She shouldn’t compare me to Father.",
          result: "She asks me for a figure and hears my father’s voice in the answer.",
          theme: "care",
          insight: "You hear how much the comparison hurts John. His mother remembers losing someone and fears it could happen again.",
          art: "thornton-study", next: "T02"
        },
        {
          label: "She knows what kept this mill going.",
          result: "No one knows better than Mother what it took to keep this place running.",
          theme: "listen",
          insight: "You trust her experience. She recognised the bills on John’s desk without asking him to explain them.",
          art: "thornton-study", next: "T02"
        }
      ],
      afterLines: [
        { speaker: "narrator", actor: "none", text: "Your mother glances at the bills as she leaves. Beyond the window a few lights still burn in the workers’ houses." },
        { speaker: "inner", actor: "none", text: "Margaret sat opposite me tonight. She said something about the South. I never answered. I thought I had all winter." }
      ]
    },
    T02: {
      title: "At the Window",
      setting: "The drawing room · Next afternoon",
      image: "drawing-room",
      motion: "right",
      sound: "gates-approach",
      caption: "You lock the mill and cross the yard. A crowd is forcing the gates. Upstairs in your house, Margaret is at the window.",
      lines: [
        { speaker: "narrator", actor: "fanny", text: "The next afternoon, you lock the mill and cross the yard. A crowd pounds the gates. Upstairs, your sister Fanny is sobbing." },
        { speaker: "inner", actor: "fanny", text: "A chair on its side. The rug all crooked. Fanny in tears. I’m ashamed that Miss Hale should see us like this." },
        { speaker: "inner", text: "Why, she’s still there! Right at the window nearest the mill. She hasn’t moved an inch." },
        { speaker: "narrator", text: "The Irish workers are hiding upstairs in the mill. The soldiers are twenty minutes away. Margaret helps your mother shut the windows." },
        { speaker: "narrator", actor: "mother", text: "Wood cracks. Iron twists. The gates fall. Fanny faints in her mother’s arms. Mrs. Thornton carries her upstairs." },
        { speaker: "narrator", actor: "urgent", text: "The crowd pours into the yard and turns towards the mill. Margaret steps into your path, shaking." },
        challenge,
        appeal,
        answer,
        { speaker: "narrator", bg: "stairs", actor: "none", text: "Downstairs, the door shakes under your hand. You speak quietly to the men outside who want the Irish workers sent away." },
        { speaker: "thornton", bg: "stairs", actor: "none", pause: 650, text: "Never, for your bidding!" },
        { speaker: "inner", bg: "stairs", actor: "urgent", text: "Half my reason for going down is Margaret. She called me a coward. I can’t let her see me back away." }
      ],
      extraLines: parlour,
      branchId: "t02_why_go_down",
      question: "Why do you go outside?",
      options: [
        {
          label: "For the sake of the mill.",
          result: "The crowd has turned towards the mill. I brought those people here to work.",
          theme: "duty",
          insight: "You think first of the mill. Once John hired the new workers, he became responsible for their safety too.",
          art: "steps", next: "T03"
        },
        {
          label: "Partly for Margaret.",
          result: "I still disagree with her. But I can’t have her think me a coward.",
          theme: "care",
          insight: "Margaret wants John to speak kindly. You see a different reason for his courage in how much her opinion matters to him.",
          art: "steps", next: "T03"
        },
        {
          label: "I was waiting for a reason to go.",
          result: "I wanted to go down all along. She gave me the reason I was waiting for.",
          theme: "listen",
          insight: "You hear Margaret give voice to something John already wanted. He can accept her challenge and still reject her advice.",
          art: "steps", next: "T03"
        }
      ],
      afterLines: [
        { speaker: "narrator", bg: "stairs", actor: "none", text: "You lift the bar and step outside. Behind you the door closes. You hear Margaret drop the bar into place." }
      ]
    },
    T03: {
      title: "On the Steps",
      setting: "The front steps · Mill yard",
      image: "steps",
      motion: "rise",
      caption: "Margaret runs out and stands between you and the crowd.",
      lines: [
        { speaker: "inner", text: "They want me to flinch. I fold my arms. The door opens behind me and suddenly all I see is Margaret’s narrow back. She’s between us." },
        { speaker: "thornton", shared: 14, text: "Go away. This is no place for you." },
        { speaker: "margaret", shared: 15, text: "It is! You did not see what I saw." },
        { speaker: "inner", text: "I step aside. A wooden clog flies past. She hides her face against my arm. I feel her shoulder blade under my hand. She’s trembling." },
        { speaker: "margaret", text: "For God’s sake! do not damage your cause by this violence. You do not know what you are doing." },
        { speaker: "narrator", actor: "faint", text: "A pebble grazes her forehead and cheek. You catch her by the shoulder. Only then do you see the blood." },
        { speaker: "thornton", actor: "faint", shared: 16, text: "You do well! … When a woman comes before you, to ask you for your own sakes to be reasonable creatures, your cowardly wrath falls upon her!" },
        { speaker: "inner", actor: "faint", text: "They’re backing away. For one shameful second I’m glad they see what they’ve done. Then I hate myself for it." },
        { speaker: "crowd", actor: "faint", text: "Th’ stone were meant for thee; but thou wert sheltered behind a woman!" },
        { speaker: "narrator", actor: "faint", text: "You tremble with anger. You lower Margaret onto the step, her head against the doorframe." },
        { speaker: "thornton", actor: "faint", shared: 17, text: "Can you rest there?" },
        { speaker: "narrator", actor: "none", text: "Before she can answer, you walk down the steps into the middle of the crowd and fold your arms again." },
        { speaker: "thornton", actor: "none", shared: 18, text: "Now kill me, if it is your brutal will. There is no woman to shield me here. … You will never move me from what I have determined upon—not you!" }
      ],
      branchId: "t03_cheap_pleasure",
      question: "No one moves against you. Why do they turn back?",
      options: [
        {
          label: "They’re afraid.",
          result: "I stood there waiting for the first blow. It never came. They were afraid.",
          theme: "duty",
          insight: "You see fear in their retreat. The soldiers are close, but the first men moved back when they saw Margaret’s face.",
          art: "yard-retreat", next: "T04"
        },
        {
          label: "They saw Margaret was hurt.",
          result: "They saw the blood on her face. That was when the first of them turned back.",
          theme: "care",
          insight: "You noticed the moment the crowd fell silent. Seeing Margaret hurt could stop the shouting without settling the strike.",
          art: "yard-retreat", next: "T04"
        },
        {
          label: "They know they went too far.",
          result: "They knew they’d gone too far. I saw the first few slip away through the gate.",
          theme: "listen",
          insight: "You read shame in the way they left. A worker could regret the injury and still believe the demand for higher pay was fair.",
          art: "yard-retreat", next: "T04"
        }
      ]
    },
    T04: {
      title: "The Empty Yard",
      setting: "The mill yard · After the crowd leaves",
      image: "yard-retreat",
      motion: "settle",
      sound: "late-soldiers",
      handoff: true,
      caption: "The last footsteps fade down the lane. Only now do you hear the soldiers coming.",
      lines: [
        { speaker: "narrator", text: "The last footsteps fade down the lane. Only now do you hear the soldiers coming. You hurry back to Margaret." },
        { speaker: "inner", text: "My hand stops an inch from her shoulder. A moment ago I held her to keep her from falling. Now I dare not touch her." },
        { speaker: "thornton", text: "Are you… are you all right?" },
        { speaker: "narrator", actor: "margaret", text: "She gives no answer. She pushes herself up, sways and stands on her own." },
        { speaker: "narrator", bg: "stairs", actor: "mother", text: "Through the open door you see your mother on the stairs, one hand on the rail." },
        { speaker: "mrs-thornton", bg: "stairs", actor: "mother", pause: 800, text: "I saw." },
        { speaker: "narrator", actor: "margaret", text: "She turns and goes upstairs. Outside, the broken gate creaks in the wind. Margaret stands an inch away from you." },
        { speaker: "inner", actor: "margaret", text: "At dinner, I had no answer for her. I still have none. But I remember how narrow her back was." }
      ],
      question: "The yard is quiet.",
      options: [{
        label: "See the ending",
        result: "The crowd leaves before the soldiers arrive. Margaret stands on her own. Your mother has gone upstairs, leaving you together on the steps.",
        insight: "John can see who has left the yard. Why they left is still open to him.",
        art: "yard-retreat", next: "end"
      }]
    }
  });

  // These choices concern motives, not actions. Keep all three readings visible.
  role.assess = (run) => {
    const chosen = Object.fromEntries(run.trail.map(item => [item.scene, item.index]));
    const dinner = [
      "You thought the dinner had cost too much.",
      "You heard an unfair comparison with John’s father.",
      "You took the warning seriously because his mother knew the mill so well."
    ][chosen.T01];
    const motive = [
      "You went out to protect the mill",
      "You cared how Margaret saw you",
      "You were ready to go outside"
    ][chosen.T02];
    const reason = [
      "When the crowd turned towards the factory, you thought of the people and the business in John’s care.",
      "Being called a coward mattered to you. John could disagree with Margaret and still want her to see him go outside.",
      "You saw Margaret’s challenge as the chance John had been waiting for. She gave him a reason to act on his own wish."
    ][chosen.T02];
    const retreat = [
      "In the yard, you thought fear made the workers leave.",
      "In the yard, you thought the sight of Margaret’s wound stopped the crowd.",
      "In the yard, you thought the workers regretted going too far."
    ][chosen.T03];
    const uncertainty = [
      "John knows the soldiers are coming. He also sees men draw back at the sight of blood. Can he tell which frightened them?",
      "The first men move back when they see Margaret’s wound. The soldiers are also on their way. The men may have had different reasons to leave.",
      "Leaving quietly can look like shame. Even a worker who regrets the injury may still think the strike was justified."
    ][chosen.T03];
    const replay = [
      "Try Boucher’s story. What would losing a day’s pay mean at his table and at John’s?",
      "Try Margaret’s story. When she asks John to go down, what does she want him to say to the workers?",
      "Try Boucher’s story. How might a father with hungry children hear John’s refusal?"
    ][chosen.T02];
    return { focus: motive, detail: reason, evidence: dinner + " " + retreat, tradeoff: uncertainty, reflection: replay };
  };
})();

;
/* boucher.js */
window.GATES_ROLES ??= {};

const boucherHigginsQuestion = 'Faced with Higgins’s persuasion, what do you think?';
const boucherHigginsOptions = [
  {
    label: 'Agree with him and hold fast to the strike',
    result: 'You agree to hold fast to the strike. Time passes. Then you hear that Thornton has recruited workers from Ireland to take the strikers’ places.',
    theme: 'duty',
    insight: 'You trust that staying united will help workers win better wages.',
    art: 'higgins',
    next: 'news'
  },
  {
    label: 'Refuse the Union’s demands and put your family first',
    result: 'You decide your family cannot wait. Time passes. Then you hear that Thornton has recruited workers from Ireland to take the strikers’ places.',
    theme: 'care',
    insight: 'You give the family’s need to survive today priority over the strike.',
    art: 'boucher-room',
    next: 'news'
  },
  {
    label: 'Tell Higgins the Union overlooks families like yours',
    result: 'You tell Higgins that the Union speaks for workers as a group but overlooks what one family needs to survive. Then word spreads that Thornton has recruited workers from Ireland.',
    theme: 'listen',
    insight: 'You ask Higgins to consider the cost of a common cause to each family.',
    art: 'higgins',
    next: 'news'
  }
];

window.GATES_ROLES.boucher = {
  name: 'John Boucher',
  role: 'Mill worker',
  card: 'Support your family during the strike in Milton.',
  bio: 'A working-class man struggling to support his family during the strike in Milton, with a sick wife and several hungry children to care for.',
  bioLine: 'A working-class man from the northern mill town of Milton.',
  start: 'home',
  reflection: 'The strike promises better wages, but how long can your family survive without income?',
  canon: 'Returning to the mill during the strike is an imagined path from the character script.',
  resumeOptions: {
    home: [0, null, 2],
    neighbors: [],
    work: [],
    higgins: [0, null, null],
    news: [null, 1, null],
    yard: []
  },
  scenes: {
    home: {
      title: 'Another Day Without Pay',
      setting: 'The Boucher home',
      image: 'boucher-room',
      motion: 'rise',
      caption: 'Since the strike began, the family has lost its wages and nearly run out of food. Boucher’s wife cannot rise, and little Jack is too weak to cry.',
      text: [
        'Since Boucher joined the strike, the family has lost all income, and another day has passed with nothing changed.',
        'His wife lies on the bed, too weak to rise. Little Jack is too weak to cry. There is hardly any food left in the house, and everything they could pawn has gone this last twelvemonth.'
      ],
      question: 'What am I to do? What on earth am I to do?',
      // Chapter XIX, Oxford pp. 154–155. These details do not select an answer.
      explore: [
        { label: 'The empty bowl', text: 'Five shillings a week may feed the two people at Higgins’s table. It will not feed all the children here.' },
        { label: 'The bed', text: 'Your wife is growing weaker. Watching the children go hungry is more than she can bear.' }
      ],
      options: [
        {
          label: 'Insist on the strike and trust in the power of the Union',
          result: 'The Bouchers struggle to cope with their hardship at home, trusting that the strike will eventually bring higher wages. Higgins and the Hales often offer help, and the family just barely manages to get by.',
          theme: 'duty',
          insight: 'You hold to the strike while your family depends on help.',
          art: 'boucher-room',
          next: 'neighbors'
        },
        {
          label: 'Put your family first and go back to work',
          result: 'In this imagined path, Boucher returns to his old job at his old meagre wages, barely scraping by. Because he has withdrawn from the strike, he must also endure isolation from the Union.',
          theme: 'care',
          insight: 'Old wages help the family get by, at the cost of your place in the Union.',
          art: 'mill',
          next: 'work'
        },
        {
          label: 'Ask Higgins for advice and help',
          result: 'Feeling desperate, Boucher decides to seek help from Higgins, hoping that he might understand the situation. Higgins believes that all workers must stand together.',
          theme: 'listen',
          insight: 'You bring your family’s difficulties to someone who believes the workers must stay united.',
          art: 'higgins',
          next: 'higgins'
        }
      ]
    },
    neighbors: {
      title: 'Higgins Comes to Help',
      setting: 'The Boucher home',
      image: 'higgins',
      motion: 'left',
      caption: 'Higgins comes to help. He says employers will pay little attention to the workers’ demands if some people give up the strike.',
      text: [
        'When Higgins comes to help Boucher, he keeps restating his own position. If some workers abandon the strike because of their individual difficulties, the employers will have little reason to take the workers’ demands seriously.'
      ],
      question: boucherHigginsQuestion,
      options: boucherHigginsOptions
    },
    work: {
      title: 'Higgins Calls You a Knobstick',
      setting: 'The workers’ neighborhood',
      image: 'higgins',
      motion: 'right',
      caption: 'Higgins says you have betrayed the union. He calls you a “knobstick,” someone who goes back to work during a strike.',
      text: [
        'Higgins is furious at Boucher’s conduct, believing he has betrayed the Union, and calls him a “knobstick,” a worker who goes back during a strike.',
        'Even as he rebukes him, he keeps telling him why solidarity matters.'
      ],
      question: boucherHigginsQuestion,
      options: boucherHigginsOptions
    },
    higgins: {
      title: 'Higgins Asks You to Stand Together',
      explore: [
        { label: 'The teapot', text: 'Nicholas searches inside the teapot for the money he has left. He wants you to have it.' },
        { label: 'At the door', text: 'Nicholas stops with his hand on the door. He has thought about the strike until his head hurts. He still believes the union will win.' }
      ],
      setting: 'Higgins’s kitchen',
      image: 'higgins',
      motion: 'settle',
      caption: 'Higgins says the workers must stand together to win better wages. At home, your children need food today.',
      text: [
        'Higgins believes that all workers must stand together. He insists that everyone must remain united, even when the struggle becomes difficult.',
        'He speaks of the future of all workers. How can you continue fighting for better wages when you cannot even provide food for your children?'
      ],
      question: boucherHigginsQuestion,
      options: boucherHigginsOptions
    },
    news: {
      title: 'Word Reaches the Street',
      setting: 'Marlborough Street',
      image: 'gathering',
      motion: 'right',
      caption: 'Thornton has hired workers from Ireland to take the strikers’ places. Your former fellow workers gather and urge you to join the riot.',
      text: [
        'Thornton has recruited workers from Ireland to take the strikers’ places. For workers who have already lost their income, this means they may lose the chance to regain their jobs.',
        'Your former fellow workers come to you and urge you to join the riot.'
      ],
      question: 'What would you do?',
      options: [
        {
          label: 'Join the workers and move towards the factory',
          result: 'Boucher joins the riot. The crowd surges forward, filling the streets around Marlborough Mills. Angry shouts rise from every direction as more workers press towards the mill.',
          theme: 'duty',
          insight: 'You join the other workers as their anger takes them towards the mill.',
          art: 'gathering',
          next: 'yard'
        },
        {
          label: 'Try to persuade the workers to remain peaceful',
          result: 'The shouting has completely drowned out Boucher’s voice. Helpless, he can only push his way to one side and watch the furious crowd surge forward.',
          theme: 'care',
          insight: 'You try to calm the workers, but the crowd cannot hear you.',
          art: 'gathering',
          next: 'yard'
        },
        {
          label: 'Stay back and observe what happens',
          result: 'Boucher stands silently at the back of the crowd, trying to size up the situation. He watches the furious crowd surge forward without taking any action.',
          theme: 'listen',
          insight: 'You watch to see what happens while the other workers move ahead.',
          art: 'gathering',
          next: 'yard'
        }
      ]
    },
    yard: {
      title: 'Margaret Steps Forward',
      setting: 'The mill yard',
      image: 'thornton-steps',
      motion: 'tilt',
      caption: 'The crowd surges towards Thornton, who stands his ground. Margaret Hale steps between him and the crowd, raising her arms to protect him.',
      text: [
        'The crowd surges towards Thornton as he appears before the workers. He stands his ground, refusing to give way.',
        'Suddenly, Margaret Hale stands between Thornton and the furious crowd. She raises her arms, trying to protect him.'
      ],
      question: 'A worker is about to throw a stone towards them. What will you do?',
      options: [
        {
          label: 'Support the attack',
          result: 'You clench your teeth in anger and watch as a stone is thrown towards Thornton. It hits Margaret instead. The crowd retreats, and by the time the soldiers arrive, the yard has cleared.',
          theme: 'duty',
          insight: 'You want Thornton to pay for the workers’ hardship, and the person caught in the attack is Margaret.',
          art: 'thornton-after',
          next: 'end'
        },
        {
          label: 'Stop the attack',
          result: 'You remember how Miss Hale has helped your family. You rush forward, trying to stop the workers from throwing stones. Margaret is struck before you can reach her. The crowd starts to retreat, and the soldiers arrive after it has gone.',
          theme: 'care',
          insight: 'You remember the help Margaret gave your family and try to stop her from being hurt.',
          art: 'thornton-after',
          next: 'end'
        }
      ]
    }
  }
};

;
/* margaret.js */
window.GATES_ROLES ??= {};

// Scene order, dilemmas and optional observations follow Margaret提示词.docx.
window.GATES_ROLES.margaret = {
  name: 'Margaret Hale',
  role: 'New to Milton',
  card: 'Leave the southern countryside and meet people on both sides of the strike.',
  bio: 'Margaret grew up in the Helstone parsonage. Her family’s move to industrial Milton gives her a chance to hear the views of both factory owners and workers.',
  bioLine: 'A newcomer whose move brings her into Milton’s mills and workers’ homes.',
  intro: 'Before coming to Milton, Margaret had always known a quieter world.',
  start: 'helstone',
  resumeOptions: {
    helstone: { 1: null },
    invitation: { 2: null },
    'mill-tour': { 1: null },
    'boucher-visit': { 1: null, 2: null },
    dinner: { 0: null },
    window: { 0: null, 1: null }
  },
  reflection: 'How did hearing about both sides of the strike change what you paid attention to?',
  canon: 'Margaret’s route follows her move from Helstone to Milton and joins the shared conflict at the mill gates. The optional tour inside the mill is an imagined scene from the character plan.',
  scenes: {
    helstone: {
      title: 'Margaret’s Home',
      setting: 'Helstone parsonage',
      image: 'helstone-home',
      motion: 'settle',
      caption: 'You know every path around the parsonage. Now Father is leaving the Church, and the family must move to Milton.',
      text: [
        'The parsonage stands in a small southern village, surrounded by woods, meadows and roses. You know the paths, the people and the sound of the stream.',
        'Your father has decided to leave the Church over questions of faith. He is taking the family to Milton, an industrial town in the North.'
      ],
      question: 'Your father has decided to leave Helstone. What will you do?',
      explore: [
        { label: 'Look around the garden', text: 'The roses and the quiet paths remind you how much of your life you have spent here.' },
        { label: 'Go to Father’s desk', text: 'Father explains that his doubts about his faith have made it impossible for him to remain a minister.' },
        { label: 'Speak to Mother', text: 'Mother is worried about the move and what awaits the family in Milton.' }
      ],
      options: [
        {
          label: 'Ask your father why he chose Milton',
          result: 'Your father explains why he must leave the Church. You still feel the loss of Helstone, but you begin to understand his decision.',
          insight: 'You hear your father’s reasons before deciding how you feel about the move.',
          theme: 'listen',
          art: 'parsonage',
          next: 'milton'
        },
        {
          label: 'Tell Father you want to stay and ask him to reconsider',
          result: 'You tell him how hard it will be to leave Helstone. He listens, but his decision stands. You take a little time to yourself in the garden.',
          insight: 'You make your own feelings known while your father faces a decision about his faith.',
          theme: 'care',
          art: 'helstone',
          next: 'garden'
        },
        {
          label: 'Help your mother pack',
          result: 'You set your own feelings aside for now and help Mother prepare for the journey. She is worried about what life will be like in Milton.',
          insight: 'You give Mother practical help while your own questions about the move remain.',
          theme: 'care',
          art: 'parsonage',
          next: 'milton'
        }
      ]
    },
    garden: {
      title: 'The Helstone Garden',
      setting: 'The parsonage garden',
      image: 'helstone',
      motion: 'left',
      caption: 'You know every turn of this path. The roses and the sound of the stream remind you how hard it is to leave.',
      text: [
        'You know every turn of this path. The roses, woods and sound of the stream remind you why it is so hard to leave.'
      ],
      question: 'What will you do before you leave Helstone?',
      options: [
        {
          label: 'Remember the garden as it is',
          result: 'You stop among the roses and listen to the stream. You take a clear picture of Helstone with you when the family sets off.',
          insight: 'You make time to take in the place you are leaving.',
          theme: 'care',
          art: 'helstone',
          next: 'milton'
        },
        {
          label: 'Go back inside to Mother',
          result: 'You turn back toward the parsonage and help Mother get ready. Whatever you feel about going, there is work to do before the journey.',
          insight: 'You turn from your own sadness to the help Mother needs.',
          theme: 'care',
          art: 'parsonage',
          next: 'milton'
        }
      ]
    },
    milton: {
      title: 'A City of Smoke',
      setting: 'Inside the carriage',
      image: 'carriage',
      motion: 'right',
      caption: 'Cotton carts pass your carriage, and smoke hangs over the factories. Everything here seems so different from the world I have known.',
      text: [
        'Tall brick factories rise above crowded streets. Cotton carts pass the carriage, and black smoke hangs over the roofs.',
        'Everything here seems so different from the world I have known.'
      ],
      question: 'As your carriage enters Milton, what will you do?',
      quote: {
        text: 'long, straight, hopeless streets of regularly-built houses',
        by: 'Elizabeth Gaskell',
        chapter: 'Chapter VII',
        href: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/7/'
      },
      explore: [
        { label: 'Watch the factory chimneys', text: 'Black smoke pours from the chimneys. Even the air feels different from Helstone.' },
        { label: 'Watch the cotton carts', text: 'Wagons carrying cotton squeeze past on the busy street.' },
        { label: 'Notice the factory workers', text: 'Workers pass in the street. You wonder what an ordinary day is like for them.' },
        { label: 'Look at the brick houses', text: 'Small brick houses run in straight rows, so unlike the village you know.' }
      ],
      options: [
        {
          label: 'Keep watching the streets and factories',
          result: 'You keep the curtain open. You watch the cotton carts, factory windows and people on foot, trying to imagine daily life here.',
          insight: 'You give an unfamiliar place time to show you how it works.',
          theme: 'listen',
          art: 'carriage',
          next: 'classics'
        },
        {
          label: 'Close the carriage curtain',
          result: 'You pull the curtain shut. The chimneys and crowded street disappear, though you can still hear the carts and machinery.',
          insight: 'You give yourself a break from the city while leaving it unfamiliar to you.',
          theme: 'care',
          art: 'carriage',
          next: 'classics'
        },
        {
          label: 'Complain about the smoke and ask Father why you came',
          result: 'You tell Father how strange the smoke and noise feel. You ask why the family had to come to a place so different from Helstone.',
          insight: 'You speak about what unsettles you and ask Father to explain his decision.',
          theme: 'listen',
          art: 'carriage',
          next: 'classics'
        }
      ]
    },
    classics: {
      title: 'What Do Manufacturers Know?',
      setting: 'Father’s study',
      image: 'parsonage',
      motion: 'left',
      caption: 'Father will tutor John Thornton. You are surprised that someone who runs a factory wants to study the classics.',
      text: [
        'At home, Father tells you he will tutor a manufacturer named John Thornton. It surprises you that someone who runs a factory wants to study literature and the classics.'
      ],
      question: 'Father tells you Thornton is a manufacturer. How will you respond?',
      quote: {
        text: 'What in the world do manufacturers want with the classics, or literature, or the accomplishments of a gentleman?',
        by: 'Margaret Hale',
        chapter: 'Chapter IV',
        href: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/4/'
      },
      explore: [
        { label: 'Look at the books on the desk', text: 'Literary books and materials about industry sit next to each other. It seems an unlikely pairing to you.' }
      ],
      options: [
        {
          label: 'Ask why a manufacturer would study the classics',
          result: 'Father explains that Thornton wants an education and hopes the next generation will have greater opportunities to learn.',
          insight: 'You ask about Thornton’s reasons before deciding what an educated manufacturer might be like.',
          theme: 'listen',
          art: 'parsonage',
          next: 'invitation'
        },
        {
          label: 'Say that running a factory seems to have little to do with literature',
          result: 'You tell Father that the two worlds seem quite separate to you. He explains that Thornton takes his studies seriously.',
          insight: 'You say what puzzles you, giving Father a chance to question your first impression.',
          theme: 'listen',
          art: 'parsonage',
          next: 'invitation'
        },
        {
          label: 'Ask what kind of man Thornton is',
          result: 'Father tells you that Thornton wants to learn. You want to see whether the man himself matches your idea of a factory owner.',
          insight: 'You ask about the man behind the job before meeting him.',
          theme: 'listen',
          art: 'parsonage',
          next: 'invitation'
        }
      ]
    },
    invitation: {
      title: 'An Invitation to the Mill',
      setting: 'The Hale home',
      image: 'drawing-room',
      motion: 'rise',
      caption: 'Mrs. Thornton can arrange a visit to her son’s mill. You have never liked going through factories.',
      text: [
        'Mrs. Thornton asks whether you have seen any of Milton’s factories. She can arrange visits to the printworks, the weaving shops or her son’s mill. You have never liked going through factories.'
      ],
      question: 'Mrs. Thornton offers you a visit to the mill. How will you answer?',
      quote: {
        text: 'But I really do not find much pleasure in going over manufactories.',
        by: 'Margaret Hale',
        chapter: 'Chapter XII',
        href: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/12/'
      },
      options: [
        {
          label: 'Take the mill tour',
          result: 'You accept Mrs. Thornton’s invitation. You want to see for yourself what happens inside the mill.',
          insight: 'You give yourself a chance to see a workplace that has made you uncomfortable.',
          theme: 'listen',
          art: 'mill',
          next: 'mill-tour'
        },
        {
          label: 'Ask what a working day is like',
          result: 'You ask Mrs. Thornton about the conditions inside and about the workers’ daily lives. You can also see something of the mill from its yard when you go to the Thornton home.',
          insight: 'You ask about the people who work there as well as the machinery.',
          theme: 'listen',
          art: 'street',
          next: 'meeting'
        },
        {
          label: 'Politely decline the visit',
          result: 'You thank Mrs. Thornton and decline. The thought of the noise and dirt makes you uneasy, though you will see the yard when you visit the Thornton home.',
          insight: 'You avoid an uncomfortable visit while leaving yourself another way to learn.',
          theme: 'care',
          art: 'drawing-room',
          next: 'meeting'
        }
      ]
    },
    'mill-tour': {
      title: 'Inside the Mill',
      setting: 'An imagined visit to the spinning room',
      image: 'mill',
      motion: 'tilt',
      caption: 'At first you notice only the noise. Then you see the people at the machines and think of the families who depend on them.',
      text: [
        'The machinery is loud. At first it is hard to notice anything but the noise and size of the room. Then you begin to see the people at the machines and think about the families that depend on this work.'
      ],
      question: 'What will you look at inside the mill?',
      options: [
        {
          label: 'Watch someone working at a machine',
          result: 'You watch a worker tend the machine and begin to notice the attention it takes. The room starts to look like a place where people earn a living.',
          insight: 'Looking at the workers changes what you notice in a room full of machines.',
          theme: 'listen',
          art: 'mill',
          next: 'meeting'
        },
        {
          label: 'Talk to the mill manager about the work',
          result: 'The manager tells you about production and keeping the mill running. You begin to see how many people need the work the mill provides.',
          insight: 'You hear how the mill is run from someone responsible for keeping it open.',
          theme: 'listen',
          art: 'mill',
          next: 'meeting'
        },
        {
          label: 'Look at the cotton bales',
          result: 'You trace where the cotton goes after it comes off the carts. The bales in the street make more sense once you see where the work begins.',
          insight: 'You connect something you saw in the street with what happens in the mill.',
          theme: 'listen',
          art: 'mill',
          next: 'meeting'
        },
        {
          label: 'Watch the spinning machines',
          result: 'You look closely at the machines you first heard from the doorway. Once you can follow the movement, you begin to notice who keeps them running.',
          insight: 'Learning how the machines work helps you notice the people who use them.',
          theme: 'listen',
          art: 'mill',
          next: 'meeting'
        }
      ]
    },
    meeting: {
      title: 'Meeting Thornton',
      setting: 'Marlborough Mills and the Thornton home',
      image: 'steps',
      motion: 'right',
      caption: 'You pass through the mill yard with Father. Thornton tells you how he went from working as a shop clerk to owning a mill.',
      text: [
        'You go to the Thornton home with Father and pass through the mill yard. Thornton tells you he worked as a shop clerk when he was young and built his business through hard work.',
        'He is more disciplined than you expected, though you still question some of his views.'
      ],
      question: 'You are talking with Thornton. What will you ask him?',
      explore: [
        { label: 'Look across the mill yard', text: 'The house, mill buildings and wagon entrance all stand close together.' }
      ],
      options: [
        {
          label: 'Ask how he built his business',
          result: 'Thornton talks about his first years as a clerk. Hearing how he worked his way up changes your first impression of him.',
          insight: 'Learning about his early work helps you understand the effort behind his position.',
          theme: 'listen',
          art: 'factory-office',
          next: 'meeting-bessy'
        },
        {
          label: 'Ask how the mill shapes workers’ lives',
          result: 'You discuss what the mill means to the people who work there. Hearing him talk about the owners’ side leaves you wondering what workers would say.',
          insight: 'You connect the success of the business with the lives of the people who keep it running.',
          theme: 'listen',
          art: 'factory-office',
          next: 'meeting-bessy'
        },
        {
          label: 'Question one of his views about workers',
          result: 'You tell Thornton where you disagree. His determination impresses you, though the conversation leaves you with questions about his view of working people.',
          insight: 'You take him seriously while leaving room for a different view of the workers.',
          theme: 'duty',
          art: 'steps',
          next: 'meeting-bessy'
        }
      ]
    },
    'meeting-bessy': {
      title: 'Meeting Bessy',
      setting: 'A Milton street',
      image: 'silence',
      motion: 'left',
      caption: 'You meet Bessy Higgins and her father Nicholas in the street. Bessy looks frail and has a serious lung illness.',
      text: [
        'You meet Bessy Higgins and her father Nicholas in the street. Bessy looks weak and has a serious lung illness. You want to know something about her life.'
      ],
      question: 'You have just met Bessy and Nicholas. How will you start the conversation?',
      explore: [
        { label: 'Tell Bessy about Helstone', text: 'Bessy is curious about the country. You tell her about the trees, grass and little streams of Helstone.' }
      ],
      quote: {
        text: 'great trees standing all about',
        by: 'Margaret Hale',
        chapter: 'Chapter XIII',
        href: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/13/'
      },
      options: [
        {
          label: 'Ask Bessy how she is feeling',
          result: 'You ask about her health. Little by little, you begin a conversation with Bessy and learn something of the Higgins family.',
          insight: 'You let Bessy start with what she is going through.',
          theme: 'care',
          art: 'bessy',
          next: 'higgins'
        },
        {
          label: 'Ask Bessy why she stopped working',
          result: 'You ask Bessy about her time at work and why she left. You begin to see a part of Milton you could never see from the carriage.',
          insight: 'You learn about factory work by asking someone who has done it.',
          theme: 'listen',
          art: 'bessy',
          next: 'higgins'
        },
        {
          label: 'Speak to Nicholas about the family first',
          result: 'You open the conversation with Nicholas and ask about the family. It gives you a way to get to know Bessy as well.',
          insight: 'You learn a little about the family before asking Bessy about herself.',
          theme: 'listen',
          art: 'bessy',
          next: 'higgins'
        }
      ]
    },
    higgins: {
      title: 'A Visit to the Higgins Home',
      setting: 'The Higgins home',
      image: 'bessy',
      motion: 'settle',
      caption: 'Nicholas believes the strike can win fairer wages and better conditions. Bessy looks tired and uneasy as they talk.',
      text: [
        'When you visit Bessy, you learn that workers have stopped work. Nicholas believes a strike can win fairer wages and better conditions. Bessy looks tired and uneasy when they talk about it.'
      ],
      question: 'How will you find out what the strike means for the people here?',
      options: [
        {
          label: 'Ask Nicholas why the workers stopped work',
          result: 'Nicholas explains why workers need to act together. He hopes the union can press the owners for fair pay and better conditions.',
          insight: 'You hear how acting together might give workers a stronger voice.',
          theme: 'listen',
          art: 'higgins',
          next: 'boucher-visit'
        },
        {
          label: 'Ask Bessy what it costs workers’ families',
          result: 'Bessy tells you about the worry and weariness the strike brings into workers’ homes. It feels different from hearing what the union hopes to win.',
          insight: 'You pay attention to what families live through while they wait for an answer.',
          theme: 'care',
          art: 'bessy',
          next: 'boucher-visit'
        },
        {
          label: 'Read the newspaper on the table',
          result: 'The paper gives you the news that the workers have stopped. You have Nicholas and Bessy there to tell you what it means to them.',
          insight: 'You start with the news and still have to hear how it affects the people in the room.',
          theme: 'listen',
          art: 'higgins',
          next: 'boucher-visit'
        }
      ]
    },
    'boucher-visit': {
      title: 'Boucher’s Family',
      setting: 'The Higgins home',
      image: 'higgins',
      motion: 'rise',
      caption: 'Boucher has no wages, his wife is ill, and his children need food. Nicholas still says the workers must stay together.',
      text: [
        'John Boucher has no wages coming in, his wife is ill, and his children need food. Nicholas says the workers must stay together. Boucher is angry that the union expects his family to keep waiting.'
      ],
      question: 'You see what the strike is costing Boucher’s family. How will you help?',
      options: [
        {
          label: 'Ask Bessy to pass your money to the family',
          result: 'You give Bessy money to pass on quietly. It will help the Bouchers without drawing attention to the fact that it came from you.',
          insight: 'You offer immediate help and let Bessy pass it on quietly.',
          theme: 'care',
          art: 'bessy',
          next: 'dinner'
        },
        {
          label: 'Comfort Boucher and hear what has happened at home',
          result: 'You hear how his wife’s illness and the loss of his wages have worn the family down. You later ask Bessy to pass along some money.',
          insight: 'Listening gives Boucher a chance to tell you what his family needs before you act.',
          theme: 'listen',
          art: 'higgins',
          next: 'dinner'
        },
        {
          label: 'Ask Nicholas how the family can be helped',
          result: 'You ask what Nicholas can do for the Bouchers. The two men disagree about how long a family can wait. You give Bessy money to pass on.',
          insight: 'You ask what can be done within the workers’ group while still offering help yourself.',
          theme: 'duty',
          art: 'higgins',
          next: 'dinner'
        }
      ]
    },
    dinner: {
      title: 'Dinner at the Thorntons’',
      setting: 'The Thornton dining room',
      image: 'dinner',
      motion: 'left',
      caption: 'After dinner, the mill owners discuss the strike. Thornton plans to hire workers from Ireland if it continues.',
      text: [
        'After dinner you hear the mill owners discuss the strike and see how well Thornton understands his business. He plans to hire workers from Ireland if the strike continues.',
        'You begin to see the pressures on him. You still disagree with some of what he says about the workers.'
      ],
      question: 'What will you do while the guests discuss the strike?',
      options: [
        {
          label: 'Talk to Thornton about the workers’ situation',
          result: 'You bring up what the strike means in the workers’ homes. Thornton speaks about running the business. You see more clearly why you do not always agree.',
          insight: 'You bring the workers’ daily lives into a discussion about keeping the mill running.',
          theme: 'duty',
          art: 'dinner',
          next: 'errand'
        },
        {
          label: 'Keep listening to the mill owners',
          result: 'You stay quiet and listen to what the owners are worried about if the strike continues. Their view adds to what you heard at the Higgins home.',
          insight: 'You give yourself a chance to learn what the owners are afraid of losing.',
          theme: 'listen',
          art: 'dinner',
          next: 'errand'
        },
        {
          label: 'Ask other guests how the strike affects Milton',
          result: 'You ask people around the table what they have noticed in the town. You begin to see how far the strike reaches beyond the mills.',
          insight: 'You look beyond the two men you already know to see how the whole town is affected.',
          theme: 'listen',
          art: 'dinner',
          next: 'errand'
        }
      ]
    },
    errand: {
      title: 'A Water-Bed for Mother',
      setting: 'On the way to the Thornton home',
      image: 'street',
      motion: 'right',
      caption: 'You set out to ask Mrs. Thornton for a water-bed as Mother grows worse. Workers are gathering in the street.',
      text: [
        'Mother is worse. The doctor has suggested a water-bed, so you set out to ask Mrs. Thornton for one. Groups of workers are gathering in the street, and you can feel the tension on the way to the house.'
      ],
      question: 'Mother needs help and people are gathering in the street. What will you do on the way?',
      options: [
        {
          label: 'Go straight in to ask for the bed',
          result: 'You hurry to the Thornton home to ask for the water-bed. Mother’s need comes first, but the people in the street are still gathering when you go inside.',
          insight: 'You attend to your mother’s immediate need while the trouble outside grows.',
          theme: 'care',
          art: 'drawing-room',
          next: 'window'
        },
        {
          label: 'Watch the workers for signs of trouble',
          result: 'You notice people stopping and gathering near the mill. By the time you reach the house, you know the strike may lead to a confrontation.',
          insight: 'Paying attention to the street helps you recognize the danger before going inside.',
          theme: 'listen',
          art: 'gathering',
          next: 'window'
        },
        {
          label: 'Ask someone in the street what is happening',
          result: 'You pause to ask about the strike before going on to the Thornton home. You are more aware of the trouble brewing near the mill when you arrive.',
          insight: 'You make time for a question while keeping Mother’s errand in mind.',
          theme: 'listen',
          art: 'gathering',
          next: 'window'
        }
      ]
    },
    window: {
      title: 'THE GATES ARE BREAKING.',
      setting: 'Marlborough Mills',
      image: 'breaking',
      motion: 'tilt',
      handoff: true,
      caption: 'Three people arrive at the same conflict, each with different experiences, information and loyalties.',
      text: [
        'Three people arrive at the same conflict. Each brings different experiences, information and loyalties.'
      ],
      question: 'WHOSE SIDE ARE YOU ON?',
      options: [
        {
          label: 'Follow Thornton to the steps',
          result: 'A pebble grazes Margaret as she shields Thornton. He walks down into the crowd, and the workers leave the yard.',
          insight: 'Margaret brings what she has learned about the workers and the factory owners to this moment.',
          art: 'breaking',
          next: 'end'
        }
      ]
    }
  }
};

;
/* thornton-v3.js */
(() => {
  const role = window.GATES_ROLES.thornton;
  const previousAssessment = role.assess;
  const { T01, T02, T03 } = role.scenes;
  role.start = 'J01';
  role.card = 'Your mill is losing money. The workers you hired are in danger.';

  // Reuse the three decisions in the longer script without changing older saves.
  // J01 and J03 give the reader a choice of what to notice in the same scenes.
  function decision(source, next) {
    return {
      branchId: source.branchId,
      question: source.question,
      options: source.options.map(option => ({ ...option, next }))
    };
  }

  Object.assign(role.scenes, {
    J01: {
      title: 'The Open Ledger',
      observationId: 'T01',
      lines: [
        { speaker: 'inner', text: 'My workers are on strike. A bill is due in fourteen days, and I’m paying for bread for sixty new workers from Ireland.' },
        { speaker: 'mrs-thornton', text: 'John, how much did tonight’s dinner cost you?' },
        { speaker: 'thornton', text: 'What it had to.' }
      ],
      question: 'As you look at the accounts, what worries you most?',
      options: [
        {
          label: 'The bill due in two weeks',
          result: 'In fourteen days I have to pay that bill, even if the machines are still silent.',
          theme: 'duty',
          insight: 'The bill has a fixed date. The workers face a different deadline every day when they need to buy food.',
          next: 'J02'
        },
        {
          label: 'The cost of another idle day',
          result: 'One more day without work will cost me a quarter of the profit I make in three months.',
          theme: 'listen',
          insight: 'You can put a price on a day of silence in the mill. The ledger leaves out what that day costs each worker.',
          next: 'J02'
        },
        {
          label: 'Bread for the new workers',
          result: 'The sixty workers I brought from Ireland are afraid to leave the mill. I pay for their bread myself.',
          theme: 'care',
          insight: 'Hiring workers from Ireland makes you responsible for feeding them while the families on strike are also hungry.',
          next: 'J02'
        }
      ]
    },
    J02: {
      title: 'A Mother’s Warning',
      observationId: 'T01',
      lines: [
        { speaker: 'mrs-thornton', text: 'Your father said that too. I’ve buried one man who spent more than he could afford. I won’t bury a son for the same reason.' },
        { speaker: 'thornton', text: 'Mother, I’m not him.' },
        { speaker: 'mrs-thornton', text: 'I know. That’s why I’m standing here in the doorway and you’re sitting at that desk.' }
      ],
      ...decision(T01, 'J03')
    },
    J03: {
      title: 'Twenty Minutes',
      observationId: 'T02',
      sound: 'gates-approach',
      lines: [
        { speaker: 'narrator', text: 'The next afternoon, John hurries home from the mill. A crowd pounds on the gates.' },
        { speaker: 'mrs-thornton', text: 'When will the soldiers be here?' },
        { speaker: 'thornton', text: 'In twenty minutes. Mother, shut the window. The gates won’t stand another blow.' }
      ],
      question: 'Who are you most worried about as you wait?',
      options: [
        {
          label: 'The Irish workers in the mill',
          result: 'I brought those sixty men here. Now they’re hiding in a little room at the top of the back stairs.',
          theme: 'duty',
          insight: 'You know where the new workers are hiding. The strikers see them as people who could take their jobs.',
          next: 'J04'
        },
        {
          label: 'My mother and sister',
          result: 'Fanny is crying. Mother’s hands are shaking so much that Miss Hale helps her shut the window.',
          theme: 'care',
          insight: 'For John’s family the mill yard is also their front yard. Closing the window cannot keep the noise out.',
          next: 'J04'
        },
        {
          label: 'Myself',
          result: 'I told Miss Hale the crowd was looking for me. I can hear them at the back of the house now.',
          theme: 'listen',
          insight: 'You hear the anger as a threat to John. Margaret recognises a worker in the crowd and knows what he has lost.',
          next: 'J04'
        }
      ]
    },
    J04: {
      title: 'Margaret’s Challenge',
      observationId: 'T02',
      quote: {by:'Margaret Hale', text:'Go down and face them like a man.', chapter:'Chapter 22', href:'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/'},
      lines: [
        { speaker: 'narrator', text: 'The gates fall. The crowd crosses the yard towards the mill. Margaret Hale blocks John’s path.' },
        { speaker: 'margaret', actor: 'urgent', text: 'Go down this instant, Mr. Thornton, if you are not a coward. Speak to your workers as equals before the soldiers arrive!' },
        { speaker: 'thornton', text: 'I will go. Bar the door behind me to keep my mother and sister safe.' }
      ],
      ...decision(T02, 'J05')
    },
    J05: {
      title: 'On the Steps',
      observationId: 'T03',
      lines: [
        { speaker: 'inner', text: 'I face the crowd. Margaret steps between us. I can feel her shoulder blade trembling under my hand.' },
        { speaker: 'narrator', actor: 'faint', text: 'A stone grazes Margaret’s cheek. John catches her by the shoulder, then sees the blood. The first few men draw back.' },
        { speaker: 'narrator', actor: 'thornton', text: 'John lowers her onto the step and walks into the crowd. He folds his arms and waits. Nobody strikes him.' }
      ],
      ...decision(T03, 'end')
    }
  });

  role.endingText = 'The crowd leaves before the soldiers arrive. Margaret gets to her feet. Back in the house, John finds his mother on the stairs. “I saw,” she tells him.';
  role.coda = [
    { speaker: 'narrator', bg: 'yard', actor: 'urgent', text: 'Only when the crowd has gone does John hear the soldiers coming. Margaret stands up on her own. His mother watches from the stairs.' },
    { speaker: 'mrs-thornton', bg: 'stairs', actor: 'mother', text: 'I saw.' }
  ];

  role.assess = run => {
    if (run.trail[0]?.scene !== 'J01') return previousAssessment(run);
    const chosen = Object.fromEntries(run.trail.map(item => [item.scene, item.index]));
    const original = previousAssessment({
      trail: [
        { scene: 'T01', index: chosen.J02 },
        { scene: 'T02', index: chosen.J04 },
        { scene: 'T03', index: chosen.J05 }
      ]
    });
    const ledger = [
      'You were counting the days until John had to pay the bill.',
      'You measured the strike by the profit John lost in a single day.',
      'You thought first of the sixty workers who depended on John for bread.'
    ][chosen.J01];
    const window = [
      'By the window, you worried about the men hiding in the mill.',
      'At home, the danger became personal when you saw your mother’s hands shake.',
      'When the crowd reached the house, you felt John himself was the target.'
    ][chosen.J03];
    return { ...original, detail: [window, original.detail].join(' '), evidence: [ledger, original.evidence].join(' ') };
  };
})();

;
/* boucher-v3.js */
(() => {
  const role = window.GATES_ROLES.boucher;
  role.start = 'B01';
  role.card = 'Your son asks for bread. The strike has lasted six weeks.';
  role.canon = 'The two versions of the stone on the steps are choices in this adaptation.';

  // Keep the earlier scenes available for saved readings. The five choices come
  // from the Boucher script in v3, including both decisions on the steps.
  Object.assign(role.scenes, {
    B01: {
      title: 'Three and a Half Pence',
      quote: {by:'John Boucher', text:'too weak to cry, but just every now and then sobbing up his heart for want o’ food', chapter:'Chapter 19', href:'https://pressbooks.library.torontomu.ca/northandsouth/chapter/19/'},
      explore: [
        {label:'The coins', text:'Three and a half pence. A whole loaf costs five and a half.'},
        {label:'The bed', text:'My wife is ill. The children are sharing one coat.'}
      ],
      lines: [
        { speaker: 'narrator', text: 'Six weeks into the strike, John Boucher counts his coins by the dim light of the lamp.' },
        { speaker: 'inner', text: 'Three and a half pence again, with my wife sick in bed and three children under one coat.' },
        { speaker: 'narrator', text: 'Little Jack sits up, still half asleep, and asks his father if there’s any bread today.' }
      ],
      // b01_count_coins
      question: 'What do you do with the coins before you answer Jack?',
      options: [
        {
          label: 'Stack them up',
          result: 'They look like more in a pile, and it’s so easy to tell Jack “yes”.',
          theme: 'care',
          insight: 'A taller pile makes it easier to reassure Jack, even though the coins will buy just as little.',
          next: 'B02'
        },
        {
          label: 'Count them a fourth time',
          result: 'After the fourth count I cover the coins with my hand and tell Jack “yes”.',
          theme: 'listen',
          insight: 'You check the sum once more before you promise bread. Jack hears the promise and misses the doubt.',
          next: 'B02'
        },
        {
          label: 'Work out how much bread they’ll buy',
          result: 'A whole loaf costs five and a half pence, so I can say “yes” if I mean half a loaf.',
          theme: 'duty',
          insight: 'You work out what you can buy today. Tomorrow’s meal still depends on how long the strike lasts.',
          next: 'B02'
        }
      ]
    },
    B02: {
      title: 'News in the Alley',
      explore: [
        {label:'The street lamp', text:'The glass is dirty. Everyone looks ill in that yellow light.'},
        {label:'My window', text:'I left the lamp burning low so my wife could see if she woke up.'}
      ],
      lines: [
        { speaker: 'higgins', text: 'Over thirty men came from Ireland this evening, Boucher, and Thornton can start the mill with them tomorrow.' },
        { speaker: 'boucher', text: 'Then who saved money while we went six weeks without pay, if the mill can run without us?' },
        { speaker: 'higgins', text: 'We’ve spent three years getting Milton to listen to us, and one night of violence could undo it all.' }
      ],
      // b02_rage_peak
      question: 'Who or what gets the worst of your anger?',
      options: [
        {
          label: 'Higgins',
          result: 'I turn on Higgins, but “You can’t eat an argument” comes out as quietly as a sum.',
          theme: 'care',
          insight: 'You challenge the man asking you to wait. Higgins knows your family is hungry, yet he fears losing public support.',
          next: 'B03'
        },
        {
          label: 'The wall',
          result: 'I face the wall and barely hear myself say, “You can’t eat an argument.”',
          theme: 'listen',
          insight: 'You spare Higgins the outburst. The wall between you and the mill still leaves you on the side without wages.',
          next: 'B03'
        },
        {
          label: 'Myself',
          result: 'I’m angry with myself, and even I’m surprised how softly I say, “You can’t eat an argument.”',
          theme: 'duty',
          insight: 'You blame yourself for the wait. How much control did you have over the pay dispute or the hiring of new workers?',
          next: 'B03'
        }
      ]
    },
    B03: {
      title: 'Twenty Minutes',
      sound: 'gates-approach',
      explore: [
        {label:'The gates', text:'The gates are bolted on the inside. They rattle when I push them.'},
        {label:'The street', text:'Men are coming from streets beyond our alley. I don’t know who to listen to any more.'}
      ],
      lines: [
        { speaker: 'narrator', text: 'At noon the next day, the crowd follows Thornton to Marlborough Mills and the gates close behind him.' },
        { speaker: 'crowd', text: 'They’ve sent for the soldiers! They’ll be here in twenty minutes, they say, just twenty minutes!' },
        { speaker: 'inner', text: 'The road is still empty, and with all these voices I can hardly hear my own thoughts.' }
      ],
      // b03_twenty_minutes
      question: 'How do you feel when you hear “twenty minutes”?',
      options: [
        {
          label: 'There’s enough time',
          result: 'Twenty minutes is long enough, even long enough for a man to change his mind.',
          theme: 'listen',
          insight: 'You still see time to reconsider. Someone else in the same crowd might hear a deadline instead.',
          next: 'B04'
        },
        {
          label: 'There’s too little time',
          result: 'Twenty minutes won’t be enough, and I give up counting when I get to forty.',
          theme: 'duty',
          insight: 'The rumour puts you under pressure before a single soldier appears. An empty road gives you no way to check it.',
          next: 'B04'
        },
        {
          label: 'I’m glad someone will stop us',
          result: 'If someone comes to stop us, I won’t have to be the one to stop myself.',
          theme: 'care',
          insight: 'You sense the danger, yet you want someone else to make the difficult decision to stop.',
          next: 'B04'
        }
      ]
    },
    B04: {
      title: 'On the Steps',
      explore: [
        {label:'Margaret', text:'She came to our home one winter and left bread for my children. Now she can hardly catch her breath.'},
        {label:'The door', text:'The bolt is hanging down inside the door. She lifted it herself.'}
      ],
      lines: [
        { speaker: 'narrator', text: 'The crowd breaks through the gates into the yard, where Margaret steps between the workers and Thornton.' },
        { speaker: 'margaret', text: 'Please, don’t let violence ruin your cause! You don’t know what you’re doing!' },
        { speaker: 'inner', text: 'I feel the cold stone in my hand and remember the white bread she once brought my children.' }
      ],
      // b04_throw_or_not. B05 reads this index before the two versions meet.
      question: 'What do you do with the stone?',
      options: [
        {
          label: 'Throw it',
          result: 'Even as I throw it, I’m thinking of the bread she brought my children.',
          theme: 'duty',
          insight: 'You remember Margaret’s kindness and still hurt her. Hunger helps explain your anger, but Margaret bears the cost of this choice.',
          next: 'B05'
        },
        {
          label: 'Put it in my pocket',
          result: 'My stone is in my pocket when someone behind me throws another one.',
          theme: 'care',
          insight: 'You stop yourself. Someone behind you still acts, which shows how little control one person has over a crowd.',
          next: 'B05'
        }
      ]
    },
    B05: {
      title: 'The Crowd Falls Silent',
      lines: [
        {
          speaker: 'inner',
          text: 'A stone grazes Margaret’s face, and the whole crowd falls silent at the sight of blood.',
          byAnswer: [
            'It was my stone that grazed Margaret’s face, and now everyone is silent at the sight of blood.',
            'My stone is still in my pocket, but there’s blood on Margaret’s face and the whole crowd is silent.'
          ]
        },
        { speaker: 'thornton', text: 'One woman came to ask you to listen to reason, and you took your anger out on her!' },
        { speaker: 'crowd', text: 'That stone was meant for you, but you hid behind a woman to save yourself!' }
      ],
      // b04_after_the_blood
      question: 'How do you respond?',
      options: [
        {
          label: 'Say nothing',
          result: 'I open my mouth, but I can’t get a single word to come out.',
          theme: 'listen',
          insight: 'The crowd hears Thornton and the man who calls back. Your silence leaves them to speak for you.',
          next: 'end'
        },
        {
          label: 'Whisper “It wasn’t me”',
          result: 'I say “It wasn’t me” so quietly that nobody even turns to look at me.',
          theme: 'duty',
          insight: 'You want someone to know who was responsible. No one turns around, and Margaret is still hurt.',
          next: 'end'
        },
        {
          label: 'Step forward, then back',
          result: 'I take one step forward and one back, just enough to steady myself.',
          theme: 'care',
          insight: 'You need a moment to steady yourself. To someone watching from the steps, that small movement might look like retreat.',
          next: 'end'
        }
      ]
    }
  });

  role.endingText = 'Boucher looks back at Margaret on the steps as the crowd breaks up. On the walk home he wonders how he will make a living tomorrow.';
  role.coda = [
    { speaker: 'narrator', text: 'As the crowd breaks up, Boucher looks back at Margaret on the steps, then walks away under the street lamps.' },
    { speaker: 'inner', text: 'If I’m not at the mill gates tomorrow morning, what am I going to live on?' }
  ];

  role.assess = (run) => {
    const chosen = Object.fromEntries(run.trail.map(item => [item.scene, item.index]));
    const threw = chosen.B04 === 0;
    const table = [
      'You stacked the coins to make them look like more.',
      'You counted four times before you promised Jack bread.',
      'You worked out that you could afford half a loaf.'
    ][chosen.B01];
    const alley = [
      'Higgins asked you to think of three years of work for the strike. You were angry with him because Jack needed food that night.',
      'In the alley, you turned your anger towards the wall. You and Higgins could both want better pay and still disagree about waiting.',
      'In the alley, you blamed yourself. Only Thornton could decide to reopen the mill with new workers.'
    ][chosen.B02];
    const road = [
      'At the gates, you still saw time to change your mind.',
      'At the gates, you felt time was running out even while the road was empty.',
      'At the gates, you hoped the soldiers would make everyone stop.'
    ][chosen.B03];
    const response = (threw ? [
      'When your stone hurt Margaret, you fell silent. Nobody in the yard could hear what you remembered about her kindness.',
      'Your whispered “It wasn’t me” hides what happened. How would the crowd judge the strike if you told them the truth?',
      'You stepped forward and back to steady yourself. From the steps, who could tell that you were the one who hurt her?'
    ] : [
      'You stayed silent. From the steps, Thornton could see an injured woman, but he couldn’t see the stone you kept in your pocket.',
      'Your whispered “It wasn’t me” was true. It explains your part, but it offers Margaret no help.',
      'You took one step forward and back. Thornton saw people retreat, but he couldn’t know which of them had already chosen to stop.'
    ])[chosen.B05];
    return {
      focus: threw ? 'You hurt someone who once fed your children' : 'You stopped yourself, but the crowd kept going',
      detail: threw
        ? 'You remembered the white bread even as you threw the stone. The strike had left your family hungry, yet it was Margaret who felt your anger.'
        : 'You put the stone in your pocket. Someone behind you hurt Margaret, and Thornton blamed the crowd as a whole. His words included you.',
      evidence: [table, alley, road].join(' '),
      tradeoff: response,
      reflection: threw
        ? 'Try Margaret’s story. Why does she still care about the workers’ cause as she stands beside Thornton?'
        : 'Try Thornton’s story. From the steps, how much can he know about any one worker’s choice?'
    };
  };
})();

;
/* margaret-v3.js */
(() => {
  const role = window.GATES_ROLES.margaret;
  role.start = 'M01';
  role.card = 'You need help for your sick mother. A crowd blocks your way.';
  role.canon = 'Margaret goes to the Thorntons to borrow a water bed for her mother. Her choices change her thoughts as the crowd gathers.';

  // The five questions translate Margaret’s private reactions in the v3 script.
  // Earlier scene IDs remain available to readers returning to a saved story.
  Object.assign(role.scenes, {
    M01: {
      title: 'The Hall Mirror',
      explore: [
        {label:'The mirror', text:'I still have my evening dress and gloves on. In the lamplight my face looks so pale.'},
        {label:'The front door', text:'The carriage lamp disappears round the corner. The door is still ajar.'}
      ],
      lines: [
        { speaker: 'narrator', text: 'Margaret and her father return from dinner. Dixon, their maid, meets them.' },
        { speaker: 'dixon', text: 'Thank goodness you’re home! The doctor is upstairs. An hour ago I thought your mother was dying.' },
        { speaker: 'inner', text: 'I knew Mother was getting worse. I’m still in my evening dress and gloves.' }
      ],
      // m01_mirror_choice
      question: 'What do you think as you pass the mirror?',
      options: [
        {
          label: 'I should change at once',
          result: 'I still have my cloak on. I should be upstairs with Mother.',
          theme: 'duty',
          insight: 'Changing clothes is one thing you can do straight away. You still have to face what has happened upstairs.',
          next: 'M02'
        },
        {
          label: 'I look like a stranger here',
          result: 'Only a door separates this hall from the sound of people laughing over dinner.',
          theme: 'listen',
          insight: 'You notice how different the same evening felt for you and for Dixon, who thought your mother might die.',
          next: 'M02'
        },
        {
          label: 'That can’t be me',
          result: 'I can hardly believe I went out to dinner when I knew how ill she was.',
          theme: 'care',
          insight: 'You blame yourself for going out. Even the doctor had kept his fear of an attack from you.',
          next: 'M02'
        }
      ]
    },
    M02: {
      title: 'What Father Knows',
      explore: [
        {label:'The doctor', text:'He lets go of Mother’s wrist and looks up at me.'},
        {label:'The hallway', text:'Father’s shadow moves past the door, then back again.'}
      ],
      lines: [
        { speaker: 'hale', text: 'Margaret, you knew about this? How could you be so cruel?' },
        { speaker: 'donaldson', text: 'I asked her to keep quiet, Mr. Hale. Your wife is asleep. She should look better tomorrow.' },
        { speaker: 'hale', text: 'But the illness itself won’t go away?' }
      ],
      // m02_truth_face
      question: 'The doctor looks at you. What do you want him to say?',
      options: [
        {
          label: 'Tell Father the truth',
          result: 'He ought to know. I lift my head and meet the doctor’s eyes.',
          theme: 'listen',
          insight: 'Your father was hurt when he learnt that you knew more than he did. You want him to have the same facts now.',
          next: 'M03'
        },
        {
          label: 'Wait one more night',
          result: 'Just one night. Father can hardly stand as it is.',
          theme: 'care',
          insight: 'You want to spare him another shock. Waiting would also give him less time to decide how to help your mother.',
          next: 'M03'
        },
        {
          label: 'I don’t know',
          result: 'I can see how much it hurts him that I knew. I don’t know how much more he can bear.',
          theme: 'duty',
          insight: 'His anger tells you what secrecy has cost him. His trembling makes it hard to ask for the whole truth.',
          next: 'M03'
        }
      ]
    },
    M03: {
      title: 'An Errand for Mother',
      explore: [
        {label:'The window', text:'The street looks quiet. A few men gather to talk, walk away, then gather again.'}
      ],
      lines: [
        { speaker: 'donaldson', text: 'We can’t cure her. A water bed would ease her pain. The Thorntons are the only family nearby who have one.' },
        { speaker: 'narrator', text: 'After a sleepless night, Margaret sets out to borrow the mill owner’s bed.' },
        { speaker: 'hale', text: 'Be careful. There’s trouble between the mill owners and the workers. Come straight home.' }
      ],
      // m04_go_or_send
      question: 'What are you thinking as you say goodbye to Father?',
      options: [
        {
          label: 'I can do this for Mother',
          result: 'If it eases her pain even a little, it’s worth the walk.',
          theme: 'care',
          insight: 'You know exactly what your mother needs. Your father’s warning about the strike is harder to picture.',
          next: 'M04'
        },
        {
          label: 'I wish I could stay here',
          result: 'I look up at the bedroom one last time before I open the door.',
          theme: 'duty',
          insight: 'You want to stay close to your mother. Getting the bed means leaving her again after a night when you feared losing her.',
          next: 'M04'
        },
        {
          label: 'How can I ask for such a favour?',
          result: 'Father couldn’t find the words to ask. Now I see why.',
          theme: 'listen',
          insight: 'You understand why your father hesitated. Mrs. Thornton’s offer of help gives you a reason to ask anyway.',
          next: 'M04'
        }
      ]
    },
    M04: {
      title: 'A Street Stands Still',
      lines: [
        { speaker: 'inner', text: 'Mother sat up this morning. She even told me to keep out of the sun.' },
        { speaker: 'narrator', text: 'In the August heat, Margaret turns into a crowded street. Everyone is talking, but nobody moves on.' },
        { speaker: 'inner', text: 'Even the women with children in the doorways are watching Marlborough Street.' }
      ],
      // m05_notice_crowd
      question: 'What is your first thought when you see the crowd?',
      options: [
        {
          label: 'I need to hurry',
          result: 'I’m still thinking about the bed as I ring the bell at the side gate.',
          theme: 'duty',
          insight: 'Keeping your errand in mind carries you through the crowd. It also makes it easy to miss the anger around you.',
          next: 'M05'
        },
        {
          label: 'Something’s wrong. Look closer',
          result: 'I know that look. I saw it in the eyes of the hungry family at Boucher’s house.',
          theme: 'listen',
          insight: 'Remembering the Bouchers helps you see why a dispute over pay matters to families beyond the mill gates.',
          next: 'M05'
        },
        {
          label: 'Should I turn back?',
          result: 'I look back from the side gate. At the far end of the street the crowd is moving towards me.',
          theme: 'care',
          insight: 'You sense the danger your father feared. Even now, going back would mean facing the approaching crowd.',
          next: 'M05'
        }
      ]
    },
    M05: {
      title: 'The Door Between Us',
      quote: {by:'Margaret Hale', text:'Speak to them kindly.', chapter:'Chapter 22', href:'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/'},
      sound: 'gates-approach',
      lines: [
        { speaker: 'narrator', text: 'From the Thorntons’ window, Margaret sees strikers break through the gates into the yard and turn towards the mill.' },
        { speaker: 'margaret', text: 'Go down, Mr. Thornton! Protect the workers you brought from Ireland. Speak to your own men as equals before the soldiers come.' },
        { speaker: 'thornton', text: 'I will go. Bolt the door behind me, please. My mother and sister need its protection.' }
      ],
      // m07_guilt_seed
      question: 'What do you think as you bolt the door behind him?',
      options: [
        {
          label: 'I pushed him into this',
          result: 'I hear the bolt fall. The gatekeeper locked me in. I’ve just locked him out.',
          theme: 'care',
          insight: 'You feel responsible for the danger he faces. His decision to go also reflects his own concern for the people at the mill.',
          next: 'end'
        },
        {
          label: 'He would have gone out later',
          result: 'He might have gone anyway. But I was the one who told him to go now.',
          theme: 'listen',
          insight: 'You separate his decision from its timing. From the window you could see the crowd, but you couldn’t know his plans.',
          next: 'end'
        },
        {
          label: 'What other choice did we have?',
          result: 'The Irish workers are still inside the mill. What will happen if the soldiers arrive first?',
          theme: 'duty',
          insight: 'You fear what waiting could mean for the people in the yard. Speaking to them puts Thornton within their reach.',
          next: 'end'
        }
      ]
    }
  });

  role.coda = [
    { speaker: 'narrator', text: 'Margaret pulls the door open and steps between Thornton and the crowd. She begs the workers to stop.' },
    { speaker: 'narrator', text: 'A stone grazes her face. Thornton catches her as she faints. At the sight of blood, the crowd falls silent and begins to leave.' }
  ];

  role.assess = run => {
    const picks = Object.fromEntries(run.trail.map(item => [item.scene, item.index]));
    const mirror = [
      'In the hall you wanted to change at once and get upstairs to your mother.',
      'Your evening clothes made you feel like a stranger in your own home.',
      'You could hardly recognise the woman who had left her sick mother to go to dinner.'
    ][picks.M01];
    const news = [
      'When your father asked about the illness, you wanted him to hear the truth, however painful.',
      'Seeing your father shake, you wanted to spare him the truth for one more night.',
      'You hesitated when the doctor looked at you. Your father was hurt by the silence and frightened by the truth.'
    ][picks.M02];
    const errand = [
      'The bed gave you a way to ease your mother’s pain.',
      'Going to borrow the bed meant leaving your mother just when you wanted to stay.',
      'As you left, you understood why your father found it so hard to ask for a favour.'
    ][picks.M03];
    const street = [
      'In the street you hurried past the crowd. From the window you could finally see how urgent the workers’ troubles were too.',
      'You recognised the look you had seen in Boucher’s home. You could ask Thornton to speak to the strikers as equals because you knew a family among them.',
      'You thought of turning back in the street. Later, when Thornton faced the same crowd alone, you went out to join him.'
    ][picks.M04];
    return {
      focus: [
        'You felt responsible for sending Thornton outside',
        'You thought Thornton would go, but you chose the moment',
        'You feared what would happen if everyone waited'
      ][picks.M05],
      detail: [
        'You wanted Thornton to protect the workers. Once you heard the bolt fall, he was the one exposed to danger. Soon you were beside him on the steps.',
        'You urged him to speak while there was still time. He agreed and asked you to protect his family. Only he could say whether he would have gone down on his own.',
        'You wanted the strikers to be heard before the soldiers arrived. Sending Thornton out alone put him in danger, so you followed him onto the steps.'
      ][picks.M05],
      evidence: [mirror, news, errand].join(' '),
      tradeoff: street,
      reflection: picks.M04 === 1
        ? 'Try Boucher’s story. What would the arrival of new workers mean for his children?'
        : 'Try Thornton’s story. What does he have to consider before he can leave the house?'
    };
  };
})();

;
/* thornton-deluxe.js */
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

;
/* boucher-deluxe.js */
(() => {
  "use strict";
  const role = window.GATES_ROLES.boucher;
  const previousAssessment = role.assess;
  role.version = "deluxe";
  role.start = "BD01";
  role.bio = "You work at a cotton mill in Milton. Your wife is ill, and you need money to feed your children.";
  role.card = "The strike could lead to higher wages. Your children need bread today.";

  // A complete shot, including the speaker and location, can be replayed from a save.
  const tell = (bg, _subject, text) => ({speaker: "narrator", bg, actor: "none", text});
  const think = (bg, text) => ({speaker: "inner", bg, actor: "none", text});
  const say = (bg, speaker, text) => ({speaker, bg, actor: speaker, text});

  const home = {
    title: "Another Day Without Pay",
    bg: "home", actor: "boucher",
    quote: role.scenes.B01.quote,
    explore: [
      {label: "The table", text: "We’ve pawned everything we can. We have almost nothing left to eat."},
      {label: "The bed", text: "My wife can’t get out of bed. Sometimes I hear Jack sobbing beside her."},
      {label: "Little Jack", text: "Little Jack sits on the floor beside the bed. His lips are turning purple. He’s too weak to cry out, but he still sobs quietly now and then."},
      {label: "Mrs. Boucher", text: "Boucher’s wife is too ill to sit up in bed. She can hardly bear to see her children go hungry."}
    ],
    lines: [
      {...tell("home", "none", "The strike in Milton has lasted for weeks. John Boucher and his family have had no steady income since he joined the strike."), exploreAfter:"boucher-family"},
      tell("cupboard", "none", "The cupboard is empty. The Bouchers have already pawned everything of value to buy food."),
      say("home", "boucher", "What can I do? What on earth can I do?"),
      think("home", "The union says we’ll get better pay if we stay on strike. I just want to feed my family. How long can they wait?")
    ],
    question: "Your family has almost no food left. What will you do?",
    options: [
      {
        label: "Stay on strike for better pay",
        theme: "duty", next: "BD02",
        result: "You stay on strike. Higgins and the Hale family bring you some bread.",
        insight: "The strike depends on workers like you. You can keep going because your neighbours share their food.",
        after: [
          say("home", "boucher", "I’ll stand by the union. If we go back now, the mill owners can pay us as little as they like."),
          tell("bread-gift", "none", "Boucher’s workmate Nicholas Higgins and the Hale family bring him some bread. Boucher carefully divides it among his family at each meal."),
          think("coins", "I’m hungry and I’m scared. But how can I give up now?")
        ]
      },
      {
        label: "Go back to work to feed your family",
        theme: "care", next: "BD02",
        result: "You earn enough to buy bread again. The strikers start to avoid you.",
        insight: "Your family can eat today. The strikers worry that if more workers return, the owners will refuse to raise wages.",
        after: [
          say("home", "boucher", "We can argue all day, but that won’t feed my children. I’m going back to work."),
          tell("mill", "boucher", "Boucher returns to his old job at the same low wage. He can buy a little bread each day."),
          tell("alley", "boucher", "His old workmates hear that he’s gone back. They start to avoid him in the street.")
        ]
      },
      {
        label: "Ask Nicholas Higgins for help",
        theme: "listen", next: "BD02",
        result: "You tell Higgins how little food your family has left.",
        insight: "You need food tonight. Higgins is thinking about what all the workers will earn after the strike.",
        after: [
          say("home", "boucher", "I don’t know what to do. Maybe Higgins can help."),
          tell("twilight", "boucher", "At dusk, Boucher visits his workmate Nicholas Higgins. He hopes Higgins will understand why he’s so worried about his children.")
        ]
      }
    ]
  };

  function conversation(first) {
    const bg = ["coins", "alley", "hearth"][first];
    const returned = first === 1;
    const lines = [
      [
        tell("visit", "none", "Higgins visits Boucher. He knows the family is running out of food."),
        say(bg, "higgins", "I know it’s hard, Boucher. But if we go back one by one, why would the owners pay us more?"),
        think(bg, "He’s right about the owners. But we barely have enough for one more meal.")
      ],
      [
        tell(bg, "higgins", "Nicholas Higgins hears that Boucher has gone back to work. He goes to see him at once."),
        say(bg, "higgins", "You’re a strikebreaker, Boucher! How could you turn your back on us?"),
        say(bg, "higgins", "I know you want to feed your family. But we’ll lose our chance of better pay if the others follow you."),
        think(bg, "I know we need to stand together. But how can I feed my sick wife and my children without wages?")
      ],
      [
        tell("visit", "none", "Boucher tells Higgins about the empty cupboard, his wife’s fever and the children staring at their empty plates."),
        say(bg, "higgins", "I know it’s hard, Boucher. We need each other. If we go back one by one, the owners will never take us seriously."),
        think(bg, "I understand him. But I keep seeing those empty plates.")
      ]
    ][first];
    lines[0].exploreAfter="visit";
    return {
      title: "A Word with Higgins",
      bg, actor: "boucher", lines,
      explore: [
        {label: "Higgins", text: "Higgins believes the workers have a better chance of a pay rise if they stick together."},
        {label: "The mill", text: "We want to earn enough to feed our families."}
      ],
      question: returned
        ? "Higgins wants you to rejoin the strike. What will you say?"
        : "Higgins wants you to stay on strike. What will you say?",
      options: [
        {
          label: returned ? "Rejoin the strike" : "Stay on strike with the other workers",
          theme: "duty", next: "BD03",
          result: returned ? "You stop work again and rejoin the strikers." : "You stay on strike and wait for news of talks with the owners.",
          insight: returned
            ? "You want to help the other workers win better pay. Your family has to manage without your wages again."
            : "You believe the owners are more likely to listen if the workers stay together. Your family still needs food every day.",
          after: [
            say(bg, "boucher", returned ? "You’re right, Higgins. I’ll join the strike again." : "You’re right, Higgins. I’ll stay on strike with you."),
            tell("alley", "boucher", "Outside the mill, Boucher and the strikers wait for word from the owners."),
            think("alley", "My family needs that money. But how can we get fair pay if we each have to ask for it alone?")
          ]
        },
        {
          label: "Tell Higgins your family needs food now",
          theme: "care", next: "BD03",
          result: "You tell Higgins you can’t let your family go hungry. He stops arguing.",
          insight: "You put your family’s needs first. Higgins listens, but you know the other workers may still blame you.",
          after: [
            say(bg, "boucher", "I can’t do it, Higgins. My family needs food now. I can’t watch them starve."),
            tell(bg, "higgins", "Higgins looks disappointed. He says nothing more."),
            think("twilight", "I know what the men will say about me. But I have to look after my wife and children.")
          ]
        },
        {
          label: "Ask how the union will help hungry families",
          theme: "listen", next: "BD03",
          result: "Higgins has no answer. You still disagree about the strike.",
          insight: "You ask how workers can stay on strike if the union can’t help them feed their families.",
          after: [
            say(bg, "boucher", "You keep saying we must stand together. Our children are hungry. What will the union do for them?"),
            tell(bg, "higgins", "Higgins falls silent. Neither man changes his mind."),
            think("twilight", "I know we need each other. Doesn’t my family count too?")
          ]
        }
      ]
    };
  }

  const news = {
    title: "News from the Mill",
    bg: "street", actor: "boucher",
    explore: [
      {label: "The workers", text: "These men worked beside me. Now they’re afraid they’ll lose their jobs."},
      {label: "The street", text: "The crowd is heading for Thornton’s house by the mill."}
    ],
    lines: [
      {...tell("street", "boucher", "Word spreads through Milton. John Thornton has hired workers from Ireland to take the strikers’ places at Marlborough Mills."), exploreAfter:"street"},
      tell("street", "crowd", "The strikers fear losing their jobs for good. An old workmate calls to Boucher."),
      say("street", "crowd", "Thornton’s taking our jobs! We’re going to his house to demand an answer. Come with us!")
    ],
    question: "The workers are marching to Thornton’s house. What will you do?",
    options: [
      {
        label: "Join the march",
        theme: "duty", next: "BD04",
        result: "You march with the other workers to Thornton’s house.",
        insight: "You all fear losing your jobs. As more men start shouting, you feel your own anger grow.",
        after: [
          say("street", "boucher", "How can we feed our children if he takes our jobs? I’m coming with you."),
          tell("gates", "boucher", "The men shout as they reach the mill gates. Boucher thinks of his hungry children at home."),
          think("gates", "Thornton has pushed us this far. We just wanted a wage we could live on.")
        ]
      },
      {
        label: "Ask the men to talk to Thornton peacefully",
        theme: "listen", next: "BD04",
        result: "The men keep shouting. The crowd pushes you towards the mill gates.",
        insight: "You want to prevent violence. The workers are too worried about their jobs to stop and listen.",
        after: [
          say("street", "boucher", "Wait! Hurting people won’t get us our jobs back. Let’s talk to Thornton!"),
          tell("gates", "boucher", "The men shout so loudly that no one can hear Boucher. The crowd pushes him towards Thornton’s house."),
          think("gates", "I don’t want anyone to get hurt. But who’s listening now?")
        ]
      },
      {
        label: "Stay at the back and watch",
        theme: "care", next: "BD04",
        result: "You watch from the back as the workers grow angrier.",
        insight: "You avoid the crush at the front. The other workers can’t tell whether you support them.",
        after: [
          say("street", "boucher", "I’ll keep to the back. I want to see what happens."),
          tell("gates", "boucher", "Boucher watches in silence as the men at the gates grow angrier."),
          think("gates", "I don’t want to start any trouble. I don’t know if I could stop it, either.")
        ]
      }
    ]
  };

  // Asking for help and questioning the union share the script’s third reflection.
  // Keep past decisions in the past tense, even if Boucher changed his mind later.
  function steps(first, second, third) {
    const conflict = first === 2 || second === 2;
    const returned = first === 1;
    const guilt = conflict
      ? "I kept thinking about the men and my children. I never thought our anger would hurt Margaret. She’d done us no harm."
      : returned
        ? "I went back to work to feed my family. Then I wanted someone to hurt Thornton. I share the blame for what happened to Margaret."
        : "I stood with the men for fair pay. I never thought we’d hurt the woman who fed our families. How do I live with that?";
    const relief = conflict
      ? "I’ve spent so long trying to do right by the men and my family. This time I knew what to do. I had to speak up for Margaret."
      : returned
        ? "I went back to work when the men needed me. But I couldn’t stand by and let someone hurt Margaret."
        : "I can stand with the other workers and still speak up when one of them is about to hurt someone.";
    const arrival = [
      "Boucher marches with the men as they break through the mill gates and fill the yard.",
      "The crowd breaks through the mill gates and pushes Boucher into the yard despite his protests.",
      "Boucher watches from the back as the crowd breaks through the mill gates and fills the yard."
    ][third];
    return {
      title: "On the Steps",
      bg: "shield", actor: "boucher", sound: "gates-approach",
      explore: [
        {label: "Margaret", text: "She’s given food to hungry workers. Now she’s protecting the man they blame."},
        {label: "Thornton", text: "The workers blame him for taking their jobs. He stands still on the steps."}
      ],
      lines: [
        {...tell("master-steps", "none", arrival + " Thornton stands alone at the top of the steps. He faces the workers and refuses to move."), exploreAfter:"master-steps"},
        {...tell("raised", "none", "The workers shout that Thornton has taken their jobs. One man picks up a rough stone. He raises it above the crowd and pulls his arm back."), exploreAfter:"raised"},
        {...tell("shield", "none", "Just as his arm swings forward, Margaret Hale runs out. She spreads her arms between Thornton and the crowd."), exploreAfter:"shield"},
        tell("shield", "none", "The crowd stops short. The workers recognise the woman who is shielding Thornton."),
        think("shield", "Margaret? She’s helped feed our families. Now she’s protecting him.")
      ],
      question: "A worker is about to throw a stone at Thornton. What will you do?",
      options: [
        {
          label: "Stay silent and hope he hits Thornton",
          theme: "duty", next: "end",
          result: "You want the man to hit Thornton. The stone hits Margaret instead.",
          insight: "The man throws the stone, but you feel responsible too. You shared his anger and wanted Thornton to suffer.",
          ending: {
            title: "The Crowd Falls Silent",
            text: "The stone strikes Margaret. The crowd falls silent. The workers scatter when the soldiers arrive. Boucher leaves the yard feeling guilty.",
            lines: [
              think("steps", "My family is going hungry because of Thornton. I want him to pay for it."),
              tell("aftermath", "none", "The stone strikes Margaret. Blood runs down her cheek. The shouting stops."),
              tell("jt-views-3", "none", "The workers hear the soldiers approaching. They step back and scatter as the soldiers arrive."),
              think("jt-views-3", guilt)
            ]
          }
        },
        {
          label: "Shout for him to stop",
          theme: "care", next: "end",
          result: "You shout and the man stops. The crowd leaves. No one gets hurt.",
          insight: "You remind the workers that Margaret helped feed their families. The man hesitates long enough for the soldiers to arrive.",
          ending: {
            title: "A Voice in the Crowd",
            text: "In this alternative ending, Boucher stops the man in time. The soldiers arrive and the crowd leaves. In the novel, a stone strikes Margaret.",
            lines: [
              say("steps", "boucher", "Stop! Don’t throw it! She’s brought food to our families. Why would we hurt her?"),
              tell("raised", "none", "The man hesitates. He looks at Margaret and slowly lowers the stone."),
              tell("jt-views-3", "none", "The soldiers arrive. The crowd breaks up. Margaret is safe."),
              think("jt-views-3", relief)
            ]
          }
        }
      ]
    };
  }

  Object.assign(role.scenes, {BD01: home, BD02: conversation(0), BD03: news, BD04: steps(0, 0, 0)});
  function choices(trail) {
    const picked = Object.fromEntries(trail.map(item => [item.scene, item.index]));
    return [picked.BD01 ?? 0, picked.BD02 ?? 0, picked.BD03 ?? 0, picked.BD04];
  }
  role.resolve = (id, trail = []) => {
    if (id === "BD02") return conversation(choices(trail)[0]);
    if (id === "BD04") return steps(...choices(trail));
    return role.scenes[id];
  };

  role.assess = run => {
    if (run.trail[0]?.scene !== "BD01") return previousAssessment(run);
    const [first, second, third, last] = choices(run.trail);
    const evidence = [
      [
        "Higgins and the Hales shared their bread so you could stay on strike. You agreed with Higgins that the owners were more likely to listen if the workers stood together.",
        "You stayed on strike with help from your neighbours. The bread they brought soon ran low. You told Higgins your family needed food.",
        "You stayed on strike with help from your neighbours. Then you asked Higgins how the union would help other hungry families like yours."
      ],
      [
        "You went back to work to buy bread. After Higgins called you a strikebreaker, you chose to give up your wages and rejoin the strike.",
        "You went back to work to buy bread. Higgins called you a strikebreaker. You told him your family needed food, even if your workmates blamed you for going back.",
        "You went back to work to buy bread. When Higgins called you a strikebreaker, you asked how the union would help families like yours."
      ],
      [
        "You asked Higgins for help. He persuaded you to stay on strike even though your children still needed food that night.",
        "You asked Higgins for help. You understood why he wanted the workers to stay together, but you told him your children needed food right away.",
        "You went to Higgins for advice. When you asked how the union would help hungry families, he had no answer."
      ]
    ][first][second];
    const spoke = last === 1;
    return {
      focus: (spoke ? [
        "You joined the march and spoke up for Margaret",
        "You tried again after the shouting drowned you out",
        "You spoke up from the back of the crowd"
      ] : [
        "You marched with the workers and wanted Thornton to suffer",
        "You asked for peace, then sided with the man holding the stone",
        "You stayed at the back but shared the man’s anger"
      ])[third],
      detail: (spoke ? [
        "You wanted Thornton to explain why he had hired other workers. When Margaret stepped in, you reminded the men that she had helped feed their families.",
        "The workers didn’t hear you ask them to talk to Thornton. When you reminded them that Margaret had brought them food, the man holding the stone listened.",
        "You watched until you saw Margaret in danger. The man holding the stone heard you shout from the back of the crowd."
      ] : [
        "You joined the march because you feared losing your job. When the man raised the stone, you wanted him to hurt Thornton for what your family had suffered.",
        "You first asked the men to talk to Thornton. Later, when one man raised a stone, you wanted it to hit Thornton.",
        "You kept your distance as the men grew angrier. When one of them raised a stone, you wanted him to hit Thornton."
      ])[third],
      evidence,
      tradeoff: spoke
        ? "You protected Margaret. The workers left without an answer about their jobs or wages. Jack will still need bread tomorrow."
        : "Another man threw the stone, but you felt responsible too. You wanted Thornton to suffer. Instead, the stone hit Margaret, who had helped feed your family.",
      reflection: second === 0
        ? "What help would you need to stay on strike if your family ran out of food?"
        : second === 1
          ? "What could Higgins have done to help your family wait a little longer?"
          : "If you were Higgins, how would you answer a father whose children are hungry tonight?"
    };
  };
})();

;
/* margaret-deluxe.js */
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
      tell("m00", "Six weeks into the strike, you come home from dinner. Before you take off your shawl, Mother calls."),
      tell("m00", "You help her turn and smooth the sheet. It’s already smooth."),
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
        tell("door-v6", "Thornton steps out alone. You touch the bolt. In the hush, his heel scrapes the stone."),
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

;
/* state.js */
(() => {
  "use strict";

  const roles = window.GATES_ROLES;
  const prefix = "gates-reader-v1:";
  const draftPrefix = prefix + "draft:";
  const runPrefix = prefix + "run:";
  const letterKey = "ns_save_thornton";
  const storyEdition = 2;
  const memory = new Map();
  const themes = {
    care: {
      topic: "helping someone right away",
      focus: "You focused on who needed help now",
      action: "paid attention to what someone needed right away, such as food, rest, or safety"
    },
    duty: {
      topic: "keeping a promise or doing your part",
      focus: "You paid attention to people’s responsibilities",
      action: "considered a promise or a responsibility to a family, a workplace, or a group"
    },
    listen: {
      topic: "hearing what other people thought",
      focus: "You often listened before you acted",
      action: "asked questions, listened, or watched to learn more"
    }
  };
  const roleReflections = {
    thornton: {
      care: "Helping people who are in danger can keep the yard safer. The strikers still need an answer about pay, and the people you hired still need work.",
      duty: "Keeping the mill open helps Thornton meet his orders. Bringing in new workers can make it harder for the strikers to win better pay.",
      listen: "Hearing why the workers came can change how you speak to them. You still have to decide how to keep people safe while the yard fills.",
      mixed: "Thornton faces pressure to keep orders moving, protect the people he hired, and answer the workers outside. Attending to one of those needs can leave someone else waiting.",
      question: "Whose needs would you put first while the mill is under pressure?"
    },
    boucher: {
      care: "Getting a meal today can help Jack through the night. A short-term answer can leave your family facing the same choice tomorrow.",
      duty: "Staying together gives workers a stronger case for better pay. Boucher’s family has to find food every day the strike lasts.",
      listen: "Hearing why other workers want to wait can help you decide whether to stay with them. Jack still needs food while you look for a workable plan.",
      mixed: "Boucher needs to feed Jack now and wants a better wage later. Some ways of getting food today can make it harder for the workers to stay together.",
      question: "What would change for Jack today, and what would change for the other workers?"
    },
    margaret: {
      care: "Giving someone help can meet a need that cannot wait. The person you help first may be only one of several people in trouble.",
      duty: "Nicholas wants workers to stay together. Thornton has orders to fill. Margaret can take both responsibilities seriously and still ask who might go hungry while the two sides wait.",
      listen: "Listening can show you why the same strike feels different in a worker’s home and at the mill. When the crowd reaches the yard, you have to use what you heard to decide whom to help first.",
      mixed: "Margaret can learn why people disagree and help them in small ways. At the gates she has to act before she has heard everything she wants to know.",
      question: "Whose side of the conflict would you understand sooner, and who might have to wait for help?"
    }
  };
  let storage;
  let legacyRead = [];

  function parse(value) {
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }

  function sync() {
    if (!storage) return;
    try {
      const latest = new Map();
      for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index);
        if (key===letterKey || key?.startsWith(prefix)) latest.set(key, parse(storage.getItem(key)));
      }
      const flags = parse(storage.getItem("gates-read"));
      if (Array.isArray(flags)) legacyRead = flags;
      memory.clear();
      for (const [key, item] of latest) memory.set(key, item);
    } catch {
      storage = null;
    }
  }

  function persist(key, value) {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
    if (!storage) return;
    try {
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, JSON.stringify(value));
    } catch {
      storage = null;
    }
  }

  try {
    storage = window.localStorage;
    sync();
  } catch {
    storage = null;
  }

  const hasRole = (role) => typeof role === "string" && Object.hasOwn(roles, role);
  const hasText = (value) => typeof value === "string";
  const isDate = (value) => typeof value === "number" && Number.isFinite(new Date(value).getTime());
  const hasId = (value) => typeof value === "string" && /^[a-z0-9-]{1,80}$/i.test(value);

  function findScene(role, scene, trail = [], seen = [], preludeChoice = null) {
    if (!hasRole(role) || typeof scene !== "string" || !Object.hasOwn(roles[role].scenes, scene)) return null;
    return roles[role].resolve?.(scene, trail, seen, preludeChoice) ?? roles[role].scenes[scene];
  }

  function currentSceneId(role, id) {
    const redirects = roles[role].resumeScenes ?? {};
    return Object.hasOwn(redirects, id) ? redirects[id] : id;
  }

  function validTrail(trail) {
    return Array.isArray(trail) && trail.every((item) =>
      item && hasText(item.scene) && hasText(item.title) && hasText(item.label) &&
      hasText(item.result) && Number.isInteger(item.index)
    );
  }

  function validRun(run) {
    return run && hasId(run.id) && hasRole(run.role) && isDate(run.completedAt) &&
      validTrail(run.trail) && run.trail.length > 0;
  }

  function savedRun(id) {
    if (!hasId(id)) return null;
    const run = memory.get(runPrefix + id);
    return validRun(run) && run.id === id ? run : null;
  }

  // Each script keeps its own draft. A new card never silently resumes an older script.
  function edition(item) {
    const id = item.scene || item.trail?.[0]?.scene;
    if (/^TQ[1-4]$/.test(id)) return "letters";
    if (/^[BMJ]D0[1-4]R?$/.test(id)) return "deluxe";
    if (/^[MBJ]0[1-5]$/.test(id)) return "v3";
    if (item.role === "thornton" && /^T0[1-4]$/.test(id)) return "study";
    return "original";
  }

  function draftSlot(role, version) {
    if(role==="thornton" && version==="letters")return letterKey;
    return draftPrefix + role + (version === "original" ? "" : ":" + version);
  }

  function currentEdition(role) {
    return role==="thornton" && window.GATES_THORNTON2?.nodes ? "letters" : roles[role]?.version || "v3";
  }

  function savedDraft(role, version = currentEdition(role)) {
    if (!hasRole(role) || !["letters","deluxe","v3","study","original"].includes(version)) return null;
    const draft = memory.get(draftSlot(role, version));
    if (!draft || draft.role !== role || !hasId(draft.id) || savedRun(draft.id)) return null;
    const earlierEdition = draft.edition !== storyEdition;
    const currentId = earlierEdition ? currentSceneId(role, draft.scene) : draft.scene;
    if (!validTrail(draft.trail) || !isDate(draft.updatedAt)) return null;
    if (version==="letters") return role==="thornton" && draft.scene==="TQ1" && window.GATES_THORNTON2 ? draft : null;
    const scene = findScene(role, currentId, draft.trail, draft.seen, draft.preludeChoice);
    if (!scene) return null;
    let savedIndex = currentId === draft.scene ? draft.selected : null;
    const mapped = earlierEdition ? roles[role].resumeOptions?.[draft.scene] : null;
    if (mapped && Number.isInteger(savedIndex)) {
      if (Array.isArray(mapped)) savedIndex = mapped[savedIndex] ?? null;
      else if (Object.hasOwn(mapped, savedIndex)) savedIndex = mapped[savedIndex];
    }
    const selected = Number.isInteger(savedIndex) && scene.options[savedIndex] ? savedIndex : null;
    return { ...draft, scene: currentId, edition: storyEdition, selected };
  }

  function setDraft(draft, changes) {
    const next = { ...draft, ...changes, updatedAt: Date.now() };
    persist(draftSlot(next.role, edition(next)), next);
    return next;
  }

  function sameStep(draft, latest) {
    return latest && draft.id === latest.id && draft.scene === latest.scene &&
      draft.trail.length === latest.trail.length;
  }

  function getDraft(role, version) {
    sync();
    return savedDraft(role,version);
  }

  function start(role) {
    if (!hasRole(role)) return null;
    sync();
    const existing = savedDraft(role);
    if (existing) return existing;
    const id = window.crypto?.randomUUID?.() ??
      `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    const scene = currentEdition(role)==="letters" ? "TQ1" : roles[role].start;
    return setDraft({ id, role, scene, edition: storyEdition, trail: [], seen: [], selected: null });
  }

  // Save a first-person script cursor separately from earlier versions. Rebuild
  // the choice log from the current branch, never from the number of clicks.
  function saveLetter(id, patch, finish=false) {
    const latest=memory.get(letterKey);
    if(!latest || latest.id!==id || savedRun(id))return savedRun(id);
    // A cursor with Back history is a full snapshot. Merging a later draft
    // into it would revive discarded choices, counters and scene flags.
    const base=Array.isArray(patch.backSteps)?{}:latest;
    const next={...base,...patch,id,scene:"TQ1",role:"thornton",selected:null,updatedAt:Date.now()};
    if(finish)delete next.backSteps;
    const answers=next.answers || {};
    const keys=answers.TQ1==="raise_wage"?["TQ1","TQ2","TQ3","TQ4"]:["TQ1","TQ3","TQ4"];
    next.trail=[];
    for(const key of keys) {
      const node=window.GATES_THORNTON2.nodes[key];
      const index=node.options.findIndex(o=>o.id===answers[key]);
      if(index<0)break;
      const option=node.options[index];
      const followup=key==="TQ2" && window.GATES_THORNTON2.nodes.TQ1.options.slice(0,2).find(o=>o.id===next.q1_replay_choice);
      next.trail.push({scene:key,...(followup ? {followup:followup.label} : {}),optionId:key+"."+option.id,index,title:node.title,question:window.GATES_THORNTON2.questionFor(key,next),
        label:option.label,insight:option.insight,result:option.result});
    }
    if(finish && next.trail.length===keys.length){
      next.completedAt=next.updatedAt;
      next.choicesMade=keys.length;
      persist(runPrefix+id,next);
    }
    persist(letterKey,next);
    return next;
  }

  // The bedside exchange is remembered separately from the four scored decisions.
  function choosePrelude(draft, index) {
    sync();
    const latest=savedDraft(draft.role,edition(draft));
    if(!sameStep(draft,latest) || latest.role!=="margaret" || latest.scene!=="MD01" ||
       latest.selected!==null || (index!==null && (!Number.isInteger(index) || !roles.margaret.prelude?.options[index]))) return latest || draft;
    return setDraft(latest,{preludeChoice:index});
  }

  function inspect(draft, id) {
    sync();
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft,latest) || latest.selected !== null) return latest || draft;
    const scene = findScene(latest.role,latest.scene,latest.trail,latest.seen,latest.preludeChoice);
    if(!scene?.lines.some(line=>line.inspect===id) || latest.seen?.includes(id)) return latest;
    return setDraft(latest,{seen:[...(latest.seen || []),id]});
  }

  function judge(runId, answer) {
    sync();
    const run=savedRun(runId);
    if(run?.trail[0]?.scene!=="MD01" || !["workers","owner","unsure"].includes(answer)) return;
    if(run.second || (run.first && !otherStoriesRead())) return;
    const peers=pairedStories(run);
    persist(runPrefix+run.id,run.first?
      {...run,second:answer,secondAt:Date.now(),peers:{thornton:peers.thornton.id,boucher:peers.boucher.id}}:
      {...run,first:answer,firstAt:Date.now()});
  }
  const eligible=run=>["deluxe","letters"].includes(edition(run));
  function pairedStories(margaret) {
    const runs=storedRuns();
    const group={margaret};
    for(const role of ["thornton","boucher"]){
      const linked=margaret?.peers?.[role];
      group[role]=runs.find(r=>r.role===role && eligible(r) && (!linked || r.id===linked));
    }
    return group;
  }
  // Pin the three readings together. A replay must not rewrite an older letter.
  function records() {
    sync();
    const result=[];
    for(let m of storedRuns().filter(r=>r.role==="margaret" && eligible(r) && r.first && r.second)){
      const pair=pairedStories(m);
      if(!pair.thornton || !pair.boucher)continue;
      if(!m.peers){
        m={...m,peers:{thornton:pair.thornton.id,boucher:pair.boucher.id}};
        persist(runPrefix+m.id,m);
      }
      result.push(m);
    }
    return result.sort((a,b)=>(b.secondAt||b.completedAt)-(a.secondAt||a.completedAt));
  }
  function otherStoriesRead(){
    return ["thornton","boucher"].every(role=>storedRuns().some(r=>r.role===role && eligible(r)));
  }

  function select(draft, optionIndex) {
    const scene = findScene(draft.role, draft.scene, draft.trail, draft.seen, draft.preludeChoice);
    if (!scene || !Number.isInteger(optionIndex) || !scene.options[optionIndex]) return draft;
    sync();
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft, latest)) return latest ?? draft;
    return setDraft(latest, { selected: optionIndex });
  }

  function undo(draft) {
    sync();
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft, latest) || draft.selected !== latest.selected) return latest ?? draft;
    if (latest.selected !== null) return setDraft(latest, { selected: null });
    const previous = latest.trail.at(-1);
    if (!previous) return draft;
    const scene = currentSceneId(draft.role, previous.scene);
    if (!findScene(draft.role, scene, latest.trail.slice(0, -1))) return draft;
    return setDraft(latest, {
      scene,
      trail: latest.trail.slice(0, -1),
      selected: null
    });
  }

  function advance(draft) {
    sync();
    const existing = savedRun(draft.id);
    if (existing) return { draft: null, completed: existing };
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft, latest) || draft.selected !== latest.selected) {
      return { draft: latest ?? draft, completed: null };
    }
    const scene = findScene(latest.role, latest.scene, latest.trail, latest.seen, latest.preludeChoice);
    const option = scene?.options[draft.selected];
    if (!option) return { draft, completed: null };

    const trail = scene.handoff ? latest.trail : [...latest.trail, {
      scene: draft.scene,
      optionId: window.GATES_ASSESSMENT_MAP?.options[draft.scene]?.[draft.selected]?.id || draft.scene+"."+draft.selected,
      title: scene.title,
      index: draft.selected,
      label: option.label,
      question: scene.question,
      result: option.result,
      insight: option.insight,
      theme: option.theme,
      art: option.art
    }];

    if (option.next !== "end") {
      const next = setDraft(latest, { scene: option.next, selected: null, trail });
      return { draft: next, completed: null };
    }

    const run = { id: draft.id, role: draft.role, completedAt: Date.now(), trail, seen:latest.seen || [] };
    if (run.role==="margaret" && Number.isInteger(latest.preludeChoice)) run.preludeChoice=latest.preludeChoice;
    if (option.ending) run.ending = option.ending;
    if (scene.handoff) run.handoff = { result: option.result, art: option.art };
    persist(runPrefix + run.id, run);
    sync();
    const slot = draftSlot(run.role,edition(draft));
    if (memory.get(slot)?.id === run.id) persist(slot, null);
    return { draft: null, completed: run };
  }

  function drafts() {
    sync();
    return Object.keys(roles).flatMap(role =>
      ["letters","deluxe","v3","study","original"].map(version => savedDraft(role,version)))
      .filter(Boolean).sort((a, b) => b.updatedAt - a.updatedAt);
  }

  function storedRuns() {
    return [...memory.entries()]
      .filter(([key, run]) => key.startsWith(runPrefix) && validRun(run) && key === runPrefix + run.id)
      .map(([, run]) => run)
      .sort((a, b) => b.completedAt - a.completedAt);
  }

  function runs() {
    sync();
    return storedRuns();
  }

  function getRun(id) {
    sync();
    return savedRun(id);
  }

  function wasRead(role) {
    sync();
    return legacyRead.includes(role) || storedRuns().some((run) => run.role === role);
  }

  function assessment(run) {
    if(edition(run)==="letters"){
      const last=run.trail.at(-1);
      return {focus:run.trail[0].label,detail:run.trail[0].result,
        evidence:run.trail.map(t=>t.followup?t.label+" → "+t.followup:t.label).join(" → "),tradeoff:last.insight,
        reflection:run.t04_finale_done ? window.GATES_THORNTON2.finalQuestion : "Who could afford to wait for help at the gates?"};
    }
    if (["deluxe","v3"].includes(edition(run))) return roles[run.role].assess(run);
    if (run.role === "thornton" && run.trail.some(item => item.scene === "T01")) {
      return roles.thornton.assess(run);
    }
    const counts = { care: 0, duty: 0, listen: 0 };
    const choices = run.trail.map((item) => {
      const options = findScene(run.role, item.scene)?.options ?? [];
      const current = options.find((option) => option.label === item.label);
      const theme = Object.hasOwn(themes, item.theme) ? item.theme : current?.theme;
      if (Object.hasOwn(counts, theme)) counts[theme] += 1;
      return { ...item, theme, options };
    });
    const total = choices.length;
    const classified = Object.values(counts).reduce((sum, count) => sum + count, 0);
    const highest = Math.max(...Object.values(counts));
    const leading = Object.keys(themes).filter((theme) => highest > 0 && counts[theme] === highest);
    const main = leading[0];
    const examples = leading.length ? choices.filter((choice) => leading.includes(choice.theme)) : choices;
    const first = examples[0];
    const last = examples.findLast((choice) => choice.theme !== first?.theme) ?? examples.at(-1);
    const list = new Intl.ListFormat("en");
    const evidence = first
      ? "You chose " + list.format(
        [...new Set([first, last])].map((item) => `“${item.label}” in “${item.title}”`)
      ) + "."
      : "No choices from this playthrough are available.";

    let focus = "Look back at your decisions";
    let detail = "This record does not have enough detail to identify a main approach.";
    if (leading.length === 1) {
      focus = themes[main].focus;
      detail = `In ${highest} of ${classified} ${classified === 1 ? "choice" : "choices"}, you ${themes[main].action}.`;
    } else if (leading.length > 1) {
      focus = "You gave equal attention to several needs";
      const topics = list.format(leading.map((theme) => themes[theme].topic));
      detail = `You made ${highest} ${highest === 1 ? "choice" : "choices"} each about ${topics}.`;
    }
    if (classified > 0 && classified < total) {
      detail += ` Enough detail was saved to review ${classified} of your ${total} choices this way.`;
    }

    const context = roleReflections[run.role];
    const tradeoff = context?.[leading.length === 1 ? main : "mixed"] ??
      "Helping with an immediate need can give someone time, while the concerns that brought the crowd together can still go unanswered.";
    const otherChoices = choices.slice().reverse().flatMap((choice) =>
      choice.options.filter((option) => option.label !== choice.label).map((option) => ({ choice, option }))
    );
    const replay = otherChoices.find(({ option }) => Object.hasOwn(themes, option.theme) &&
      !leading.includes(option.theme)) ?? otherChoices[0];
    const question = context?.question ?? "Who would benefit from a different choice?";
    const reflection = replay
      ? `On a replay, try “${replay.option.label}” in “${replay.choice.title}”. ${question}`
      : `Replay the story and change one decision. ${question}`;
    return { focus, detail, evidence, tradeoff, reflection };
  }

  window.GATES_STATE = {
    getDraft, start, select, undo, advance, drafts, runs, getRun, wasRead, assessment, edition,
    currentEdition, findScene, choosePrelude, inspect, judge, otherStoriesRead, saveLetter, pairedStories, records, eligible, canSave: () => Boolean(storage)
  };
})();

;
/* margaret-explore.js */
// The first-person narration adapts the cited pages. Lines marked quote are Gaskell's wording.
window.GATES_MARGARET = {
  scenes: [
    {
      id: 'M01', title: 'A Turn in the Garden', viewHeight: 'stand',
      chapter: 'Chapter V', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/5/', pages: 'Oxford p. 44',
      intro: [
        { speaker: 'narrator', text: 'I take Mother out into the garden. I have to tell her that Father is leaving the Church and that we are going to Milton.' }
      ],
      nextLabel: 'Leave for Milton',
      views: {
        forward: {
          art: 'm01-forward', alt: 'Mrs. Hale and the garden bench at Helstone',
          hotspots: [{
            id: 'm01-mother', label: 'Mother at the garden bench', rect: [0.31, 0.06, 0.37, 0.85], isKeyObject: true,
            firstClickText: [
              { speaker: 'margaret', text: 'Mamma! Papa is going to leave Helstone!', quote: true },
              { speaker: 'inner', text: 'She sits down and begins to cry. I sit beside her and draw her head against me.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'I think Mother should have heard this from Father.' }]
          }]
        },
        right: {
          art: 'm01-right', alt: 'A bee at a deep-belled flower in the parsonage garden',
          hotspots: [{
            id: 'm01-bee', label: 'The bell-shaped flowers', rect: [0.62, 0.08, 0.24, 0.55], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'A bee goes into a bell-shaped flower. I decide that when it comes out, I will tell Mother.' }],
            repeatClickText: [{ speaker: 'inner', text: 'I begin as the bee comes out of the flower.' }]
          }]
        },
        back: { art: 'm01-back', alt: 'The garden of the Helstone parsonage', hotspots: [] },
        left: {
          art: 'm01-left', alt: 'The open parsonage window leading into the garden',
          hotspots: [{
            id: 'm01-window', label: 'The open window', rect: [0.32, 0.13, 0.36, 0.67], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'I asked Mother to take just one turn with me. We came out through the open window.' }],
            repeatClickText: [{ speaker: 'inner', text: 'She was ready to go to the school when I asked her to walk with me.' }]
          }]
        }
      }
    },
    {
      id: 'M02', title: 'A City Under Smoke', viewHeight: 'sit',
      chapter: 'Chapter VII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/7/', pages: 'Oxford pp. 58–60',
      intro: [{ speaker: 'narrator', text: 'Father and I have come from Heston to look for a house in Milton. We take a carriage from the station.' }],
      nextLabel: 'Go to the Hales’ drawing room',
      views: {
        forward: {
          art: 'm02-forward', alt: 'Milton’s factories and the lead-coloured cloud ahead',
          hotspots: [{
            id: 'm02-cloud', label: 'The cloud above the factories', rect: [0.21, 0.12, 0.57, 0.34], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'I expected rain. Then I see the factory chimneys giving off black smoke, and the haze makes sense.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Even before we reached Milton, I noticed the taste and smell of smoke.' }]
          }]
        },
        right: {
          art: 'm02-right', alt: 'Cotton wagons in the busy Milton street',
          hotspots: [{
            id: 'm02-wagons', label: 'The loaded wagons', rect: [0.23, 0.33, 0.58, 0.45], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'We keep stopping for loaded wagons. Some carry bags of raw cotton and others carry bales of woven calico.' }],
            repeatClickText: [{ speaker: 'inner', text: 'In London, the carts carried all kinds of goods. Here they all seem to carry cotton.' }]
          }]
        },
        back: { art: 'm02-back', alt: 'The street behind the carriage on the way from Milton station', hotspots: [] },
        left: {
          art: 'm02-left', alt: 'Long, straight rows of small brick houses',
          hotspots: [{
            id: 'm02-houses', label: 'Rows of brick houses', rect: [0.20, 0.27, 0.58, 0.48], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'The houses are small, all of brick, in long straight rows. A great factory stands above them.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The factories are large and oblong, with many windows.' }]
          }]
        }
      }
    },
    {
      id: 'M03', title: 'The North and the South', viewHeight: 'sit',
      chapter: 'Chapter X', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/10/', pages: 'Oxford pp. 79–85',
      intro: [{ speaker: 'narrator', text: 'After tea I sit with Mother and my work. Father and Mr. Thornton are deep in conversation about a steam hammer.' }],
      nextLabel: 'Visit the Higginses',
      views: {
        forward: {
          art: 'm03-forward', alt: 'John Thornton in the Hales’ drawing room after tea',
          hotspots: [{
            id: 'm03-thornton', label: 'Mr. Thornton', rect: [0.3, 0.05, 0.42, 0.86], isKeyObject: true,
            firstClickText: [
              { speaker: 'margaret', text: 'You do not know the South, Mr. Thornton', quote: true },
              { speaker: 'thornton', text: 'And may I say you do not know the North?', quote: true },
              { speaker: 'inner', text: 'He says it gently. I fall silent, thinking of Hampshire.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'When he worked in a draper’s shop, his mother managed their expenses so he could save three of his fifteen shillings a week.' }]
          }]
        },
        right: {
          art: 'm03-right', alt: 'Mr. Hale during his after-tea conversation with Thornton',
          hotspots: [{
            id: 'm03-father', label: 'Father’s question about Homer', rect: [0.42, 0.03, 0.51, 0.91], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'Father says Thornton reads Homer eagerly. Thornton recalls learning it at school before he had to earn a living.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Thornton says he can enjoy Homer now his mother is comfortable.' }]
          }]
        },
        back: { art: 'm03-back', alt: 'Chintz curtains and books in the Hales’ modest drawing room', hotspots: [] },
        left: {
          art: 'm03-left', alt: 'The tea table in the Hales’ drawing room',
          hotspots: [{
            id: 'm03-tea', label: 'The tea table', rect: [0.27, 0.48, 0.46, 0.36], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'I handed Mr. Thornton his tea here. When the tea things were taken away, I went to sit beside Mother with my work.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The old chintz curtains and chair covers have come with us from Helstone.' }]
          }]
        }
      }
    },
    {
      id: 'M04', title: 'What a Week Costs', viewHeight: 'sit',
      chapter: 'Chapter XIX', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/19/', pages: 'Oxford pp. 153–156',
      intro: [{ speaker: 'narrator', text: 'I come to see Bessy. John Boucher is at the fireplace, speaking to Nicholas Higgins. I sit down beside her.' }],
      nextLabel: 'Go to the Thorntons’ dinner',
      views: {
        forward: {
          art: 'm04-forward', alt: 'Boucher leaning on the high mantelpiece at the Higgins home',
          hotspots: [{
            id: 'm04-boucher', label: 'Boucher at the hearth', rect: [0.32, 0.01, 0.4, 0.9], isKeyObject: true,
            firstClickText: [
              { speaker: 'boucher', text: 'our lile Jack lying a-bed, too weak to cry', quote: true },
              { speaker: 'inner', text: 'When I come in, Boucher is leaning on the mantelpiece. He tells Higgins how Jack sobs for want of food.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'Nicholas said the masters would ask them back in a fortnight. Boucher says the time is nearly up.' }]
          }]
        },
        right: {
          art: 'm04-right', alt: 'Bessy Higgins rocking in her seat near Margaret',
          hotspots: [{
            id: 'm04-bessy', label: 'Bessy, sitting beside me', rect: [0.48, 0.03, 0.48, 0.9], isKeyObject: true,
            firstClickText: [
              { speaker: 'margaret', text: 'Don’t let them know it comes from any one but your father.', quote: true },
              { speaker: 'inner', text: 'The men have gone. I put what I can spare into Bessy’s hand.' }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'Bessy says her own family is pressed for money too. She tells me her father will see that the Bouchers have food.' }]
          }]
        },
        back: { art: 'm04-back', alt: 'The door to the Higgins home', hotspots: [] },
        left: {
          art: 'm04-left', alt: 'The teapot where Nicholas Higgins keeps his money',
          hotspots: [{
            id: 'm04-teapot', label: 'Nicholas’s teapot', rect: [0.5, 0.36, 0.3, 0.42], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'Nicholas searches the teapot for money to buy bread and milk for Jack. He asks Boucher to hold out one more week.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Nicholas believes the union can win and is ready to spend his own money on Jack today.' }]
          }]
        }
      }
    },
    {
      id: 'M05', title: 'Dinner at Marlborough Mills', viewHeight: 'sit',
      chapter: 'Chapter XX', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/20/', pages: 'Oxford pp. 160–164',
      intro: [{ speaker: 'narrator', text: 'The mill casts its shadow over the yard as we arrive. At dinner the guests talk about Milton’s trade.' }],
      nextLabel: 'Return to Mother',
      views: {
        forward: {
          art: 'm05-forward', alt: 'The plentiful dinner laid out at the Thorntons’ home',
          hotspots: [{
            id: 'm05-table', label: 'The dishes at dinner', rect: [0.19, 0.50, 0.62, 0.40], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'When we go down to dinner, the abundance seems oppressive. Half as much would have been enough.' }],
            repeatClickText: [{ speaker: 'inner', text: 'As we eat, I try to follow the Milton manufacturers’ discussion.' }]
          }]
        },
        right: {
          art: 'm05-right', alt: 'John Thornton speaking with his guests',
          hotspots: [{
            id: 'm05-thornton', label: 'Thornton among his guests', rect: [0.30, 0.17, 0.42, 0.68], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'When a dispute arises at dinner, the men turn to Thornton. His explanation persuades even those who disagreed.' },
              { speaker: 'thornton', text: 'A man is to me a higher and a completer being than a gentleman.', quote: true }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'The strike goes unmentioned during dinner. Later I catch fragments when the manufacturers speak to Thornton.' }]
          }]
        },
        back: { art: 'm05-back', alt: 'Yellow silk damask and a flowered carpet in the drawing room before dinner', hotspots: [] },
        left: {
          art: 'm05-left', alt: 'The mill yard visible from the Thorntons’ drawing room',
          hotspots: [{
            id: 'm05-yard', label: 'The mill yard below the window', rect: [0.26, 0.23, 0.47, 0.57], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'The folding gates are open for carriages. Mrs. Thornton tells us she takes pride in living so close to the source of her son’s wealth.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Mrs. Thornton says the mill is quiet because the hands have turned out on strike.' }]
          }]
        }
      }
    },
    {
      id: 'M06', title: 'An Errand for Mother', viewHeight: 'stand',
      chapter: 'Chapter XXI', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/21/', pages: 'Oxford pp. 171–173',
      intro: [{ speaker: 'narrator', text: 'The doctor hopes a water-bed will ease Mother’s discomfort. I walk to Marlborough Street to ask Mrs. Thornton for hers.' }],
      nextLabel: 'Cross the yard to the house',
      views: {
        forward: {
          art: 'm06-forward', alt: 'A small side entrance beside the great folding mill gates',
          hotspots: [{
            id: 'm06-side-door', label: 'The bell by the side entrance', rect: [0.36, 0.18, 0.49, 0.68], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'I wait for the porter to answer the bell at the small entrance beside the folding gates.' },
              { speaker: 'gatekeeper', text: 'It’s you, is it, ma’am?', quote: true }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'The porter lets me through cautiously and bolts the door behind me.' }]
          }]
        },
        right: { art: 'm06-right', alt: 'The high wall of Marlborough mill yard', hotspots: [] },
        back: {
          art: 'm06-back', alt: 'People gathering at the far end of Marlborough Street',
          hotspots: [{
            id: 'm06-street', label: 'The far end of the street', rect: [0.24, 0.31, 0.52, 0.43], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'A roar comes from far away. I see a wave of the crowd surge and pull back at the end of the street.' }],
            repeatClickText: [{ speaker: 'inner', text: 'I am thinking so much about Mother that I can hardly take in what the sound means.' }]
          }]
        },
        left: {
          art: 'm06-left', alt: 'Neighbours at the doors and windows of the narrow lanes',
          hotspots: [{
            id: 'm06-neighbours', label: 'Faces at the doors and windows', rect: [0.18, 0.19, 0.63, 0.49], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'People gather at doors and windows, all looking towards Marlborough Street. Some look furious and others afraid.' }],
            repeatClickText: [{ speaker: 'inner', text: 'I have grown used to the crowds in Milton. Today people stand talking and listening instead of going on their way.' }]
          }]
        }
      }
    },
    {
      id: 'M07', title: 'Inside the Drawing Room', viewHeight: 'sit',
      chapter: 'Chapter XXII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/', pages: 'Oxford pp. 173–176',
      intro: [{ speaker: 'narrator', text: 'I sit in the Thorntons’ drawing room. The blinds filter the light. The distant sound swells and dies away.' }],
      nextLabel: 'Stand at the window',
      views: {
        forward: {
          art: 'm07-forward', alt: 'Half-open windows behind Venetian blinds',
          hotspots: [{
            id: 'm07-blinds', label: 'The Venetian blinds', rect: [0.25, 0.17, 0.50, 0.58], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'The windows are half open in the heat. In the mirrors, the grey and green light makes my face look pale.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The furniture has been covered again since the dinner.' }]
          }]
        },
        right: {
          art: 'm07-right', alt: 'Fanny Thornton in the drawing room',
          hotspots: [{
            id: 'm07-fanny', label: 'Fanny Thornton', rect: [0.29, 0.05, 0.44, 0.87], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'Fanny tells me her brother has brought in workers from Ireland. They are sheltering in an upstairs room of the mill.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Fanny says some of the women are crying to go back. Her mother is seeing about their food.' }]
          }]
        },
        back: { art: 'm07-back', alt: 'The drawing-room door and covered furnishings', hotspots: [] },
        left: {
          art: 'm07-left', alt: 'Mrs. Thornton listening for the crowd outside',
          hotspots: [{
            id: 'm07-mrs-thornton', label: 'Mrs. Thornton listening', rect: [0.29, 0.04, 0.42, 0.88], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'I explain why Mother needs the water-bed. Mrs. Thornton is listening to the approaching crowd.' },
              { speaker: 'mrs-thornton', text: 'They’re at the gates!', quote: true }
            ],
            repeatClickText: [{ speaker: 'inner', text: 'The wooden gates shake. Mrs. Thornton calls for Fanny to fetch her brother from the mill.' }]
          }]
        }
      }
    },
    {
      id: 'M08', title: 'When the Gates Fall', viewHeight: 'stand',
      chapter: 'Chapter XXII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/', pages: 'Oxford pp. 175–178',
      intro: [{ speaker: 'narrator', text: 'I close the window and help Mrs. Thornton with hers. There is a pause, then the sound of wood yielding and the gates falling.' }],
      nextLabel: 'Go down to the steps',
      views: {
        forward: {
          art: 'm08-forward', alt: 'Boucher pressing towards the front of the crowd below the drawing-room window',
          hotspots: [{
            id: 'm08-boucher', label: 'Boucher through the window', rect: [0.31, 0.36, 0.37, 0.45], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'I recognise Boucher fighting his way to the front. I think of his starving children and the wages the men hoped to win.' }],
            repeatClickText: [{ speaker: 'inner', text: 'Thornton has to ask me who Boucher is.' }]
          }]
        },
        right: {
          art: 'm08-right', alt: 'Thornton in the drawing room as Margaret urges him to go outside',
          hotspots: [{
            id: 'm08-thornton', label: 'Thornton beside the window', rect: [0.28, 0.03, 0.48, 0.9], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'Thornton has sent for soldiers. Then the crowd moves towards the mill door, with the Irish workers still inside.' },
              { speaker: 'margaret', text: 'Speak to your workmen as if they were human beings.', quote: true }
            ],
            repeatClickText: [{ speaker: 'thornton', text: 'I will go.', quote: true }]
          }]
        },
        back: {
          art: 'm08-back', alt: 'The way out of the drawing room towards the stairs',
          hotspots: [{
            id: 'm08-stairs', label: 'The way downstairs', rect: [0.30, 0.17, 0.41, 0.67], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'Thornton asks me to bar the front door behind him. When he has gone out, I fasten it and hurry back to the window.' }],
            repeatClickText: [{ speaker: 'inner', text: 'From above I see Thornton on the steps with his arms folded. Then I run down again.' }]
          }]
        },
        left: { art: 'm08-left', alt: 'The mill door and the crowd in the yard after the gates fall', hotspots: [] }
      }
    },
    {
      id: 'M09', title: 'Between Thornton and the Crowd', viewHeight: 'stand',
      chapter: 'Chapter XXII', source: 'https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/', pages: 'Oxford pp. 177–180',
      intro: [{ speaker: 'narrator', text: 'I rush downstairs and lift the iron bar. I reach the steps, stand between Thornton and the crowd, and try to speak.' }],
      nextLabel: 'Continue to the shared climax',
      views: {
        forward: {
          art: 'm09-forward', alt: 'The crowd gathered in the mill yard in front of the house steps',
          hotspots: [{
            id: 'm09-crowd', label: 'The crowd in the yard', rect: [0.20, 0.27, 0.60, 0.52], isKeyObject: true,
            firstClickText: [
              { speaker: 'inner', text: 'For a moment the men waver. I try to tell them that the soldiers are coming and they can still leave peaceably.' },
              { speaker: 'margaret', text: 'For God’s sake! do not damage your cause by this violence.', quote: true }
            ],
            repeatClickText: [{ speaker: 'margaret', text: 'You do not know what you are doing.', quote: true }]
          }]
        },
        right: {
          art: 'm09-right', alt: 'John Thornton standing with folded arms on the house steps',
          hotspots: [{
            id: 'm09-thornton', label: 'Thornton on the steps', rect: [0.27, 0.02, 0.46, 0.88], isKeyObject: true,
            firstClickText: [{ speaker: 'inner', text: 'When Thornton refuses the crowd’s demand to send the Irish workers away, the shouting starts again. I try to shield him.' }],
            repeatClickText: [{ speaker: 'margaret', text: 'You did not see what I saw.', quote: true }]
          }]
        },
        back: {
          art: 'm09-back', alt: 'The open front door behind the steps of Thornton’s home',
          hotspots: [{
            id: 'm09-door', label: 'The open front door', rect: [0.24, 0.08, 0.58, 0.77], isKeyObject: false,
            firstClickText: [{ speaker: 'inner', text: 'I had fastened this door to protect his mother and sister. From the window I saw the danger and came back to open it.' }],
            repeatClickText: [{ speaker: 'inner', text: 'The house door is behind me. The crowd is out in the yard.' }]
          }]
        },
        left: { art: 'm09-left', alt: 'The edge of Thornton’s house and the mill yard from the steps', hotspots: [] }
      }
    }
  ]
};

;
/* explore-audio.js */
(() => {
  "use strict";

  const prefsKey = "gates-vn-prefs";
  const sounds = new Map();
  let enabled = preferences().sound !== false;
  let touched = false, away = false;
  let context, output, noiseBuffer, keys;
  let requested, playing, nextStroke = 0, previousKey = -1;

  function preferences() {
    try { return JSON.parse(localStorage.getItem(prefsKey)) || {}; }
    catch { return {}; }
  }

  function available() {
    return touched && enabled && !away && !document.hidden;
  }

  // Cache only tracks the player reaches. A missing file or unsupported
  // codec leaves the story and the other sounds fully usable.
  function sample(name) {
    if (!sounds.has(name)) {
      const file = name === "keys" ? "keys.wav" : name + ".mp3";
      const data = fetch("assets/audio/" + file, {priority:"low"})
        .then(response => response.ok ? response.arrayBuffer() : null)
        .then(bytes => bytes && context.decodeAudioData(bytes))
        .catch(() => null)
        .then(buffer => {
          // Keep failures quiet until the player explicitly turns sound on again.
          if (!buffer) sounds.set(name, null);
          return buffer;
        });
      sounds.set(name, data);
    }
    return sounds.get(name);
  }

  function fadeOut() {
    if (!playing) return;
    const {source, gain} = playing;
    const now = context.currentTime;
    const level = gain.value;
    gain.cancelScheduledValues(now);
    gain.setValueAtTime(level, now);
    gain.linearRampToValueAtTime(0, now + 1.1);
    source.stop(now + 1.12);
    playing = null;
  }

  async function playMusic(name) {
    if (!name) return fadeOut();
    if (playing?.name === name || !available() || context?.state !== "running") return;
    const music = await sample(name);
    // A slow download must never start a chapter the player has left.
    if (!available() || name !== requested || playing?.name === name) return;
    fadeOut();
    if (!music) return;
    const source = context.createBufferSource();
    const fader = context.createGain();
    source.buffer = music;
    source.loop = true;
    source.connect(fader);
    fader.connect(output);
    source.onended = () => { source.disconnect(); fader.disconnect(); };
    // Some devices start the audio clock after the first few UI frames.
    // An immediate Back must fade from silence instead of the default 1.
    fader.gain.value = 0;
    fader.gain.setValueAtTime(0, context.currentTime);
    fader.gain.linearRampToValueAtTime(name === "hearth" ? .13 : .18, context.currentTime + 1.35);
    source.start();
    playing = {name, source, gain:fader.gain};
  }

  function select(name) {
    if (requested === name) return;
    requested = name;
    void playMusic(name);
  }

  // Thornton can move to another room or back to an earlier one without
  // leaving the current URL. The other stories re-enter the router.
  function scene(id) {
    if (/^(MD0[2-4]|BD04|T0[2-4]|TQ[34])/.test(id)) select("gates");
    else if (/^(MD01|BD0[12]|T0[01]|TQ[12])/.test(id)) select("hearth");
    else select("milton");
  }

  function route(page, key, reading) {
    const history = document.querySelector(".header-inner > .history-link");
    if (history) {
      const actions = document.createElement("div");
      actions.className = "sound-actions";
      history.replaceWith(actions);
      actions.append(control(), history);
    }
    if (page === "prologue") document.querySelector(".film-nav > div")?.append(control());
    if (page === "people") document.querySelector(".mp-upper")?.prepend(control());
    refreshControls();

    if (page === "prologue") select(key === "3" ? "gates" : key === "2" ? "hearth" : "milton");
    else if (page === "ending" || page === "review") select("hearth");
    else if (page === "record") select(null); // The original sealed letter has its own cues.
    else if (reading) scene(document.querySelector(".jt2")?.dataset.scene || reading.sceneId || reading.scene);
    else select("milton");
  }

  function control() {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "site-sound";
    button.dataset.siteSound = "";
    button.innerHTML = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none"
      stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 9h4l5-5v16l-5-5H3Z"/><path class="audible" d="M16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14"/>
      <path class="quiet" d="m16 10 5 5m0-5-5 5"/></svg>`;
    return button;
  }

  function refreshControls() {
    const on = touched && enabled;
    for (const button of document.querySelectorAll("[data-site-sound]")) {
      button.setAttribute("aria-pressed", String(on));
      button.title = on ? "Mute sound" : "Turn sound on";
      button.setAttribute("aria-label", button.title);
      if (!button.classList.contains("site-sound")) button.textContent = on ? "Sound on" : "Sound off";
    }
  }

  async function unlock() {
    if (!available()) return false;
    try {
      if (!context || context.state === "closed") {
        context = new (window.AudioContext || window.webkitAudioContext)();
        output = context.createGain();
        output.connect(context.destination);
        noiseBuffer = null;
        nextStroke = 0;
      }
      if (!sounds.has("keys")) sample("keys").then(buffer => { keys = buffer; });
      if (context.state !== "running") await context.resume();
      if (!available() || context.state !== "running") return false;
      // A browser may resume the audio clock itself after a tab switch.
      // Reconcile the route even when the clock is already running.
      if (requested !== playing?.name && sounds.get(requested) !== null) void playMusic(requested);
      return true;
    } catch {
      return false;
    }
  }

  function sync() {
    refreshControls();
    if (available()) void unlock();
    else if (context) context.suspend().then(() => {
      if (available()) void unlock(); // A fast second click can overtake suspend().
    }).catch(() => {});
  }

  function setEnabled(value) {
    if (enabled === Boolean(value)) return;
    enabled = Boolean(value);
    if (enabled) {
      for (const [name, data] of sounds) if (!data) sounds.delete(name);
    }
    try { localStorage.setItem(prefsKey, JSON.stringify({...preferences(), sound:enabled})); }
    catch { /* The in-memory switch also works without storage. */ }
    sync();
  }

  // The recording contains four 200 ms key strikes. Skip punctuation and
  // vary the spacing a little, without queueing sounds after a skipped line.
  function strike(button) {
    if (!available() || !keys || context.state !== "running") return;
    const time = context.currentTime;
    if (time < nextStroke) return;
    nextStroke = time + (button ? .09 : .12 + Math.random() * .05);
    previousKey = button ? (Math.random() < .5 ? 1 : 3)
      : (previousKey + 1 + Math.floor(Math.random() * 3)) % 4;
    const key = context.createBufferSource();
    key.buffer = keys;
    key.playbackRate.value = button ? .91 : .97 + Math.random() * .06;
    const gain = context.createGain();
    const level = button ? .072 : .15 + Math.random() * .045;
    gain.gain.value = level;
    gain.gain.setValueAtTime(level, time + .15);
    gain.gain.linearRampToValueAtTime(0, time + .19);
    key.connect(gain);
    gain.connect(output);
    key.onended = () => { key.disconnect(); gain.disconnect(); };
    key.start(time, previousKey * .2, .195);
  }

  function letter(speaker, character) {
    if (character && /[a-z0-9]/i.test(character)) strike(false);
  }

  function gesture(event) {
    if (event.target.closest?.("[data-site-sound]")) return;
    if (!touched) {
      touched = true;
      refreshControls();
    }
    void unlock();
  }

  document.addEventListener("keydown", event => {
    if (!event.repeat && ["Enter"," ","ArrowLeft","ArrowRight"].includes(event.key)) gesture(event);
  }, true);
  document.addEventListener("pointerdown", gesture, {capture:true, passive:true});
  document.addEventListener("click", event => {
    if (event.target.closest("[data-site-sound]")) {
      const start = !touched || !enabled;
      touched = true;
      if (enabled === start) sync();
      else setEnabled(start);
      return;
    }
    gesture(event);
    if (event.target.closest("button, a, summary") &&
        !event.target.closest('[data-vn="sound"], [data-action="sound"]')) strike(true);
  }, true);
  document.addEventListener("visibilitychange", sync);
  window.addEventListener("pagehide", () => { away = true; sync(); });
  window.addEventListener("pageshow", () => { away = false; sync(); });

  // Retain the existing short plot cues, set below the typing and the score.
  function shape(time, duration, peak, attack, release) {
    peak *= .40;
    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0, time);
    envelope.gain.linearRampToValueAtTime(peak, time + attack);
    envelope.gain.setValueAtTime(peak, time + duration - release);
    envelope.gain.linearRampToValueAtTime(0, time + duration);
    envelope.connect(output);
    return envelope;
  }

  function tone(profile, time, duration, volume) {
    const oscillator = context.createOscillator();
    oscillator.type = profile.type;
    const attack = profile.attack ?? 0.004;
    const release = profile.release ?? 0.023;
    const envelope = shape(time, duration, volume, attack, release);
    const end = time + duration;
    oscillator.frequency.setValueAtTime(profile.pitch, time);
    if (profile.endPitch) oscillator.frequency.exponentialRampToValueAtTime(profile.endPitch, end);
    oscillator.connect(envelope);
    oscillator.onended = () => { oscillator.disconnect(); envelope.disconnect(); };
    oscillator.start(time);
    oscillator.stop(end);
  }

  function getNoise() {
    if (noiseBuffer) return noiseBuffer;
    noiseBuffer = context.createBuffer(1, context.sampleRate, context.sampleRate);
    const samples = noiseBuffer.getChannelData(0);
    for (let index = 0; index < samples.length; index += 1) {
      samples[index] = Math.random() * 2 - 1;
    }
    return noiseBuffer;
  }

  function noise({ time, duration, peak, pitch, endPitch, attack = 0.005, release = 0.022 }) {
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const envelope = shape(time, duration, peak, attack, release);
    source.buffer = getNoise();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(pitch, time);
    if (endPitch) filter.frequency.exponentialRampToValueAtTime(endPitch, time + duration);
    filter.Q.value = 0.62;
    source.connect(filter);
    filter.connect(envelope);
    source.onended = () => {
      source.disconnect();
      filter.disconnect();
      envelope.disconnect();
    };
    const offset = Math.random() * (source.buffer.duration - duration);
    source.start(time, offset, duration);
  }

  function inner() {
    if (!available() || context?.state !== "running") return;
    tone({ type: "sine", pitch: 66, endPitch: 42, attack: 0.011, release: 0.14 },
      context.currentTime, 0.17, 0.105);
  }

  function turn() {
    if (!available() || context?.state !== "running") return;
    noise({
      time: context.currentTime,
      duration: 0.18,
      peak: 0.055,
      pitch: 1700,
      endPitch: 520,
      attack: 0.021,
      release: 0.13
    });
  }

  function knock() {
    if (!available() || context?.state !== "running") return;
    const time = context.currentTime;
    tone({type:"sine",pitch:125,endPitch:49,attack:.003,release:.21}, time, .26, .29);
    noise({time,duration:.2,peak:.27,pitch:670,endPitch:180,attack:.002,release:.17});
  }

  function cue(which) {
    if (!available() || context?.state !== "running") return;
    const time=context.currentTime;
    if(which==="knock") return knock();
    if(which==="bolt"){
      noise({time,duration:.27,pitch:890,endPitch:1750,peak:.12,release:.04});
      for(const pitch of [441,909,1285]) tone({type:"sine",pitch,endPitch:pitch*.97,release:.15},time+.23,.17,.048);
    } else if(which==="leaves" || which==="wheels"){
      // A carriage rolls past Mrs Hale’s room, then gives way to the trees at Helstone.
      const wheels=which==="wheels";
      if(wheels){
        noise({time,duration:.94,peak:.065,pitch:172,endPitch:87,attack:.08,release:.73});
        for(let i=0;i<8;i++) noise({time:time+i*.12,duration:.11,peak:.064-i*.007,pitch:i%2?340:230,endPitch:110,release:.09});
      }
      for(let i=0;i<6;i++) noise({time:time+(wheels ? .52 : 0)+i*.16,duration:.42,peak:.028,pitch:2400+i*170,endPitch:1100,attack:.1,release:.27});
    } else if(which==="pebble") {
      for(const [i,offset] of [0,.16,.24].entries()) {
        noise({time:time+offset,duration:.047,pitch:2800,endPitch:990,peak:.15/(1+i)});
        tone({type:"sine",pitch:1000-100*i,endPitch:680,release:.051},time+offset,.063,.07/(1+i));
      }
    } else if(which==="footsteps") {
      for(let i=0;i<5;i++)noise({time:time+i*.205,duration:.16,peak:.082,pitch:207,endPitch:85,release:.11});
    }
  }
  window.GATES_EXPLORE_AUDIO = {
    unlock, letter, inner, turn, knock, cue, setEnabled, scene, route,
    get enabled() { return enabled; }
  };
})();

;
/* speaker-portraits.js */
// A saved actor can describe a person in the room, irrespective of who is
// speaking. Use the actual voice for dialogue, including older saved readings.
(() => {
  "use strict";
  const names=Object.freeze({
    narrator:"Narrator", "mrs-hale":"Mrs. Hale", gatekeeper:"Gatekeeper",
    margaret:"Margaret Hale", boucher:"John Boucher", thornton:"John Thornton",
    hale:"Mr. Hale", mother:"Mrs. Thornton", "mrs-thornton":"Mrs. Thornton", fanny:"Fanny Thornton",
    bessy:"Bessy Higgins", higgins:"Nicholas Higgins", crowd:"A voice in the crowd",
    worker:"A workers’ representative", outside:"A worker outside",
    dixon:"Dixon", donaldson:"Dr. Donaldson", evening:"Margaret Hale",
    urgent:"Margaret Hale", faint:"Margaret Hale"
  });
  const aliases=Object.freeze({
    "mrs-thornton":"mother", worker:"crowd", outside:"crowd"
  });
  const byName = new Map(Object.entries(names).map(([id,name])=>[name.toLowerCase(),id]));
  byName.set("margaret hale","margaret");
  const voiceFor=line=>{
    if(line.retrospective)return "inner";
    const key=String(line.speaker||"").trim().toLowerCase();
    if(key==="inner" || key==="question" || Object.hasOwn(names,key))return key;
    return byName.get(key) || "narrator";
  };
  function actorFor(line,sceneId="",role="") {
    let voice=voiceFor(line);
    if(voice==="inner") {
      if(!["thornton","boucher","margaret"].includes(role))return "none";
      voice=role;
    }
    if(voice==="narrator"||voice==="question")return "none";
    if(voice==="margaret"){
      if(["urgent","faint","evening"].includes(line.actor))return line.actor;
      if(["M01","M02","MD01"].includes(sceneId))return "evening";
      if(["M05","M08","M09","B04","J04","MD02","MD03","MD04","BD04","window","T02","T03","T04"].includes(sceneId))return "urgent";
    }
    return aliases[voice] || voice;
  }
  // These original illustrations include people or hands. Keep them for
  // inspection. Read the same lines over empty views of the corresponding place.
  const empty=Object.freeze({
    m00:"quiet-bedroom", dawn:"sickroom", wife:"quiet-home", jack:"quiet-home",
    "bread-gift":"coins", visit:"hearth", porter:"quiet-gate", gates:"quiet-gate",
    "open-window":"window-v6", "md-2":"quiet-gate", "md-3":"jt-views-2",
    steps:"quiet-yard", "jt-house-3":"quiet-yard", "jt-views-3":"quiet-yard",
    "master-steps":"quiet-yard", raised:"quiet-yard", shield:"quiet-yard",
    stone:"jt-views-2", aftermath:"quiet-yard", "yard-v6":"quiet-yard",
    wall:"quiet-gate", "wall-v6":"quiet-gate", street:"quiet-gate",
    alley:"twilight", lane:"garden", carriage:"quiet-gate", rail:"balustrade-v6"
  });
  const quietPlate=key=>Object.hasOwn(empty,key)?empty[key]:key;
  const source=actor=>"assets/cast/"+actor+".webp";
  // A stage painting can be reparented when a new shot starts. The small
  // likeness must have its own element, using the very same decoded resource.
  const badges=new WeakMap(), hands=new WeakMap();
  function avatar(container,actor){
    if(!container)return;
    const prev=badges.get(container);
    const present=actor&&actor!=="none"&&actor!=="narrator";
    if(present&&prev?.dataset.cast===actor&&prev.parentNode===container)return prev;
    prev?.remove();
    badges.delete(container);
    container.classList.toggle("has-gates-avatar",Boolean(present));
    if(!present)return;
    const img=document.createElement("img");
    img.className="gates-avatar";
    img.alt="";
    img.draggable=false;
    img.dataset.cast=actor;
    img.src=source(actor);
    container.append(img);
    badges.set(container,img);
    return img;
  }
  // Position inside the same coordinate system as the painted object. Use
  // a stationary hit box, even while the hand and the outer ring are moving.
  function hint(container,callback,label,x,y){
    if(!container)return;
    let button=hands.get(container);
    if(!callback){
      button?.remove();hands.delete(container);
      return;
    }
    if(!button||button.parentNode!==container){
      button=document.createElement("button");
      button.type="button";
      button.className="gates-hint";
      button.innerHTML=`<svg viewBox="0 0 40 44" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#ffebbf" stroke="#432f18" stroke-width="1.6" d="M15 37c-4-4-7-10-10-14-3-4 1-7 4-5l5 4V7a3.3 3.3 0 0 1 6.6 0v9a3.15 3.15 0 0 1 6.3 0v2a3.05 3.05 0 0 1 6.1.5v2.3c2-2.2 5-1.2 5 2.2 0 6.7-1.8 11.3-5.2 15l-.4 3H16z"/>
        <path stroke="#78502c" stroke-width="1.6" d="M20.6 15v6m6.3-4v5m6.1-2v4M16 37h16M7 6l2 1M11 1l1 2M25 2l-1 2"/>
      </svg>`;
      container.append(button);
      hands.set(container,button);
    }
    button.style.left=Number(x)+"%";
    button.style.top=Number(y)+"%";
    button.setAttribute("aria-label",label);
    button.title=label;
    button.onclick=event=>{
      event.preventDefault();event.stopPropagation();
      callback(event);
    };
    return button;
  }
  window.GATES_PORTRAITS=Object.freeze({names,voiceFor,actorFor,quietPlate,source,avatar,hint});
})();

;
/* explore.js */
(() => {
  "use strict";

  const data = window.GATES_MARGARET;
  const audio = window.GATES_EXPLORE_AUDIO;
  const directions = ["forward", "right", "back", "left"];
  const storageKey = "gates-explore-margaret-v2";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const portraits=window.GATES_PORTRAITS;
  const names={...portraits.names,narrator:"Narration",inner:"Margaret’s thoughts"};
  const interiors={
    M01:"garden",M02:"quiet-gate",M03:"sitting",M04:"hearth",M05:"dinner",
    M06:"quiet-gate",M07:"parlour",M08:"window-v6",M09:"quiet-yard"
  };
  let mapReading;
  const escape = (value) => String(value ?? "").replace(/[&<>"']/g,
    (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const scenes = data?.scenes ?? [];
  const byId = Object.fromEntries(scenes.map((scene) => [scene.id, scene]));
  const validSpeeds = [20, 33, 50];
  let stored = readStore();
  let current;

  function readStore() {
    let saved;
    try {
      saved = JSON.parse(window.localStorage.getItem(storageKey));
    } catch {
      // The route can still be played when the browser blocks storage.
    }
    const savedJourney = saved?.journey;
    const journey = savedJourney && byId[savedJourney.scene] && Array.isArray(savedJourney.exploredItems)
      ? savedJourney : null;
    if (journey?.pending) {
      journey.exploredItems = journey.exploredItems.filter((id) => id !== journey.pending);
      delete journey.pending;
    }
    return {
      journey,
      speed: validSpeeds.includes(saved?.speed) ? saved.speed : 33,
      sound: saved?.sound !== false,
      runs: Array.isArray(saved?.runs) ? saved.runs.filter((run) => Number.isFinite(run?.finishedAt)) : []
    };
  }

  function persist() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(stored));
    } catch {
      // In-memory progress remains available.
    }
  }

  function newJourney() {
    stored.journey = { scene: scenes[0].id, exploredItems: [], ready: false, updatedAt: Date.now() };
    persist();
  }

  function render() {
    return `
      <section class="explore-shell" aria-label="Margaret Hale, first-person story">
        <div class="explore-world"></div>
        <div class="explore-dark" aria-hidden="true"></div>
        <nav class="explore-controls" aria-label="Story navigation">
          <a class="explore-control" href="#perspectives">← Characters</a>
          <div class="explore-scene-name">
            <p>Margaret Hale</p>
            <h1 id="explore-title" tabindex="-1">Margaret Hale</h1>
          </div>
          <a class="story-map-link explore-control" href="#people/explore/margaret" aria-label="The People of Milton">People</a>
          <details class="explore-settings">
            <summary class="explore-control">Settings</summary>
            <div class="explore-settings-panel">
              <label>Text speed
                <select name="explore-speed">
                  <option value="20">Fast</option>
                  <option value="33">Normal</option>
                  <option value="50">Slow</option>
                </select>
              </label>
              <label><input type="checkbox" name="explore-sound"> Music and sound</label>
              <a href="#history">My history</a>
              <a data-explore-source target="_blank" rel="noopener" hidden>Read the chapter ↗</a>
            </div>
          </details>
        </nav>
        <button class="explore-arrow turn-arrow" data-direction="left" type="button" aria-label="Turn left">‹<span class="explore-unread" aria-hidden="true"></span></button>
        <button class="explore-arrow turn-arrow" data-direction="right" type="button" aria-label="Turn right">›<span class="explore-unread" aria-hidden="true"></span></button>
        <section class="explore-dialogue" aria-label="Dialogue">
          <div class="explore-dialogue-copy">
            <div class="explore-dialogue-meta">
              <span class="explore-speaker"></span><span class="explore-line-kind" hidden>Original words</span>
            </div>
            <p class="explore-dialogue-text" aria-hidden="true"></p>
            <p class="explore-live" aria-live="polite" aria-atomic="true"></p>
            <div class="explore-dialogue-actions">
              <span class="explore-instructions"></span>
              <button class="explore-control" type="button" data-explore-action="seek" hidden></button>
              <button class="explore-control" type="button" data-explore-action="skip" hidden>Show line</button>
              <button class="explore-control explore-primary" type="button" data-explore-action="next" hidden></button>
            </div>
          </div>
        </section>
      </section>`;
  }

  function destroy() {
    if (!current) return;
    if (!mapReading && stored.journey?.pending) {
      const pending = stored.journey.pending;
      stored.journey.exploredItems = stored.journey.exploredItems.filter((item) => item !== pending);
      delete stored.journey.pending;
      persist();
    }
    clearTimeout(current.timer);
    clearTimeout(current.holdTimer);
    current.events.abort();
    current = null;
  }

  const displayObjectId = (context, object) => `${context.scene.id}/${object.id}`;
  const activeDirection = (context) => directions[context.viewIndex];
  const routeArt = (view) => `assets/explore/${view.art}.webp`;

  function wasRead(context, object) {
    return stored.journey.exploredItems.includes(displayObjectId(context, object));
  }

  function stillNeeds(context, direction) {
    return context.scene.views[direction].hotspots.some((object) => object.isKeyObject && !wasRead(context, object));
  }

  function readyToLeave(context) {
    return stored.journey.ready && !directions.some((direction) => stillNeeds(context, direction));
  }

  function legalHotspot(context, object) {
    return !object.requireDirection || object.requireDirection === activeDirection(context);
  }

  function updateControls(context) {
    const { root } = context;
    const locked = context.mode !== "idle";
    root.toggleAttribute("data-turning", context.mode === "turning");
    root.toggleAttribute("data-typing", context.mode === "dialogue");
    if(context.mode!=="dialogue") {
      portraits.avatar(root.querySelector(".explore-dialogue-copy"),"none");
      root.querySelector(".explore-portrait")?.remove();
      root.querySelector(".explore-dialogue-text").textContent="";
      delete root.querySelector(".explore-dialogue-text").dataset.line;
      root.querySelector(".explore-speaker").textContent="";
      root.querySelector(".explore-line-kind").hidden=true;
      root.dataset.voice="";
      root.dataset.actor="none";
    }
    for (const arrow of root.querySelectorAll(".explore-arrow")) {
      arrow.disabled = locked;
      const delta = arrow.dataset.direction === "left" ? -1 : 1;
      const index = (context.viewIndex + delta + 4) % 4;
      const unread = stillNeeds(context, directions[index]);
      arrow.toggleAttribute("data-unread", unread);
      arrow.classList.toggle("has-unread", unread);
    }
    for (const element of root.querySelectorAll(".explore-hotspot")) {
      element.disabled = locked;
    }
    const next = root.querySelector("[data-explore-action='next']");
    next.hidden = locked || !readyToLeave(context);
    next.textContent = context.scene.nextLabel || "Continue";
    const skip = root.querySelector("[data-explore-action='skip']");
    skip.hidden = context.mode !== "dialogue";
    const finalLine=context.lineIndex+1===context.lines?.length;
    skip.textContent = context.waiting ? (finalLine?"Look around":"Next line") : "Show line";
    const seek=root.querySelector("[data-explore-action='seek']");
    const view=root.querySelector(".explore-view");
    portraits.hint(view,null);
    seek.hidden=true;
    const cue=root.querySelector(".explore-instructions");
    cue.textContent=locked && !context.waiting && context.mode==="dialogue"?"Tap to finish the line":"";
    if(locked || !next.hidden)return;
    // Keep the labelled shortcut available when a small picture or the
    // dialogue panel makes the illustrated target hard to tap.
    for(const delta of [0,1,-1,2]){
      const direction=directions[(context.viewIndex+delta+4)%4];
      const object=context.scene.views[direction].hotspots.find(h=>h.isKeyObject&&!wasRead(context,h));
      if(context.awaitingView?direction!==context.lines[context.lineIndex]?.requireDirection:!object)continue;
      seek.hidden=false;
      seek.dataset.delta=String(delta);
      seek.dataset.target=object?.id || "";
      if(delta){
        seek.textContent=delta===2?"Turn around":delta>0?"Look right":"Look left";
        cue.textContent=object?.label || "";
      }else if(object){
        const [x,y,w,h]=object.rect;
        seek.textContent=object.label;
        portraits.hint(view,()=>{audio?.unlock();inspect(context,object.id)},object.label,
          Math.max(7,Math.min(93,(x+w/2)*100)),Math.max(12,Math.min(88,(y+h/2)*100)));
      }
      break;
    }
  }

  function placeView(context) {
    const direction = activeDirection(context);
    const view = context.scene.views[direction];
    const image = routeArt(view);
    const hot = view.hotspots.filter((object) => legalHotspot(context, object)).map((object) => {
      const [x, y, width, height] = object.rect.map((value) => `${value * 100}%`);
      return `<button type="button" class="explore-hotspot hotspot" aria-label="${escape(object.label)}"
        data-object="${escape(object.id)}"
        style="--hotspot-x:${x};--hotspot-y:${y};--hotspot-w:${width};--hotspot-h:${height}"></button>`;
    }).join("");
    context.root.querySelector(".explore-world").innerHTML = `
      <div class="explore-backdrop" style="--view-image:url('${image}')" aria-hidden="true"></div>
      <div class="explore-view" data-view="${direction}">
        <img class="explore-photo" src="${image}" alt="${escape(view.alt)}" draggable="false" fetchpriority="high">
        ${hot}
      </div>`;
    context.root.dataset.viewHeight = context.scene.viewHeight;
    updateControls(context);
  }

  function preload(scene) {
    for (const direction of directions) {
      window.GATES_OBJECTS.picture(routeArt(scene.views[direction]),"low");
    }
  }

  function startTurn(context, delta, resumeDialogue = false) {
    if (context !== current || context.mode === "turning" || (context.mode === "dialogue" && !resumeDialogue)) return;
    const focusedArrow = document.activeElement?.classList.contains("explore-arrow") ? document.activeElement : null;
    context.mode = "turning";
    updateControls(context);
    const next=(context.viewIndex + delta + 4)%4;
    const image=window.GATES_OBJECTS.picture(routeArt(context.scene.views[directions[next]]));
    const finish = () => {
      if (context !== current) return;
      audio?.turn();
      context.viewIndex=next;
      const willSpeak = resumeDialogue || (context.awaitingView &&
        context.lines[context.lineIndex]?.requireDirection === activeDirection(context));
      context.mode = willSpeak ? "dialogue" : "idle";
      placeView(context);
      if (willSpeak) return startLine(context);
      if (!reduceMotion.matches)context.root.querySelector(".explore-view").animate(
        [{opacity:.8,translate:(8*Math.sign(delta))+"px 0"},{opacity:1,translate:"0 0"}],
        {duration:180,easing:"ease-out"});
      if (focusedArrow) focusedArrow.focus({ preventScroll: true });
    };
    if(image.decoded)finish();
    else image.ready.then(finish);
  }

  function punctuationDelay(character) {
    if (character === "\n") return 0;
    if (/[,，、]/u.test(character)) return 60;
    if (/[.!?。！？]/u.test(character)) return 160;
    if (/[—…]/u.test(character)) return 220;
    return stored.speed;
  }

  function finishConversation(context) {
    const object = context.object;
    if (object && stored.journey.pending === displayObjectId(context, object)) {
      delete stored.journey.pending;
    }
    if (object?.isKeyObject && !directions.some((direction) => stillNeeds(context, direction))) {
      stored.journey.ready = true;
    }
    stored.journey.updatedAt = Date.now();
    persist();
    context.mode = "idle";
    context.waiting = false;
    context.object = null;
    updateControls(context);
  }

  function playLine(context) {
    const dialogue = context.root.querySelector(".explore-dialogue-text span");
    if (context.at >= context.glyphs.length) {
      completeLine(context);
      return;
    }
    const glyph = context.glyphs[context.at++];
    dialogue.textContent += glyph;
    const line = context.lines[context.lineIndex];
    audio?.letter(line.speaker, glyph, line.delivery);
    context.timer = setTimeout(() => playLine(context), punctuationDelay(glyph));
  }

  function autoTurnDirection(context, line) {
    if (context.autoTurns >= 2 || !line?.autoTurn) return 0;
    const go = line.autoTurn;
    if (go === "right") return 1;
    if (go === "left") return -1;
    return 0;
  }

  function nextLine(context) {
    clearTimeout(context.timer);
    const delta = autoTurnDirection(context, context.lines[context.lineIndex]);
    context.lineIndex++;
    context.waiting = false;
    if (delta) {
      context.autoTurns++;
      startTurn(context, delta, true);
    } else startLine(context);
  }

  function completeLine(context) {
    clearTimeout(context.timer);
    const line = context.lines[context.lineIndex];
    context.root.querySelector(".explore-dialogue-text span").textContent = line.text;
    context.root.querySelector(".explore-live").textContent = `${names[line.speaker] ?? line.speaker}: ${line.text}`;
    context.waiting = true;
    updateControls(context);
  }

  function startLine(context) {
    const line = context.lines[context.lineIndex];
    if (!line) {
      finishConversation(context);
      return;
    }
    if (line.requireDirection && line.requireDirection !== activeDirection(context)) {
      context.mode = "idle";
      context.awaitingView = true;
      updateControls(context);
      return;
    }
    context.awaitingView = false;
    context.mode = "dialogue";
    context.glyphs = Array.from(line.text);
    context.at = 0;
    context.waiting = false;
    const name = names[line.speaker] ?? line.speaker;
    context.root.querySelector(".explore-speaker").textContent = name;
    context.root.querySelector(".explore-line-kind").hidden = !line.quote;
    context.root.querySelector(".explore-dialogue").scrollTop=0;
    const text=context.root.querySelector(".explore-dialogue-text");
    text.replaceChildren(document.createElement("span"));
    text.dataset.line=line.text;
    const actor=portraits.actorFor(line,context.scene.id,"margaret");
    const delivery=context.root.querySelector(".explore-dialogue-copy");
    if(context.root.dataset.actor!==actor){
      context.root.querySelector(".explore-portrait")?.remove();
      portraits.avatar(delivery,"none");
    }
    context.root.dataset.voice=line.speaker;
    context.root.dataset.actor=actor;
    updateControls(context);
    const picture=actor==="none"?null:window.GATES_OBJECTS.picture(portraits.source(actor));
    const reveal=img=>{
      if (current!==context || context.lines[context.lineIndex]!==line || context.mode!=="dialogue") return;
      context.loading=false;
      if(img){
        img.className="explore-portrait";
        img.alt=name;
        if(img.parentNode!==context.root)context.root.append(img);
        portraits.avatar(delivery,actor);
      }
      const following=context.lines[context.lineIndex+1];
      if(following){
        const who=portraits.actorFor(following,context.scene.id,"margaret");
        if(who!=="none")window.GATES_OBJECTS.picture(portraits.source(who),"low");
      }
      if(reduceMotion.matches)completeLine(context);
      else playLine(context);
    };
    if(picture && !picture.decoded){context.loading=true;picture.ready.then(reveal)}
    else reveal(picture?.img);
  }

  function speak(context, lines, object = null) {
    clearTimeout(context.timer);
    context.object = object;
    context.lines = lines;
    context.lineIndex = 0;
    context.awaitingView = false;
    startLine(context);
  }

  function inspect(context, id) {
    if (context.mode !== "idle" || context.awaitingView) return;
    const here = context.scene.views[activeDirection(context)];
    const item = here.hotspots.find((hotspot) => hotspot.id === id && legalHotspot(context, hotspot));
    if (!item) return;
    if (wasRead(context, item)) {
      speak(context, item.repeatClickText, item);
      return;
    }
    const itemId = displayObjectId(context, item);
    stored.journey.exploredItems.push(itemId);
    stored.journey.pending = itemId;
    stored.journey.updatedAt = Date.now();
    persist();
    speak(context, item.firstClickText, item);
  }

  function showScene(context) {
    context.scene = byId[stored.journey.scene];
    context.root.style.setProperty("--reading-view",'url("assets/novel/'+interiors[context.scene.id]+'.webp")');
    context.viewIndex = 0;
    context.mode = "idle";
    context.autoTurns = 0;
    context.awaitingView = false;
    const title = context.root.querySelector("h1");
    title.textContent = context.scene.title;
    const source = context.root.querySelector("[data-explore-source]");
    source.textContent = [context.scene.chapter, context.scene.pages].filter(Boolean).join(" · ") + " ↗";
    source.href = context.scene.source;
    source.hidden = !context.scene.source;
    preload(context.scene);
    window.GATES_OBJECTS.picture("assets/novel/"+interiors[context.scene.id]+".webp");
    const reading=mapReading;
    mapReading=null;
    if(reading?.scene===context.scene.id) {
      context.viewIndex=reading.viewIndex;
      placeView(context);
      if(reading.active){
        Object.assign(context,{object:reading.object,lines:reading.lines,lineIndex:reading.lineIndex});
        startLine(context);
      }
      return;
    }
    placeView(context);
    speak(context, context.scene.intro ?? []);
  }

  function finishRoute(context) {
    stored.runs.push({ finishedAt: Date.now(), explored: stored.journey.exploredItems.length });
    stored.journey = null;
    persist();
    context.root.dataset.transition = "dark";
    location.hash = "#explore/margaret/ending";
  }

  function nextScene(context) {
    if (context.mode !== "idle" || !readyToLeave(context)) return;
    const index = scenes.indexOf(context.scene);
    if (index === scenes.length - 1) {
      finishRoute(context);
      return;
    }
    stored.journey.scene = scenes[index + 1].id;
    stored.journey.ready = false;
    stored.journey.updatedAt = Date.now();
    persist();
    showScene(context);
    context.root.querySelector("h1").focus({ preventScroll: true });
  }

  function skipDialogue(context) {
    if (context.mode !== "dialogue" || context.loading) return;
    if (context.waiting) nextLine(context);
    else completeLine(context);
  }

  function activate(context, event) {
    if (context.mode === "turning") {
      event.preventDefault();
      return;
    }
    audio?.unlock();
    const control = event.target.closest("button");
    if (event.target.closest("a,select,input,summary,label")) return;
    if (context.mode === "dialogue") {
      event.preventDefault();
      skipDialogue(context);
      return;
    }
    if (control?.dataset.direction) {
      startTurn(context, control.dataset.direction === "left" ? -1 : 1);
      return;
    }
    if (control?.dataset.object) {
      if (!context.longPress) inspect(context, control.dataset.object);
      context.longPress = false;
      return;
    }
    if (control?.dataset.exploreAction === "seek") {
      const delta=Number(control.dataset.delta);
      if(delta)startTurn(context,delta);
      else inspect(context,control.dataset.target);
      return;
    }
    if (control?.dataset.exploreAction === "next") {
      nextScene(context);
      return;
    }
    if (context.wasTouch && !control && event.target.closest(".explore-world")) {
      if (event.clientX <= 44) startTurn(context, -1);
      else if (event.clientX >= window.innerWidth - 44) startTurn(context, 1);
    }
  }

  function bind(context) {
    const { root } = context;
    const options = { signal: context.events.signal };
    root.addEventListener("click", (event) => activate(context, event), options);
    root.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", " ", "Enter"].includes(event.key)) return;
      const arrowKey = event.key === "ArrowLeft" || event.key === "ArrowRight";
      if (event.target.closest(arrowKey ? "select,input" : "select,input,summary,a,button")) return;
      event.preventDefault();
      audio?.unlock();
      if (arrowKey) {
        startTurn(context, event.key === "ArrowLeft" ? -1 : 1);
      } else if (context.mode === "dialogue") skipDialogue(context);
    }, options);
    root.addEventListener("change", (event) => {
      if (event.target.name === "explore-speed" && validSpeeds.includes(Number(event.target.value))) {
        stored.speed = Number(event.target.value);
      } else if (event.target.name === "explore-sound") {
        stored.sound = event.target.checked;
        audio?.setEnabled(stored.sound);
        if (stored.sound) audio?.unlock();
      }
      persist();
    }, options);
    root.addEventListener("pointerdown", (event) => {
      context.wasTouch = event.pointerType === "touch";
      context.longPress = false;
      const hotspot = event.target.closest(".explore-hotspot");
      if (!context.wasTouch || !hotspot || context.mode !== "idle") return;
      context.holdTimer = setTimeout(() => {
        context.longPress = true;
        hotspot.classList.add("is-peek");
      }, 360);
    }, options);
    for (const type of ["pointerup", "pointercancel"]) {
      root.addEventListener(type, () => {
        clearTimeout(context.holdTimer);
        root.querySelectorAll(".is-peek").forEach((item) => item.classList.remove("is-peek"));
      }, options);
    }
    root.addEventListener("contextmenu", (event) => {
      if (context.wasTouch && event.target.closest(".explore-hotspot")) event.preventDefault();
    }, options);
  }

  function mount(container) {
    if (!scenes.length) return;
    if (!stored.journey) newJourney();
    const root = container.querySelector(".explore-shell");
    const context = { root, events: new AbortController(), mode: "idle", viewIndex: 0 };
    current = context;
    root.querySelector("[name='explore-speed']").value = stored.speed;
    stored.sound = audio?.enabled ?? stored.sound;
    root.querySelector("[name='explore-sound']").checked = stored.sound;
    audio?.setEnabled(stored.sound);
    root.querySelector(".story-map-link").addEventListener("click",()=>{
      mapReading={scene:context.scene.id,viewIndex:context.viewIndex,active:context.mode==="dialogue",
        object:context.object,lines:context.lines,lineIndex:context.lineIndex};
    },{signal:context.events.signal});
    bind(context);
    showScene(context);
  }

  function historyLinks() {
    if (!stored.journey && !stored.runs.length) return "";
    const latest = stored.runs.at(-1);
    const scene = byId[stored.journey?.scene];
    return `
      <section class="history-section">
        <h2>Margaret’s first-person story</h2>
        <div class="history-list">
          ${scene ? `<article class="history-row"><div><h3>${escape(scene.title)}</h3><p>Continue your exploration</p></div>
            <a class="button secondary" href="#explore/margaret">Resume →</a></article>` : ""}
          ${latest ? `<article class="history-row"><div><h3>The gates are breaking</h3><p>${stored.runs.length} ${stored.runs.length === 1 ? "reading" : "readings"} completed</p></div>
            <a class="button secondary" href="#explore/margaret/ending">Open ending →</a></article>` : ""}
        </div>
      </section>`;
  }

  function ending() {
    const last = scenes.at(-1);
    const version = stored.runs.at(-1);
    if (!version || !last) return `<section class="layout guide"><h1 tabindex="-1">Margaret Hale</h1>
      <a href="#explore/margaret" class="button primary">Start the first-person story →</a></section>`;
    const totalDetails = scenes.reduce((sum, scene) => sum + directions.reduce(
      (count, direction) => count + scene.views[direction].hotspots.length, 0), 0);
    return `
      <section class="explore-shell explore-ending" aria-labelledby="explore-ending-title">
        <div class="explore-world">
          <div class="explore-backdrop" style="--view-image:url('assets/novel/quiet-yard.webp')" aria-hidden="true"></div>
          <div class="explore-view"><img class="explore-photo" src="assets/novel/quiet-yard.webp" alt=""></div>
        </div>
        <nav class="explore-controls" aria-label="Ending navigation">
          <a class="explore-control" href="#perspectives">← Characters</a>
          <a class="story-map-link explore-control" href="#people/explore/margaret/ending" aria-label="The People of Milton">People</a>
          <a class="explore-control" href="#history">My history</a>
        </nav>
        <div class="explore-dialogue">
          <div class="explore-dialogue-copy">
            <p class="explore-speaker">Narration</p>
            <h1 id="explore-ending-title" tabindex="-1">THE GATES ARE BREAKING.<br>WHOSE SIDE ARE YOU ON?</h1>
            <p class="explore-dialogue-text">A pebble grazes Margaret as she shields Thornton. The crowd draws back before the soldiers arrive. When she faints, Thornton catches her and carries her to the dining room.</p>
            <p class="explore-instructions">You examined ${escape(version.explored)} of ${totalDetails} details.</p>
            <div class="explore-dialogue-actions">
              <a class="explore-control explore-primary" href="#perspectives">Choose a perspective →</a>
              <a class="explore-control" href="#explore/margaret">${stored.journey ? "Resume Margaret" : "Read again"}</a>
              <a class="explore-control" href="${escape(last.source)}" target="_blank" rel="noopener">Read ${escape(last.chapter)} ↗</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  window.GATES_EXPLORE = { render, mount, destroy, historyLinks, ending, available: scenes.length > 0 };
})();

;
/* reading-lines.js */
// Captions for the original choice routes. Each entry is one advance of the dialogue box.
// Page references below are to the supplied Oxford edition. The two optional departures
// from the novel come from the character briefs, as do the questions in the role files.
window.GATES_READING_LINES = {
  margaret: {
    // IV, pp. 35–39
    helstone: [
      { speaker: "inner", text: "I know every path in Helstone. The roses, the woods, the sound of the stream. How could we leave this place?" },
      { speaker: "hale", text: "Next Sunday I preach my farewell sermon." },
      { speaker: "narrator", text: "Your father is giving up his post as the village minister. His conscience will no longer let him stay." },
      { speaker: "inner", text: "He has already written to the bishop. We must leave Helstone for Milton, a mill town in the North. Mother doesn’t even know." }
    ],
    // Margaret's optional garden path. See also V, p. 44.
    garden: [
      { speaker: "narrator", text: "Outside, a bee disappears into a bell-shaped flower. Beyond the roses you can hear the stream." },
      { speaker: "inner", text: "I know every turn of this path. How little time we have left here." }
    ],
    // VII, p. 59
    milton: [
      { speaker: "inner", text: "I thought that cloud meant rain. Now I can see the chimneys." },
      { speaker: "narrator", text: "Your carriage stops again to let a wagon pass. Bags of raw cotton go by, then bales of cloth. Black smoke hangs over the brick houses." }
    ],
    // IV, p. 39. The original choice route revisits this conversation after the journey.
    classics: [
      { speaker: "narrator", text: "You remember what Father told you about his new work in Milton. One of his pupils will be John Thornton, a cotton mill owner." },
      { speaker: "inner", text: "A man who runs a factory wants lessons in Greek and Latin?" }
    ],
    // XII, p. 98
    invitation: [
      { speaker: "mrs-thornton", text: "Do you know anything of Milton, Miss Hale? Have you seen any of our factories?" },
      { speaker: "narrator", text: "Mrs. Thornton offers to show you where the cotton is spun at her son’s mill." },
      { speaker: "inner", text: "I’ve never enjoyed visiting factories. Mother still remembers the silk dress she ruined on one such visit." }
    ],
    // Optional route in Margaret提示词.docx
    "mill-tour": [
      { speaker: "narrator", text: "Inside the spinning room, the noise of the machines is all you notice at first." },
      { speaker: "inner", text: "Then I see the people tending them. How many families depend on the work in this room?" }
    ],
    // X, pp. 84–85. The character brief places this conversation at the mill.
    meeting: [
      { speaker: "narrator", text: "You cross the mill yard with Father. At the house, Mr. Thornton tells you how young he was when he had to leave school." },
      { speaker: "thornton", text: "Week by week our income came to fifteen shillings, out of which three people had to be kept." },
      { speaker: "inner", text: "He worked in a cloth shop. His mother saved three shillings every week. He thinks other workers could do the same." }
    ],
    // VIII, pp. 72–73
    "meeting-bessy": [
      { speaker: "narrator", text: "A girl is looking at the wildflowers in your hand. You offer them to her, and her pale blue eyes light up." },
      { speaker: "narrator", text: "Her father, Nicholas Higgins, thanks you. You slow down to walk beside them. Bessy is ill, and even this short walk is hard for her." }
    ],
    // XVII, p. 132
    higgins: [
      { speaker: "narrator", text: "At the Higgins home, Nicholas offers you his chair by the fire. The workers have stopped work to demand higher wages." },
      { speaker: "bessy", text: "This is th’ third strike I’ve seen." },
      { speaker: "higgins", text: "Well, third time pays for all." },
      { speaker: "inner", text: "Nicholas is sure the owners will give in. Bessy sounds tired already." }
    ],
    // XIX, pp. 153–156
    "boucher-visit": [
      { speaker: "narrator", text: "On your next visit, a man grips the mantelpiece with both hands. It’s John Boucher, a neighbour. He has earned nothing since the strike began." },
      { speaker: "boucher", text: "It’s no use, Higgins." },
      { speaker: "narrator", text: "His wife is ill and his children are hungry. Nicholas asks him to hold out for one more week as he searches the teapot for money." }
    ],
    // XVIII, pp. 145–146, and XX, pp. 162–165. The owners do not discuss the strike at the table.
    dinner: [
      { speaker: "narrator", text: "At the Thorntons’ dinner, the mill owners talk eagerly about cotton. No one mentions the strike." },
      { speaker: "narrator", text: "After dinner the men gather round Thornton. He plans to bring in workers from Ireland if the strike continues." },
      { speaker: "thornton", text: "I take the risk. You need not join in it unless you choose." },
      { speaker: "inner", text: "He sounds so calm. I can still hear Boucher’s voice." }
    ],
    // XXI, pp. 171–172
    errand: [
      { speaker: "margaret", text: "What can we do to spare mamma such another night?" },
      { speaker: "narrator", text: "The doctor thinks a water-bed might help her rest. You set out in the August heat to borrow one from Mrs. Thornton." },
      { speaker: "inner", text: "Everyone has stopped walking. Even the people at their windows are looking towards Marlborough Street." }
    ],
    // XXII, pp. 173–177
    window: [
      { speaker: "narrator", text: "From the drawing-room window you hear wood creak, then iron give way. The gates fall. The workers pour into the yard below." },
      { speaker: "inner", text: "There’s Boucher, pushing to the front. The workers from Ireland are still inside the mill. Thornton is waiting for the soldiers." },
      { speaker: "margaret", text: "Speak to your workmen as if they were human beings. Speak to them kindly." },
      { speaker: "thornton", text: "I will go." }
    ]
  },
  boucher: {
    // boucher.wps and XIX, pp. 154–156
    home: [
      { speaker: "inner", text: "Every morning Jack used to feel about my rough face for a smooth place to kiss. Now he’s too weak to cry." },
      { speaker: "narrator", text: "Since you joined the strike, no wages have come in. Your wife is too ill to get up. You’ve pawned everything you can, and the food is almost gone." }
    ],
    neighbors: [
      { speaker: "narrator", text: "You stay on strike. Your neighbour Nicholas Higgins brings help, but he is worried that some of the workers may go back." },
      { speaker: "narrator", text: "He says the owners can ignore your demands if enough people agree to work for the old pay." }
    ],
    // Optional return to work in boucher.wps
    work: [
      { speaker: "narrator", text: "You go back to the mill for the old wages. The money barely feeds your family." },
      { speaker: "narrator", text: "Nicholas Higgins calls you a “knobstick”. It’s his word for someone who works during a strike. He says you have betrayed the others." }
    ],
    // XIX, pp. 154–155
    higgins: [
      { speaker: "narrator", text: "You tell Nicholas Higgins about Jack. His eyes fill with tears. He reaches into the teapot for money to buy milk and bread." },
      { speaker: "higgins", text: "Only, dunnot lose heart, man!" },
      { speaker: "inner", text: "He says another week will bring the owners round. How am I to feed the children until then?" }
    ],
    // boucher.wps and XXII, pp. 173, 177
    news: [
      { speaker: "narrator", text: "Word reaches the street. John Thornton has brought in workers from Ireland to take the strikers’ places." },
      { speaker: "narrator", text: "The men you used to work with are heading for Marlborough Mills. They want you to join them." }
    ],
    // XXII, pp. 176–179
    yard: [
      { speaker: "narrator", text: "The gates have fallen. Across the yard, Thornton stands on the steps of his house, arms folded. The crowd presses forward." },
      { speaker: "narrator", text: "The door flies open. Margaret Hale runs between Thornton and the crowd. She holds out her arms, fighting for breath." },
      { speaker: "margaret", text: "Oh, do not use violence!" }
    ]
  }
};

// The shared encounter viewed from Margaret’s side of the door. XXII, pp. 177–180.
window.GATES_READING_ENDINGS = {
  margaret: [
    { speaker: "narrator", text: "You bar the door behind Thornton. Back at the window, you see boys in the crowd bending down to take off their heavy wooden clogs." },
    { speaker: "inner", text: "I sent him down there." },
    { speaker: "narrator", text: "You run downstairs, lift the iron bar and rush out onto the steps. You stand between Thornton and the crowd." },
    { speaker: "thornton", text: "Go away. This is no place for you." },
    { speaker: "margaret", text: "It is! You did not see what I saw." },
    { speaker: "narrator", text: "A wooden clog flies past. It misses. You hide your face against Thornton’s arm, then turn back to the crowd." },
    { speaker: "margaret", text: "For God’s sake! do not damage your cause by this violence. You do not know what you are doing." },
    { speaker: "narrator", text: "A pebble grazes your forehead and cheek. A flash of light blinds you. Thornton catches you as you fall against his shoulder." },
    { speaker: "narrator", text: "He rests your head against the doorframe and walks down into the crowd. One by one, the workers draw back. Even Boucher turns away." },
    { speaker: "margaret", text: "Oh, I am so thankful they are gone!" }
  ]
};

;
/* observation-lines.js */
// Optional observations from the supplied John Thornton v1.0 script.
// Each thought belongs to Thornton. The first and subsequent readings are separate.
window.GATES_OBSERVATIONS = {
  T01: [
    {
      id: "t01_bills", direction: "forward", label: "Bills due", key: true,
      text: "Three bills. The first falls due in fourteen days. I know that without looking at the ledger.",
      repeat: "The bills lie on the ledger. I’ve handled them so often the edges have frayed."
    },
    {
      id: "t01_ledger", direction: "forward", label: "Open ledger",
      text: "One day with the machines idle costs a quarter of three months’ net profit. I did the sums twice. The same figure both times.",
      repeat: "The ledger lies open at the same page. The ink is dry."
    },
    {
      id: "t01_window", direction: "left", label: "Study window",
      text: "Roof after roof. The people out there are awake tonight. They’ll be awake tomorrow night too.",
      repeat: "In the lamplight, the soot on the glass looks like frost."
    },
    {
      id: "t01_mother_door", direction: "back", label: "Mother at the door", key: true,
      text: "She stands in the doorway. She never comes in here unless there’s an account to settle.",
      repeat: "Mother is still there, one hand on the doorframe."
    },
    {
      id: "t01_seating_card", direction: "right", label: "Dinner place card",
      text: "Someone else’s crest pressed into linen paper. Tonight I sat at one end of that long table, and she sat at the other.",
      repeat: "The card lies on the shelf, one corner slightly bent."
    },
    {
      id: "t01_ledger_shelf", direction: "right", label: "Ledgers and orders",
      text: "The orders are tied with a leather cord. That knot dates from last year. I thought I was on firm ground then.",
      repeat: "Dust has settled on the bundle of papers against the wall."
    }
  ],
  T02: [
    {
      id: "t02_margaret_standing", direction: "left", label: "Margaret at the window", key: true,
      text: "She stands at the window nearest the mill. She’s seen everything that’s happened to this room.",
      repeat: "She’s pale, but she hasn’t taken a single step back."
    },
    {
      id: "t02_mirror", direction: "left", label: "Tall mirror",
      text: "I can see the whole room in the glass. The overturned chair, my sister crying, Mother standing there. And her.",
      repeat: "Nothing in the mirror has changed."
    },
    {
      id: "t02_mrs_thornton", direction: "left", label: "Mother by the sofa",
      text: "Mother stands by the sofa, watching the door. She’s counting the minutes. I see no fear in her.",
      repeat: "Mother hasn’t moved or taken her eyes off the door."
    },
    {
      id: "t02_fanny", direction: "left", label: "Fanny on the sofa",
      text: "She’s crying so loudly. I hear something besides grief in those sobs.",
      repeat: "Fanny is still bent over the sofa, her shoulders shaking."
    },
    {
      id: "t02_front_door", direction: "forward", label: "Front door",
      text: "The bar is giving way. With each blow, the doorframe shifts a little further in.",
      repeat: "Another blow against the door."
    },
    {
      id: "t02_blinds", direction: "right", label: "Yard through the blinds",
      text: "I can see the gates through the slats. They’re shaking so hard they look ready to fall.",
      repeat: "The slats are still trembling."
    }
  ],
  T03: [
    {
      id: "t03_crowd_front", direction: "forward", label: "Crowd below the steps", key: true,
      text: "I know those faces in front. More than ten years now. Some worked in my mill. Some I dismissed.",
      repeat: "They’re still at the foot of the steps, shouting and pushing forward."
    },
    {
      id: "t03_wooden_clogs", direction: "forward", label: "Men at the back",
      text: "Men at the back bend down. Their laces are loose. They’re taking off their wooden clogs.",
      repeat: "Those hands still grip the clogs."
    },
    {
      id: "t03_behind_door", direction: "back", label: "Door behind me",
      text: "The door is barred from the inside. She’s in there.",
      repeat: "There’s still a thin line of light at the door."
    },
    {
      id: "t03_margaret_out", direction: "back", label: "Margaret at the door", key: true,
      text: "The door opens. She steps out and stands between me and the crowd.",
      repeat: "She stands there, gasping for breath, both hands held out to them."
    },
    {
      id: "t03_railing", direction: "right", label: "Stone railing",
      text: "I rest my hand on the railing. The stone is hot.",
      repeat: "The torchlight turns the stone orange."
    }
  ],
  T04: [
    {
      id: "t04_bent_gate", direction: "forward", label: "Crooked iron gate",
      text: "The hinge has snapped. I catch myself working out what it will cost to mend the gate.",
      repeat: "The gate hangs crooked and creaks in the wind."
    },
    {
      id: "t04_stones", direction: "forward", label: "Stone and clog",
      text: "A stone, a wooden clog, a hat trampled flat. They linger longer than the men.",
      repeat: "No one has come back to pick them up."
    },
    {
      id: "t04_margaret_doorstep", direction: "back", label: "Margaret on the step", key: true,
      text: "She leans against the doorframe. Blood has reached her chin. She’s barely conscious.",
      repeat: "She’s still leaning there, her eyes half open."
    },
    {
      id: "t04_mother_on_stairs", direction: "left", label: "Mother on the stairs", key: true,
      text: "Mother stands on the stairs. She hasn’t come down. She’s been there all along.",
      repeat: "Mother is still on the stairs, one hand on the rail."
    },
    {
      id: "t04_alley", direction: "right", label: "Alley entrance",
      text: "The last man slips out that way. He never looks back.",
      repeat: "The alley entrance is empty."
    }
  ]
};

;
/* vn-observe.js */
// First-person views. Scripted stops resume dialogue, never choose a story answer.
(() => {
  "use strict";
  const compass = ["forward", "right", "back", "left"];
  const viewNames = ["Front", "Right", "Behind", "Left"];
  const plates = {
    T01: ["bills", "shelf", "doorway", "rooftops"],
    T02: ["stairs", "blinds", "lock", "sofa"],
    T03: ["steps", "rail", "barred", "wall"],
    T04: ["yard", "alley", "entrance", "stairs"]
  };
  // Actor centre and height, then hotspot bounds, all in percentages of the original artwork.
  const actors = {
    doorway: [["mother", 75, 87]],
    sofa: [["fanny", 28, 69], ["mother", 51, 92], ["margaret", 78, 83]],
    barred: [["urgent", 78, 89]],
    entrance: [["faint", 36, 81]],
    stairs: [["mother", 58, 85]]
  };
  const bounds = {
    t01_bills: [59, 47, 37, 29],
    t01_ledger: [1, 42, 55, 37],
    t01_window: [28, 5, 65, 74],
    t01_mother_door: [62, 15, 25, 62],
    t01_seating_card: [71, 53, 26, 24],
    t01_ledger_shelf: [11, 14, 58, 62],
    t02_margaret_standing: [66, 19, 25, 55],
    t02_mirror: [5, 10, 12, 60],
    t02_mrs_thornton: [39, 10, 25, 64],
    t02_fanny: [18, 33, 20, 41],
    t02_front_door: [12, 14, 25, 63],
    t02_blinds: [43, 13, 52, 61],
    t03_crowd_front: [51, 46, 43, 30],
    t03_wooden_clogs: [30, 44, 20, 17],
    t03_behind_door: [38, 18, 25, 58],
    t03_margaret_out: [65, 14, 26, 62],
    t03_railing: [23, 53, 62, 25],
    t04_bent_gate: [19, 9, 15, 58],
    t04_stones: [26, 77, 34, 16],
    t04_margaret_doorstep: [24, 22, 24, 52],
    t04_mother_on_stairs: [45, 17, 25, 58],
    t04_alley: [31, 34, 31, 43]
  };
  const asset = key => `assets/novel/${key}.webp`;
  const memory = new Map();

  // Each visit has separate observations, so a reader cannot see the riot before it begins.
  function encounter(scene, target, trigger) {
    const study = target === "mother", letter = scene === "JD03", late = trigger === 3;
    const detail = (id,direction,label,text,repeat)=>({id,direction,label,text,repeat});
    const main = {id:study?"t01_mother_door":"t02_blinds",direction:"forward",key:true,
      label:study?"Talk to Mrs. Thornton":late?"Look out again":"Look out of the window"};
    if(study) return {
      views:["doorway","rooftops","bills","shelf"],
      items:[main,
        detail("t01_window","right","The street",letter?"It’s eleven. Why are there still so many people in the street?":"I hear footsteps in the lane. More than one person, walking slowly.","I can still hear people outside."),
        detail("t01_bills","back",letter?"The letter":"The bill",letter?"I’ve asked for the cavalry to reach Marlborough Street before two tomorrow.":"Fourteen days before this bill falls due.","I know the date by heart."),
        detail("t01_ledger","back","The ledger","One idle day costs me a quarter of three months’ profit.","Another day, another loss."),
        detail("t01_ledger_shelf","left","Accounts","The strike has lasted six weeks. How much longer can we hold out?","Six weeks already.")]
    };
    return {
      views:["blinds","lock","sofa","stairs"],
      items:[main,
        detail("t02_front_door","right","The door",late?"The mill gates have fallen. The crowd is right outside the house.":"The shouts draw nearer. I can hear my own name.","I can hear them outside."),
        detail("t02_mirror","back","The room",late?"Mother has taken Fanny upstairs. Miss Hale is still here.":"I can hear the shouting even in here.",late?"Miss Hale stayed.":"The voices are louder."),
        detail("staircase","left","The stairs",late?"Mother and Fanny are upstairs now.":"The sound of footsteps comes up from the street.",late?"They’re upstairs.":"Footsteps, closer now.")]
    };
  }

  function open(host, draft, { onClose, audio, speed = 33, target, trigger }) {
    const scripted = target && encounter(draft.scene,target,trigger);
    // Do not let an old study observation replace the current Thornton story.
    const saveKey = scripted ? "ns_save_thornton:deluxe" : draft.version==="v3" ? "ns_save_thornton:v3" : "ns_save_thornton:study";
    const scene = scripted ? draft.scene+"-"+trigger : draft.scene;
    const items = scripted?.items || window.GATES_OBSERVATIONS?.[scene];
    const views = scripted?.views || plates[scene];
    if (!items || !views) {
      onClose();
      return () => {};
    }
    const events = new AbortController();
    const { signal } = events;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const portraits=window.GATES_PORTRAITS;
    const previousFocus = document.activeElement;
    const underlay = [...host.parentElement.children].filter(node => node !== host && !node.inert);
    underlay.forEach(node => { node.inert = true; });
    const get = name => host.querySelector(".vo-" + name);
    let face = 0, mode = "idle", timer, holdTimer, held, line, unlockAt = 0;
    const keyItems = items.filter(item => item.key);
    const direction = () => compass[face];
    const here = () => items.filter(item => item.direction === direction());
    const saved = readSave();
    const record = saved.scenes[scene] ?? {};
    const read = new Set(items.filter(item => record.exploredItems?.includes?.(item.id)).map(item => item.id));
    const visits = new Set(compass.filter(dir => record.visitedDirections?.includes?.(dir)));
    let turns = Number.isSafeInteger(record.turnCount) ? record.turnCount : 0;

    function readSave() {
      try {
        const keys=saveKey.endsWith(":study") ? [saveKey,"ns_save_thornton"] : [saveKey];
        for(const key of keys){
          const data=JSON.parse(localStorage.getItem(key));
          if(data?.id===draft.id && data?.scenes && typeof data.scenes==="object")return data;
        }
      } catch { /* Continue in memory when local storage is unavailable. */ }
      return memory.get(draft.id) ?? { id: draft.id, storyline: "thornton", scenes: {} };
    }
    function persist() {
      visits.add(direction());
      const data = {
        currentDirection: direction(), visitedDirections: [...visits], turnCount: turns,
        exploredItems: [...read], keyObjectsFound: keyItems.filter(item => read.has(item.id)).length,
        keyObjectsTotal: keyItems.length
      };
      saved.scenes[scene] = data;
      Object.assign(saved, data, {
        sceneId: scene, choices: (draft.trail ?? []).map(entry => entry.index),
        exploredItems: Object.values(saved.scenes).flatMap(entry => entry?.exploredItems ?? [])
      });
      memory.set(draft.id, saved);
      try { localStorage.setItem(saveKey, JSON.stringify(saved)); } catch { /* Memory remains available. */ }
    }
    function cleanup() {
      if (signal.aborted) return;
      events.abort();
      clearTimeout(timer);
      clearTimeout(holdTimer);
      host.replaceChildren();
      underlay.forEach(node => { node.inert = false; });
    }
    function close(activated=false) {
      cleanup();
      onClose(saved.scenes[scene],activated);
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    }

    function arrow(side, path) {
      return `<button type="button" class="vo-arrow" data-direction="${side}" aria-label="Turn ${side}">
        <svg width="20" height="32" viewBox="0 0 20 32" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <i aria-hidden="true"></i></button>`;
    }
    host.setAttribute("role", "dialog");
    host.setAttribute("aria-modal", "true");
    host.setAttribute("aria-label", "Look around");
    if(scripted) host.dataset.target=target;
    host.tabIndex = -1;
    host.innerHTML = `
      <div class="vo-strip"></div>
      <img class="vo-reader" alt="John Thornton" src="assets/cast/thornton.webp">
      <button class="vo-return" type="button"><span aria-hidden="true">←</span> ${scripted?"Previous line":"Return to story"}</button>
      <div class="vo-status" aria-live="polite"></div>
      ${arrow("left", "M16 2L3 16l13 14")}${arrow("right", "M4 2l13 14L4 30")}
      <section class="vo-dialogue" aria-label="Observation">
        <div class="vn-name vo-name"><span>John Thornton</span></div>
        <div class="vo-message"><p class="vo-line" aria-hidden="true"></p></div>
        <p class="vo-live" role="status" aria-atomic="true"></p>
        <div class="vo-actions"></div>
        <button type="button" class="vo-skip" hidden>Show line <span aria-hidden="true">▾</span></button>
      </section>`;
    const gem = host.parentElement.querySelector(".vn-panel .vn-gem");
    if (gem) {
      get("name").prepend(gem.cloneNode(true));
      get("name").append(gem.cloneNode(true));
    }

    function view(index) {
      const art = views[index];
      const cast = (art === "stairs" && scene !== "T04") || (scripted && art==="sofa") ? [] : actors[art] ?? [];
      return `<div class="vo-scene" data-art="${art}" style="--vo-image:url('${asset(art)}')">
        <div class="vo-plate">
          <img class="vo-art" alt="" draggable="false" src="${asset(art)}">
          ${cast.map(([key, centre, height]) => `<img class="vo-cast" alt="" draggable="false"
            style="left:${centre}%;height:${height}%" src="assets/cast/${key}.webp">`).join("")}
        </div>
      </div>`;
    }
    const rectFor=item=>item.id==="staircase"?[13,20,55,53]:bounds[item.id];
    function itemButton(item, hotspot) {
      const el = document.createElement("button");
      el.type = "button";
      el.dataset.object = item.id;
      if(scripted && item.key) el.dataset.vn="interact";
      el.setAttribute("aria-label", item.label);
      if (hotspot) {
        const [left, top, width, height] = rectFor(item);
        el.className = "vo-hotspot";
        el.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%`;
      } else {
        el.className = "vo-shortcut";
        el.textContent = item.label;
      }
      return el;
    }
    function update() {
      const locked = mode !== "idle";
      host.dataset.mode = mode;
      host.querySelectorAll(".vo-arrow, [data-object]").forEach(button => { button.disabled = locked; });
      host.querySelectorAll(".vo-arrow").forEach(button => {
        const side = compass[(face + (button.dataset.direction === "left" ? 3 : 1)) % 4];
        button.classList.toggle("has-unread", keyItems.some(item => item.direction === side && !read.has(item.id)));
      });
      get("status").textContent = scripted ? viewNames[face]+" · "+(face+1)+" / 4" : `${viewNames[face]} · ${read.size} / ${items.length} found`;
      get("skip").hidden = !host.hasAttribute("data-reflection");
      get("skip").textContent=mode==="typing"?"Show line":"Look around";
      get("actions").hidden = mode === "typing";
    }
    function clearReflection(){
      host.removeAttribute("data-reflection");
      portraits.avatar(get("message"),"none");
    }
    function show() {
      clearReflection();
      host.dataset.view = direction();
      const visible = here();
      const plate=get("plate");
      plate.querySelectorAll(".vo-hotspot").forEach(el=>el.remove());
      plate.append(...visible.map(item => itemButton(item, true)));
      const goal=visible.find(item=>item.key&&!read.has(item.id)) || visible.find(item=>!read.has(item.id));
      if(goal){
        const [x,y,w,h]=rectFor(goal);
        portraits.hint(plate,()=>{
          if(mode!=="idle")return;
          audio?.unlock();
          inspect(goal);
        },goal.label,x+w/2,y+h/2);
      }else portraits.hint(plate,null);
      get("actions").replaceChildren(...visible.map(item => itemButton(item, false)));
      get("line").textContent = scripted ? (face===0?"Use the arrows to look around.":(target==="mother"?"Mrs. Thornton is at the front.":"The window is at the front.")) : visible.length
        ? "Select a detail in the scene or below. Use the arrows to turn."
        : "Nothing to inspect here. Use the arrows to turn.";
      get("live").textContent = get("line").textContent;
      mode = "idle";
      persist();
      update();
    }
    async function turn(delta) {
      mode = "turning";
      const strip = get("strip");
      const next = (face + delta + 4) % 4;
      const focus = document.activeElement;
      clearReflection();
      get("line").textContent="";
      portraits.hint(get("plate"),null);
      update();
      const art=window.GATES_OBJECTS.picture(asset(views[next]));
      if(!art.decoded)await art.ready;
      if(signal.aborted)return;
      audio?.turn();
      strip.insertAdjacentHTML("beforeend", view(next));
      strip.style.setProperty("--vo-shift", delta * 100 + "%");
      if(!reduce.matches){
        const pan=strip.animate([{transform:"none"},{transform:"translateX("+(-delta*100)+"%)"}],
          {duration:300,easing:"ease-in-out",fill:"forwards"});
        await pan.finished.catch(()=>{});
        if(signal.aborted)return;
        pan.cancel();
      }
      face = next;
      turns++;
      strip.firstElementChild.remove();
      show();
      if (focus?.matches(".vo-arrow")) focus.focus({ preventScroll: true });
    }
    function complete() {
      clearTimeout(timer);
      get("line").textContent = line;
      get("live").textContent = line;
      mode = "idle";
      update();
    }
    function inspect(item) {
      if(scripted && item.key) {
        read.add(item.id);
        persist();
        close(true);
        return;
      }
      host.setAttribute("data-reflection","");
      portraits.avatar(get("message"),"thornton");
      portraits.hint(get("plate"),null);
      get("message").scrollTop=0;
      line = read.has(item.id) && item.repeat ? item.repeat : item.text;
      read.add(item.id);
      persist();
      if (reduce.matches) return complete();
      mode = "typing";
      update();
      const text = get("line");
      text.textContent = "";
      let at = 0;
      function type() {
        if (at === line.length) return complete();
        const glyph = line[at++];
        audio?.letter?.("inner",glyph);
        text.textContent += glyph;
        const delay = /[.!?]/.test(glyph) ? 160 + 120 : glyph === "," ? 60 : /[—…]/.test(glyph) ? 220 : speed;
        timer = setTimeout(type, delay);
      }
      type();
    }
    function activate(event) {
      event.stopPropagation();
      const button = event.target.closest("button");
      if (button?.matches(".vo-return")) return close();
      if(mode==="turning")return;
      if (held) { held = false; return; }
      audio?.unlock();
      if (mode === "typing") {
        complete();
        unlockAt = performance.now() + 180;
        return;
      }
      if (performance.now() < unlockAt) return;
      if(button?.matches(".vo-skip"))return show();
      if (button?.dataset.direction) return turn(button.dataset.direction === "left" ? -1 : 1);
      const item = here().find(candidate => candidate.id === button?.dataset.object);
      if (item) inspect(item);
    }
    function keyboard(event) {
      event.stopPropagation();
      if (event.key === "Tab") {
        const tabs = [...host.querySelectorAll("button:enabled")].filter(el => el.getClientRects().length);
        const index = tabs.indexOf(document.activeElement);
        event.preventDefault();
        const offset = event.shiftKey ? (index === -1 ? 0 : index) - 1 : index + 1;
        tabs[(offset + tabs.length) % tabs.length]?.focus({ preventScroll: true });
        return;
      }
      if (event.key === "Escape") { event.preventDefault(); close(); }
      else if (event.repeat || mode === "turning") return;
      else if (mode === "typing" && ["Enter", " "].includes(event.key)) {
        event.preventDefault();
        complete();
      } else if (mode === "idle" && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        audio?.unlock();
        turn(event.key === "ArrowLeft" ? -1 : 1);
      }
    }
    function resetHold() {
      clearTimeout(holdTimer);
      host.querySelector(".vo-peek")?.classList.remove("vo-peek");
    }
    host.addEventListener("pointerdown", event => {
      event.stopPropagation();
      resetHold();
      held = false;
      const spot = event.target.closest(".vo-hotspot");
      if (event.pointerType !== "touch" || !spot || mode !== "idle") return;
      holdTimer = setTimeout(() => {
        held = true;
        spot.classList.add("vo-peek");
      }, 360);
    }, { signal });
    for (const name of ["pointerup", "pointercancel"]) host.addEventListener(name, event => {
      event.stopPropagation();
      resetHold();
    }, { signal });
    host.addEventListener("contextmenu", event => event.preventDefault(), { signal });
    host.addEventListener("click", activate, { signal });
    window.addEventListener("keydown", keyboard, { capture: true, signal });
    get("strip").innerHTML = view(face);
    show();
    host.focus({ preventScroll: true });
    for (const art of views) {
      window.GATES_OBJECTS.picture(asset(art),"low");
    }
    return cleanup;
  }
  window.VN_OBSERVE = { open, encounter };
})();

;
/* object-maps.js */
// Coordinates below trace the painted objects in their source plate, before viewport scaling.
// SVG consumers get normalized 0–100 percentages. Keep overlays and polygons in the same frame.
(() => {
  "use strict";
  const percent = n => Math.max(0, Math.min(100, Number(n.toFixed(2))));
  const shape = (vertices, w=832, h=466) => {
    const values = vertices.trim().split(/\s+/).map(Number);
    const points = [];
    for (let i = 0; i < values.length; i += 2) {
      points.push(percent(100 * values[i] / w) + "," + percent(100 * values[i+1] / h));
    }
    return points.join(" ");
  };

  // Simplified alpha contours measured from assets/cast. Coordinates are in source pixels.
  const contours = {
    mother: [768, "415 46 317 79 271 112 249 148 242 172 243 250 280 307 293 349 288 373 314 412 307 421 313 439 303 472 270 502 193 553 149 559 126 574 83 628 57 679 52 700 64 748 45 823 61 874 51 913 61 976 48 994 49 1012 751 1012 731 889 750 709 742 661 713 610 683 580 611 565 509 508 500 469 508 445 488 418 491 391 545 358 591 301 612 253 613 187 594 148 562 133 556 115 518 76 455 46"],
    higgins: [789, "301 32 290 47 266 50 266 74 240 77 257 86 227 113 239 119 245 137 232 152 243 158 232 182 242 206 242 257 225 344 247 371 269 380 260 413 160 476 94 530 58 590 31 662 31 722 20 785 31 863 13 881 8 911 11 959 29 986 33 1010 775 1010 765 947 781 923 785 866 775 845 761 836 768 758 752 644 734 590 687 518 634 476 557 431 527 377 496 353 518 341 532 296 547 287 556 269 546 260 557 257 547 227 563 185 549 164 559 146 545 143 546 125 524 122 523 110 506 95 512 89 487 71 426 50 410 35 359 32"],
    urgent: [768, "367 72 318 84 284 102 254 129 228 174 215 219 218 264 248 387 280 450 256 462 243 486 213 501 205 525 183 534 118 597 53 720 52 750 42 774 47 816 24 906 35 954 56 993 47 1020 707 1020 735 927 727 879 730 783 681 666 648 612 501 492 490 474 442 450 479 438 523 399 549 348 545 318 561 285 546 258 543 213 527 195 504 144 449 90 410 72"],
    thornton: [768, "339 23 293 38 284 53 265 56 261 74 232 80 233 110 217 113 221 140 204 152 210 182 201 203 218 227 209 254 233 299 224 320 243 347 268 362 249 374 219 425 190 455 183 482 47 587 24 632 3 737 8 821 17 851 15 1013 747 1013 733 968 708 791 712 713 687 620 664 584 613 554 558 506 475 392 503 347 512 314 525 302 525 281 552 260 565 233 566 227 552 221 572 185 561 161 563 134 521 80 490 68 475 38 442 23"],
    crowd: [768, "339 7 238 34 182 82 176 97 181 124 207 148 206 157 191 160 193 172 237 226 245 289 270 376 229 430 102 517 71 574 54 628 54 676 36 742 36 811 17 874 19 913 10 937 17 982 13 1009 757 1009 750 964 754 934 744 904 749 865 737 829 738 787 728 736 737 691 734 646 710 520 686 484 572 421 514 364 472 337 518 295 510 283 526 268 512 241 553 196 555 151 523 100 475 55 375 7"],
    fanny: [768, "464 39 377 60 315 105 273 153 260 192 268 228 254 252 263 285 249 309 272 342 258 357 256 372 282 396 271 411 311 423 158 498 56 624 50 651 65 705 96 735 68 783 61 840 72 879 119 918 102 948 112 1020 751 1020 747 927 719 888 763 846 764 819 750 777 713 717 743 669 746 645 684 558 660 543 638 516 501 435 504 420 545 417 566 405 564 387 550 375 570 345 561 321 611 261 623 222 625 180 610 150 583 132 563 78 486 39"],
    margaret: [768, "342 24 289 36 225 72 182 126 164 171 156 237 171 300 201 342 301 438 275 444 263 471 225 480 217 513 183 522 132 570 102 609 56 714 52 810 28 927 37 954 73 996 70 1020 702 1020 691 975 703 915 690 876 701 801 668 672 613 591 541 549 552 531 542 507 516 483 453 456 454 444 532 372 547 348 575 261 578 228 569 177 544 123 504 75 442 39 387 24"],
    faint: [770, "367 38 304 59 259 92 217 143 200 179 218 296 239 320 245 344 264 347 289 407 314 440 289 449 267 482 234 491 223 518 186 527 89 650 54 710 41 749 43 800 34 836 51 869 53 902 42 944 55 1010 726 1010 712 866 731 830 717 770 718 731 705 692 656 605 586 557 552 515 487 458 486 425 520 419 548 401 573 356 555 317 575 272 563 251 568 215 556 197 559 170 550 149 529 134 516 98 478 65 404 38"],
  };
  function outline({ actor, x, height }) {
    const [width, path] = contours[actor];
    const values = path.split(" ").map(Number);
    const points = [];
    for (let i = 0; i < values.length; i += 2) {
      const dx = (values[i] - width / 2) * height * 9 / (1024 * 16);
      points.push(percent(x + dx) + "," + percent(100 - height + values[i+1] * height / 1024));
    }
    return points.join(" ");
  }

  const bill = shape(`466 241 508 239 510 225 613 233 680 237 727 239 762 295 756 296 792 331 782 333
    807 356 555 391 543 367 533 368 515 328 510 329 506 320`);
  const ledger = shape(`0 223 42 220 45 227 52 215 85 205 127 199 153 202 170 211 174 219
    194 207 233 200 293 195 365 187 388 198 401 206 566 446 492 455 393 460 287 466
    259 466 256 455 222 459 203 466 0 466`);
  const millGate = shape(`222 110 229 107 231 125 250 121 259 105 262 117 273 113 277 86 281 110
    293 106 296 82 301 103 315 98 317 72 322 94 334 90 336 64 341 88 350 84 355 58 360 82
    371 78 374 53 379 76 391 73 395 49 400 72 409 71 416 46 421 68 433 65 441 46 450 69
    466 69 469 48 475 71 487 73 491 48 496 74 506 76 511 52 516 78 525 82 532 54 536 84
    547 87 552 63 556 92 568 97 574 73 579 100 589 104 594 80 599 106 611 112 615 92 619 115
    625 113 633 111 637 290 617 284 589 298 559 276 545 281 535 292 509 273 489 284
    470 293 452 287 438 297 424 287 391 291 374 276 354 277 345 296 328 287 315 293 300 286
    285 285 262 265 245 260 221 265`);
  const crowdAtGate = shape(`12 466 42 418 75 385 100 375 107 360 106 335 125 323 154 312 182 314
    204 329 203 286 226 268 254 261 282 279 293 298 274 319 265 346 310 374 325 370 311 339
    317 317 341 299 378 303 396 328 391 350 382 373 409 387 428 367 454 338 485 325 477 304
    482 288 504 273 529 282 538 308 530 330 550 345 578 360 597 351 579 311 586 292 612 282
    639 296 645 330 631 342 675 365 656 327 684 305 721 306 742 325 719 345 758 361 793 412 823 466`);

  // IDs here also serve the original four-way reader. Actor coordinates match vn-observe.js.
  window.GATES_VIEW_SHAPES = {
    t01_bills: bill,
    t01_ledger: ledger,
    t01_window: shape("228 0 760 0 776 76 799 153 829 228 809 323 804 379 226 357"),
    t01_mother_door: outline({actor:"mother", x:75, height:87}),
    t01_seating_card: shape("614 253 776 249 801 361 760 363 758 370 589 363"),
    t01_ledger_shelf: shape(`99 180 110 172 190 162 206 154 221 156 266 146 264 154 287 150
      287 81 297 70 367 63 372 75 405 76 415 81 438 73 462 72 464 54 484 49 517 49
      527 62 531 49 570 46 588 51 590 351 582 360 514 358 446 357 280 356 97 348
      107 325 98 302 136 295 102 290 106 253 98 244 162 236 103 226`),
    t02_front_door: shape("503 21 633 0 706 0 721 355 506 363"),
    t02_blinds: shape("382 0 832 0 832 461 306 453 299 399 293 327 275 278 304 239 322 207 351 143 364 75"),
    t02_mirror: shape(`0 369 15 245 19 211 22 139 27 118 45 96 51 81 60 69 73 86 82 106
      95 120 113 170 126 233 127 273 140 340 154 369 147 377 133 361 113 356 57 367
      57 387 47 391 37 363 8 354`,832,467),
    t02_margaret_standing: outline({actor:"margaret", x:78, height:83}),
    t02_mrs_thornton: outline({actor:"mother", x:51, height:92}),
    t02_fanny: outline({actor:"fanny", x:28, height:69}),
    staircase: shape(`518 194 552 191 561 222 577 251 593 273 592 344 607 355 605 373
      669 372 669 385 690 390 688 413 570 415 377 409 335 407 334 387 353 379
      352 369 369 364 370 350 381 344 380 335 393 332 394 322 402 318 403 310 415 305
      416 295 425 291 425 280 434 279 436 269 446 267 448 259 462 257 462 248 474 246 479 235
      492 234 492 226 500 225 502 216 510 215 510 206 518 205`,832,467),
    t03_crowd_front: shape(`413 269 421 254 425 240 437 236 448 244 451 267 462 261 469 265
      476 251 481 244 490 234 503 240 506 251 522 269 540 265 549 258 554 246 567 244 574 261
      590 276 604 272 607 261 617 254 627 262 628 278 644 283 648 267 662 258 674 266 679 286
      696 276 707 281 719 273 725 261 741 256 755 272 754 283 773 292 792 281 811 262 828 272
      832 291 832 403 797 403 768 380 745 396 698 389 671 398 642 397 621 376 591 383 571 373
      529 381 510 366 486 368 443 352 432 322 410 319`,832,467),
    t03_wooden_clogs: shape("274 239 286 225 296 226 306 242 316 227 330 223 348 253 346 302 317 288 283 276",832,467),
    t03_behind_door: shape("318 95 572 102 581 138 581 466 318 466"),
    t03_margaret_out: outline({actor:"urgent", x:78, height:89}),
    t03_railing: shape("185 243 268 260 273 247 347 247 348 278 665 339 674 321 719 324 727 342 724 355 724 444 659 440 659 431 340 399 336 409 271 402 270 377 185 341",832,467),
    t04_bent_gate: shape("167 112 181 82 184 103 199 96 198 73 207 95 217 56 228 65 236 40 242 58 253 41 256 63 268 58 249 192 263 251 274 320 167 321"),
    t04_stones: shape("249 397 253 385 275 383 290 371 302 375 324 374 328 386 317 398 303 408 270 408"),
    t04_margaret_doorstep: outline({actor:"faint", x:36, height:81}),
    t04_mother_on_stairs: outline({actor:"mother", x:58, height:85}),
    t04_alley: shape("200 466 401 338 534 279 553 362 765 466")
  };
  function detail(id, index, points) {
    const role = id.startsWith("B") ? "boucher" : "thornton";
    const {label, text} = window.GATES_ROLES[role].scenes[id].explore[index];
    return {label, text, points};
  }

  // Boucher's inspection views use the people in the photograph itself.
  const worker = {actor:"crowd", x:67, height:79};

  window.GATES_OBJECT_MAPS = {
    BD01: {
      bg:"home",
      // The original room is still used for older readings. In the new room
      // the blanket and the two figures have separate, non-overlapping targets.
      family:{
        bg:"boucher-family",ratio:1672/941,
        items:[
          detail("BD01",2,shape("801 841 806 754 795 707 824 628 846 602 904 586 899 528 934 476 987 470 1025 509 1020 575 985 610 1012 649 1048 751 1026 798 1011 829 1031 912 896 928 875 882 826 873",1672,941)),
          detail("BD01",3,shape("1093 624 1110 558 1155 539 1118 494 1125 448 1182 410 1252 423 1276 461 1239 534 1194 552 1283 565 1379 532 1456 557 1376 583 1249 653 1136 694",1672,941)),
          detail("BD01",0,shape("0 743 274 699 296 699 302 662 397 648 490 665 484 703 760 712 619 916 0 816",1672,941)),
          detail("BD01",1,shape("1095 700 1228 672 1348 607 1464 516 1672 592 1672 941 1318 941 1162 886",1672,941)),
          {label:"The mill",text:"The union says we’ll earn more when we go back. How long can my children wait?",
            points:shape("511 424 511 280 568 274 575 150 601 150 602 272 660 277 664 199 685 199 689 280 801 310 801 425",1672,941)}
        ]
      },
      items:[
        detail("BD01",0,shape(`0 370 50 360 50 372 59 378 84 383 113 380 137 372 129 360 129 345
          147 345 145 335 161 328 194 324 224 325 245 333 241 348 392 361 406 371
          401 390 399 466 386 466 385 405 330 455 316 466 267 466 169 455 131 449
          131 466 92 466 92 459 0 452`)),
        detail("BD01",1,shape(`499 430 498 244 494 239 500 232 509 235 512 244 510 250 548 243
          588 241 629 246 629 236 635 231 641 233 642 239 638 247 641 282 659 280 675 298
          681 320 711 315 729 320 746 316 754 329 778 330 810 336 832 338 832 466
          666 466 657 435 630 447 599 442 575 424 556 408 546 404 548 385 510 376 508 430`)),
        {label:"The mill", text:"The union says we’ll earn more when we go back. How long can my children wait?",
          points:shape("254 214 254 142 273 146 274 122 282 118 284 129 286 73 297 73 297 132 315 135 327 130 327 98 337 98 337 140 370 150 370 119 382 119 383 151 400 153 400 215")}
      ]
    },
    BD02: {
      bg:"visit",
      items:[
        detail("BD02",0,shape("311 56 333 44 361 48 376 70 373 91 405 108 423 172 412 194 384 193 358 181 329 183 303 193 280 193 265 181 274 148 290 114 316 98",480,270)),
        {label:"The empty bowl",text:"We want to earn enough to feed our families.",
          points:shape("339 194 364 188 390 191 392 196 380 209 351 209",480,270)}
      ]
    },
    BD03: {
      bg:"street",
      items:[
        detail("BD03",0,shape(`319 250 336 237 351 242 361 255 353 262 347 278 363 286 371 311
          368 333 367 351 373 390 366 396 354 388 354 368 347 392 335 466 280 466
          275 449 288 413 280 384 257 379 248 371 252 336 256 313 265 302 290 286
          324 274 324 261`)),
        detail("BD03",1,shape(`334 466 345 395 356 387 366 395 397 384 405 394 420 390 425 382
          441 378 439 403 445 421 457 417 462 383 482 372 503 377 515 368 516 406 522 420
          542 426 550 449 559 448 563 430 578 429 586 416 590 375 641 357 683 466`)),
        {label:"Marlborough Mills", text:"Thornton has brought workers from Ireland to take our places. Will there be jobs for us when we go back?",
          points:shape("450 165 491 148 497 133 530 138 546 133 564 121 601 121 596 53 614 52 618 129 643 125 665 105 702 119 733 111 833 94 832 174 777 201 784 238 707 264 704 294 656 307 586 293 517 245 468 228")}
      ]
    },
    BD04: {
      bg:"shield",
      items:[
        detail("BD04",1,shape("298 18 305 3 333 0 351 32 344 50 380 65 396 116 397 154 383 165 374 263 305 270 277 197 291 141 273 116 274 80 302 57",480,270)),
        detail("BD04",0,shape("197 66 204 40 219 25 250 20 267 34 265 78 252 98 284 110 321 144 341 141 354 121 377 132 350 167 324 175 279 156 262 182 304 270 160 270 201 181 192 151 144 175 114 164 90 121 102 107 135 142 156 134 190 110 214 99",480,270))
      ],
      variants:{
        "master-steps":{bg:"master-steps",items:[
          detail("BD04",1,shape("240 34 247 28 257 35 256 46 270 56 275 98 269 133 256 135 259 166 238 166 239 132 227 130 225 67 232 53 241 48",480,270))
        ]},
        raised:{bg:"raised",items:[
          {label:"The stone",text:"The man pulls his arm back and looks at Thornton.",
            points:shape("227 28 241 14 255 15 266 28 279 32 278 55 265 70 239 57",480,270)}
        ]}
      }
    },
    JD01: {bg:"bills", items:[detail("JD01",0,bill),detail("JD01",1,ledger)]},
    JD02: {
      bg:"study",
      items:[
        detail("JD02",0,shape(`266 345 296 316 325 312 367 302 397 300 424 310 435 302 461 296
          486 297 531 303 570 318 597 329 637 346 672 372 542 386 520 382 359 408`)),
        {label:"The mill",text:"The workers came back when I raised their wages. Now I must find a way to keep paying them.",
          points:shape("182 213 182 194 239 180 267 183 277 177 280 140 290 140 290 177 300 178 301 143 309 143 311 186 349 190 370 163 398 178 428 179 430 139 441 139 445 179 491 182 491 249 409 250 397 226 362 222 315 209 267 212 213 227")}
      ]
    },
    JD01R: {
      bg:"gates",
      items:[
        {label:"The mill gates",text:"The strike was over for a few days. Now they’re back at my gates.",points:millGate},
        {label:"The workers",text:"They’re asking for a wage that will buy what their families need.",points:crowdAtGate}
      ]
    },
    JD04: {
      bg:"entrance", cast:[worker],
      items:[
        detail("JD04",0,outline(worker)),
        detail("JD04",1,shape("199 99 211 91 230 87 253 87 283 95 304 111 321 133 331 146 333 339 255 338 220 334 214 274 198 266"))
      ]
    }
  };
})();

;
/* objects.js */
// Coordinates follow the artwork, not the viewport. All shapes share the art's transform.
(() => {
  "use strict";
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const audio=window.GATES_EXPLORE_AUDIO;
  const dirs=["forward","right","back","left"];
  // Share decoded pictures between the stage and Look around. The browser may
  // paint the top rows of a WebP long before the rest arrives on a slow link.
  const pictures=new Map();
  function picture(src,priority="high"){
    let item=pictures.get(src);
    if(item){
      if(priority==="high")item.img.fetchPriority=priority;
      pictures.delete(src);
      pictures.set(src,item);
      return item;
    }
    const img=new Image();
    item={img,decoded:false};
    img.fetchPriority=priority;
    img.decoding="async";
    img.src=src;
    const ready=img.decode ? img.decode() : new Promise((resolve,reject)=>{
      img.onload=resolve;
      img.onerror=reject;
    });
    item.ready=ready.then(()=>{
      item.decoded=true;
      return img;
    },()=>{
      if(pictures.get(src)===item)pictures.delete(src);
      return null;
    });
    pictures.set(src,item);
    if(pictures.size>7)pictures.delete(pictures.keys().next().value);
    return item;
  }
  const imageFor=map=>map.src || "assets/novel/"+(map.tile!=null ? "md-"+map.tile : map.bg)+".webp";
  const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true"><path d="M2 12q10-16 20 0-10 16-20 0Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const homeMap={
    src:"assets/street.webp",ratio:2,items:[
      {label:"The mill gates",text:"Behind these gates stand the cotton mill and John Thornton’s house. The workers will gather in the yard between them.",
       points:"45.9,45.7 47.2,42 48.5,40.7 50,39 52,38.6 54,37 56,36.3 58,36 59.2,34.6 60,36.4 63,38.4 65,40.4 67,43.8 69.8,47.6 70.5,50.5 70.5,81 46,83"},
      {label:"The gas lamp",text:"The gate is shut. Beyond it, rows of windows still glow. Thornton has brought in workers from Ireland to keep the mill running.",
       points:"41.5,18.2 42,18.3 42,20.2 43.45,23.9 43,24.5 42.5,29.4 42,30.7 42.1,32 41.1,32 41.2,30.4 40.7,29.1 40.2,24.6 39.7,24.3 41.3,20"},
      {label:"Marlborough Mills",text:"For Thornton, each idle day costs money. For a family like Boucher’s, a day without wages can mean a day without bread.",
       points:"45.9,0 56.5,0 62.5,1.8 66.4,4.8 70.8,14.1 71,38.6 68.2,41.1 63,34.3 59.4,32 51.8,36.2 46,39.7"},
      {label:"The chimneys",text:"Milton is a northern mill town. Margaret came here from the countryside. Even through an open window she smells coal smoke.",
       points:"77.6,48.6 78.7,12.8 78.2,10.9 78.4,8.8 79.7,8.3 80.9,9.3 80.5,12.8 81.1,46 82.5,47.5 83,31.7 82.9,30.1 84.1,29.5 84.6,31.2 84.5,48 77.8,49"}
    ]
  };
  const details={
    medicine:["The medicine bottle",0,"46.7,13.6 48,12.8 51,12.5 53,12.9 54.4,13.6 53.8,19.8 55.5,21 55.6,23.1 54.5,24.1 54.5,31.4 55.4,33 57.4,34.6 59,37.3 60.4,41.7 60.9,45.4 60.6,86 60,88.3 57.5,90.3 53.7,91.5 48,91.5 44,90.3 41.3,88.5 40.4,85.9 40.4,43 41.5,39 43.2,36 45.7,33.8 46.6,32 46.6,24 45.3,23 45.4,20.4 47.1,19.9"],
    bread:["Bread for the walk",1,"25.1,66.4 25.8,61.1 28.4,55 30.7,50.6 35.3,45.9 38,44.6 39.8,43.5 42,43.4 44,42 49,42.8 53.4,44.3 52.8,46.1 53.7,48.1 53,51.4 54.8,55 57.1,56.5 58,60.6 57.2,63.4 57.9,67.6 54,70.5 51.5,69.7 50.3,72.6 46,72 43.8,74.2 40,76.4 33.7,74 27.4,71 25.4,69.4"],
    gate:["The iron bolt",2,"32,44 33,41.5 42,41 42,33 47.9,33 48,47 56,47 56,33 61,33 61.7,47.2 80.9,47.4 82.4,45.3 84,44.4 86.6,45.4 87.5,49.2 87.2,53.8 85,56.7 82.6,56.4 81.5,54 61.6,54.1 61,71.2 56,71 56,54 48,54 48,71.1 42,71.2 42,60 33.6,60 32,57"],
    window:["The open window",null,"26,0 78,0 79,82 22,81 23,65 31,44 38,18 40,0"],
    stone:["The stone",3,"42.3,53.8 42.4,50 44,47.1 45.6,43.4 47,40.7 48.6,40.3 52.5,42.8 54.1,45 54.7,47.7 54.2,51.5 52,56 50.6,57.8 47.5,58.5 44.6,58.3 42.9,56.4"]
  };
  function memoryMap(line) {
    const [label,tile,points]=details[line.inspect];
    const stone=line.inspect==="stone";
    return {bg:line.bg,tile,inspect:line.inspect,items:[{label,points,id:line.inspect,
      memory:stone?null:line.memory,text:stone?"A small stone rests in an open hand. You can’t see the man’s face.":line.memory[0].text}]};
  }
  // Optional observations follow Margaret's current location. The four
  // bedside memories and the iron bolt are still separate script stops.
  const rooms={
    m00:{bg:"quiet-bedroom",items:[
      {label:"The candle",points:"62,28 70,28 70,45 62,45",text:"The candle is close enough to light the bed without lighting the whole room."},
      {label:"The window",points:"1,1 19,1 19,55 1,58",text:"A little blue light still comes through the curtains."}
    ]},
    porter:{bg:"quiet-gate",items:[
      {label:"The gates",points:"19,0 34,0 34,82 19,88",text:"The iron gates open towards the mill."},
      {label:"The mill",points:"35,0 48,0 69,30 69,60 35,66",text:"Rows of identical windows run the length of the yard."}
    ]},
    "jt-details-3":{bg:"jt-details-3",items:[
      {label:"The window",points:"6,0 42,0 42,58 6,58",text:"The drawing room looks out over the yard."},
      {label:"The table",points:"35,54 74,54 74,92 35,92",text:"The table stands a few steps from the window."}
    ]},
    "jt-house-2":{bg:"jt-house-2",items:[
      {label:"The sofa",points:"3,46 12,43 43,43 53,51 50,86 7,86",text:"The high back of the sofa faces away from the window."},
      {label:"The fireplace",points:"62,29 93,29 93,84 62,84",text:"The hearth is dark."}
    ]},
    "jt-house-0":{bg:"jt-house-0",items:[
      {label:"The door",points:"33,7 43,1 79,1 83,10 83,89 33,89",text:"The heavy door opens onto the steps."}
    ]},
    lock:{bg:"lock",items:[
      {label:"The bolt",points:"60,39 73,39 73,54 60,54",text:"The bolt can only be drawn from this side."}
    ]},
    "jt-house-3":{bg:"jt-house-3",items:[
      {label:"The crowd",points:"34,57 65,57 65,94 34,94",text:"The men at the front barely have room to step back."}
    ]}
  };
  function contextMap(sceneId,bg){
    if(!/^MD0[1-4]$/.test(sceneId))return null;
    if(bg==="raised")return window.GATES_OBJECT_MAPS?.BD04.variants.raised;
    return rooms[bg];
  }
  // Keep each painted detail tied to its location. The close-ups are
  // voluntary inspection views, separate from the narrator's empty stage.
  function boucherViews(sceneId,bg,embedded=false){
    const {BD01:room,BD02:visit,BD03:street,BD04:steps,JD01R:gates}=window.GATES_OBJECT_MAPS;
    const old=window.GATES_ROLES.boucher.scenes[sceneId]?.explore;
    const item=(label,points,text)=>({label,points,text});
    const restore=(entry,i)=>old?.[i]?{...entry,...old[i]}:entry;
    const view=(bg,...items)=>({bg,items});
    const bowl=item("The empty bowl","17,71 29,70 27,81 20,83",visit.items[1].text);
    const bed=room.items[1];
    const coins=item("The coins","24,84 35,80 37,86 31,90 24,89","A few coins lie beside the lamp. Every penny has to stretch to another meal.");
    const mill=window.GATES_ROLES.boucher.scenes.BD02.explore[1];
    const gate=item("The gates",gates.items[0].points,"Beyond the iron bars, Thornton’s mill can still run without the strikers.");
    const crowd={...street.items[0],points:gates.items[1].points};
    const places={
      home:room,"boucher-family":room.family,visit,street,shield:steps,...steps.variants,
      cupboard:view("cupboard",item("The shelves","28,10 76,9 77,90 27,91","Three bare shelves. Everything the family could pawn has already gone.")),
      "bread-gift":view("bread-gift",item("The bread","46,31 57,29 65,38 69,55 60,56 46,43","Higgins and the Hales have shared what they can. Boucher divides the loaf among his family.")),
      coins:view("coins",coins,{...mill,points:"40,1 63,1 62,52 40,53"}),
      hearth:view("hearth",item("The teapot","63,58 68,54 74,57 72,68 65,68","The teapot stands beside the lamp on Higgins’s kitchen table."),{...mill,points:"66,16 84,13 84,51 66,52"}),
      alley:view("alley",item("The workers","30,48 39,36 58,46 58,63 43,93 32,94","The men walk in single file between the mill walls."),{...mill,points:"42,22 53,12 65,36 59,44 43,36"}),
      twilight:view("twilight",item("The street lamp","77,11 81,2 86,11 83,82 79,82","The lamp casts a narrow pool of light on the wet cobbles."),item("The window","22,17 31,23 31,59 22,58","A light still burns behind the curtain.")),
      mill:view("mill",item("The loom","51,37 88,14 89,79 80,92 52,74","The cotton threads run side by side through the loom.")),
      gates:view("gates",gate,crowd),
      aftermath:view("aftermath",item("The doorway","62,42 85,36 94,51 77,56 72,79 55,79","Thornton steadies Margaret as she leans against the doorway.")),
      "jt-views-3":view("jt-views-3",item("The open gates","40,23 69,23 69,54 39,56","The workers are leaving through the open gates."),item("The steps","25,90 73,90 77,99 23,99","From the steps, there is a clear view across the yard again.")),
      yard:view("yard",item("The bent gate",window.GATES_VIEW_SHAPES.t04_bent_gate,"The iron bars have bent under the pressure of the crowd."),item("The clog",window.GATES_VIEW_SHAPES.t04_stones,"A wooden clog lies on the cobbles."))
    };
    const select=(...keys)=>[...new Set([bg,...keys])].filter(key=>keys.includes(key)).map(key=>places[key]);
    // On the story path show only the scene just described, without later shots.
    if(embedded && sceneId!=="BD01")return [places[bg]];
    switch(sceneId){
      case "BD01":{
        const extra=["mill","twilight","alley","coins","bread-gift"].includes(bg)?[bg]:[];
        return select("boucher-family","cupboard",...extra);
      }
      case "BD02":return select("visit",["alley","twilight","hearth"].includes(bg)?bg:"coins");
      case "BD03":return bg==="gates"?select("street","gates"):[street];
      case "BD04":
        // Only show the event the reader has reached on this branch.
        if(bg==="jt-views-3")return [places[bg]];
        if(bg==="aftermath")return [places.aftermath];
        if(bg==="master-steps")return [places[bg]];
        if(bg==="raised")return select("master-steps","raised");
        return select("shield","master-steps","raised");
      // Previous editions have their own observation text and decision IDs.
      case "home":return [view("home",restore(bowl,0),restore(bed,1)),places.cupboard];
      case "neighbors":return [visit,room];
      case "work":return [places.mill,places.alley];
      case "higgins":return [view("hearth",restore(places.hearth.items[0],0)),view("lock",restore(rooms.lock.items[0],1))];
      case "news":return select("street","gates");
      case "yard":return [steps,places["master-steps"]];
      case "B01":
        places.coins=view("coins",restore(coins,0));
        places.home=view("home",restore(bed,1));
        return select("coins","home");
      case "B02":return [view("twilight",...places.twilight.items.map(restore))];
      case "B03":return [view("gates",restore(gate,0)),view("street",restore(street.items[1],1))];
      case "B04":return [view("shield",restore(steps.items[1],0)),view("lock",restore(rooms.lock.items[0],1))];
      case "B05":return bg==="yard" || bg==="twilight"?[places[bg]]:[places.aftermath];
      default:return [places[bg] || room];
    }
  }
  function viewsFor(draft, target, trigger) {
    const data=window.VN_OBSERVE.encounter(draft.scene,target,trigger);
    return data.views.map((bg,i)=>({bg,cast:bg==="doorway"?[{actor:"mother",x:75,height:87}]:[],
      items:data.items.filter(it=>it.direction===dirs[i]).map(it=>({...it,points:window.GATES_VIEW_SHAPES[it.id]}))
    }));
  }
  function attach(plate,items,select) {
    const ns="http://www.w3.org/2000/svg";
    const svg=document.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 100 100");
    svg.setAttribute("preserveAspectRatio","none");
    svg.classList.add("lo-paths");
    items.forEach((item,i)=>{
      const poly=document.createElementNS(ns,"polygon");
      poly.setAttribute("role","button");
      poly.setAttribute("tabindex","0");
      poly.setAttribute("points",item.points);
      poly.setAttribute("aria-label",item.label);
      poly.setAttribute("aria-pressed","false");
      poly.dataset.object=item.id||String(i);
      if(item.key) poly.dataset.vn="interact";
      svg.append(poly);
      poly.addEventListener("click",e=>{e.stopPropagation();select(item,poly,i)});
      poly.addEventListener("keydown",e=>{
        if(e.key==="Enter" || e.key===" "){e.preventDefault();e.stopPropagation();select(item,poly,i)}
      });
    });
    plate.append(svg);
  }

  function open(parent,config) {
    const {views,home,script,marker,embedded}=config;
    const canContinue=marker || embedded;
    const host=document.createElement("section");
    host.className="lo-view"+(script?" vn-observation":"");
    host.setAttribute("role","dialog");
    host.setAttribute("aria-modal","true");
    host.setAttribute("aria-label","Look around");
    host.tabIndex=-1;
    const prev=document.activeElement;
    const behind=[...parent.children].filter(e=>!e.inert);
    behind.forEach(e=>e.inert=true);
    parent.append(host);
    const abort=new AbortController(), {signal}=abort;
    const sound = !home && audio;
    const q=sel=>host.querySelector(sel);
    let face=0, page=0, active=null, reading=null, busy=false, show=false, hintTimer, hideTimer, pan;
    const cache=new Set(),visited=new Set(),ready=new WeakMap();
    const multiple=views.length>1;
    const nav=multiple?'<button class="vo-arrow lo-turn" data-direction="left" aria-label="Turn left">‹<i></i></button><button class="vo-arrow lo-turn" data-direction="right" aria-label="Turn right">›<i></i></button>':'';
    host.innerHTML='<div class="lo-rail"></div><div class="lo-tools"><button class="lo-back"></button><button class="lo-reveal">'+icon+'<span>Show objects</span></button></div>'+nav+
      '<div class="lo-cue"><button class="lo-action" type="button"></button>'+(canContinue?'<button class="lo-proceed">Continue</button>':'')+'</div>'+
      '<aside class="lo-card" hidden aria-live="polite"><b></b><button class="lo-close" aria-label="Close description">×</button><p></p><button class="lo-read"></button></aside>';
    const card=q(".lo-card"), rail=q(".lo-rail");
    q(".lo-back").textContent=home?"Back to home":canContinue||script?"Previous line":"Back to story";
    host.toggleAttribute("data-embedded",!!embedded);
    host.toggleAttribute('data-home',!!home);
    const gallery=multiple && !script;
    if(gallery){
      host.setAttribute("data-gallery","");
      const status=document.createElement("span");
      status.className="lo-counter";
      status.setAttribute("role","status");
      q(".lo-tools").append(status);
    }
    host.dataset.inspect=marker?.inspect||"";
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    function place(){
      if(!active || !active.isConnected || card.hidden)return;
      const box=host.getBoundingClientRect(), b=active.getBoundingClientRect();
      const r={left:b.left-box.left,right:b.right-box.left,top:b.top-box.top,bottom:b.bottom-box.top};
      const w=card.offsetWidth,h=card.offsetHeight,W=box.width,H=box.height;
      const mx=(r.left+r.right)/2,my=(r.top+r.bottom)/2;
      const top=q(".lo-tools").getBoundingClientRect().bottom-box.top+10, bottom=H-12;
      const side=multiple?67:14;
      const choices=[
        [r.right+18,my-h/2,W-r.right-18-w-side],
        [r.left-18-w,my-h/2,r.left-w-18-side],
        [mx-w/2,r.top-h-18,r.top-h-18-top],
        [mx-w/2,r.bottom+18,bottom-r.bottom-18-h]
      ];
      // Keep nearby objects visible when the phone is held upright.
      if(W/H<.8 && !marker && !home && my>H/2)choices.unshift(choices.pop());
      const [x,y]=choices.find(c=>c[2]>=0) || choices.sort((a,b)=>b[2]-a[2])[0];
      const edge=W-2*side<w?12:side;
      card.style.left=clamp(x,edge,W-w-edge)+"px";
      card.style.top=clamp(y,top,bottom-h)+"px";
      card.style.transformOrigin=clamp(mx-parseFloat(card.style.left),0,w)+"px "+clamp(my-parseFloat(card.style.top),0,h)+"px";
    }
    function hide(instant=false){
      const previous=active;
      if(active) active.setAttribute("aria-pressed","false");
      if(active && card.contains(document.activeElement))active.focus({preventScroll:true});
      active=null;reading=null;
      host.removeAttribute("data-card");
      clearTimeout(hideTimer);
      card.classList.remove("lo-in");
      card.inert=true;
      if(previous && !instant){fit("restore");guide();}
      if(instant || reduced.matches)card.hidden=true;
      else hideTimer=setTimeout(()=>{card.hidden=true},190);
    }
    function display(){
      const line=reading.memory?.[page];
      if(line?.sfx) sound?.cue(line.sfx);
      if(line?.speaker==="inner")sound?.inner();
      q(".lo-card b").textContent=reading.label;
      q(".lo-card p").textContent=line?.text || reading.text;
      const next=q(".lo-read");
      next.hidden=!canContinue;
      next.textContent=embedded && (multiple || views[face].items.length>1)?"Keep looking":
        page+1<(reading.memory?.length || 0)?"Read on":"Continue";
      card.hidden=false;
      card.inert=false;
      place();
      card.classList.add("lo-in");
      if(page && !reduced.matches)q(".lo-card p").animate([{opacity:0},{opacity:1}],{duration:230});
    }
    function select(item,el){
      if(busy)return;
      if(item.key){finish("activate");return}
      if(el===active){hide();return}
      if(marker){
        config.onInspect?.(item.id);
        if(marker.memory?.length && config.readOnStage)return finish("read");
      }
      visited.add(item);
      hide(true);
      active=el;
      active.setAttribute("aria-pressed","true");
      reading=cache.has(item.id)&&item.repeat ? {...item,text:item.repeat} : item;
      if(item.id)cache.add(item.id);
      host.setAttribute("data-card","");
      page=0;
      fit("select");
      display();
      zoom();
      // The activated hand or cue is hidden while reading. Keep keyboard
      // events inside this dialog so Escape can still dismiss the card.
      q(canContinue?".lo-read":".lo-close").focus({preventScroll:true});
    }
    function next(){
      if(reading && page+1<(reading.memory?.length||0)){page++;display();}
      else if(marker || (embedded && (!reading || (!multiple && views[face].items.length===1)))) finish("next");
      else hide();
    }
    function plateFor(n){
      const map=views[n],plate=document.createElement("div");
      plate.className="lo-plate vo-scene";
      plate.dataset.art=map.bg||"street";
      const src=imageFor(map);
      plate.style.setProperty("--pos","50% 50%");
      plate.style.setProperty("--sizing","100% 100%");
      const pic=document.createElement("div");
      pic.className="lo-image";
      plate.append(pic);
      const images=[picture(src),...(map.cast||[]).map(c=>picture("assets/cast/"+c.actor+".webp"))];
      const reveal=()=>{
        if(signal.aborted || !images[0].decoded)return;
        plate.style.setProperty("--art",'url("'+src+'")');
        for(const [i,c] of (map.cast||[]).entries()){
          if(!images[i+1].decoded)continue;
          // An in-scene interaction must not inherit a speaking portrait's
          // classes or transforms from the shared image cache.
          const img=new Image();
          img.src=images[i+1].img.src;
          img.alt="";
          img.style.cssText="left:"+c.x+"%;height:"+c.height+"%";
          pic.insertBefore(img,pic.querySelector("svg"));
        }
        plate.style.visibility="";
      };
      if(images.every(item=>item.decoded))reveal();
      else {
        plate.style.visibility="hidden";
        ready.set(plate,Promise.all(images.map(item=>item.ready)).then(reveal));
      }
      attach(pic,map.items,select);
      map.decorate?.(pic);
      return plate;
    }
    let zoomFrom;
    function zoom(){
      if(!zoomFrom)return;
      const {pic,dx,dy,scale}=zoomFrom;
      zoomFrom=null;
      if(!reduced.matches && Math.abs(scale-1)>.01)pic.animate([
        {transformOrigin:"0 0",transform:"translate("+dx+"px,"+dy+"px) scale("+scale+")"},
        {transformOrigin:"0 0",transform:"none"}
      ],{duration:260,easing:"ease-out"});
    }
    function fit(mode){
      const w=host.clientWidth,h=host.clientHeight;
      for(const plate of rail.children) {
        const pic=plate.querySelector(".lo-image");
        const ratio=views.find(view=>view.bg===plate.dataset.art)?.ratio || 16/9;
        // Keep every interactive contour reachable even at extreme aspect ratios.
        let width=Math.max(w,h*ratio);
        const closeUp=!home && !marker && w/h<.8;
        const focus=closeUp && active && pic.contains(active);
        const poly=(focus?active:pic.querySelector("svg")).getBBox();
        const margin=multiple?Math.min(w*.17,64):10;
        const left=Math.max(0,poly.x)/100, right=Math.min(100,poly.x+poly.width)/100;
        const top=Math.max(0,poly.y)/100,bottom=Math.min(100,poly.y+poly.height)/100;
        const minWidth=Math.min(w,h*ratio);
        width=Math.max(minWidth,Math.min(width,(w-2*margin)/(right-left), (h-32)*ratio/(bottom-top),w*2.25));
        if(!focus && !marker && w/h<1.2 && !home)width=w;
        const height=width/ratio;
        const x=width<=w?(w-width)/2:clamp((w-width)/2,Math.min(0,margin-left*width),Math.max(w-width,w-margin-right*width));
        const familyFocus=focus && plate.dataset.art==="boucher-family";
        // On a phone, leave space above the family for the description.
        // Looking out of the window needs that space below instead.
        const align=familyFocus ? (top+bottom>1 ? .96 : .12) : .5;
        const y=height<=h?(h-height)*align:clamp((h-height)/2,Math.min(0,10-top*height),Math.max(h-height,h-10-bottom*height));
        if(closeUp && pic.offsetWidth && (mode==="select" || mode==="restore")){
          for(const a of pic.getAnimations())a.cancel();
          zoomFrom={pic,dx:pic.offsetLeft-x,dy:pic.offsetTop-y,scale:pic.offsetWidth/width};
        }
        plate.toggleAttribute("data-edge", width<w || height<h);
        Object.assign(pic.style,{width:width+"px",height:height+"px",left:x+"px",top:y+"px"});
      }
      place();
      if(mode==="restore")zoom();
    }
    function pulse(){
      clearTimeout(hintTimer);
      host.classList.add("lo-hint");
      hintTimer=setTimeout(()=>host.classList.remove("lo-hint"),1800);
    }
    function guide(){
      const pic=rail.querySelector(".lo-image"), items=views[face].items;
      // Lead with Margaret without moving her outstretched hand behind Thornton's hit area.
      const order=embedded && views[face].bg==="shield" ? [...items].reverse() : items;
      const target=items.find(item=>item.key) || order.find(item=>!visited.has(item));
      const action=q(".lo-action");
      if(script && face!==0){
        action.textContent=views[0].items.find(item=>item.key)?.label || "Return to the front";
        action.onclick=()=>{
          if(!busy)turn(face===1?-1:4-face);
        };
      } else {
        const current=target || items[0];
        action.hidden=!current;
        if(current){
          action.textContent=current.key?current.label:"Inspect "+current.label.replace(/^The /,"the ");
          action.onclick=()=>select(current,pic.querySelectorAll("polygon")[items.indexOf(current)]);
        }
      }
      if(!target)return window.GATES_PORTRAITS.hint(pic,null);
      const poly=pic.querySelectorAll("polygon")[items.indexOf(target)];
      const box=poly.getBBox();
      window.GATES_PORTRAITS.hint(pic,()=>select(target,poly),target.label,
        clamp(box.x+box.width/2,7,93),clamp(box.y+box.height/2,11,89));
    }
    function announce(){
      host.dataset.view=gallery ? views[face].bg || "forward" : dirs[face];
      if(gallery)q(".lo-counter").textContent="View "+(face+1)+" of "+views.length;
      host.querySelectorAll(".lo-turn").forEach(el=>{
        const next=(face+(el.dataset.direction==="right"?1:-1)+views.length)%views.length;
        el.classList.toggle("has-unread",script?next===0:views[next].items.some(item=>!visited.has(item)));
      });
      fit();guide();pulse();
    }
    async function turn(dir){
      if(busy || !multiple)return;
      hide(true);busy=true;
      const n=(face+dir+views.length)%views.length,step=Math.sign(dir);
      const old=rail.firstElementChild,into=plateFor(n);
      into.style.transform="translateX("+step*100+"%)";
      rail.append(into);fit();
      // Keep the existing frame visible until the new photograph is decoded.
      await ready.get(into);
      if(signal.aborted)return;
      if(into.style.visibility==="hidden"){into.remove();busy=false;return}
      sound?.turn();
      if(!reduced.matches){
        pan=rail.animate([{transform:"none"},{transform:"translateX("+(-step*100)+"%)"}],
          {duration:320,easing:"ease-in-out",fill:"forwards"});
        await pan.finished.catch(()=>{});
        if(signal.aborted)return;
        pan.cancel();
      }
      if(old.contains(document.activeElement))host.focus({preventScroll:true});
      old.remove();into.style.transform="none";
      face=n;busy=false;announce();
    }
    function destroy(){
      if(signal.aborted)return;
      abort.abort();watch.disconnect();
      clearTimeout(hintTimer);clearTimeout(hideTimer);pan?.cancel();
      host.remove();behind.forEach(el=>el.inert=false);
      if(home)document.body.removeAttribute("data-looking");
    }
    function finish(action){
      if(signal.aborted||(busy && action!=="back"))return;
      destroy();
      if(prev?.isConnected)prev.focus({preventScroll:true});
      config.onClose?.(action);
    }
    host.addEventListener("click",event=>{
      event.stopPropagation();
      const b=event.target.closest("button");
      if(b?.matches(".lo-back"))return finish("back");
      if(busy || b?.matches(".lo-action"))return;
      if(b?.matches(".lo-turn"))return turn(b.dataset.direction==="right"?1:-1);
      if(b?.matches(".lo-read,.lo-proceed"))return next();
      if(b?.matches(".lo-reveal")){
        if(active)hide();
        show=!show; host.classList.toggle("lo-all",show);
        host.classList.remove("lo-hint");
        b.setAttribute("aria-pressed",String(show));
        q(".lo-reveal span").textContent=show?"Hide outlines":"Show objects";
        return;
      }
      if(b?.matches(".lo-close") || !event.target.closest(".lo-card"))hide();
    },{signal});
    host.addEventListener("keydown",e=>{
      if(e.key==="Tab"){
        const nodes=[...host.querySelectorAll('button,[role="button"]')].filter(n=>n.getClientRects().length && !n.closest("[inert]") && getComputedStyle(n).visibility!=="hidden");
        const i=nodes.indexOf(document.activeElement);
        e.preventDefault();
        nodes[(i+(e.shiftKey?(i<0?0:-1):1)+nodes.length)%nodes.length]?.focus();
      }
      if(e.key==="Escape"){e.preventDefault(); if(active)hide();else finish("back")}
      if(multiple && ["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();turn(e.key==="ArrowLeft"?-1:1)}
      if(canContinue && ["Enter"," "].includes(e.key) && e.target===host){e.preventDefault();next()}
      if(embedded && !multiple && !active && ["ArrowLeft","ArrowRight"].includes(e.key)){
        e.preventDefault();finish(e.key==="ArrowLeft"?"back":"next");
      }
    },{signal});
    if(home)document.body.setAttribute("data-looking","");
    rail.append(plateFor(0));
    for(const view of views.slice(1))picture(imageFor(view),"low");
    const watch=new ResizeObserver(fit);watch.observe(host);
    announce();
    host.focus({preventScroll:true});
    if(config.initial!=null)select(views[0].items[config.initial],rail.querySelectorAll("polygon")[config.initial]);
    return destroy;
  }
  function home(hero){
    let close;
    const enter=initial=>{
      if(close)return;
      close=open(document.body,{home:true,views:[homeMap],initial,onClose:()=>{close=null}});
    };
    const button=hero.querySelector(".lo-open");
    button.innerHTML=icon+"Look around";
    button.onclick=()=>enter();
    const art=hero.querySelector(".film-atmosphere");
    if(art)attach(art,homeMap.items,(_,__,i)=>enter(i));
    return ()=>close?.();
  }
  window.GATES_OBJECTS={home, open, memoryMap, contextMap, boucherViews, viewsFor, picture, imageFor};
})();

;
/* margaret6-room.js */
// Margaret's four optional memories share a single plate. The coordinates
// refer to assets/novel/m00.webp and scale together with the illustration.
(() => {
  "use strict";
  const outlines = {
    medicine: "204,435 222,429 264,430 279,435 274,469 288,473 286,484 277,489 277,526 303,545 316,563 319,577 315,795 306,806 284,814 235,818 191,813 169,806 164,794 164,574 169,555 183,541 206,528 206,487 197,482 197,472 207,468",
    bread: "571,730 578,718 594,711 652,699 692,686 717,685 746,693 749,702 769,715 771,743 757,751 702,763 615,780 601,775 597,767 578,760",
    window: "7,0 207,0 234,114 279,220 333,386 265,403 62,431 2,450",
    stone: "1333,725 1336,707 1355,691 1377,682 1408,677 1444,681 1473,690 1493,704 1506,722 1508,740 1498,755 1481,766 1458,771 1424,771 1385,764 1351,754 1339,744"
  };
  function open(stage, items, seen, select) {
    const host=document.createElement("section");
    host.className="lo-view mh-room lo-hint";
    host.tabIndex=-1;
    host.setAttribute("role","dialog");
    host.setAttribute("aria-modal","true");
    host.setAttribute("aria-label","Look around Mother’s bedroom");
    const hidden=[...stage.children].filter(el=>!el.inert);
    hidden.forEach(el=>el.inert=true);
    host.innerHTML=`
      <div class="mh-frame">
        <svg class="lo-paths" viewBox="0 0 1672 941" preserveAspectRatio="none"></svg>
        <button type="button" class="mh-dixon" data-object="dixon" aria-label="Speak to Dixon">
          <img src="assets/cast/dixon-v6.webp" alt="">
          <span>Dixon</span>
        </button>
      </div>
      <div class="lo-tools">
        <button type="button" data-action="back">Previous line</button>
        <button type="button" class="lo-reveal" data-action="show" aria-pressed="false">Show objects</button>
      </div>
      <div class="mh-guidance">
        <button type="button" class="mh-continue" data-action="dixon">Speak to Dixon</button>
        <div class="mh-list" hidden></div>
      </div>`;
    const q=selector=>host.querySelector(selector);
    const svg=q("svg"), list=q(".mh-list"), reveal=q(".lo-reveal");
    const available=items.filter(item=>!seen.includes(item.inspect));
    for (const item of available) {
      const shape=document.createElementNS("http://www.w3.org/2000/svg","polygon");
      shape.setAttribute("points",outlines[item.inspect]);
      shape.setAttribute("tabindex","0");
      shape.setAttribute("role","button");
      shape.setAttribute("aria-label",item.label);
      shape.dataset.object=item.inspect;
      svg.append(shape);
      // An alternative hit target for the smaller illustrated objects on a phone.
      const button=document.createElement("button");
      button.type="button";
      button.dataset.action=item.inspect;
      button.textContent=item.label;
      list.append(button);
    }
    if(!available.length) reveal.hidden=true;
    const timeout=setTimeout(()=>host.classList.remove("lo-hint"),2100);
    function destroy(){
      clearTimeout(timeout);
      host.remove();
      hidden.forEach(el=>el.inert=false);
    }
    function finish(action){
      destroy();
      select(action);
    }
    host.addEventListener("click",event=>{
      event.stopPropagation();
      const target=event.target.closest("[data-action],[data-object]");
      if(!target)return;
      if(target===reveal) {
        const showing=host.classList.toggle("lo-all");
        host.classList.remove("lo-hint");
        list.hidden=!showing;
        reveal.setAttribute("aria-pressed",String(showing));
        reveal.textContent=showing?"Hide objects":"Show objects";
        return;
      }
      finish(target.dataset.object || target.dataset.action);
    });
    host.addEventListener("keydown",event=>{
      event.stopPropagation();
      if(event.key==="Tab"){
        const nodes=[...host.querySelectorAll("button,[role=button]")].filter(el=>el.getClientRects().length);
        const i=nodes.indexOf(document.activeElement);
        event.preventDefault();
        nodes[(i+(event.shiftKey?(i<0?0:-1):1)+nodes.length)%nodes.length].focus({preventScroll:true});
      }
      if(event.repeat)return;
      if(event.key==="Escape" || event.key==="ArrowLeft") {
        event.preventDefault();
        return finish("back");
      }
      if((event.key==="Enter" || event.key===" ") && event.target.matches("polygon")){
        event.preventDefault();
        finish(event.target.dataset.object);
      }
    });
    window.GATES_PORTRAITS.hint(q(".mh-frame"),()=>finish("dixon"),"Speak to Dixon",86,43);
    stage.append(host);
    host.focus({preventScroll:true});
    return destroy;
  }
  window.GATES_BEDSIDE={open};
})();

;
/* visual-novel.js */
(()=> {
  "use strict";
  const roles = window.GATES_ROLES;
  const state = window.GATES_STATE;
  const audio = window.GATES_EXPLORE_AUDIO;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const art = name => `assets/novel/${name}.webp`;
  const portraits=window.GATES_PORTRAITS;
  const {names,voiceFor,source:portrait,quietPlate}=portraits;
  const $text = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);

  const {picture,imageFor}=window.GATES_OBJECTS;
  const stills=new Set(["wife","jack","cupboard","stone","shield","dawn","lunch","porter","open-window","bread-gift","visit","master-steps","raised","m00"]);
  // Only prepare the first shot of the character the reader points to.
  function preload(role) {
    if(!["margaret","boucher"].includes(role))return;
    const scene=state.findScene(role,roles[role].start);
    const bg=scene?.lines?.[0]?.bg || scene?.bg;
    if(bg)picture(art(quietPlate(bg)),"low");
  }

  // Scene locations for older saved stories.
  const staging = {
    margaret: {
      M01: ["hall","evening"], M02: ["sickroom","evening"], M03: ["sitting","margaret"],
      M04: ["street","margaret"], M05: ["parlour","urgent"],
      helstone: ["parsonage","margaret"], garden: ["garden","margaret"], milton: ["carriage","margaret"],
      classics: ["sitting","hale"], invitation: ["sitting","mother"], "mill-tour": ["mill","margaret"],
      meeting: ["entrance","thornton"], "meeting-bessy": ["lane","bessy"], higgins: ["hearth","higgins"],
      "boucher-visit": ["hearth","boucher"], dinner: ["dinner","thornton"], errand: ["street","margaret"],
      window: ["blinds","urgent"]
    },
    boucher: {
      B01: ["coins","boucher"], B02: ["twilight","boucher"], B03: ["gates","boucher"],
      B04: ["steps","boucher"], B05: ["wall","boucher"],
      home: ["home","boucher"], neighbors: ["home","higgins"], work: ["mill","higgins"],
      higgins: ["hearth","higgins"], news: ["street","boucher"], yard: ["steps","urgent"]
    },
    thornton: {
      J01: ["study","thornton"], J02: ["doorway","thornton"], J03: ["parlour","thornton"],
      J04: ["blinds","thornton"], J05: ["steps","thornton"],
      T01: ["study","mother"], T02: ["parlour","margaret"], T03: ["steps","urgent"], T04: ["yard","faint"],
      preparations: ["study","mother"], mother: ["doorway","mother"], gates: ["blinds","margaret"],
      confrontation: ["steps","urgent"], doorstep: ["entrance","faint"]
    }
  };
  const icons = {
    left:"M14.5 5 7.5 12 14.5 19",
    back:"M9 5 3 11l6 6M3 11h11q7 0 7 8",
    forward:"M4 5 12 12 4 19M12 5l8 7-8 7",
    eye:"M2 12q10-16 20 0-10 16-20 0ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0Z",
    book:"M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v15",
    sound:"M3 9h4l5-5v16l-5-5H3ZM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
    mute:"M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m-6 0 6-6",
    pace:"M3 6h18M3 12h12M3 18h7m8-9 4 3-4 3",
    chat:"M3 4h18v13H10l-6 4v-4H3ZM7 9h10M7 12h7",
    arrow:"M3 12h18m-6-6 6 6-6 6"
  };
  const icon = key => `<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[key]}"/></svg>`;
  const gem = `<svg class="vn-gem" width="34" height="18" viewBox="0 0 34 18" fill="none" aria-hidden="true"><path d="M1 9h14m-9.5 0 3-2 3 2-3 2zM14 9c5 0 9-4 10-8 1 4 4 8 9 8-5 0-8 4-9 8-1-4-5-8-10-8Z" stroke="currentColor"/><path fill="currentColor" d="m24 5 2.8 4-2.8 4-2.8-4z"/></svg>`;
  const control = (key, label, glyph, style="") => `<button type="button" class="vn-control ${style}" data-vn="${key}" aria-label="${$text(label)}">${glyph?icon(glyph):""}<span>${$text(label)}</span></button>`;
  const triangle = `<svg class="vn-triangle" aria-hidden="true" viewBox="0 0 20 15" width="18" height="14"><path d="M1 1h18l-9 9z" fill="currentColor"/><path d="m4 8 6 6 6-6" fill="none" stroke="currentColor"/></svg>`;

  function read(key, fallback=null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch { /* The choices also have an in-memory fallback in state.js. */ }
  }
  const prefsKey = "gates-vn-prefs";
  const prefs = read(prefsKey,{});
  let speed = [20,33,50].includes(prefs.speed) ? prefs.speed : 33;
  let dispose, mapReading;
  function destroy() { dispose?.(); dispose=null; }

  function shell(record) {
    const person = roles[record.role];
    const title = record.completedAt ? (record.ending?.title || "At the Gates") : person.scenes[record.scene].title;
    return `<section class="vn-stage" data-role="${record.role}" aria-labelledby="vn-title" tabindex="-1">
      <div class="vn-painting" aria-hidden="true"><i class="vn-light"></i></div>
      <div class="vn-shade" aria-hidden="true"></div>
      <nav class="vn-nav" aria-label="Story controls">
        <a class="vn-home" href="#perspectives">${icon("left")}<span>Characters</span></a>
        <div class="vn-slate"><span>${$text(person.name)}</span><h1 tabindex="-1" id="vn-title">${$text(title)}</h1></div>
        ${["boucher","margaret"].includes(record.role)?`<button class="vn-look" type="button" data-vn="look" aria-haspopup="dialog">${icon("eye")}<span>Look around</span></button>`:""}
        <div class="vn-utilities">
          <button type="button" data-vn="sound"></button>
          <button type="button" data-vn="speed"></button>
          <a href="#people/story/${record.role}" class="story-map-link" aria-label="The People of Milton">People</a>
          <a href="#history" aria-label="My history" title="My history">${icon("book")}<span>My history</span></a>
        </div>
      </nav>
      <div class="vn-panel">
        <div class="vn-name">${gem}<span></span>${gem}</div>
        <div class="vn-delivery"><div class="vn-copy"></div></div>
        <div class="vn-bar"></div>
      </div>
    </section>`;
  }

  // Keep the last clause together on a small screen, even for the old longer responses.
  function paginate(line) {
    if (line.text.length <= 164) return [line];
    const parts = line.text.split(/(?<=[.!?])\s+(?=[A-Z“])/u);
    let text = "";
    const pages = [];
    for (const part of parts) {
      if (text && text.length + part.length > 163) { pages.push({...line,text}); text=""; }
      text += (text ? " " : "") + part;
    }
    return [...pages, {...line,text}];
  }

  // Keep scene cuts, interactive stops and sound cues on their own beats.
  // A short stage direction can sit beside a single voice. Two speakers
  // always get separate turns, with the correct name, portrait and avatar.
  const checkpoint=l=>l?.interact || l?.inspect || l?.prelude || l?.observation;
  function readingPages(pages) {
    const plain=line=>line?.text && !checkpoint(line) &&
      !line.sfx && !line.nextDay && !line.impact && !line.pause && !line.more;
    const together=(a,b)=>plain(a) && plain(b) && a.bg===b.bg && a.exploreAfter===b.exploreAfter &&
      a.title===b.title && a.retrospective===b.retrospective &&
      a.intact===b.intact && a.familyHere===b.familyHere;
    const sequence=[];
    for(const [source,line] of pages.entries()){
      const prev=sequence.at(-1);
      if(together(prev,line) && prev.speaker===line.speaker && prev.actor===line.actor &&
          prev.text.length+line.text.length<182){
        prev.text+=" "+line.text;
      }else sequence.push({...line,source});
    }
    const result=[];
    for(const line of sequence){
      const prev=result.at(-1);
      if(together(prev,line) && !prev.lead && prev.text.length+line.text.length<174 &&
          (prev.speaker==="narrator")!==(line.speaker==="narrator")){
        const speaker=prev.speaker==="narrator"?line:prev;
        result[result.length-1]={...speaker,source:prev.source,lead:prev.text,
          leadVoice:prev.speaker,text:line.text,tailVoice:line.speaker};
      }else result.push(line);
    }
    return result;
  }

  function mount(main, record, refresh) {
    let sound = audio?.enabled ?? (read(prefsKey,{}).sound !== false);
    const stage=main.querySelector(".vn-stage");
    const $=sel=>stage.querySelector(sel);
    const painting=$(".vn-painting"), body=$(".vn-copy"), bar=$(".vn-bar");
    const delivery=$(".vn-delivery");
    const figure=document.createElement("div");
    figure.className="vn-figure";
    const role=record.role, person=roles[role], ending=!!record.completedAt;
    const sceneId=ending ? (record.handoff ? (role==="margaret"?"window":record.trail[0].scene==="T01"?"T04":"doorstep") : record.trail.at(-1).scene) : record.scene;
    let scene=state.findScene(role,sceneId,ending ? record.trail.slice(0,-1) : record.trail,record.seen,record.preludeChoice) || {};
    const objects=window.GATES_OBJECTS;
    const map=window.GATES_OBJECT_MAPS?.[sceneId];
    const place=staging[role][sceneId]?.[0] || scene.bg || "yard";
    const balanced=state.edition(record)==="v3";
    const deluxe=state.edition(record)==="deluxe";
    const direct=balanced || deluxe;
    const bookmark="gates-vn-cursor:"+role+(deluxe ? ":deluxe" : balanced ? ":v3" : role==="thornton" && state.edition(record)==="original" ? ":original":"");
    const last=read(bookmark);
    const samePage=last?.id===record.id && last?.scene===sceneId && !ending;
    const isNewJohn=role==="thornton" && /^T0/.test(sceneId);
    const observationId = ending && balanced && role==="thornton" ? "T04" : scene.observationId || (isNewJohn ? sceneId : null);
    let draft=record;
    const compact=deluxe && (role==="margaret" || role==="boucher");
    const arrange=pages=>compact ? readingPages(pages) : pages;
    const rawLines = () => (scene.lines || window.GATES_READING_LINES[role]?.[sceneId] ||
      [{speaker:"narrator",text:scene.caption || scene.text?.join(" ") || person.bioLine}])
      // All four bedside markers share one visit. Each remains addressable by state.inspect.
      .filter((line,i,items)=>!line.bedroom || !items[i-1]?.bedroom)
      .map(line=>({...line, text:line.byAnswer?.[record.trail.at(-1)?.index] ?? line.text ?? ""}))
      .flatMap(line=>{
        const pages=paginate(line);
        // A long line can span two screens. Explore only after its last page.
        if(line.exploreAfter)pages.push({observation:line.exploreAfter});
        return pages;
      });
    const loadLines=()=>arrange(rawLines());
    let lines=loadLines();
    const lookMap=()=>map || window.GATES_THORNTON2?.houseMap?.(sceneId,current()[index],scene.bg) ||
      objects.contextMap?.(sceneId,lines[index]?.bg || scene.bg);
    let inspectionLocation=place;
    const stop = new AbortController();
    const {signal}=stop;
    let clock, pause, lastTap=0, typing=false, onFinish, aside=null, closeView, ambient, transition;
    let bgTransition, actorTransition, copyTransition, shot=0;
    // Keep Margaret's last decision in the draft while its consequences play.
    // Replaying an already completed ending must never change its saved run.
    const pendingEnding=()=>!ending && sceneId==="MD04" && scene.options[draft.selected]?.ending;
    let phase = ending || pendingEnding() ? "ending" : record.selected!==null ? "feedback" :
      samePage && ["question","choices"].includes(last.phase) ? last.phase : "narration";
    let index = samePage && last.phase===phase ? last.index : 0;
    const embeddedStory=role==="boucher" && deluxe;
    if(embeddedStory && samePage && phase==="narration" && !last.embedded){
      // Before V10 the wife and Jack occupied their own two pages. Other
      // chapters gained visits, but their old spoken page numbers stay valid.
      if(sceneId==="BD01")index=index>1 ? index-1 : index;
      else index=rawLines().flatMap((line,i)=>line.observation?[]:[i])[index] ?? 0;
    } else if(samePage && sceneId==="BD04" && phase==="narration" && last.embedded && !last.shieldStop){
      // V10 bookmarks include the stone, but not the new stop after Margaret runs out.
      const shield=rawLines().findIndex(line=>line.observation==="shield");
      if(shield>=0 && index>=shield)index++;
    }
    // V15 stored positions in the original sequence. Resolve either half
    // of a joined page to its start, including an open bedside memory.
    if(compact && samePage && last.phase===phase && !last.grouped && Number.isInteger(index)){
      index=Math.max(0,current().findLastIndex(line=>line.source<=index));
    }
    // Legacy MD01 narration cursors used different scene cuts. Existing conflict
    // choices and feedback stay valid, but don't let a stale offset skip the prelude.
    if (sceneId==="MD01" && phase==="narration" && !Number.isInteger(draft.preludeChoice)
      && index>lines.findIndex(l=>l.prelude)) index=lines.findIndex(l=>l.prelude);
    if (samePage && phase==="narration" && last.memory && lines[index]?.inspect) {
      const memory = scene.lines.find(l=>l.inspect===last.memory && (l.bedroom || lines[index].inspect===last.memory));
      if (memory && draft.seen?.includes(memory.inspect)) {
        aside={ origin:index, memoryOf:memory.inspect, lines:memory.memory.flatMap(paginate) };
        index=last.page;
      }
    }
    // A visit to People is temporary. Never rewrite an old completed story
    // or its draft cursor just to remember a quotation or an ending page.
    if(mapReading?.id===record.id && mapReading.sceneId===sceneId && mapReading.ending===ending) {
      ({phase,index,aside}=mapReading);
    }
    mapReading=null;
    $(".story-map-link").addEventListener("click",()=>{
      mapReading={id:record.id,sceneId,ending,phase,index,aside};
    },{signal});
    const atPrelude = () => !aside && phase==="narration" && !!lines[index]?.prelude;
    const afterDecision = () => role==="margaret" && deluxe && !aside &&
      phase==="narration" && !index && draft.trail.length>0;
    let locked=false;
    function cancelText() {
      cancelAnimationFrame(clock);
      clearTimeout(pause);
      if(typing)window.CSS?.highlights?.delete("vn-unread");
      typing=false;
      onFinish=null;
      stage.removeAttribute("data-typing");
    }
    function stopSound() { ambient?.pause(); ambient=null; }
    document.addEventListener("visibilitychange",()=>{
      if(!ambient) return;
      if(document.hidden) ambient.pause();
      else if(sound && !ambient.ended) ambient.play().catch(()=>{});
    },{signal});
    dispose=()=>{
      stop.abort();
      closeView?.();
      clearPortrait();
      bgTransition?.cancel();
      copyTransition?.cancel();
      clearTimeout(transition);
      stopSound();
      cancelText();
    };
    function settings() {
      audio.setEnabled(sound);
      const button=$('[data-vn="sound"]');
      button.innerHTML=icon(sound?"sound":"mute");
      button.setAttribute("aria-pressed",String(sound));
      button.title=sound?"Mute sound":"Turn sound on";
      button.setAttribute("aria-label",button.title);
      const pace=$('[data-vn="speed"]');
      const label=({20:"Fast",33:"Normal",50:"Slow"})[speed];
      pace.innerHTML=`${icon("pace")}<span>${label}</span>`;
      pace.title=`Text speed · ${label} (${speed} ms)`;
      pace.setAttribute("aria-label",pace.title);
    }
    function playAmbient(key,loop=false) {
      const info=window.GATES_CONTENT.sounds[key];
      if (!info || !sound) return;
      stopSound();
      ambient=new Audio("assets/"+info.file);
      ambient.loop=loop;
      ambient.volume=loop ? .08 : .14;
      if(!document.hidden) ambient.play().catch(()=>{});
    }
    function endingLines() {
      const finale=record.ending || pendingEnding();
      if (finale?.lines?.length) return arrange(finale.lines.flatMap(paginate));
      if (balanced) {
        const endingShots = {
          margaret:[["steps","urgent"],["yard","faint"]],
          boucher:[["yard","boucher"],["twilight","boucher"]],
          thornton:[["yard","margaret"],["stairs","mother"]]
        };
        return [{speaker:"inner",text:record.trail.at(-1).result},
          ...person.coda.map((line,i)=>({bg:endingShots[role][i]?.[0], actor:endingShots[role][i]?.[1], ...line}))];
      }
      if (role==="margaret" && record.handoff) {
        return window.GATES_READING_ENDINGS.margaret.map((line,i)=>({...line,
          bg:i===0?"stairs":i===1?"blinds":i<8?"steps":i===8?"alley":"yard",
          actor:i===3?"thornton":i<7?"urgent":i===7?"faint":i===8?"thornton":"margaret"}));
      }
      return paginate({speaker:"narrator", text:record.handoff?.result || record.trail.at(-1).result,
        actor:role==="boucher"?"boucher":"margaret", bg:"yard"});
    };
    function feedbackLines() {
      const chosen=scene.options[draft.selected];
      if (chosen.after?.length) return arrange(chosen.after.flatMap(paginate));
      if(balanced) return [{speaker:"inner",text:chosen.result}];
      const reaction = {
        helstone:["hale","margaret","margaret"], dinner:["thornton"], invitation:["mother","margaret"],
        home:["boucher","boucher","higgins"], work:["higgins"], higgins:["higgins","bessy"]
      }[sceneId]?.[draft.selected];
      return [{speaker:isNewJohn?"inner":"narrator", text:chosen.result, actor:isNewJohn ? undefined : reaction,
        bg:sceneId==="home" ? ["home","mill","hearth"][draft.selected] : undefined},...(scene.afterLines || [])].flatMap(paginate);
    }
    function current() {
      if(aside) return aside.lines;
      switch(phase) {
        case "narration": return lines;
        case "feedback": return feedbackLines();
        case "ending": return endingLines();
        default: return [{speaker:"question",text:scene.question || "What will you do?"}];
      }
    }
    const actorFor=line=>portraits.actorFor(line,sceneId,role);
    function primeNext(sequence) {
      const upcoming=sequence.slice(index+1,index+4);
      // Once the choice is known we can warm the start of the correct branch
      // during its feedback, without advancing the save or guessing an answer.
      if(deluxe && phase==="feedback" && !aside && upcoming.length<3){
        const next=scene.options[draft.selected]?.next;
        if(next && next!=="end"){
          const trail=[...draft.trail,{scene:sceneId,index:draft.selected}];
          const branch=state.findScene(role,next,trail,draft.seen,draft.preludeChoice);
          if(branch?.lines?.length)upcoming.push(branch.lines[0]);
        }
      }
      if((phase==="choices" || atPrelude()) && !aside)for(const option of (atPrelude()?person.prelude:scene).options){
        const first=option.after?.[0] || option.ending?.lines?.[0];
        if(first)upcoming.push(first);
      }
      // Do not compete with the current scene on a cold connection.
      let backdrop, speaker;
      const currentBG=quietPlate(stage.dataset.bg);
      for(const line of upcoming) {
        if(line.observation)backdrop??=art(line.observation);
        else if(line.bedroom){speaker??=portrait("dixon-v6");backdrop??=art("m00");}
        else if(line.inspect)backdrop??=imageFor(objects.memoryMap(line));
        else if(line.bg && quietPlate(line.bg)!==currentBG)backdrop??=art(quietPlate(line.bg));
        if(checkpoint(line))break;
        const who=actorFor(line);
        if(who!=="none" && who!==stage.dataset.actor)speaker??=portrait(who);
        if(backdrop && speaker)break;
      }
      if(backdrop)picture(backdrop,"low");
      if(speaker)picture(speaker,"low");
    }
    function clearPortrait() {
      actorTransition?.cancel();
      actorTransition=null;
      figure.replaceChildren();
      figure.remove();
      portraits.avatar(delivery,"none");
      stage.dataset.actor="none";
    }
    function visual(line,sequence,onReady) {
      const id=++shot,character=actorFor(line);
      if(character!==stage.dataset.actor)clearPortrait();
      let location=line.bg ?? place;
      if(!aside && phase==="narration"){
        if(sceneId==="news" && index>0) location="gates";
        if(sceneId==="window" && index>0) location="parlour";
        if(sceneId==="yard" && index===0) location="entrance";
        if(sceneId==="J03" && index===2) location="blinds";
        if(sceneId==="J04" && index===2) location="stairs";
        if(sceneId==="M03" && index===0) location="sickroom";
        if(sceneId==="M05" && index===0) location="blinds";
        if(sceneId==="B01" && index===2) location="home";
        if(sceneId==="B05" && index===2) location="steps";
        if(sceneId==="T01" && index>=1 && index<=3) location="bills";
        if(sceneId==="T01" && index>=4) location="doorway";
        if(sceneId==="T02" && index===0) location="lock";
        if(sceneId==="T02" && index===1) location="sofa";
        if(sceneId==="T04" && index===0) location="alley";
      }
      if(!aside && ["question","choices","feedback"].includes(phase)){
        if(sceneId==="T02" && !line.bg) location="stairs";
        if(sceneId==="T03" && !line.bg) location="wall";
        if(sceneId==="news") location="gates";
      }
      inspectionLocation=location;
      const frozen=stills.has(location) || !!line.freeze;
      const detail=stage.dataset.detail;
      const closeup=detail==="medicine"?"md-0":detail==="bread"?"md-1":null;
      const background=picture(art(closeup || quietPlate(location)));
      const cast=character!=="none" ? picture(portrait(character)) : null;
      const currentShot=()=>!signal.aborted && id===shot;
      function showActor(img) {
        if(!img || !currentShot() || stage.dataset.actor===character)return;
        img.className="vn-actor";
        img.alt=names[line.speaker] || names[character] || "";
        img.dataset.actor=character;
        figure.replaceChildren(img);
        stage.dataset.actor=character;
        painting.after(figure);
        portraits.avatar(delivery,character);
        if(!reduced.matches && !frozen)actorTransition=img.animate([{opacity:.65,translate:"7px 0"},{opacity:1,translate:"0 0"}],{duration:175,easing:"ease-out"});
      }
      function reveal(img,portraitImage) {
        if(!currentShot())return;
        stage.removeAttribute("data-waiting");
        stage.dataset.bg=location;
        if(role==="margaret")window.GATES_THORNTON2?.dressWindow?.(painting,sceneId,line,location);
        stage.toggleAttribute("data-still",frozen);
        if(img && img.parentNode!==painting){
          // Retain the complete previous scene until the new image is decoded.
          bgTransition?.cancel();
          img.className="vn-bg";
          img.alt="";
          painting.querySelector(".vn-bg")?.remove();
          painting.prepend(img);
          if(!reduced.matches && !frozen)bgTransition=img.animate([{opacity:.85},{opacity:1}],{duration:240,easing:"ease-out"});
        }
        if(cast)showActor(portraitImage);
        primeNext(sequence);
        onReady();
      }
      if(background.decoded && (!cast || cast.decoded))reveal(background.img,cast?.img);
      else {
        // Match both dialogue and sound to the decoded shot, even on a slow
        // network. The previous photograph stays until the next one is ready.
        stage.setAttribute("data-waiting","");
        Promise.all([background.ready,cast?.ready]).then(([bg,img])=>reveal(bg,img));
      }
    }
    function type(line) {
      const element=$(".vn-text");
      if(!element) return;
      element.setAttribute("aria-label",line.text);
      const span=document.createElement("span");
      span.setAttribute("aria-hidden","true");
      element.append(span);
      if(reduced.matches) { span.textContent=line.text; return; }
      // Lay out the whole sentence once. Revealing the ink with a live Range
      // avoids reflow on every letter and words jumping between lines.
      const highlight=window.CSS?.highlights && window.Highlight && CSS.supports("selector(::highlight(vn-unread))");
      const node=document.createTextNode(highlight ? line.text : "");
      span.append(node);
      let hidden;
      if(highlight){
        hidden=new Range();
        hidden.selectNodeContents(node);
        CSS.highlights.set("vn-unread",new Highlight(hidden));
      } else element.dataset.line=line.text;
      let pos=0, due=performance.now()+(line.pause||0);
      typing=true;
      stage.dataset.typing="";
      function finish() {
        cancelText();
        if(!hidden)node.data=line.text;
      }
      onFinish=finish;
      function letter(now) {
        if(now>=due) {
          if(pos>=line.text.length || reduced.matches)return finish();
          const ch=String.fromCodePoint(line.text.codePointAt(pos));
          audio?.letter?.(line.speaker,ch);
          pos+=ch.length;
          if(hidden)hidden.setStart(node,pos);
          else node.appendData(ch);
          const delay=/[—…]/.test(ch)?220:/[。！？.!?]/.test(ch)?160:/[，,]/.test(ch)?60:ch==="\n"?0:speed;
          // Never dump a backlog of strokes after tab suspension.
          due=Math.max(now-speed,due)+(pos===line.text.length?120:delay);
        }
        if(due-now>45)pause=setTimeout(()=>{clock=requestAnimationFrame(letter)},due-now-16);
        else clock=requestAnimationFrame(letter);
      }
      letter(performance.now());
    }
  
    function observations() {
      return observationId ? window.GATES_OBSERVATIONS[observationId] : scene.explore;
    }
    function nextLabel(atEnd) {
      if (aside) return atEnd?(aside.memoryOf==="gate"?"Continue":"Return"):"Next";
      if (phase==="ending") return atEnd?"See my results":"Next";
      if (phase==="question") return scene.handoff ? "Continue" : "Show choices";
      if (phase==="feedback") return atEnd?"Continue":"Next";
      if (phase==="narration" && lines[index+1]?.prelude) return "Answer Mother";
      if (phase==="narration" && lines[index+1]?.observation) return "Next";
      if (phase==="narration" && checkpoint(lines[index+1])) return "Look around";
      return atEnd ? (direct?"Show choices":scene.handoff?"Continue":"See question") : "Next";
    }
    function tools(atEnd) {
      const response=phase==="feedback" || !!pendingEnding();
      stage.toggleAttribute("data-final-detail", !!aside && atEnd && !index);
      const previous = aside ? !aside.objects :
        index>0 || phase==="question" || phase==="choices" || response || (!ending && draft.trail.length);
      let actions="";
      if(previous) {
        let name="Back";
        if(!index && aside) name="Back to story";
        else if(!index && response) name="Change choice";
        else if(!index && phase==="narration" && !afterDecision()) name="Previous choice";
        actions+=control("back",name,"back","vn-previous");
      }
      if(afterDecision()) actions+=control("reselect","Previous choice");
      if(!aside && role==="margaret" && deluxe && index && response)
        actions+=control("reselect","Change choice");
      const canExplore=!aside && phase==="narration" && !atPrelude() &&
        !checkpoint(lines[index+1]) && (lookMap() || observations()?.length);
      if(role==="margaret") $(".vn-look").hidden=!canExplore;
      if (!aside && phase==="narration" && !atPrelude()){
        if(role==="thornton" && canExplore) actions+=control("look","Look around","eye");
        if(scene.quote && !lines[index].title) actions+=control("quote","Original line","book");
        if(!atEnd) {
          const pending=lines.slice(index+1).findIndex(checkpoint);
          if(pending!==0) actions+=control("skip",pending>0?"Skip ahead":direct?"To choices":scene.handoff?"Skip ahead":"To question","forward");
        }
      }
      if(!aside && (current()[index]?.more || (phase==="narration" && scene.extraLines))) actions+=control("full","Full dialogue","chat");
      if(!aside && deluxe && phase==="feedback" && !atEnd) actions+=control("skip","Skip ahead","forward");
      if (!aside && phase==="ending" && index>0 && observationId==="T04") actions+=control("look","Look around","eye");
      if (!aside && pendingEnding()) {
        if(!atEnd) actions+=control("skip","Skip ahead","forward");
      } else if (!aside && phase==="ending" && !atEnd) actions+=`<a class="vn-control" href="#review/${draft.id}">${icon("forward")}Results</a>`;
      if (aside?.source?.href) actions+=`<a class="vn-control" href="${$text(aside.source.href)}" rel="noopener" target="_blank">${icon("book")}${$text(aside.source.chapter)} ↗</a>`;
      const next=((phase==="choices" && !aside) || atPrelude()) ? "" : ending && atEnd ?
        `<a class="vn-next" href="#review/${draft.id}">See my results ${icon("arrow")}</a>`:
        `<button type="button" class="vn-next" data-vn="next"><span>${nextLabel(atEnd)}</span>${triangle}</button>`;
      stage.toggleAttribute("data-next-look",!!next && nextLabel(atEnd)==="Look around");
      bar.innerHTML=`<div class="vn-actions">${actions}</div>${next}`;
    }

    function paint(complete=false) {
      cancelText();
      body.scrollTop=0;
      const sequence=current();
      if(!Number.isInteger(index) || !sequence[index]) index=0;
      const line={...sequence[index],speaker:voiceFor(sequence[index])};
      if(!ending && (!aside || aside.memoryOf)) save(bookmark,{id:draft.id,scene:sceneId,phase,
        ...(embeddedStory?{embedded:true}:{}),...(compact?{grouped:true}:{}),
        ...(sceneId==="BD04"?{shieldStop:true}:{}),
        index:aside?.origin ?? index,...(aside?.memoryOf ? { memory:aside.memoryOf,page:index } : {})});
      stage.dataset.phase=aside?"details":atPrelude()?"choices":phase;
      stage.dataset.scene=sceneId;
      stage.dataset.voice=line.speaker;
      stage.dataset.detail=aside?.memoryOf && index===0 ? aside.memoryOf : "";
      stage.toggleAttribute("data-prelude",atPrelude());
      stage.toggleAttribute("data-impact",!!line.impact && !complete);
      stage.toggleAttribute("data-next-day",!!line.nextDay && !complete);
      stage.toggleAttribute("data-breeze",line.sfx==="leaves" && !!aside?.memoryOf && !complete);
      if(!aside) $("#vn-title").textContent=line.title || (ending?record.ending?.title || "At the Gates":pendingEnding()?.title || scene.title);
      stage.toggleAttribute("data-memory",!!line.retrospective);
      if(line.bedroom && !aside) {
        openBedside();
        return;
      }
      if(checkpoint(line) && !aside && !line.prelude) {
        openObjects(line);
        primeNext(sequence);
        return;
      }
      const tag = atPrelude() ? "Prologue" : aside?.name || (line.speaker==="question" ?
        (scene.handoff?"Continue":"Decision "+(draft.trail.length+1)+(balanced?" of 5":"")):
        line.speaker==="inner"?person.name : names[line.speaker] || person.name);
      $(".vn-name span").textContent=tag;
      tools(index===sequence.length-1);
      if((phase==="choices" || atPrelude()) && !aside) {
        const options=atPrelude()?person.prelude.options:scene.options;
        body.innerHTML=`<p class="vn-prompt" id="vn-q">${$text(line.text)}</p>
          <div class="vn-options" role="group" aria-labelledby="vn-q">
          ${options.map((option,i)=>`
            <button type="button" data-option="${i}"${atPrelude() && draft.preludeChoice===i?' aria-pressed="true"':""}>${options.length>1?`<b aria-hidden="true">${"ABCD"[i]||i+1}</b>`:""}<span>${$text(option.label)}</span></button>`).join("")}
          </div>`;
      } else if(aside?.objects){
        body.innerHTML=`<div class="vn-options vn-details">${observations().map((obj,i)=>`<button type="button" data-detail="${i}">${$text(obj.label)}</button>`).join("")}</div>`;
      } else {
        // Give the first sentence immediately. Type the reply or consequence
        // in reading order, without requiring a second tap for the same beat.
        const lead=line.lead ? `<p class="vn-lead" data-kind="${line.leadVoice}">${$text(line.lead)}</p>` : "";
        body.innerHTML=`${lead}<p class="vn-text" role="status" data-kind="${line.tailVoice || line.speaker}"></p>`;
        if(complete) $(".vn-text").textContent=line.text;
      }
      copyTransition?.cancel();
      visual(line,sequence,()=>{
        if(line.sfx==="silence")stopSound();
        else if(line.sfx && !complete)audio.cue(line.sfx==="leaves" && aside?.memoryOf ? "wheels" : line.sfx);
        if(phase==="ending" && deluxe && role==="margaret" && !complete && (index===0 || (line.impact && !ambient))){
          playAmbient("gates-approach",true);
        }
        if(!complete && body.querySelector(".vn-text"))type(line);
        if(!reduced.matches && !complete)copyTransition=body.animate([{opacity:.5},{opacity:1}],{duration:160});
      });
      if(document.activeElement===document.body || !document.activeElement?.isConnected) stage.focus({preventScroll:true});
    }

    function jump(where,number=0,complete=false) {
      aside=null;
      phase=where;
      index=number;
      paint(complete);
    }
    function closeDetails() {
      if(!aside) return;
      jump(phase,aside.origin,true);
    }
    function showDetails(extra){
      aside={origin:aside?.origin??index,...extra};
      index=0;
      paint();
    }
    function enterObservation() {
      cancelText();
      ++shot;
      stage.removeAttribute("data-waiting");
      clearPortrait();
      stage.dataset.voice="observation";
    }
    function updateScript(update){
      if(!update || update.id!==draft.id || update.scene!==sceneId || update.selected!==null){
        refresh();
        return false;
      }
      draft=update;
      scene=state.findScene(role,sceneId,draft.trail,draft.seen,draft.preludeChoice);
      lines=loadLines();
      return true;
    }
    function openBedside(){
      enterObservation();
      const items=scene.lines.filter(line=>line.bedroom);
      closeView=window.GATES_BEDSIDE.open(stage,items,draft.seen || [],action=>{
        closeView=null;
        lastTap=performance.now();
        stage.focus({preventScroll:true});
        const memory=items.find(item=>item.inspect===action);
        if(memory){
          if(!updateScript(state.inspect(draft,action)))return;
          return showDetails({memoryOf:action,lines:memory.memory.flatMap(paginate)});
        }
        index+=action==="back"?-1:1;
        paint(action==="back");
      });
    }
    function openObjects(line={}) {
      enterObservation();
      const scripted=!!line.interact;
      const marker=line.inspect?line:null;
      const embedded=!!line.observation;
      const inStory=scripted || marker || embedded;
      const localMap=lookMap();
      const trigger=lines.slice(0,index+1).filter(l=>l.interact).length;
      const views=embedded ? objects.boucherViews(sceneId,line.observation,true) :
        scripted?objects.viewsFor(draft,line.interact,trigger):
        (!marker && localMap?.views) ||
        [marker?objects.memoryMap(marker):localMap.variants?.[stage.dataset.bg]||localMap.variants?.[scene.bg]||localMap];
      function remember(id) {
        updateScript(state.inspect(draft,id));
      }
      closeView=objects.open(stage,{
        views,script:scripted,goal:line.interact,marker,embedded,onInspect:remember,readOnStage:true,
        onClose(action){
          closeView=null;
          lastTap=performance.now();
          stage.focus({preventScroll:true});
          if(marker && action==="read")return showDetails({memoryOf:marker.inspect,lines:marker.memory.flatMap(paginate)});
          if(inStory)index+=action==="back"?-1:1;
          paint(action==="back" || !inStory);
        }
      });
    }
    function lookAround(target) {
      // Boucher can pause from a line, a decision, feedback or the ending.
      // Keep the exact phase, answer, line and optional quotation in memory.
      if(role==="boucher"){
        // Using the optional button just before a visit opens that same visit once.
        if(!aside && phase==="narration" && lines[index+1]?.observation){
          index++;
          return paint();
        }
        const views=objects.boucherViews(sceneId,inspectionLocation);
        enterObservation();
        closeView=objects.open(stage,{views,onClose(){
          closeView=null;
          lastTap=performance.now();
          paint(true);
          stage.focus({preventScroll:true});
        }});
        return;
      }
      if(lookMap())return openObjects();
      if((target || observationId) && window.VN_OBSERVE) {
        enterObservation();
        const host=document.createElement("div");
        host.className="vn-observation";
        stage.append(host);
        const behind=Array.from(stage.children).filter(el=>el!==host);
        behind.forEach(el=>el.inert=true);
        const trigger=target ? lines.slice(0,index+1).filter(l=>l.interact).length : 0;
        closeView=window.VN_OBSERVE.open(host,{...draft,scene:observationId || sceneId,version:state.edition(draft)},{speed,audio,target,trigger,onClose(_,activated){
          closeView=null;
          host.remove();
          behind.forEach(el=>el.inert=false);
          lastTap=performance.now();
          stage.focus({preventScroll:true});
          if(target) index+=activated ? 1 : -1;
          paint(!activated);
        }});
      } else {
        showDetails({objects:true,name:"Look around",lines:[{speaker:"narrator",text:""}]});
      }
    }
    function back() {
      if(index>0) { index--; paint(true);return; }
      if(aside) return closeDetails();
      if(phase==="choices") return direct ? jump("narration",lines.length-1,true) : jump("question",0,true);
      if(phase==="question") return jump("narration",lines.length-1,true);
      if(ending || (draft.selected===null && !draft.trail.length)) return;
      changeChoice(afterDecision());
    }
    function changeChoice(replay=false) {
      const undone=state.undo(draft);
      if(!undone || undone.id!==draft.id) return refresh();
      const target={id:draft.id,scene:undone.scene,phase:"choices",index:0};
      if(replay) {
        // Back crosses the scene boundary one line at a time. Previous choice
        // skips the response altogether. Both leave only one answer on file.
        const previous=draft.trail.at(-1);
        if(undone.scene!==previous.scene || undone.selected!==null) return refresh();
        const restored=state.select(undone,previous.index);
        if(restored?.selected!==previous.index || restored.id!==draft.id) return refresh();
        const prior=state.findScene(role,restored.scene,restored.trail,restored.seen,restored.preludeChoice);
        target.phase="feedback";
        target.index=(prior.options[previous.index].after?.flatMap(paginate).length || 1)-1;
      }
      save(bookmark,target);
      if(location.hash.startsWith("#feedback/")) location.replace("#story/"+role);
      else refresh();
    }
    function finishScene() {
      const result=state.advance(draft);
      save(bookmark,null);
      if(result.completed) location.replace((pendingEnding()?"#review/":"#ending/")+result.completed.id);
      else if(location.hash.startsWith("#feedback/")) location.replace("#story/"+role);
      else refresh();
    }
    function choose(i) {
      if(atPrelude()){
        if(!person.prelude.options[i] || !updateScript(state.choosePrelude(draft,i)))return;
        index++;
        lastTap=performance.now();
        paint();
        return;
      }
      if(aside || phase!=="choices" || !scene.options[i]) return;
      const update=state.select(draft,i);
      if(!update || update.id!==draft.id || update.scene!==sceneId || update.selected!==i) return refresh();
      draft=update;
      const last=scene.options[i].next==="end";
      const after=()=>{
        locked=false;
        if(pendingEnding()) jump("ending");
        else if(last) finishScene();
        else jump("feedback");
      };
      if(reduced.matches) return after();
      locked=true;
      const item=$(`[data-option="${i}"]`);
      item?.classList.add("vn-chosen");
      $(".vn-copy").animate([{opacity:1},{opacity:0,translate:"0 5px"}],{delay:100,duration:150});
      transition=setTimeout(after,250);
    }
    function advance() {
      if(atPrelude())return;
      if(typing){ onFinish();return; }
      if(aside?.objects) return closeDetails();
      if(index+1<current().length) { index++;paint();return; }
      if(aside?.memoryOf==="gate")return jump(phase,aside.origin+1);
      if(aside) return closeDetails();
      if(phase==="narration") jump(direct?"choices":"question");
      else if(phase==="question") jump("choices");
      else if(phase==="feedback" || pendingEnding()) finishScene();
      else if(phase==="ending") location.hash="#review/"+draft.id;
    }
    function go() {
      const now=performance.now();
      if (lastTap && now-lastTap<90) return;
      lastTap=now;
      advance();
    }
    function act(key) {
      if(key==="sound" || key==="speed"){
        if (key==="sound"){
          sound=!sound;
          if(!sound) stopSound();
        } else speed=({20:50,33:20,50:33})[speed];
        save(prefsKey,{sound,speed});
        settings();
        if(sound) void audio.unlock();
        return;
      }
      switch(key) {
        case "back": back();break;
        case "reselect": changeChoice();break;
        case "look": lookAround();break;
        case "skip": {
          if(pendingEnding()) return jump("ending",current().length-1,true);
          if(phase==="feedback") return finishScene();
          const stop=lines.findIndex((line,i)=>i>index && checkpoint(line));
          if(stop>=0) jump("narration",stop);
          else jump(direct?"choices":"question");
          break;
        }
        case "quote": showDetails({name:scene.quote.by,source:scene.quote,lines:[{speaker:voiceFor({speaker:scene.quote.by}),actor:scene.quote.by==="Margaret Hale"?"urgent":undefined,text:`“${scene.quote.text}”`} ]});break;
        case "full": showDetails({lines:(current()[index].more || scene.extraLines).flatMap(paginate)});break;
        case "next":
          if(!aside && phase==="narration" && checkpoint(lines[index+1])){
            if(typing)onFinish();
            advance();
          } else go();
          break;
      }
    }
    stage.addEventListener("click",event=>{
      if(locked || closeView || event.target.closest(".vn-observation,.lo-view")) return;
      if(event.target.closest("a")){
        if(event.target.closest(".vn-next") && typing){event.preventDefault();go();}
        return;
      }
      if(sound) void audio.unlock();
      const button=event.target.closest("button");
      if(button?.hasAttribute("data-option")) return choose(Number(button.dataset.option));
      if(button?.hasAttribute("data-detail")) {
        const item=observations()[Number(button.dataset.detail)];
        const text=item.byTheme?.[draft.trail.at(-1)?.theme]||item.text;
        return showDetails({lines:[{speaker:"inner",text}]});
      }
      if(button) return act(button.dataset.vn);
      if(!stage.hasAttribute("data-waiting") && !event.target.closest(".vn-nav") && !aside?.objects && !getSelection()?.toString()) go();
    },{signal});

    document.addEventListener("keydown",e=>{
      if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.repeat||locked||closeView) return;
      if(e.key==="Escape" && aside){e.preventDefault();closeDetails();return;}
      if(e.key==="ArrowLeft"){e.preventDefault();back();return;}
      if(stage.hasAttribute("data-waiting"))return;
      if((phase==="choices" || atPrelude()) && /^[1-4]$/.test(e.key)){choose(Number(e.key)-1);return;}
      if(![" ","Enter","ArrowRight"].includes(e.key)) return;
      if(e.key!=="ArrowRight" && e.target.closest("button,a,summary,select")) return;
      e.preventDefault();
      if(sound) void audio.unlock();
      go();
    },{signal});
    settings();
    if(sound) void audio.unlock();
    paint();
    if(scene.sound && !ending && phase==="narration" && index===0) playAmbient(scene.sound);
  }
  window.GATES_NOVEL={shell,mount,destroy,preload};
})();


;
/* thornton2-data.js */
// John Thornton. Stable question, option, scene and stage identifiers are used by saved readings.
(() => {
  "use strict";
  const option = (id,label,desc,next,result,insight) => ({id,label,desc,next,result,insight});
  const nodes = {
    TQ1: {
      title:"The sixth week", question:"Your workers are on strike for higher pay. What will you do?",
      flag:"q1_strike_choice", choiceId:"Q1_StrikeChoice", sceneId:"T00_Study_Stalemate",
      options:[
        option("ignore_strike","Wait for the strike to end","Keep the mill closed and leave wages unchanged.","T01",
          "The mill stays closed. Some workers are almost out of money and start talking about a riot.",
          "You have two weeks to pay your bill. How long can the workers feed their families without pay?"),
        option("hire_irish","Hire workers from Ireland","Reopen the mill with new workers in place of the strikers.","T01",
          "The new workers arrive at the mill in the morning. The strikers see them go in.",
          "The new workers need jobs. The strikers fear they may lose theirs."),
        option("raise_wage","Raise wages","Agree to the workers’ terms and ask them to return.","T00S",
          "The workers return and the machines start up again. The mill now makes less profit.",
          "The workers now earn more. Who will cover the extra cost?")
      ]
    },
    TQ2: {
      title:"The cost of higher wages", question:"Higher wages have cut your profit. How will you cover the extra cost?",
      flag:"q2_finance_choice", choiceId:"Q2_FinanceChoice", sceneId:"T00S_Study_RaiseWage",
      options:[
        option("cut_wage","Cut wages back to the old rate","Save money on wages without changing cloth prices.","T01",
          "The workers lose the pay rise after just a few days. They go on strike again.",
          "You save money, but you break your promise. Will the workers trust you next time?"),
        option("raise_price","Raise the price of cloth","Keep the higher wages and charge customers more.","T01",
          "Prices rise. The workers still struggle to feed their families, so they go on strike again.",
          "You keep your promise to pay more. How much more can workers buy if prices rise too?")
      ]
    },
    TQ3: {
      title:"At the door", question:"The workers are at your door. What will you do?",
      flag:"q3_confront_choice", choiceId:"Q3_ConfrontChoice", sceneId:"T02_Parlour_Siege",
      options:[
        option("stay_indoor","Stay inside and wait for the cavalry","Keep the door locked to protect your family.","T03",
          "The workers force the door open before the cavalry arrive. You go out to face them.",
          "The locked door protects your family for a while. How do the workers feel as they wait outside?"),
        option("go_out_with_margaret","Go outside and face the workers","Follow Margaret’s advice and meet the crowd on the steps.","T03",
          "You step outside. Margaret follows you, and the crowd grows quieter.",
          "The workers can speak to you directly. Margaret now faces the same danger you do.")
      ]
    },
    TQ4: {
      title:"On the steps", question:"The workers want higher pay. How will you respond?",
      flag:"q4_stance_choice", choiceId:"Q4_StanceChoice", sceneId:"T03_Hall_Steps",
      options:[
        option("refuse_strict","Reject the workers’ demand","Tell them that you alone decide how to run the mill.","T04",
          "The crowd shouts at you. A stone meant for you hits Margaret.",
          "You make your decision clear. What chance do the workers have to change your mind?"),
        option("hesitate","Stay silent until the cavalry arrive","Fold your arms and let the workers wait for an answer.","T04",
          "Your silence angers the crowd. A stone hits Margaret before the cavalry arrive.",
          "You hope the soldiers will protect you. Who faces danger while you wait?"),
        option("threaten_troops","Tell the strikers they’ll never work here again","Warn them that the cavalry are on their way.","T04",
          "The workers step back. Margaret objects to your threat and stands between you and the crowd. No one gets hurt.",
          "The workers depend on you for their wages. How much do you depend on them to keep the mill running?")
      ]
    }
  };

  const allDirections=["forward","right","back","left"];
  const speech=(speaker,text,extra={})=>({speaker,text,...extra});
  const n=(text,extra)=>speech("narrator",text,extra);
  const i=(text,extra)=>speech("inner",text,extra);
  const j=(text,extra)=>speech("thornton",text,extra);
  const m=(text,extra)=>speech("mrs-thornton",text,extra);
  const f=(text,extra)=>speech("fanny",text,extra);
  const a=(text,extra)=>speech("margaret",text,extra);
  const w=(text,extra)=>speech("worker",text,extra);
  const voices={
    narrator:"Narrator", inner:"John Thornton · Inwardly", thornton:"John Thornton",
    "mrs-thornton":"Mrs. Thornton", fanny:"Fanny Thornton", margaret:"Margaret Hale",
    worker:"The workers’ spokesman", outside:"A worker outside", crowd:"A voice in the crowd"
  };
  const stage=(stageId,trigger,lines,onEnd={},gate=()=>true)=>({
    stageId,trigger,beats:typeof lines==="function"?lines:()=>lines,onEnd,gate
  });
  const object=(objectId,direction,name,shape,firstClickText,repeatClickText,extras={})=>({
    objectId,direction:allDirections[direction],name,shape,firstClickText,repeatClickText,
    clickOutput:"strip",type:"item",...extras
  });
  const detail=(id,dir,name,extra={})=>object(id,dir,name,null,"","",{visualOnly:true,...extra});
  const key={isKeyObject:true};
  function scene(sceneId,title,entryMode,viewHeight,art,descriptions,sceneInteractiveObjects,stages,dirs=allDirections){
    const byDirection=values=>Object.fromEntries(dirs.map((d,k)=>[d,values[k]]));
    return {sceneId,title,entryMode,viewHeight,entryDirection:"forward",availableDirections:[...dirs],
      visualDescription:byDirection(descriptions),art:byDirection(art),sceneInteractiveObjects,stages};
  }

  // The pose is part of the room. Speaking portraits and the protagonist's voice are separate.
  const studyLight={tint:"#E8B45C",tintStrength:.35,ambient:.57,rimLight:{color:"#C9974F",strength:.24}};
  const parlourLight={tint:"#B9C6CE",tintStrength:.35,ambient:.62,rimLight:{color:"#D8C08A",strength:.25}};
  const sunLight={tint:"#C9C2AE",tintStrength:.30,ambient:.70,rimLight:{color:"#E0C08A",strength:.30}};
  function pose(poseSpriteId,x,y,lightProfile,interactive=true,w=150,h=40,opacity=.4){
    return {poseSpriteId,anchor:{x,y},scale:1,depthLayer:"mid",depthBlurPx:0,lightProfile,
      contactShadow:{enable:true,w,h,opacity},interactive};
  }
  function actor(character,x,height,scenePose){
    return {type:"character",character,x,height,scenePose,clickOutput:"dialog"};
  }
  const motherAtDoor=interactive=>actor("mother",52,81,pose("pose_doorway_tense",435,1560,studyLight,interactive));
  const fannyStanding=pose("pose_stand_tense_afraid",540,1490,parlourLight);
  const fannyCowering={
    ...pose("pose_cower_sofa_hysterical",540,1490,parlourLight,true,190,56,.45),
    occlusion:{frontSpriteId:"pose_cower_sofa_hysterical_front"}
  };
  const fannyFainted={
    ...pose("pose_collapse_sofa_fainted",540,1490,{...parlourLight,ambient:.56,rimLight:{color:"#D8C08A",strength:.20}},true,280,70,.5),
    occlusion:{frontSpriteId:"pose_collapse_sofa_fainted_front"},crossFadeMs:120
  };
  const prelude="The strike in Milton has lasted six weeks. The mill is empty and the machines are cold. The mill loses money every day. It’s ten at night, and a lamp still burns in Thornton’s study.";
  const t00=scene("T00_Study_Stalemate","A lamp in the study","autoNarration","sit",
    ["desk","door"],[
      "A brass lamp lights the ledger and a bill of exchange on a leather-topped mahogany desk.",
      "A narrow band of lamplight falls through the study door. Mother stands just inside the doorway."
    ],[
      object("t00_ledger",0,"Open ledger","ledger","One day without work costs me a quarter of the profit I make in three months. I checked the figures twice.","The ledger is still open on the same page. The ink has dried."),
      object("t00_bill",0,"Bill of exchange","bill","I have three bills to pay. The first is due in fourteen days. I know the amount by heart.","I’ve handled the bill so often that the edges are worn."),
      object("t00_lamp",0,"Oil lamp","lamp","Half the wick is gone. If I fill the lamp again, it will last until dawn.","The flame flickers and sends a shadow up the wall.",key),
      detail("t00_mother_door",2,"Mother",{...motherAtDoor(false),despawnGate:s=>s.mother_left||s.mother_talk_done})
    ],[
      stage("T00_S0","auto",[
        n("Two papers lie on your desk. One lists the losses since work stopped. The other is a bill due in fourteen days."),
        n("You turn the bill over, glance at the back, then lay it face up again.",{action:"bill"})
      ],{setFlags:["desk_shot_done"],autoTurnTo:"back",nextStage:"T00_S1"},s=>s.prelude_played),
      stage("T00_S1","auto",[
        m("John, do you plan to sleep tonight?"),
        j("Mother, the strike has lasted six weeks. I have to pay this bill in fourteen days."),
        m("What will you do?"),
        j("If I pay them what they want, this mill won’t last until next spring."),
        m("Do they know that?"),
        j("They won’t listen to me."),
        m("Then stand firm. A soft heart doesn’t last long in this town."),
        n("She turns and leaves before you can answer.",{setFlag:"mother_left",action:"leave"}),
        i("Mother’s right. But I know what hunger can drive a man to do.")
      ],{setFlags:["mother_talk_done"],nextStage:"T00_S2"},s=>s.desk_shot_done),
      stage("T00_S2","t00_lamp",[
        n("Time for bed.",{action:"sleep"}),
        n("You blow out the lamp and go to bed. You lie awake thinking about the strike.",{action:"lamp"})
      ],{setFlags:["lamp_extinguished"],openChoice:"TQ1"},s=>s.mother_talk_done)
    ],["forward","back"]);

  // The factory captions run before the next scene. The rise alone continues in the daylight study.
  const warning=n("The other mill owners urge you to send for soldiers. You expect trouble tomorrow.");
  nodes.TQ1.branchBeats={
    ignore_strike:[
      j("I won’t give in. Let them strike."),
      n("Several more days pass. The mill stays closed. The workers have almost no money left. You hear that some are planning a riot."),
      i("If they turn to violence, they’ll lose everything they’ve fought for. That suits me."),
      warning
    ],
    hire_irish:[
      j("Let them strike. I’ll bring in workers from Ireland to take their places."),
      n("The Irish workers arrive at your cotton mill in the morning. The news spreads across Milton."),
      n("The local workers are furious that others have taken their jobs. That evening you hear women weeping and men cursing in the street."),
      warning
    ],
    raise_wage:[
      j("I’ll pay them what they ask. That should calm them down."),
      n("The strike ends. The crowd leaves the gates and the machines start up again. The street stays quiet for a few days.")
    ]
  };
  nodes.TQ2.branchBeats={
    cut_wage:[
      j("I can’t afford these wages. I’ll have to cut them back to the old rate."),
      n("The workers get the higher wages for just a few days. They go on strike again when you cut their pay."),
      i("Mother was right. If I give in once, they’ll expect me to do it every time. I won’t make that mistake again.")
    ],
    raise_price:[
      j("I’ll charge more for the cloth to cover the higher wages."),
      i("The workers earn a few more shillings now. But prices have gone up too. Can they buy any more than before?"),
      n("At supper, a mill hand splits one loaf among six people. His children are still hungry. The next morning, the workers strike again.")
    ]
  };
  const t00s=scene("T00S_Study_RaiseWage","The cost of higher wages","autoNarration","sit",
    ["daylight","shelf","door","dayWindow"],[
      "Daylight falls on the red column of the open ledger. The lamp has gone.",
      "One shelf of the dark walnut bookcase stands empty. No new orders have come.",
      "Your mother rests a hand on the door frame without coming in.",
      "Beyond the curtains, the machinery is turning again."
    ],[
      object("t00s_ledger",0,"The red column","red","The red column is longer than it was yesterday. I raised wages but kept the price of cloth the same.","The ledger is still open on the same page."),
      object("t00s_ink",0,"Inkwell","ink","The ink is half dry. It has hardened on the nib.","The inkwell hasn’t moved."),
      object("t00s_shelf",1,"Orders","orders","We have no new orders. Buyers won’t pay enough to cover the higher wages.","The leather ties have come loose."),
      object("t00s_curtain",3,"Window","curtain","The machines are running again. They sound duller than before, as if they’re straining.","I see less smoke than yesterday."),
      detail("t00s_mother",2,"Mother",motherAtDoor(false))
    ],[
      stage("T00S_S0","auto",[
        n("The workers are calmer now. You still charge the same price for cloth, but wages cost more. Your profit falls.")
      ],{openChoice:"TQ2"})
    ]);

  const advice={
    raise_wage:[
      m("John, you must be firm. If you keep giving in, they’ll keep asking for more."),
      j("Don’t worry, Mother. I’ve asked the magistrates to send soldiers."),
      m("You’ve finally done the right thing.")
    ],
    hire_irish:[
      n("Your mother comes in. You tell her the Irish workers are staying at the mill."),
      m("Be ready, John. The local workers will be angry."),
      j("I know. I’ve asked the magistrates to send soldiers."),
      m("Good. Very good.")
    ],
    ignore_strike:[
      m("Stay firm, John. You don’t have to give this mob what they want."),
      j("I haven’t given in, Mother. I’ve asked the magistrates to send soldiers."),
      m("That’s more like it.")
    ]
  };
  const letter="To the Milton magistrates. Workers at the cotton mills here have gathered in numbers. I fear an attack on the mills and houses tomorrow afternoon. I request a troop of cavalry in Marlborough Street before two o’clock.";
  const t01=scene("T01_Study_Letter","A letter at night","autoNarration","sit",
    ["letter","shelf","door","curtains"],[
      "A blank sheet of paper, an envelope, wax, ink and a quill lie on the leather-topped desk. A candle burns low in its brass holder.",
      "Tied bundles of untouched orders line the walnut shelves.",
      "A narrow band of light runs along the sill of the closed door.",
      "Figures pass slowly below a gap in the dark red curtains."
    ],[
      object("t01_quill",0,"Quill","quill","Fresh ink glistens on the nib.","The pen rests at the mouth of the inkwell.",
        {...key,skipIntro:true,spawnGate:s=>!s.writing_finished}),
      object("t01_letter",0,"Sealed letter","envelope","The letter is sealed. The inkwell holds it in place.","The envelope is sealed.",
        {clickOutput:"dialog",speaker:"inner",spawnGate:s=>s.writing_finished}),
      object("t01_curtain",3,"Street beyond the curtains","curtain","People pass in twos and threes, walking slowly.","There are more of them now."),
      detail("t01_seal",0,"Envelope and wax",{spawnGate:s=>s.writing_finished}),detail("t01_ink",0,"Inkwell"),
      detail("t01_bills",0,"Bills"),detail("t01_candle",0,"Candle"),detail("t01_desk",0,"Desk"),detail("t01_shelf",1,"Shelves"),
      object("t01_mrs_t",2,"Mother",null,"The door opens. Mother stands in the doorway and glances at the letter on your desk.","Mother is still at the door.",
        {...key,...motherAtDoor(true),speaker:"narrator",spawnGate:s=>s.writing_finished})
    ],[
      stage("T01_S0","auto",[
        i("They think a riot will scare me into giving them what they want."),
        i("They must be desperate. I should write to the magistrates and ask them to send soldiers.")
      ]),
      stage("T01_WRITE","t01_quill",[
        j(letter,{action:"write"})
      ],{setFlags:["writing_started","writing_finished"]},s=>!s.writing_finished),
      stage("T01_MOTHER_TALK","t01_mrs_t",s=>advice[s.q1_strike_choice]||advice.ignore_strike,
        {nextScene:"T02"},s=>s.writing_finished)
    ]);

  // A renewed strike changes what the workers demand, without erasing the original wage decision.
  const policy=s=>s.q1_replay_choice||s.q1_strike_choice||s.answers?.TQ1;
  // Use the same demand on the steps and in the reader’s choice history.
  function questionFor(id,s){
    if(id==="TQ4" && policy(s)==="hire_irish")
      return "The strikers want you to send the Irish workers home. How will you respond?";
    return nodes[id].question;
  }
  const t02=scene("T02_Parlour_Siege","At the window","autoNarration","stand",
    ["window","sofa","door","stairs"],[
      "Soot covers the sill of a half-open window. Grey daylight filters through the blind.",
      "A red velvet sofa stands beside a dark marble fireplace. A brass clock and candlesticks sit on the mantel.",
      "A heavy wooden door fills a stone arch. A long carpet crosses the hall to a coat stand.",
      "A polished wooden handrail runs along the stone stairs. Coal and logs fill the space below."
    ],[
      object("t02_window",0,"Window","window","The window is half open. A blind covers the glass.","The blind hangs still.",
        {...key,type:"environment",textAfter:[{flag:"window_hit",text:"The glass is cracked. The blind hangs crooked. Shards lie on the sill and floor."}]}),
      object("t02_stone",0,"Stone","stone","Dust from the street clings to the rough stone.","The stone still lies by the window.",{spawnGate:s=>s.window_hit}),
      object("t02_mrs_t",0,"Mother",null,"Your mother stands at the window. Her face is pale.","Your mother is frowning.",
        {...actor("mother",64,74,pose("pose_stand_window_tense",650,1470,parlourLight)),speaker:"narrator",despawnGate:s=>s.family_fade}),
      object("t02_fanny",1,"Fanny",null,"What shall we do? What shall we do?","Fanny is terrified.",
        {...actor("fanny",52,61,fannyStanding),speaker:"fanny",repeatSpeaker:"narrator",despawnGate:s=>s.family_fade,
          poseFor:s=>s.fanny_fainted?fannyFainted:s.glass_broken||s.window_hit?fannyCowering:fannyStanding}),
      object("t02_door",2,"Oak door","door","The heavy oak door is locked. The shouts outside grow louder.","The door shakes. Soot falls from the frame.",{type:"environment"}),
      object("t02_margaret",2,"Miss Hale",null,"You notice Miss Hale in the doorway. Her face is pale.","",
        {...key,...actor("margaret",72,79,pose("pose_stand_doorway_neutral",855,1510,parlourLight)),
          speaker:"narrator",skipIntro:true,spawnGate:s=>s.margaret_spawn&&!s.margaret_intro_played}),
      object("t02_stairs",3,"Stairs","stairs","I wish Mother would take Fanny upstairs.","The workers have come for me.",{type:"environment"}),
      detail("t02_fireplace",1,"Fireplace"),detail("t02_sofa",1,"Sofa"),detail("t02_clock",1,"Clock"),
      detail("t02_coatrack",2,"Coat stand"),detail("t02_alcove",3,"Coal and logs")
    ],[
      stage("T02_S0","auto",[
        n("The next afternoon, you hear people shouting your name in the street.",{sfx:"roar"})
      ]),
      stage("T02_S1","t02_window",[
        n("The street is noisy. You look out of the window."),
        n("A stone smashes through the glass and lands at your feet.",{action:"glass",setFlag:"glass_broken"}),
        f("They’re here! They really are! Mother, they’re here!"),
        f("What shall we do? What shall we do?"),
        j("We’ll wait for the troops."),
        n("Someone hits the door so hard that the whole house seems to shake.",{sfx:"knock"})
      ],{setFlags:["window_hit","margaret_spawn"]},s=>!s.window_hit),
      stage("T02_S2","t02_margaret",[
        n("You notice someone else in the room."),
        n("Miss Hale stands in the doorway. Her face is pale."),
        i("Miss Hale… Margaret! Why is she here? Now she’s trapped too!"),
        j("Miss Hale, I’m sorry you’ve come at such a dangerous time."),
        n("Someone hits the door again.",{sfx:"knock"}),
        j("Mother, Fanny, Miss Hale… you’d better go upstairs. You’ll be safer there."),
        m("John, when will the soldiers come?"),
        j("In twenty minutes."),
        f("Twenty minutes! But they’re nearly in!"),
        n("Fanny cries out, falls into her mother’s arms and faints.",{setFlag:"fanny_fainted",action:"faint"}),
        j("Mother, please take Fanny upstairs."),
        j("Miss Hale, you should go upstairs too. It’s dangerous here.",{setFlag:"family_fade",action:"family-leave"}),
        j("I’m sorry you’re caught up in this. The soldiers will be here soon.")
      ],{setFlags:["family_fade","margaret_intro_played","second_window_trigger"]},s=>s.margaret_spawn&&!s.margaret_intro_played),
      stage("T02_S3","t02_window",s=>[
        n("You walk towards the window. The crowd lets out a roar that barely sounds human.",{sfx:"roar"}),
        ...(policy(s)==="hire_irish"?[
          j("Let them shout! Five more minutes… I hope the Irish workers stay calm."),
          a("Can’t you do something to calm those poor men? It hurts to see them like this.")
        ]:[]),
        j("The soldiers will soon be here. Then they’ll listen to reason."),
        a("Reason!"),
        a("What sort of reason?"),
        j("The only sort that can keep them from turning into beasts."),
        n("Margaret trembles with anger."),
        a("Mr. Thornton, if you’re no coward, go down this instant."),
        a("Go down and face them like a man. Save those poor men."),
        a("These men worked for you. Speak to them as equals. They’re desperate. Don’t let the soldiers hurt them!"),
        a("If you have any courage or honour left, go out and speak to them.")
      ],{setFlags:["window_dialogue_done"],openChoice:"TQ3"},s=>s.second_window_trigger&&!s.window_dialogue_done)
    ]);

  const outside=[
    "Afternoon sunlight falls on the worn stone steps. Hundreds of workers fill the yard below.",
    "The sun has faded the stone railings. A streak of soot marks the pale wall behind them.",
    "The heavy door has dents in it. The bolt is bent and light shines through a gap in the frame.",
    "Workers press against the yard wall. Their wooden clogs strike the stone."
  ];
  const doorLines=[i("This mob will never let us back in."),i("I can’t go back now.")];
  const crowdLines=[n("The workers are furious. They’ve all come for you."),i("God, where are the soldiers?")];
  const appeals=[
    a("Say something before the soldiers get here!"),
    a("Save these poor workers. Don’t let anger ruin everything!"),
    a("Why don’t you speak?"),
    a("Mr. Thornton! This is no time for a joke!")
  ];
  function demand(s,speaker){
    return speech(speaker,policy(s)==="hire_irish"?
      "Send the Irish workers back! We won’t let strangers take our jobs!":
      "Raise our wages! We can’t feed our families on what you pay us!",
      {sfx:"roar"});
  }
  const beforeStance={setFlags:["door_damaged"],allowLookAround:true,openChoice:"TQ4"};
  const t03=scene("T03_Hall_Steps","The threshold","silent","stand",
    ["yard","railing","openDoor","yardWall"],outside,[
      object("t03_door",2,"Damaged door","door",doorLines[0].text,doorLines[1].text,
        {type:"environment",inspectCountKey:"t03_door_inspect_count",clickSequence:doorLines,repeatUseLast:true,
          textAfter:[{flag:"door_damaged",text:"The bolt has snapped. The splinters are startlingly white."}]}),
      object("t03_crowd",0,"The crowd","crowd",crowdLines[0].text,crowdLines[1].text,
        {type:"character",inspectCountKey:"t03_crowd_inspect_count",clickSequence:crowdLines,repeatUseLast:true}),
      object("t03_margaret",0,"Margaret Hale",null,appeals[0].text,"",
        {...actor("margaret",83,69,pose("pose_follow_behind",920,1610,sunLight)),
          speaker:"margaret",spawnGate:s=>s.q3_confront_choice==="go_out_with_margaret",
          inspectCountKey:"t03_margaret_click_count",clickSequence:appeals,repeatUseLast:true})
    ],[
      stage("T03_A","auto",s=>[
        j("No. The cavalry will be here soon. We just have to wait."),
        n("Margaret glares at you. You stay inside."),
        n("The door shakes violently as the men throw themselves against it.",{sfx:"knock",action:"pound"}),
        demand(s,"outside"),
        j("I make that decision!"),
        n("Someone outside curses you. More workers start pounding on the door.",{sfx:"knock"}),
        n("The workers force the door open. The soldiers still haven’t arrived.",{sfx:"gate",action:"burst",setFlag:"door_damaged"}),
        n("The workers glare at you. You have no choice but to step outside.",{action:"steps"}),
        n("The workers are still waiting for an answer to their demand."),
        n("The crowd is angrier than ever.")
      ],beforeStance,s=>s.q3_confront_choice==="stay_indoor"),
      stage("T03_B","auto",s=>[
        j("Very well. Please come downstairs with me, and remember to lock the door."),
        n("You pull the door open. Margaret hurries after you.",{sfx:"wood",action:"open"}),
        i("Where does she find such courage?",{action:"steps"}),
        n("The crowd grows quieter when the workers see the open door."),
        n("You look at the faces below you. Young and old look equally angry."),
        n("They all look hungry too."),
        w("Thornton! At last you’ve come out.",{action:"approach"}),
        demand(s,"worker")
      ],beforeStance,s=>s.q3_confront_choice==="go_out_with_margaret")
    ]);

  const finalQuestion="As a mill owner, what must I truly protect?";
  const reflectionA="I keep thinking about the choices that put Margaret in danger. " + finalQuestion;
  const reflectionB="I keep thinking about the threat I made to my workers. " + finalQuestion;
  const shielding={setFlag:"margaret_shields",action:"shield"};
  const openings={
    refuse_strict:[
      j("No. I decide how to run this mill."),
      n("The workers shout and curse at you again.",{sfx:"roar"})
    ],
    hesitate:[
      j("…",{action:"wait"}),
      n("The workers wait for you to speak."),
      n("Your silence makes them angrier."),
      n("Margaret quietly urges you to answer. You stand with your arms folded, as still as a statue.")
    ],
    threaten_troops:[
      j("The cavalry will be here any moment! You’re rioting. None of you will ever work at this mill again."),
      n("The crowd steps back. A man in the front row mutters a few words. The people behind him look at each other."),
      a("How can you say such a thing?"),
      a("These people depend on this mill for their living. They depend on you!"),
      a("They’re living, breathing human beings!"),
      n("Margaret steps between you and the workers. She spreads her arms and looks straight at them.",shielding),
      i("I wish I hadn’t said that…"),
      i("They depend on me for their wages. I depend on them to keep my mill running.")
    ]
  };
  const injury=[
    n("Men bend down, slip off their clogs and raise them, taking aim at you."),
    n("Margaret rushes between you and the crowd. Her back is to you. Her shoulders shake uncontrollably.",shielding),
    a("No violence! He is one man, and you are many."),
    a("Go home!"),
    a("The soldiers are almost here. Go in peace."),
    a("Go home. Your grievances will be heard."),
    n("A heavy clog flies past you and hits the door frame.",{sfx:"rush"}),
    a("Please! Don’t ruin your lives over this."),
    n("For a moment the crowd stands still."),
    n("Then a sharp stone flies through the air and grazes Margaret’s forehead.",{setFlag:"margaret_hurt",sfx:"impact"}),
    n("She falls in front of you. You catch her.",{action:"collapse"}),
    j("Well done! Hundreds of you against one man!"),
    j("She came here to protect you. She begged you to listen, and you cowards hurt her! Well done indeed!"),
    n("The crowd is stunned. People stir and begin to draw back."),
    speech("crowd","That stone was meant for you! You hid behind a woman!"),
    j("If you want to kill me, do it."),
    j("Even if you beat me to death, you cannot change my decision. You cannot.")
  ];
  const shock=[
    n("The shouting stops. The workers stare at Margaret."),
    n("She stands alone between you and the angry crowd.")
  ];
  function finale(threat){
    const lines=threat?[
      n("A few workers leave, ashamed. Others start to follow."),
      n("Margaret keeps her arms outstretched until the crowd leaves."),
      n("You hear hoofbeats in the distance. The cavalry have finally arrived."),
      i("The men were lucky Margaret stepped in. I still wish the soldiers had punished them."),
      n("You look at Margaret and try to understand what just happened."),
      i(reflectionB)
    ]:[
      n("The workers start to leave."),
      n("You fold your arms and stare at them from the steps."),
      n("The crowd leaves. You hear hoofbeats in the distance. The cavalry have finally arrived."),
      i("Those rioters were lucky. The soldiers should have punished them."),
      n("You look at Margaret’s injury. You feel both grief and anger."),
      i(reflectionA)
    ];
    return lines.map((line,index)=>({
      ...line,finale:true,
      ...(index===0?{action:"finale",setFlag:"crowd_withdrawn"}:{}),
      ...(index===2?{setFlag:"cavalry_heard"}:{})
    }));
  }
  function ending(s){
    const threat=s.q4_stance_choice==="threaten_troops";
    return [...openings[s.q4_stance_choice],...(threat?shock:injury),...finale(threat)];
  }
  // A successful intervention must not record the injury from the other branch.
  const settlement={finish:true,setFlags:["crowd_withdrawn","cavalry_heard","t04_finale_done"]};
  const t04=scene("T04_Steps_Blood","On the steps","silent","stand",
    ["yard"],["The crowd fills the yard. Hard afternoon light cuts across the front row. Fresh scuffs mark the steps."],[],[
      stage("T04_A","auto",ending,settlement,s=>s.q4_stance_choice!=="threaten_troops"),
      stage("T04_B","auto",ending,settlement,s=>s.q4_stance_choice==="threaten_troops")
    ],["forward"]);
  t04.lockLookAround=true;
  function closure(s){
    const threat=s.q4_stance_choice==="threaten_troops";
    return [
      threat?"Margaret held her arms out in front of me until the crowd dispersed.":"A stone meant for me struck Margaret. I caught her as she fell.",
      "The cavalry arrived just after the crowd left.",
      threat?reflectionB:reflectionA
    ];
  }
  window.GATES_THORNTON2={nodes,voices,questionFor,closure,letter,prelude,finalQuestion,scenes:{T00:t00,T00S:t00s,T01:t01,T02:t02,T03:t03,T04:t04}};
})();

;
/* thornton-cinema.js */
// Player-paced camera cuts in the Thornton route. The caller owns the save and the stage.
(() => {
  "use strict";
  const factorySheet = "assets/novel/factory-v6.webp";
  const emptyYard = "assets/novel/quiet-yard.webp";
  const positions = {ignore_strike:"0%", hire_irish:"50%", raise_wage:"100%"};
  function decode(src) {
    const image = new Image();
    image.src = src;
    return image.decode().catch(() => {});
  }
  function layer(parent, className, tag="div") {
    const node = document.createElement(tag);
    node.className = className;
    parent.append(node);
    return node;
  }

  // Elapsed reading time excludes hidden tabs. Abort on route change, including during decode.
  function playback({el, signal, done}, mode) {
    const ctrl = new AbortController();
    let frame = 0, sleeping = false, resume = () => {};
    el.dataset.cinema = mode;
    el.focus({preventScroll:true});
    const stop = () => {
      ctrl.abort();
      cancelAnimationFrame(frame);
      delete el.dataset.cinema;
    };
    signal.addEventListener("abort", stop, {once:true});
    function run(tick) {
      let last = performance.now(), elapsed = 0;
      const advance = now => {
        if (ctrl.signal.aborted) return;
        if (!document.hidden) {
          elapsed += Math.min(120, Math.max(0, now - last));
          const status = tick(elapsed);
          if (status === "hold") {
            // No animation to paint between lines. Resume on player input only.
            sleeping = true;
            return;
          }
          if (status) {
            signal.removeEventListener("abort", stop);
            stop();
            done();
            return;
          }
        }
        last = now;
        frame = requestAnimationFrame(advance);
      };
      resume = () => {
        if (!sleeping || ctrl.signal.aborted) return;
        sleeping = false;
        last = performance.now();
        frame = requestAnimationFrame(advance);
      };
      frame = requestAnimationFrame(advance);
    }
    return {run, signal:ctrl.signal, resume:()=>resume()};
  }

  // The persistent Back button belongs to the outer story, including during
  // the ending when clicks elsewhere on the entire stage mean Continue.
  function controls(host, el, signal, move, back) {
    const bar = layer(host,"jt-film-tools");
    function button(name, label) {
      const item = layer(bar,"jt-film-"+name,"button");
      item.type = "button";
      item.textContent = label;
      return item;
    }
    const skip = button("skip","Skip ahead");
    button("next","Continue →");
    function go(event) {
      const {target, key} = event;
      if (event.type==="click" && target?.closest?.(".jt-top")) return;
      if (event.type==="keydown") {
        if (event.repeat || event.metaKey || event.altKey || event.ctrlKey ||
            !["ArrowLeft","ArrowRight","Enter"," "].includes(key)) return;
        if ((key==="Enter"||key===" ") && target?.closest?.("button")) return;
      }
      event.preventDefault();
      event.stopPropagation();
      if (key==="ArrowLeft" && back) return back();
      move(key==="ArrowLeft" ? "back" : !key && target===skip ? "skip" : "next");
    }
    host.addEventListener("click",go,{signal});
    el.addEventListener("keydown",go,{capture:true,signal});
    return bar;
  }

  // Q1 and the return to Q1 share one locked camera. Q2 deliberately stays on black.
  async function factory(options) {
    const {el, s, choice, reduced, persist} = options;
    const {run, signal, resume} = playback(options, "branch");
    const sunrise = Object.hasOwn(positions,choice);
    const lines = window.GATES_THORNTON2.nodes[sunrise ? "TQ1" : "TQ2"].branchBeats[choice];
    const portrait = options.prepareVoice?.("thornton");
    const film = layer(el,"jt-dawn");
    film.dataset.decision = choice;
    if (sunrise) {
      await decode(factorySheet);
      if (signal.aborted) return;
      film.style.setProperty("--mill-position",positions[choice]);
      const picture = layer(film,"jt-dawn-view");
      picture.setAttribute("aria-hidden","true");
      layer(picture,"jt-dawn-matte");
      const still = layer(picture,"jt-dawn-still");
      layer(still,"jt-dawn-light");
      layer(still,"jt-dawn-mist");
    }
    if(portrait && !portrait.decoded)await portrait.ready;
    if(signal.aborted)return;
    const words = layer(film,"jt-dawn-words");
    words.setAttribute("aria-live","polite");
    let index = Math.max(0,Math.min(s.branchIndex || 0,lines.length-1));
    let caption, outAt, move;
    const bar = controls(film,el,signal,action=>{
      if (outAt || (action==="back" && (!caption || index===0))) return;
      move = action;
      resume();
    },options.back);
    run(time => {
      if (outAt) {
        if (time - outAt < (reduced ? 0 : 320)) return;
        s.branchIndex=0;
        film.remove();
        return true;
      }
      if (!caption && !move && time < (sunrise && !reduced ? 900 : 160)) return;
      if (move==="skip") index=lines.length;
      else if (caption) index+=move==="back" ? -1 : 1;
      if (index>=lines.length) {
        outAt = time || 1;
        bar.hidden = true;
        film.classList.add("jt-dawn-out");
        return;
      }
      const line = lines[index];
      film.dataset.voice=line.speaker;
      words.replaceChildren();
      if (line.speaker!=="narrator") {
        const name=layer(words,"jt-dawn-name","span");
        name.textContent=window.GATES_THORNTON2.voices[line.speaker];
      }
      caption = layer(words,"jt-dawn-line","p");
      caption.dataset.speaker = line.speaker;
      caption.textContent = line.speaker === "thornton" ? "“" + line.text + "”" : line.text;
      options.setVoice?.(line.speaker,null,film,words);
      move = null;
      s.branchIndex = index;
      persist?.();
      return "hold";
    });
  }

  // Generate one short, resonant strike and schedule it at independent, slightly
  // uneven offsets. Only sound is heard on the steps: the cavalry stays off camera.
  function hoofbeats({output},signal) {
    if (!output) return;
    const ctx = output.context;
    const master = ctx.createGain(), low = ctx.createBiquadFilter(), approach = ctx.createGain();
    master.connect(output);
    approach.connect(low);
    low.connect(master);
    const db = n => 10 ** (n / 20);
    const rate = ctx.sampleRate;
    const strike = ctx.createBuffer(1,Math.ceil(rate*.34),rate);
    const wave = strike.getChannelData(0);
    for (let i=0; i<wave.length; i++) {
      const t=i/rate;
      const clack=(Math.random()-.5)*Math.exp(-125*t);
      const ring=Math.sin(t*12600)*.16*Math.exp(-51*t);
      const thud=Math.sin(2*Math.PI*t*(136-140*t))*.56*Math.exp(-22*t);
      wave[i]=Math.min(i/25,1)*(clack+ring+thud);
    }
    const hit=(target,time,pitch,volume) => {
      const source=ctx.createBufferSource(), gain=ctx.createGain();
      source.buffer=strike;
      source.playbackRate.value=pitch;
      gain.gain.value=volume;
      source.connect(gain);
      gain.connect(target);
      source.start(time);
    };
    const zero=ctx.currentTime+.02;
    low.type="lowpass";
    low.frequency.setValueAtTime(900,zero);
    low.frequency.linearRampToValueAtTime(4000,zero+9);
    approach.gain.setValueAtTime(db(-32),zero);
    approach.gain.exponentialRampToValueAtTime(db(-12),zero+9);
    approach.gain.linearRampToValueAtTime(0,zero+9.4);
    for (let t=0; t<9; t+=.5*(1-.08*t/9)) {
      for (let horse=0; horse<4; horse++) {
        const offset=t+.039*horse+Math.random()*.008;
        for (const beat of [0,.076,.195,.271]) {
          if (offset+beat<9) hit(approach,zero+offset+beat,.92+horse*.08+Math.random()*.1,horse ? .29 : .76);
        }
      }
    }
    hit(master,zero+9,.64,db(-9));
    signal.addEventListener("abort",()=>{
      master.disconnect();
    },{once:true});
    return {
      paper(){ hit(master,ctx.currentTime,2,db(-26)); }
    };
  }

  // Contours traced on the 1672 x 941 yard plate, from right to left across
  // caps and shoulders. Overlap below each contour keeps the hats intact as
  // the row behind them disappears. The same coordinates scale with the art.
  const silhouettes={
    middle:[
      [1672,402],[1654,399],[1633,415],[1611,408],[1599,390],[1579,388],[1556,401],
      [1542,407],[1531,416],[1504,400],[1483,392],[1460,403],[1442,421],[1418,410],
      [1398,424],[1372,417],[1353,423],[1330,409],[1305,411],[1289,439],[1273,421],
      [1250,435],[1222,427],[1203,431],[1174,409],[1155,416],[1131,430],[1100,429],
      [1085,419],[1071,397],[1048,403],[1038,424],[1010,404],[990,402],[968,414],
      [947,413],[920,431],[899,424],[884,410],[865,403],[846,414],[823,412],
      [802,404],[778,423],[759,407],[738,409],[727,422],[707,399],[692,391],
      [667,400],[658,420],[635,409],[612,422],[604,445],[581,418],[554,410],
      [540,399],[518,405],[496,420],[470,443],[448,428],[437,418],[416,416],
      [396,429],[371,425],[351,442],[328,446],[307,442],[283,453],[253,437],
      [219,450],[200,441],[170,451],[139,433],[107,446],[78,421],[55,433],[41,454],[0,459]
    ],
    near:[
      [1672,516],[1642,503],[1616,498],[1591,473],[1579,445],[1556,433],[1520,424],
      [1487,432],[1449,450],[1435,479],[1458,507],[1431,534],[1414,521],[1395,532],
      [1369,531],[1355,543],[1338,524],[1310,500],[1278,492],[1251,498],[1219,515],
      [1209,536],[1212,557],[1185,566],[1158,580],[1141,568],[1131,548],[1118,539],
      [1105,514],[1084,491],[1053,481],[1011,491],[988,508],[976,544],[990,568],
      [972,583],[964,610],[930,630],[905,664],[874,690],[866,665],[844,639],
      [810,609],[825,588],[838,559],[832,531],[810,503],[781,485],[750,477],
      [710,478],[681,493],[668,514],[649,509],[629,527],[642,541],[636,568],
      [605,590],[575,611],[552,610],[539,576],[548,557],[542,532],[512,510],
      [481,504],[450,512],[435,536],[430,569],[394,592],[389,557],[380,528],
      [357,506],[323,494],[294,507],[258,530],[260,553],[220,550],[175,563],
      [142,587],[135,545],[119,518],[84,508],[48,520],[16,561],[12,597],[0,607]
    ]
  };
  function retreat(el,resuming) {
    const image=el.querySelector(".jt-inner .jt-art");
    if (!image) return;
    image.classList.add("jt-vacant");
    if (!resuming) {
      // Only the crowd is layered. The independently positioned actors are left alone.
      for (const row of ["far","middle","near"]) {
        const people=layer(image,"jt-withdraw jt-withdraw-"+row);
        if (silhouettes[row]) {
          const points=silhouettes[row].map(([x,y])=>(x/16.72).toFixed(2)+"% "+(y/9.41).toFixed(2)+"%");
          people.style.clipPath="polygon(0% 100%,100% 100%,"+points.join(",")+")";
        }
        people.addEventListener("animationend",()=>people.remove(),{once:true});
      }
    }
    layer(image,"jt-yard-dust");
  }

  function endCard(black,reduced) {
    const title=layer(black,"jt-closing-question","p");
    const question=window.GATES_THORNTON2.finalQuestion;
    title.setAttribute("aria-label",question);
    let delay=0;
    for (const word of question.split(" ")) {
      const run=layer(title,"","span");
      run.setAttribute("aria-hidden","true");
      for (const glyph of word) {
        const letter=layer(run,"","span");
        letter.textContent=glyph;
        letter.style.animationDelay=delay+"ms";
        if (!reduced && !/[?,.]/.test(glyph)) delay+=90;
      }
      title.append(" ");
    }
    return delay;
  }

  async function ending(options) {
    const {el,s,lines,reduced,persist}=options;
    const {run,signal,resume}=playback(options,"ending");
    const api=window.GATES_THORNTON2;
    const speech=el.querySelector(".jt-speech");
    const name=speech.querySelector(".jt-name"), text=speech.querySelector("p");
    const live=el.querySelector(".jt-live");
    speech.hidden=true;
    await Promise.all([decode(emptyYard),options.prepareVoice?.("thornton")?.ready]);
    if (signal.aborted) return;
    const first=lines.findIndex(line=>line.finale);
    const resuming=s.scriptIndex>first;
    retreat(el,resuming);
    const audio=resuming ? null : hoofbeats(options,signal);
    let beat, ink, count, due, blackout, fadeAt, exitAt, move;
    const bar=controls(el,el,signal,action=>{
      if (action==="back" && (s.scriptIndex<=first || blackout)) return;
      move=action;
      resume();
    },options.back);
    function begin(time) {
      beat=lines[s.scriptIndex];
      if (beat.setFlag) s[beat.setFlag]=true;
      el.dataset.voice=speech.dataset.speaker=beat.speaker;
      name.textContent=api.voices[beat.speaker];
      ink=document.createTextNode("");
      text.replaceChildren(ink);
      count=0;
      due=time;
      if (live) live.textContent=beat.text;
      options.setVoice?.(beat.speaker);
      speech.hidden=false;
      persist();
    }
    function close(time) {
      move=null;
      blackout=time || 1;
      el.focus({preventScroll:true});
      bar.hidden=speech.hidden=true;
      options.setVoice?.("");
      layer(el,"jt-blackout");
    }
    run(time=>{
      if (blackout) {
        if (!fadeAt && (move || time-blackout>=(reduced ? 200 : 1300))) {
          audio?.paper();
          fadeAt=time+endCard(el.querySelector(".jt-blackout"),reduced)+2200;
        }
        if (!move) {
          if (fadeAt && time>=fadeAt && !exitAt) {
            el.querySelector(".jt-closing-question").classList.add("jt-finished");
            exitAt=time+400;
          }
          if (!exitAt || time<exitAt) return;
        }
        s.t04_finale_done=s.crowd_withdrawn=s.cavalry_heard=true;
        bar.remove();
        persist();
        return true;
      }
      if (move==="skip") return close(time);
      // The crowd retreats in silence. Every caption then waits for input.
      if (!beat) {
        if (!move && !resuming && !reduced && time<2900) return;
        begin(time);
      } else if (move==="back") {
        s.scriptIndex--;
        begin(time);
      } else if (move==="next") {
        if (count<beat.text.length) {
          count=beat.text.length;
          due=time;
        } else if (s.scriptIndex+1<lines.length) {
          s.scriptIndex++;
          begin(time);
        } else return close(time);
      }
      move=null;
      if (time<due) return;
      const {text:words}=beat;
      if (reduced) count=words.length;
      while (count<words.length && time>=due) {
        const c=words[count++];
        due+=c==="…" ? 500 : /[.!?]/.test(c) ? 320 : c==="," ? 180 : options.speed?.() || 33;
      }
      ink.data=words.slice(0,count);
      if (!reduced) window.GATES_EXPLORE_AUDIO?.letter?.(beat.speaker,words[count-1]);
      if (count===words.length) return "hold";
    });
  }
  // Pen paths use a shared baseline and a 12-unit x-height. Each letter has
  // its own advance, so the pen follows the stroke even on a machine with no
  // script fonts installed. Spaces and punctuation keep their own durations.
  const hand={
    " ":[7,""], ".":[5,"M2 -1l.2 .3"], "’":[4,"M2 -19Q4 -18 1 -15"],
    a:[14,"M0 -2Q3 -8 6 -11C12 -16 13 -6 7 -1C1 4 0 -7 6 -11Q9 -14 11 -10L12 -12L11 -3Q11 2 14 -2"],
    b:[13,"M0 -2C6 -11 11 -27 6 -26C2 -25 1 -3 4 -1C9 4 15 -11 10 -12Q6 -12 8 -8Q10 -5 13 -8"],
    c:[11,"M0 -2Q2 -8 6 -12C11 -15 11 -8 9 -10C4 -14 -1 9 11 -2"],
    d:[15,"M0 -2C8 -17 14 -12 9 -5C3 5 -1 -2 5 -10Q9 -14 11 -10L13 -26Q9 5 15 -2"],
    e:[10,"M0 -2C14 -9 7 -17 4 -10C0 -3 3 5 10 -2"],
    f:[10,"M0 -2C8 -11 11 -29 6 -26C3 -24 4 -11 4 6C4 17 10 6 5 0Q8 1 10 -2M0 -10L10 -11"],
    g:[14,"M0 -2C8 -17 15 -12 9 -4C0 7 0 -10 8 -12Q12 -12 11 -7L12 -12L11 5C10 19 -4 12 6 5L14 -2"],
    h:[14,"M0 -2C8 -15 11 -28 6 -26Q3 -24 3 0C4 -11 14 -18 11 -6Q9 4 14 -2"],
    i:[7,"M0 -2L5 -12Q1 5 7 -2M5 -18l.3 -.5"],
    k:[14,"M0 -2C9 -16 10 -28 6 -26Q3 -24 3 0Q4 -10 10 -12C15 -13 11 -7 6 -7Q9 4 14 -2"],
    l:[8,"M0 -2C9 -17 12 -29 6 -26C3 -24 -1 7 8 -2"],
    m:[21,"M0 -2Q6 -19 4 -9L3 0C7 -15 13 -17 11 -7L10 0C15 -17 21 -16 18 -6Q16 3 21 -2"],
    n:[14,"M0 -2Q6 -19 4 -9L3 0C7 -14 14 -17 11 -6Q9 4 14 -2"],
    o:[13,"M0 -2Q3 -10 6 -11C13 -15 13 -2 7 0C1 2 1 -11 7 -12C10 -13 8 -5 13 -8"],
    p:[14,"M0 -2Q6 -19 4 -9L3 12C3 -14 15 -18 12 -7Q10 3 5 -1Q11 1 14 -2"],
    q:[14,"M0 -2C10 -21 15 -8 6 -1C1 3 1 -7 5 -10Q9 -13 11 -10L12 -12L10 12Q11 3 14 -2"],
    r:[11,"M0 -2C7 -15 4 -16 3 -11Q4 -8 9 -11Q4 4 11 -2"],
    s:[11,"M0 -2Q4 -8 5 -12C4 -7 14 -3 6 0Q2 1 2 -2Q8 1 11 -2"],
    t:[9,"M0 -2L6 -21Q0 6 9 -2M0 -12L10 -13"],
    u:[14,"M0 -2L4 -12C0 7 9 1 12 -12Q9 5 14 -2"],
    v:[13,"M0 -2Q6 -21 4 -5C4 8 15 -9 11 -12Q7 -12 10 -8L13 -7"],
    w:[20,"M0 -2L5 -12C0 9 10 0 11 -11C9 11 21 -7 18 -12Q15 -12 16 -8L20 -7"],
    y:[14,"M0 -2L5 -12C0 7 9 1 12 -12L11 4C10 20 -4 10 6 5L14 -2"],
    I:[14,"M1 -18C-1 -25 12 -30 12 -21C12 -11 7 3 1 0C-3 -3 3 -7 8 -3Q13 0 14 -2"],
    J:[17,"M0 -18C-1 -25 15 -31 13 -18L11 3C9 20 -9 14 -1 5L17 -6"],
    M:[27,"M-3 -17C-1 -26 10 -31 6 -18Q3 2 -2 0Q3 -3 7 -24L12 0L23 -25C21 -13 18 7 27 -2"],
    S:[18,"M11 -17C25 -26 4 -29 3 -19C1 -12 21 -10 14 -3C7 5 -5 -1 1 -6Q3 -8 6 -6"],
    T:[19,"M-1 -16C-6 -30 12 -19 21 -25Q13 -20 10 -22C9 -10 10 3 3 0Q-2 -3 4 -7"],
    W:[30,"M-2 -20C4 -30 7 -22 7 0L17 -23L19 0C29 -15 32 -27 27 -24Q24 -22 27 -20"]
  };
  const penArt=`<defs>
    <linearGradient id="jt-vane" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#59402a"/><stop offset=".34" stop-color="#b59870"/>
      <stop offset=".52" stop-color="#f6e2bb"/><stop offset=".72" stop-color="#b3976d"/><stop offset="1" stop-color="#443321"/>
    </linearGradient>
    <linearGradient id="jt-shaft"><stop stop-color="#604221"/><stop offset=".4" stop-color="#dcc28d"/><stop offset="1" stop-color="#f5e6c5"/></linearGradient>
  </defs>
  <path fill="url(#jt-vane)" d="M35 -63Q27 -98 61 -154L63 -145L65 -163Q83 -192 110 -208Q113 -173 100 -155L91 -149L101 -151Q83 -109 64 -91L52 -85L61 -87Q48 -70 35 -63Z"/>
  <path fill="#573e2c" opacity=".23" d="M35 -63Q45 -121 110 -208Q79 -133 35 -63Z"/>
  <path stroke="#60401f" stroke-width="1" fill="url(#jt-shaft)" d="M0 0Q10 -29 34 -67Q52 -118 107 -203Q64 -139 38 -65L7 -6Z"/>
  <path fill="#261c15" d="M0 0L6 -17L11 -13L7 -6Z"/>
  <circle r="1.1" fill="#fff3b7"/>`;

  function letterArt(sheet,body,signature) {
    const strokes=[];
    const width=text=>Array.from(text).reduce((sum,c)=>sum+hand[c][0],0);
    const split=body.indexOf(".")+1;
    const lines=[body.slice(0,split),""];
    for (const word of body.slice(split+1).split(" ")) {
      const last=lines.length-1;
      const line=(lines[last]+" "+word).trim();
      if (width(line)>358) lines.push(word);
      else lines[last]=line;
    }
    function write(text,x,y,scale) {
      for (const c of text) {
        const [advance,d]=hand[c];
        strokes.push({x,y,scale,d,c});
        x+=advance*scale;
      }
    }
    lines.forEach((line,i)=>write(line+(i===lines.length-1 ? "" : " "),i ? 48 : 57,68+i*358/(lines.length-1),1));
    write(signature,391-width(signature)*1.4,491,1.4);
    sheet.innerHTML=`<svg viewBox="0 0 450 540" class="jt-correspondence" aria-hidden="true">
      <g fill="none" stroke="#2a2320" stroke-linecap="round" stroke-linejoin="round">
        ${strokes.map(({x,y,scale,d})=>'<path transform="translate('+x+' '+y+') scale('+scale+') skewX(-18)" stroke-width="'+(scale>1?1.62:1.3)+'" d="'+d+'"/>').join("")}
      </g>
      <g class="jt-pen" visibility="hidden">${penArt}</g>
    </svg>`;
    const pen=sheet.querySelector(".jt-pen");
    const paths=sheet.querySelectorAll(".jt-correspondence>g:first-child>path");
    const lengths=new Map();
    strokes.forEach((item,i)=>{
      item.path=paths[i];
      if (!lengths.has(item.c)) lengths.set(item.c,item.d ? item.path.getTotalLength() : 0);
      item.length=lengths.get(item.c);
    });
    strokes.forEach(item=>{
      item.path.style.visibility="hidden";
      item.path.style.strokeDasharray=item.length;
    });
    let ink=0;
    return (index,progress,draw)=>{
      while (ink<index) {
        const done=strokes[ink++].path;
        done.style.strokeDashoffset=0;done.style.visibility="visible";
      }
      const item=strokes[index];
      if (!item) {
        pen.setAttribute("visibility","hidden");
        return;
      }
      if (!draw) return;
      // Read the nib position before mutating the SVG to avoid a synchronous
      // layout of every preceding letter on every animation frame.
      const point=item.length ? item.path.getPointAtLength(progress*item.length) : null;
      pen.setAttribute("visibility","visible");
      if (!item.length) {
        const next=strokes[index+1];
        const x=item.x+(next.x-item.x)*progress;
        const y=item.y+(next.y-item.y)*progress-8*Math.sin(Math.PI*progress);
        pen.setAttribute("transform","translate("+x+" "+y+")");
        return;
      }
      item.path.style.visibility="visible";
      item.path.style.strokeDashoffset=item.length*(1-progress);
      const x=item.x+(point.x-point.y*.325)*item.scale,y=item.y+point.y*item.scale;
      pen.setAttribute("transform","translate("+x+" "+y+") rotate("+(Math.sin(progress*6)*1.3)+")");
    };
  }

  function writingSound({output},signal) {
    if (!output) return;
    const ctx = output.context;
    const mix=ctx.createGain(), scratch=ctx.createGain(), loop=ctx.createBufferSource();
    mix.connect(output);
    const buffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const data=buffer.getChannelData(0);
    for (let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
    const filter=ctx.createBiquadFilter();
    filter.type="bandpass";filter.frequency.value=3450;filter.Q.value=1.45;
    loop.buffer=buffer;loop.loop=true;loop.connect(filter);filter.connect(scratch);
    scratch.gain.value=0;scratch.connect(mix);loop.start();
    signal.addEventListener("abort",()=>{loop.stop();mix.disconnect()},{once:true});
    const cues={
      tap:[740,.075,-22],fold:[1950,.42,-18],insert:[1260,.32,-19],
      drip:[460,.12,-22],stamp:[164,.22,-14],lift:[670,.16,-22]
    };
    return {
      pressure(time,writing){
        const swell=1.5*Math.sin(time*.032);
        scratch.gain.setTargetAtTime(writing ? 10**((-16+swell)/20) : 0,ctx.currentTime,.014);
      },
      play(name) {
        const [pitch,span,db]=cues[name], time=ctx.currentTime;
        const paper=name==="fold"||name==="insert"||name==="tap";
        const source=paper ? ctx.createBufferSource() : ctx.createOscillator();
        const env=ctx.createGain(), band=ctx.createBiquadFilter();
        if (paper) {
          source.buffer=buffer;
          band.type="bandpass";
          band.frequency.setValueAtTime(pitch,time);
          band.frequency.exponentialRampToValueAtTime(530,time+span);
        } else {
          source.type=name==="stamp" ? "triangle" : "sine";
          source.frequency.setValueAtTime(pitch,time);
          source.frequency.exponentialRampToValueAtTime(pitch*.38,time+span*.8);
        }
        env.gain.setValueAtTime(.0001,time);
        env.gain.linearRampToValueAtTime(10**(db/20),time+.004);
        env.gain.exponentialRampToValueAtTime(.0001,time+span);
        source.connect(band);band.connect(env);env.connect(mix);
        source.start(time);source.stop(time+span);
      }
    };
  }

  async function writing(options) {
    const {el,s,reduced,persist}=options;
    const {signal,run}=playback(options,"writing");
    const body=window.GATES_THORNTON2.letter,signature="John Thornton",length=body.length+signature.length;
    const portrait=options.prepareVoice?.("thornton");
    if (portrait && !portrait.decoded)await portrait.ready;
    if (signal.aborted)return;
    const desk=layer(el,"jt-desk-cut");
    desk.innerHTML=`<div class="jt-stationery">
      <div class="jt-mail" aria-hidden="true"></div>
      <div class="jt-foolscap"><div class="jt-letter-ink"></div></div>
      <div class="jt-mail jt-mail-front" aria-hidden="true">
        <div class="jt-foldover"></div>
        <div class="jt-wax"><b>JT</b></div>
        <i class="jt-spoon"></i><i class="jt-drop"></i><i class="jt-drop"></i><i class="jt-drop"></i>
        <i class="jt-stamp"></i>
      </div>
    </div>`;
    const live=el.querySelector(".jt-live");
    if (live) live.textContent=body;
    const writer=layer(desk,"jt-writer-name","span");
    writer.textContent="John Thornton";
    options.setVoice?.("thornton",null,desk,writer);
    const finish=layer(desk,"jt-finish-writing","button");
    finish.type="button";
    finish.textContent="Finish writing";
    const draw=letterArt(desk.querySelector(".jt-letter-ink"),body,signature);
    const sound=writingSound(options,signal);
    let index=Math.min(length,Math.max(0,s.writingIndex|0));
    let due=reduced ? 100 : 700, sealAt=0, cueIndex=0, finishBody=false;
    const cues=[[200,"fold"],[700,"insert"],[1260,"drip"],[1540,"drip"],[1820,"drip"],[2210,"stamp"],[2280,"lift"]];
    const click=event=>{
      if (event.type==="keydown" && event.key==="ArrowLeft" && options.back &&
          !event.repeat&&!event.altKey&&!event.metaKey&&!event.ctrlKey) {
        event.preventDefault();event.stopPropagation();options.back();return;
      }
      if (event.target?.closest?.(".jt-top")) return;
      if (event.type==="keydown" && (event.repeat||event.altKey||event.metaKey||event.ctrlKey||!["Enter"," ","ArrowRight"].includes(event.key))) return;
      event.preventDefault();event.stopPropagation();
      if (!sealAt && index<length) finishBody=true;
      else if (!sealAt) due=0;
    };
    desk.addEventListener("click",click,{signal});
    el.addEventListener("keydown",click,{capture:true,signal});
    draw(index,0,false);
    run(time=>{
      if (sealAt) {
        const elapsed=time-sealAt;
        while (cueIndex<cues.length && elapsed>=cues[cueIndex][0]) {
          const cue=cues[cueIndex++];
          sound?.play(cue[1]);
        }
        if (elapsed<2440) return;
        el.dataset.written="";
        if (elapsed<3040) return;
        delete el.dataset.written;
        desk.remove();
        s.writingIndex=length;
        return true;
      }
      if (finishBody || (reduced && index<length)) {
        index=s.writingIndex=length;
        draw(index,0,false);
        if (document.activeElement===finish) el.focus({preventScroll:true});
        finish.hidden=true;
        due=time+(finishBody ? 500 : 5500);
        finishBody=false;
        sound?.pressure(time,false);
        persist();
        return;
      }
      if (time<due) return;
      if (index===length) {
        if (document.activeElement===finish) el.focus({preventScroll:true});
        writer.hidden=finish.hidden=true;
        draw(index,0,false);
        sealAt=time;
        options.setVoice?.("");
        desk.classList.add("jt-sealing");
        sound?.pressure(time,false);sound?.play("tap");
        return;
      }
      const signing=index>=body.length;
      const char=signing ? signature[index-body.length] : body[index];
      const duration=signing ? 155 : 110;
      const progress=Math.min(1,(time-due)/duration);
      if (progress<1) {
        draw(index,progress,true);
        sound?.pressure(time,char!==" ");
        return;
      }
      index++;
      const lift=index===body.length;
      draw(index,0,false);
      due+=duration+(/[,.]/.test(char)?240:0)+(lift?300:0);
      if (due>time || lift) sound?.pressure(time,false);
      if (index%10===0 || lift || index===length) {
        s.writingIndex=index;
        persist();
      }
    });
  }
  window.GATES_CINEMA={factory,ending,writing};
})();

;
/* thornton2.js */
// First-person Thornton route. State is saved at the start of a beat, never on a timer tick.
(() => {
  "use strict";
  const api=window.GATES_THORNTON2;
  const {nodes,scenes,voices}=api;
  const directions=scenes.T01.availableDirections;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const atlas={exterior:["details",0],desk:["details",1],letter:["details",2],window:["details",3],
    door:["house",0],stairs:["house",1],sofa:["house",2],yard:["house",3],
    daylight:["views",0],curtains:["views",1],railing:["views",2],retreat:["views",3]};
  const custom={exterior:"night-v6",openDoor:"damaged-v6",yardWall:"wall-v6",railing:"balustrade-v6",desk:"study-v6",letter:"letter-v6",shelf:"shelf-v6",studyDoor:"study-door-v6",yard:"yard-v6",door:"door-v6",sofa:"sofa-v6",stairs:"stairs-v6",window:"window-v6"};
  const originals={dayWindow:"m07-forward",streetEnd:"m06-back"};
  // Vertex coordinates are percentages of the uncropped artwork. The same transform
  // is applied to the art and SVG paths at every aspect ratio.
  const shapes={
    lamp:"12,12 18,12 18,25 21,38 18,50 22,72 8,72 12,50 9,38 12,25",
    ledger:"31,61 54,58 76,60 88,86 22,86",bill:"55,57 67,59 77,78 54,79",
    ink:"91,11 96,11 96,17 98,19 97,30 88,29 89,19 91,17",
    red:"50,20 83,20 94,79 51,83",orders:"11,37 35,28 36,74 11,78",
    curtain:"10,0 82,0 82,84 27,84 28,100 8,100 11,61",dayCurtain:"26,0 84,0 90,100 18,100",
    quill:"72,58 78,36 80,25 85,10 93,0 97,0 95,15 90,31 82,42 76,60",
    envelope:"31,50 67,50 67,86 31,86",
    window:"9,0 42,0 42,67 9,67",stone:"32,81 34,77 39,78 40,82 36,85 32,84",
    door:"54,7 62,4 77,4 85,8 85,87 54,87",stairs:"8,98 14,75 26,60 40,52 54,36 82,0 99,0 94,21 45,85 44,98",
    steps:"26,84 63,84 77,100 19,100",crowd:"0,38 48,36 100,38 100,92 78,80 57,81 50,72 30,93 0,94",
    frame:"0,0 9,0 17,100 0,100",outsideFrame:"82,0 100,0 100,99 82,99",outsideDoor:"32,9 41,1 59,1 71,9 71,87 32,87"
  };
  const portraits=window.GATES_PORTRAITS;
  const fxFlags=["mother_left","lamp_extinguished","glass_broken","fanny_fainted","margaret_shields","window_dialogue_done","t04_finale_done","prelude_played","desk_shot_done","mother_talk_done","ledger_read","writing_started","writing_finished","letter_read","window_hit","margaret_spawn","margaret_intro_played","second_window_trigger","family_fade","door_damaged","margaret_hurt","crowd_withdrawn","cavalry_heard"];
  const brokenPane=`<svg class="jt-crack" viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true">
      <path fill="none" stroke="#fffff0" stroke-width=".9" d="M0 18L12 18 35 44 39 44 86 81 64 26 65 12 54 4M108 0L101 40 95 45 86 81 130 47 135 33 180 2M200 72L169 81 141 72 86 81 41 77 28 72 2 78 M58 130L70 120 86 81 151 109 173 110 190 119M79 130L86 81 103 106 98 110 119 130M86 81L144 16 M86 81L48 112 19 126 M58 57L111 62 124 85 96 97 74 103 58 57"/>
      <path fill="#282723" d="M86 89L75 78 83 71 93 74 91 85Z"/></svg>
      <i class="jt-pebble"></i>`;
  const glassMarkup=brokenPane+'<i class="jt-light"></i>'+
      Array.from({length:13},(_,k)=>'<i class="jt-shard" style="--i:'+k+';--x:'+Math.round(Math.cos(k*2.4)*12*k)+'px;--y:'+Math.round(Math.sin(k*2.4)*12*k)+'px"></i>').join("");

  // Margaret enters the same rooms as Thornton. Keep one set of illustrations,
  // camera limits, clockwise directions, glass and interaction polygons.
  const parlourBounds={window:[7,80,1,89],door:[33,95,1,98],stairs:[10,77,9,93],sofa:[4,74,14,99]};
  const parlour=scenes.T02.availableDirections.map(dir=>scenes.T02.art[dir]);
  const isMargaret=sceneId=>/^MD0[1-4]$/.test(sceneId);
  function addGlass(pic){
    const layer=document.createElement("div");
    layer.className="jt-broken-pane";
    layer.innerHTML=brokenPane;
    pic.append(layer);
  }
  api.dressWindow=(pic,sceneId,line,bg)=>{
    const art=isMargaret(sceneId) && parlour.find(key=>custom[key]===bg);
    if(!art && !pic.dataset.house)return;
    const cracked=art==="window" && !line.intact;
    if(pic.dataset.house!==art){
      if(art){
        const [x1,x2,y1,y2]=parlourBounds[art];
        pic.dataset.house=art;
        pic.parentElement.style.setProperty("--room-image","url(assets/novel/"+bg+".webp)");
        pic.style.setProperty("--room-width",10000/(x2-x1)+"vw");
        pic.style.setProperty("--room-height",10000/(y2-y1)+"dvh");
        pic.style.setProperty("--room-x",(x1+x2)/200);
        pic.style.setProperty("--room-y",(y1+y2)/200);
      }else delete pic.dataset.house;
    }
    const glass=pic.querySelector(".jt-broken-pane");
    if(cracked && !glass)addGlass(pic);
    if(!cracked && glass)glass.remove();
  };
  api.houseMap=(sceneId,line,bg)=>{
    if(!isMargaret(sceneId))return null;
    const here=line?.bg || bg;
    if(here===custom.yard)return {views:[{bg:here,items:[
      {label:"The crowd",points:shapes.crowd,text:"The men at the front barely have room to step back."}
    ]}]};
    const start=parlour.findIndex(key=>custom[key]===here);
    if(start<0)return null;
    const broken=!line?.intact;
    const family=sceneId==="MD01" || line?.familyHere;
    const item=(label,points,text)=>({label,points,text});
    const room={
      window:{items:[item("The window",shapes.window,broken?
        "A web of cracks spreads across the pane. The crowd is still pressing towards the house.":
        "The blind is halfway down. You can see the mill buildings across the yard.")]},
      sofa:{items:[
        item("The sofa","5,52 15,48 50,48 65,58 64,90 6,90","The high back of the red velvet sofa offers some shelter from the glass."),
        item("The fireplace","64,25 98,25 98,88 67,88","A brass clock ticks above the dark marble fireplace. Outside, the shouting grows louder.")
      ]},
      door:{items:[item("The oak door",shapes.door,sceneId==="MD03"?
        "You can reach the iron bolt from this side. Mr. Thornton is on the other side of the door.":
        "The oak door shakes as the workers pound on it.")]},
      stairs:{items:[item("The stairs",shapes.stairs,"A polished handrail follows the stairs up to the quieter rooms above.")]}
    };
    if(broken){
      room.window.decorate=addGlass;
      room.window.items.push(item("The stone",shapes.stone,"A rough stone lies among the splinters of glass at your feet."));
    }
    if(family){
      const figure=id=>{
        const {character,x,height}=scenes.T02.sceneInteractiveObjects.find(obj=>obj.objectId===id);
        return {actor:"pose-"+character,x,height};
      };
      room.window.cast=[figure("t02_mrs_t")];
      room.window.items.push(item("Mrs. Thornton","62,17 67,17 71,29 72,91 55,91 57,28","Mrs. Thornton stands very still. The colour has gone from her face."));
      room.sofa.cast=[broken?{actor:"pose-cower",x:32,height:47}:figure("t02_fanny")];
      // Point at Fanny herself first and use only the exposed cushion as a second target.
      room.sofa.items[0].points=broken?"48,55 58,52 65,58 64,89 48,89":"6,56 16,49 40,49 40,90 6,90";
      room.sofa.items.unshift(item("Fanny",broken?"28,28 35,28 42,45 45,74 19,74 22,45":"50,30 54,30 61,90 43,90",
        broken?"Fanny huddles against the cushions, as far from the glass as she can get.":"Fanny keeps glancing from the sofa to the window."));
    }
    return {views:[...parlour.slice(start),...parlour.slice(0,start)].map(key=>({bg:custom[key],...room[key]}))};
  };
  function artFile(art) {
    if(originals[art])return 'assets/explore/'+originals[art]+'.webp';
    const tile=atlas[art],path=custom[art]||(tile?"jt-"+tile.join("-"):art);
    return 'assets/novel/'+path+'.webp';
  }
  function sceneArt(art) {
    return '--image:url('+artFile(art)+');--size:100% 100%;--xy:50% 50%';
  }
  // A return point is a page the reader reached, not a frame of the camera,
  // a turn around the room, or a stroke of the pen. Keep the stack out of
  // each snapshot and out of completed readings.
  function samePage(a,b){
    if(a.phase!==b.phase || a.sceneId!==b.sceneId)return false;
    if(a.phase==="choice")return a.choiceId===b.choiceId && a.revisiting===b.revisiting;
    if(a.phase==="branch")return a.branchChoice===b.branchChoice && a.branchIndex===b.branchIndex;
    return a.stageId===b.stageId && a.scriptIndex===b.scriptIndex;
  }
  // Index pages by the original script offsets. Art, sound, interactions,
  // old saves and the final film all use those offsets as cues.
  function readingPages(lines,hasIntro=false){
    const plain=line=>line && !line.action && !line.sfx && !line.setFlag && !line.finale;
    const pages=[];
    for(let start=0;start<lines.length;){
      const line=lines[start];
      let end=start,text=line.text;
      if(plain(line) && !(hasIntro && !start)){
        while(plain(lines[end+1]) && lines[end+1].speaker===line.speaker &&
            text.length+lines[end+1].text.length<170) text+=" "+lines[++end].text;
      }
      const page={start,end,line:start===end?line:{...line,text}};
      while(pages.length<=end)pages.push(page);
      start=end+1;
    }
    return pages;
  }
  // A V15 bookmark and the preceding Back entries may now describe one page.
  function pageStart(saved){
    if(saved.phase!=="script" || !saved.scriptIndex)return saved;
    const scene=Object.values(scenes).find(item=>item.sceneId===saved.sceneId);
    const stage=scene?.stages.find(st=>st.stageId===saved.stageId);
    if(!stage)return saved;
    const beats=stage.beats(saved);
    const lines=saved.introText?[saved.introText,...beats]:beats;
    const entry=readingPages(lines,!!saved.introText)[saved.scriptIndex];
    return entry?{...saved,scriptIndex:entry.start}:saved;
  }
  function mount(root,draft,{onSave,onFinish}){
    const {backSteps,trail,updatedAt,...cursor}=draft;
    let steps=[],dispose;
    for(const item of (Array.isArray(backSteps)?backSteps:[])){
      const previous=pageStart(item);
      if(previous.phase!=="script" || !steps.length || !samePage(steps.at(-1),previous))steps.push(previous);
    }
    const here=pageStart(cursor);
    if(here.phase==="script" && steps.length && samePage(steps.at(-1),here))steps.pop();
    function show(start){
      dispose?.();
      let current;
      function save(page){
        const here=page.phase==="silent"?{...page,phase:"script"}:page;
        if(current && !samePage(current,here) && current.stageId!=="T01_WRITE"){
          steps=[...steps,current];
        }
        // Save the decision even if the reader reloads during the fade.
        current=page.phase==="between"?null:here;
        onSave({...page,backSteps:steps});
      }
      function rewind(fallback){
        const target=steps.at(-1) || fallback();
        if(!target){location.hash="perspectives";return}
        steps=steps.slice(0,-1);
        // Commit before asynchronous image and portrait loading can intervene.
        onSave({...target,backSteps:steps});
        show(target);
      }
      dispose=render(root,start,{onSave:save,rewind,onFinish:page=>onFinish({...page,backSteps:[]})});
    }
    show(here);
    return ()=>dispose?.();
  }
  function render(root,draft,{onSave,onFinish,rewind}){
    const ac=new AbortController(), {signal}=ac;
    const el=document.createElement("section");
    el.className="jt2";el.tabIndex=-1;
    el.setAttribute("aria-label","John Thornton’s story");
    el.innerHTML=`
      <div class="jt-rail"></div><div class="jt-shade"></div>
      <div class="jt-flash"></div>
      <div class="jt-top">
        <button type="button" data-action="back"><span aria-hidden="true">←</span> Back</button>
        <a href="#perspectives" aria-label="Back to characters" title="Characters" class="jt-characters">
          <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="7" r="4"/><path d="M2 21v-2a7 6 0 0 1 14 0v2M16 3.5a4 4 0 0 1 0 7.5M18 14q4 1 4 6"/></svg>
          <span>Characters</span>
        </a>
        <button data-action="sound"></button><button data-action="speed"></button>
        <a href="#people/story/thornton" class="story-map-link" aria-label="The People of Milton">People</a>
        <a href="#history" aria-label="My history">My history</a>
      </div>
      <button class="jt-arrow" data-action="left" aria-label="Turn left">‹</button>
      <button class="jt-arrow" data-action="right" aria-label="Turn right">›</button>
      <button class="jt-sleep" type="button" data-action="bed" hidden>Time for bed.</button>
      <button class="jt-pressure" type="button" data-action="hold" hidden aria-label="Hold to put out the lamp"></button>
      <span class="jt-instruction" hidden>Press and hold the flame</span>
      <button class="jt-open-study" data-action="study" hidden>Enter the study →</button>
      <div class="jt-choices" hidden><h2></h2><div></div></div>
      <p class="jt-caption" hidden></p>
      <div class="jt-speech" hidden>
        <span class="jt-name"></span><p></p><button class="jt-next" data-action="next" aria-label="Continue">▼</button>
      </div>
      <div class="jt-strip" hidden></div>
      <div class="jt-tools"><button data-action="peek" aria-pressed="false">Look around</button><button data-action="skip"></button></div>
      <div class="jt-goal" hidden><button type="button" data-action="aim"></button><button data-action="hint" aria-pressed="false">Show objects</button></div>
      <span class="jt-live" aria-live="polite"></span>`;
    const q=sel=>el.querySelector(sel),all=sel=>Array.from(el.querySelectorAll(sel)),control=id=>q('[data-action="'+id+'"]');
    const rail=q(".jt-rail"), speech=q(".jt-speech"), caption=q(".jt-caption"), strip=q(".jt-strip"), goal=q(".jt-goal"),
      panel=q(".jt-choices"), tools=q(".jt-tools"), text=q(".jt-speech p"), live=q(".jt-live");
    let speaker, voiceToken=0, portraitPending=false;
    root.replaceChildren(el);
    const prefsKey="gates-vn-prefs";
    let prefs={};
    try{prefs=JSON.parse(localStorage.getItem(prefsKey))||{}}catch{}
    const audio=window.GATES_EXPLORE_AUDIO;
    let sound=audio?.enabled ?? (prefs.sound!==false),speed=[20,33,50].includes(prefs.speed)?prefs.speed:33;
    const s={
      ...Object.fromEntries(fxFlags.map(k=>[k,false])),
      storyline:"thornton",sceneId:"T00P_HouseExteriorNight",phase:"prelude",stageId:"T00P",scriptIndex:0,direction:"forward",
      characterRelations:{margaret:0,mother:0,fanny:0,workers:0},answers:{},exploredItems:[],...draft
    };
    // Preserve completed choices and fall back to the corresponding interaction in older drafts.
    if(s.scriptEdition!==6){
      if(s.sceneId===scenes.T00.sceneId && s.phase==="look" && s.mother_talk_done)
        Object.assign(s,{stageId:"T00_S2",scriptIndex:0,phase:"script",direction:"back",introText:null});
      if(s.sceneId===scenes.T00S.sceneId && (s.phase==="look" || s.phase==="script"&&s.stageId==="T00S_S1"))
        Object.assign(s,{stageId:"T00S_S0",scriptIndex:0,phase:"script",introText:null});
      if(s.stageId==="T00_S2"&&s.phase==="script")Object.assign(s,{introText:null,scriptIndex:0,direction:"back"});
      if(s.stageId==="T01_WRITE"){s.introText=null;s.scriptIndex=0}
      if(s.window_hit){
        s.glass_broken=true;s.margaret_spawn=true;
        if(s.stageId==="T02_S2"){s.scriptIndex=0;s.introText=null;s.margaret_intro_played=false;s.direction="back"}
        if(s.margaret_intro_played&&!s.second_window_trigger)s.margaret_intro_played=false;
      }
      s.scriptEdition=6;
    }
    let code=Object.keys(scenes).find(k=>scenes[k].sceneId===s.sceneId),peeking=false;
    let scene=scenes[code],stage,lines=[],pages=[],turning=false,locked=false,observing=false,typing=false,help=false;
    let typeToken=0,frame,fxTimer,animation,grace=0,storyDirection;
    let holding=0,holdFrame=0;
    const flame=q(".jt-pressure"),note=q(".jt-instruction"),sleep=q(".jt-sleep"),study=control("study");
    const director=window.GATES_CINEMA;
    function film(done){return {el,s,signal,sound:()=>sound,speed:()=>speed,reduced:reduced.matches,output:sound?air.output():null,persist,done,setVoice,prepareVoice,back}}
    const timers=new Set(),clips=new Map();
    function later(fn,ms){
      const t=setTimeout(()=>{timers.delete(t);if(!signal.aborted)fn()},ms);
      timers.add(t);return t;
    }
    function persist(){onSave({...s,direction:peeking?storyDirection:s.direction});}
    // Warm only the small set of plates used by the current room and its cutaways.
    function preload(src) {
      if(clips.has(src))return;
      const image=new Image();image.fetchPriority="low";image.decoding="async";
      image.src=src;image.decode?.().catch(()=>{});
      clips.set(src,image);
      if(clips.size>10)clips.delete(clips.keys().next().value);
    }
    function prepareEntrance(next){
      const connection=window.navigator?.connection;
      if(connection?.saveData || ["slow-2g","2g"].includes(connection?.effectiveType))return;
      const target=scenes[next];
      if(target)preload(artFile(target.art[target.entryDirection]));
    }
    function prepareRoom(){
      if(!scene)return;
      for(const d of scene.availableDirections)preload(artFile(artFor(d)));
      if(code==="T00"||code==="T00S")preload("assets/novel/factory-v6.webp");
      if(code==="T01")preload("assets/cast/pose-mother.webp");
      if(code==="T02")for(const name of ["mother","margaret","fanny","cower","collapse"])preload("assets/cast/pose-"+name+".webp");
      if(code==="T03"||code==="T04"){
        preload("assets/novel/quiet-yard.webp");
        preload("assets/novel/yard-v6.webp");
        for(const name of ["shield","injured"])preload("assets/cast/pose-"+name+".webp");
      }
    }
    function prefsUI(){
      audio?.setEnabled(sound);
      air.enable(sound);
      control("sound").textContent=sound?"Sound on":"Sound off";
      control("sound").setAttribute("aria-pressed",String(sound));
      control("speed").textContent=({20:"Fast",33:"Normal",50:"Slow"})[speed];
      control("speed").title="Text speed · "+speed+" ms";
    }
    function unlock(){if(sound)void audio?.unlock()}
    function ambience(){
      audio?.scene?.(code || "T00P");
      if(!sound||signal.aborted)return;
      if(s.phase==="prelude")air.start("night");
      else if(code==="T02" || code==="T03" || code==="T04")air.start("crowd");
      else air.start("study");
    }
    const air=makeAmbience();
    function cue(name){
      if(!sound)return;
      if(name==="knock"||name==="seal")audio?.knock();
      if(name==="paper"||name==="rush"||name==="extinguish")audio?.turn();
      if(name==="gate")audio?.cue("bolt");
      if(name==="pebble"||name==="impact")audio?.cue("pebble");
      air.play(name,s.direction==="back"&&code==="T02"?2:1);
    }
    const hotspots={
      t00_bill:[63,66],t00_ledger:[45,71],t00_lamp:[15,41],t00s_ledger:[68,46],t00s_curtain:[40,55],
      t00s_shelf:[25,54],t00s_ink:[92,24],t01_letter:[48,62],t01_quill:[82,32],t01_mrs_t:[52,42],
      t01_curtain:[41,41],t02_window:[23,37],t02_stone:[36,79],t02_margaret:[72,44],t02_mrs_t:[64,45],
      t02_fanny:[50,52],t02_door:[73,52],t02_stairs:[43,64],t03_crowd:[44,57],t03_door:[50,43]
    };
    function canExplore(){
      return scene && !scene.lockLookAround && s.stageId!=="T00_S2"&&s.stageId!=="T01_WRITE" &&
        (code!=="T00"||s.stageId==="T00_S0")&&!atBolt();
    }
    function canTurn(){
      return canExplore() && code!=="T00" && !observing && (s.phase==="look"||peeking);
    }
    function goalInfo(){
      if(code==="T01")return s.writing_finished?["t01_mrs_t","Speak to Mother"]:["t01_quill","Pick up the quill"];
      if(code==="T02"){
        if(s.window_dialogue_done)return [null,"Answer Miss Hale","TQ3"];
        if(!s.window_hit)return ["t02_window","Look through the window"];
        if(!s.margaret_intro_played)return ["t02_margaret","Speak to Miss Hale"];
        return ["t02_window","Return to the broken window"];
      }
      if(code==="T03")return [null,"Answer the workers","TQ4"];
      return [null,"Continue"];
    }
    function followGoal(){
      if(s.phase!=="look"||observing||typedOrBusy())return;
      const [id,,question]=goalInfo();
      if(question)return choice(question);
      const target=scene.sceneInteractiveObjects.find(o=>o.objectId===id);
      if(!target)return startScene(code);
      // Older saves might have been written as the family left the room.
      if(id==="t02_window"&&s.margaret_intro_played)s.second_window_trigger=true;
      if(id==="t02_margaret")s.margaret_spawn=true;
      const step=directions.indexOf(target.direction)-directions.indexOf(s.direction);
      const arrive=()=>{chrome();inspect(id)};
      if(!step)return arrive();
      turn(step===3?-1:step===-3?1:step,arrive);
    }
    function guide(waiting){
      const inner=rail.firstElementChild?.firstElementChild;
      if(!inner)return;
      if(!waiting||turning||locked)return portraits.hint(inner);
      const objects=available(s.direction).filter(o=>hotspots[o.objectId]&&!o.visualOnly);
      const current=peeking?null:goalInfo()[0];
      const target=objects.find(o=>o.objectId===current)||
        objects.find(o=>!s.exploredItems.includes(o.objectId))||objects[0];
      if(!target)return portraits.hint(inner);
      const id=target.objectId;
      const point=id==="t02_fanny"&&s.glass_broken?[35,48]:hotspots[id];
      portraits.hint(inner,()=>{if(!signal.aborted)inspect(id)},"Inspect "+target.name,...point);
    }
    function chrome(){
      const waiting=(s.phase==="look"||peeking)&&!observing;
      const hasLine=s.phase==="script"||observing, hasChoice=s.phase==="choice";
      const opened=s.phase!=="prelude";
      el.dataset.phase=s.phase;el.dataset.direction=s.direction;el.dataset.choice=s.choiceId||"";
      el.dataset.stage=s.stageId||"";el.dataset.scene=code||"T00P";
      control("back").title=opened?"Back one step":"Back to characters";
      el.toggleAttribute("data-observing",observing);
      el.toggleAttribute("data-hints",help&&waiting);
      for(const b of all(".jt-arrow")){
        b.hidden=!canTurn();b.disabled=typing||turning||locked||portraitPending;
        const d=directions[(directions.indexOf(s.direction)+(b===control("right")?1:3))%4];
        b.classList.toggle("unread",waiting&&!peeking&&available(d).some(o=>trigger(o)));
      }
      goal.hidden=!waiting;
      if(waiting){
        const aim=control("aim");
        aim.textContent=peeking?"Return to story":goalInfo()[1];
        aim.disabled=turning||locked;
        control("hint").hidden=code==="T04"||!available(s.direction).some(o=>!o.visualOnly);
        control("hint").textContent=help?"Hide outlines":"Show objects";
        control("hint").setAttribute("aria-pressed",String(help));
      }
      panel.hidden=!hasChoice||observing;
      tools.hidden=observing||!hasLine||s.stageId==="T00_S2"||s.stageId==="T01_WRITE"||locked||peeking;
      const look=control("peek");
      look.hidden=s.phase!=="script"||(!canExplore()&&code!=="T04");
      look.textContent=code==="T04"?"Hide text":"Look around";
      look.setAttribute("aria-pressed",String(peeking));
      el.toggleAttribute("data-peek",peeking&&!observing);
      control("skip").textContent="Skip ahead";
      const room=waiting||(!observing&&s.phase==="script"&&(s.stageId==="T00_S0"||code==="T00S"));
      rail.inert=!room||typing||turning||locked;
      el.toggleAttribute("data-room",waiting);
      el.toggleAttribute("data-typing",typing);
      el.toggleAttribute("data-busy",locked||turning);
      guide(waiting);
    }
    function atBolt(){
      return code==="T03"&&(s.phase==="script"||s.phase==="silent")&&
        (s.stageId==="T03_A"&&s.scriptIndex<=6||s.stageId==="T03_B"&&s.scriptIndex<=1);
    }
    function artFor(direction){
      if(s.phase==="prelude")return "exterior";
      if(atBolt()&&direction==="forward")return "door";
      if(direction==="back"&&["T00","T00S","T01"].includes(code))return "studyDoor";
      return scene.art[direction] || scene.art.forward;
    }
    function available(dir){
      return scene?.sceneInteractiveObjects.filter(o=>o.direction===dir&&(!o.spawnGate||o.spawnGate(s))&&!o.despawnGate?.(s))||[];
    }
    function trigger(o){return scene.stages.find(st=>st.trigger===o.objectId&&st.gate(s));}
    function figure(o){
      // At the steps she is beside the player, not standing on top of the crowd.
      if(o.objectId==="t03_margaret")return '<button type="button" data-object="t03_margaret" class="jt-aside"><img alt="" src="assets/cast/urgent.webp"><span>Speak to Margaret</span></button>';
      const pose=o.poseFor?.(s)||o.scenePose;
      const image=({pose_cower_sofa_hysterical:"cower",pose_collapse_sofa_fainted:"collapse"})[pose?.poseSpriteId]||o.character;
      const clickable=!o.visualOnly&&(!pose||pose.interactive)&&!(o.objectId==="t02_margaret"&&s.margaret_intro_played);
      const tag=clickable?"button":"div";
      const attrs=clickable?' data-object="'+o.objectId+'" aria-label="'+o.name+'"':' aria-hidden="true"';
      return '<'+tag+attrs+' class="jt-person" data-pose="'+image+'" style="left:'+o.x+'%;height:'+o.height+'%"><img alt="" src="assets/cast/pose-'+image+'.webp"></'+tag+'>';
    }
    function shot(direction){
      const plate=document.createElement("div");plate.className="jt-plate";
      const opener=s.phase==="prelude",art=artFor(direction),style=sceneArt(art);
      plate.dataset.art=art;
      plate.style.cssText=style;
      const inner=document.createElement("div");inner.className="jt-inner";plate.append(inner);
      const artLayer=document.createElement("div");artLayer.className="jt-art";inner.append(artLayer);
      let effects="",polygons="";
      if(opener)effects='<i class="jt-moon"></i><i class="jt-clouds"></i><i class="jt-fog"></i><i class="jt-glow"></i>';
      if(art==="desk")effects='<div class="jt-bill"><i><svg viewBox="0 0 210 126" aria-hidden="true"><g fill="none" stroke="#5b4433"><rect x="6" y="6" width="198" height="114"/><rect x="9" y="9" width="192" height="108"/><path d="M14 40H196 M14 51H196 M14 62H196 M14 73H196 M14 84H196 M14 95H196 M27 38V94 M151 38V94 M168 38V94 M190 38V94" stroke-width=".6"/><circle cx="28" cy="25" r="10"/><circle cx="28" cy="25" r="8"/><path d="M107 113q25-20 9-12t9 2 4 1q25-3 10 4t7 0 13 2t-21 2q39-7 54-5M16 110h74" stroke-linecap="round"/></g><text x="112" y="30" text-anchor="middle" fill="#493729" font-family="Georgia, serif" font-size="14">Bill of Exchange</text></svg></i></div><i class="jt-flame"></i>';
      if(art==="window"&&(s.window_hit||s.glass_broken||el.dataset.action==="glass")){
        effects=glassMarkup;
      }
      if(art==="door"&&s.door_damaged)effects+='<i class="jt-damage"></i>';
      if(art==="letter"&&s.writing_finished)effects+='<div class="jt-envelope"><i></i></div>';
      if(s.margaret_hurt&&(art==="yard"||art==="retreat"))effects+='<i class="jt-drops"></i>';
      if(code==="T04" && ["shield","collapse"].includes(el.dataset.action)){
        const down=el.dataset.action==="collapse";
        effects+='<img class="jt-protect" data-down="'+down+'" src="assets/cast/pose-'+(down?"injured":"shield")+'.webp" alt="">';
      }
      if(!opener)for(const o of available(direction)){
        if(o.character){
          if(((s.phase==="look"||peeking) && !observing) || (el.dataset.action==="faint" && o.character==="fanny"))effects+=figure(o);
          continue;
        }
        if(o.visualOnly)continue;
        const label=' data-object="'+o.objectId+'" aria-label="'+o.name+'"';
        if(o.shape&&!(code==="T00"&&s.mother_talk_done&&o.objectId!=="t00_lamp")){
          const key=art==="openDoor"&&o.shape==="door"?"outsideDoor":art==="dayWindow"?"dayCurtain":o.shape;
          const points=shapes[key];if(!points)continue;
          polygons+='<polygon role="button" tabindex="0" points="'+points+'"'+label+'/>';
        }
      }
      inner.insertAdjacentHTML("beforeend",effects+'<svg class="jt-hits" role="group" aria-label="Scene objects" viewBox="0 0 100 100" preserveAspectRatio="none">'+polygons+'</svg>');
      if(art==="sofa"&&s.fanny_fainted&&!s.family_fade)inner.insertAdjacentHTML("beforeend",'<i class="jt-sofa-arm"></i>');
      return plate;
    }
    // Keep wide views cinematic while protecting the reachable area of every object on phones.
    function layout(){
      const w=el.clientWidth,h=el.clientHeight;
      for(const plate of rail.children){
        const art=plate.dataset.art;
        const [x1,x2,y1,y2]=({
          studyDoor:[34,70,0,100],desk:[4,79,12,86],letter:s.writing_finished?[25,74,25,92]:[25,99,1,94],
          ...parlourBounds,
          daylight:[20,100,8,90],exterior:[10,74,7,93],yard:code==="T04"?[26,81,10,100]:[26,99,10,100],shelf:[5,49,21,97],curtains:[5,90,2,94],
          retreat:[5,91,10,100],openDoor:[29,73,3,93],streetEnd:[24,73,8,90],dayWindow:[14,78,4,94]
        })[art]||[19,80,18,86];
        const size=Math.min(Math.max(w,h*16/9),w*100/(x2-x1),h*16/9*100/(y2-y1));
        const ih=size*9/16;
        const x=Math.min(0,Math.max(w-size,w/2-size*(x1+x2)/200));
        const y=ih<h?(h-ih)*.43:Math.min(0,Math.max(h-ih,h/2-ih*(y1+y2)/200));
        const pic=plate.firstElementChild;
        pic.style.cssText="width:"+size+"px;height:"+ih+"px;left:"+(size<=w?(w-size)/2:x)+"px;top:"+y+"px";
        plate.toggleAttribute("data-matte",size<w-.5||ih<h-.5);
      }
      if(el.dataset.action==="lamp")centerLamp();
    }
    function paint(){
      rail.replaceChildren(shot(s.direction));layout();
    }
    function turn(step,then){
      if(turning||locked||typing||!scene||(!then&&!canTurn()))return;
      const to=directions[(directions.indexOf(s.direction)+step+4)%4];
      if(to===s.direction){then?.();return}
      if(observing)closeObservation();
      turning=true;chrome();
      if(sound)audio?.turn();
      const old=rail.firstElementChild,added=shot(to),dir=step>0?1:-1;
      added.style.transform="translateX("+dir*100+"%)";
      rail.append(added);layout();
      const finish=()=>{
        old.remove();added.style.transform="";animation?.cancel();animation=null;
        turning=false;s.direction=to;
        if(then)return then();
        persist();chrome();
      };
      if(reduced.matches)return finish();
      animation=rail.animate([{transform:"translateX(0)"},{transform:"translateX("+(-100*dir)+"%)"}],{duration:260,easing:"cubic-bezier(.24,.68,.25,1)",fill:"both"});
      animation.onfinish=()=>{if(!signal.aborted)finish()};
    }
    function releaseType(){
      typeToken++;typing=false;
      cancelAnimationFrame(frame);
    }
    let finishText;
    function type(target,line,done){
      releaseType();
      const token=typeToken,words=line.text;
      const ink=document.createTextNode("");
      target.replaceChildren(ink);
      let cursor=0,due=performance.now();
      typing=true;
      live.textContent=words;
      finishText=()=>{
        if(token!==typeToken||!typing)return;
        cancelAnimationFrame(frame);typing=false;
        ink.data=words;

        chrome();done?.();
      };
      function tick(t){
        if(token!==typeToken||!typing)return;
        if(t>=due&&!document.hidden){
          let last="";
          while(cursor<words.length&&t>=due){
            const c=words[cursor++];last=c;
            due+=/[—…]/.test(c)?220:/[.!?]/.test(c)?160:c===","?60:c==="\n"?0:speed;
          }
          if(sound)audio?.letter?.(line.speaker,last);
          if(cursor===words.length)return finishText();
          ink.data=words.slice(0,cursor);

        }
        frame=requestAnimationFrame(tick);
      }
      if(reduced.matches)return finishText();
      chrome();frame=requestAnimationFrame(tick);
    }

    // Never change the URL on a visible image. Show the decoded portrait and
    // the words together, even if a click, a return or a scene cut intervenes.
    function actorFor(voice){
      return portraits.actorFor({speaker:voice,actor:voice==="margaret"?"urgent":undefined},code,"thornton");
    }
    function prepareVoice(voice){
      const actor=actorFor(voice);
      return actor==="none"?null:window.GATES_OBJECTS.picture(portraits.source(actor));
    }
    let badge;
    function setVoice(voice,ready,host,avatarHost=speech){
      const token=++voiceToken;
      // Consecutive lines from one speaker keep both images mounted.
      if(speaker && speaker.parentNode===el && !host && badge===speech &&
         avatarHost===speech && voice===el.dataset.voice && speaker.dataset.cast===actorFor(voice)){
        ready?.();
        return;
      }
      if(badge)portraits.avatar(badge,"none");
      badge=avatarHost;
      speaker?.remove();speaker=null;portraitPending=false;
      // A new scripted beat can reuse the same view as the previous inspection.
      // Rebuild the clickable cast on returning to the room, never under a line.
      if(voice)for(const figure of all(".jt-person,.jt-protect,.jt-aside"))figure.remove();
      el.dataset.voice=voice||"";
      el.dataset.actor="none";
      const cast=prepareVoice(voice);
      if(!cast){ready?.();return}
      const actor=actorFor(voice);
      const show=img=>{
        if(signal.aborted || token!==voiceToken)return;
        portraitPending=false;
        if(img){
          speaker=img;
          speaker.className="jt-speaker";
          speaker.dataset.cast=speaker.dataset.actor=actor;
          speaker.alt=voices[voice] || portraits.names[voice] || "";
          el.dataset.actor=actor;
          portraits.avatar(badge,actor);
          if(host)host.append(speaker);
          else el.insertBefore(speaker,panel);
        }
        ready?.();
      };
      if(cast.decoded)show(cast.img);
      else{
        portraitPending=true;
        chrome();
        cast.ready.then(img=>{
          if(signal.aborted||token!==voiceToken)return;
          if(img)return show(img);
          // The shared decoder evicts failed loads, so one retry is safe.
          prepareVoice(voice).ready.then(show);
        });
      }
    }
    function say(line,onDone){
      caption.hidden=true;strip.hidden=true;speech.hidden=true;
      speech.dataset.speaker=line.speaker;
      q(".jt-name").textContent=voices[line.speaker];
      setVoice(line.speaker,()=>{
        speech.hidden=false;
        type(text,line,onDone);
      });
    }
    function clear(keepSpeaker=false){
      releaseType();peeking=false;
      if(!keepSpeaker)setVoice("");
      speech.hidden=caption.hidden=strip.hidden=sleep.hidden=flame.hidden=note.hidden=true;
      cancelHold();
      delete el.dataset.action;
    }
    function restoreStage(){
      stage=scene.stages.find(t=>t.stageId===s.stageId);
      if(!stage)return false;
      // Warm a shared destination while the player reads, without selecting a branch.
      const end=stage.onEnd;
      const options=nodes[end.openChoice]?.options;
      if(end.nextScene)prepareEntrance(end.nextScene);
      else if(options?.length && options.every(o=>o.next===options[0].next))prepareEntrance(options[0].next);
      lines=stage.beats(s);
      for(const voice of new Set(lines.map(l=>l.speaker))) {
        const actor=actorFor(voice);
        if(actor!=="none")window.GATES_OBJECTS.picture(portraits.source(actor),"low");
      }
      if(s.introText)lines=[s.introText,...lines];
      pages=readingPages(lines,!!s.introText);
      s.scriptIndex=(pages[s.scriptIndex]||pages[0]).start;
      return true;
    }
    function begin(st,intro=null){
      clear();
      s.stageId=st.stageId;s.introText=intro;s.scriptIndex=0;s.phase="script";
      if(st.stageId==="T01_WRITE")s.writing_started=true;
      restoreStage();
      if(scene.entryMode==="silent"){
        s.phase="silent";persist();if(rail.firstElementChild?.dataset.art!==artFor(s.direction))paint();chrome();locked=true;
        fxTimer=later(()=>{locked=false;s.phase="script";play()},reduced.matches?70:400);
      }else play();
    }
    function play(){
      const line=pages[s.scriptIndex].line;
      clear(!line.action && !line.finale && speaker && line.speaker===el.dataset.voice);
      s.phase="script";help=false;
      if(line.finale){
        locked=true;air.stop();chrome();persist();
        return director.ending({...film(()=>{locked=false;completeStage()}),lines});
      }
      if(line.setFlag)s[line.setFlag]=true;
      if(line.action==="glass"||line.action==="lamp"||line.action==="steps")s.direction="forward";
      if(line.action==="faint")s.direction="right";
      persist();
      el.dataset.action=line.action||"";
      if(line.sfx)cue(line.sfx);
      if(line.action==="write"){
        locked=true;chrome();
        return director.writing(film(()=>{locked=false;completeStage()}));
      }
      // Leave the same painted plate mounted between adjacent lines. Only rebuild
      // it for a change of view, objects, or a brief, silent action shot.
      if(line.setFlag||line.action==="collapse"||rail.firstElementChild?.dataset.art!==artFor(s.direction))paint();
      // Silent action cuts finish before the narrator resumes.
      if(["faint","shield","collapse"].includes(line.action)){
        locked=true;chrome();
        fxTimer=later(()=>{
          locked=false;delete el.dataset.action;say(line);
        },line.action==="collapse"?1250:reduced.matches?450:820);
        return;
      }
      if(line.action==="sleep"){
        sleep.textContent=line.text;sleep.hidden=false;chrome();sleep.focus({preventScroll:true});return;
      }
      if(line.action==="lamp")return approachLamp(line);
      if(line.action==="glass"){
        locked=true;chrome();cue("glass");
        fxTimer=later(()=>{
          locked=false;delete el.dataset.action;cue("pebble");say(line);
        },reduced.matches?40:1200);
        return;
      }
      if(line.action==="steps")for(let i=0;i<(s.stageId==="T03_A"?3:5);i++)later(()=>cue("step"),i*185);
      say(line);
    }
    function centerLamp(){
        const picture=rail.querySelector(".jt-inner");
        const flameX=.153,flameY=.42;
        const aim=el.clientHeight<500?.35:.39;
        const scale=Math.max(1.6,Math.min(3.7,el.clientHeight*.89/picture.offsetHeight*1.6));
        const dx=el.clientWidth/2-picture.offsetLeft-flameX*picture.offsetWidth;
        const dy=el.clientHeight*aim-picture.offsetTop-flameY*picture.offsetHeight;
        picture.style.setProperty("--center","translate("+dx+"px,"+dy+"px) scale("+scale+")");
        flame.style.top=aim*100+"%";
    }
    function approachLamp(line){
      centerLamp();locked=true;chrome();
      fxTimer=later(()=>{
        locked=false;
        say(line,()=>{
          flame.hidden=note.hidden=false;
          flame.focus({preventScroll:true});persist();
        });
      },reduced.matches?0:1400);
    }
    function cancelHold(){
      cancelAnimationFrame(holdFrame);holding=0;
      el.style.removeProperty("--pressure");
      flame.classList.remove("pressing");
    }
    function press(event){
      if(flame.hidden||holding||locked)return;
      event.preventDefault();unlock();
      if(event.pointerId!==undefined)flame.setPointerCapture(event.pointerId);
      holding=performance.now();flame.classList.add("pressing");
      function advanceHold(t){
        if(!holding||signal.aborted)return;
        const progress=Math.min(1,Math.max(0,(t-holding)/600));
        el.style.setProperty("--pressure",String(Math.pow(progress,1.35)));
        if(progress<1){holdFrame=requestAnimationFrame(advanceHold);return}
        s.exploredItems=[...new Set([...s.exploredItems,"t00_lamp"])];
        cue("extinguish");locked=true;note.hidden=true;flame.hidden=true;chrome();
        later(()=>{locked=false;completeStage()},reduced.matches?0:270);
      }
      holdFrame=requestAnimationFrame(advanceHold);
    }
    flame.addEventListener("pointerdown",press,{signal});
    flame.addEventListener("keydown",e=>{if(!e.repeat&&[" ","Enter"].includes(e.key))press(e)},{signal});
    for(const name of ["pointerup","pointercancel","keyup","blur"])flame.addEventListener(name,()=>{if(!locked)cancelHold()},{signal});
    function startScene(to){
      clear();code=to;scene=scenes[code];s.sceneId=scene.sceneId;s.direction="forward";
      s.choiceId=null;s.stageId="";s.introText=null;s.scriptIndex=0;s.phase="look";
      paint();ambience();prepareRoom();
      const first=scene.stages.find(st=>st.trigger==="auto"&&st.gate(s));
      if(first)begin(first);else wait();
    }
    function wait(){
      clear();help=false;s.phase="look";s.stageId="";s.scriptIndex=0;s.introText=null;
      el.removeAttribute("data-action");paint();persist();chrome();
      el.focus({preventScroll:true});
      if(!reduced.matches){
        el.classList.add("jt-peek");
        later(()=>el.classList.remove("jt-peek"),1350);
      }
    }
    function choice(id){
      clear();observing=false;
      if(id==="TQ4")s.direction="forward";
      s.phase="choice";s.choiceId=id;
      const node=nodes[id],buttons=q(".jt-choices > div");
      q(".jt-choices h2").textContent=api.questionFor(id,s);
      buttons.replaceChildren();
      if(s.revisiting&&id==="TQ1"){
        const cost=s.q2_finance_choice || s.answers.TQ2;
        q(".jt-choices h2").textContent=cost==="raise_price"
          ? "Wages and prices rose together. Families still go hungry. The strike is back. What will you do?"
          : "You cut wages back to the old rate. The workers are on strike again. What will you do?";
      }
      for(const option of node.options){
        if(s.revisiting&&option.id==="raise_wage")continue;
        const b=document.createElement("button");
        b.dataset.answer=option.id;
        const label=document.createElement("strong"),desc=document.createElement("span");
        label.textContent=option.label;desc.textContent=option.desc;
        b.append(label,desc);buttons.append(b);
      }
      paint();persist();chrome();el.focus({preventScroll:true});
    }
    function branchFilm(){
      clear();locked=true;chrome();air.stop();
      prepareEntrance(s.nextScene);
      director.factory({...film(()=>{
        const next=s.nextScene;
        s.nextScene=null;s.branchChoice=null;s.branchIndex=0;locked=false;
        if(next==="repeat"){
          s.revisiting=true;
          choice("TQ1");
        }else startScene(next);
      }),choice:s.branchChoice});
    }
    function answer(id){
      const key=s.choiceId,node=nodes[key];
      const option=node?.options.find(o=>o.id===id);
      if(!option||s.phase!=="choice"||(s.revisiting&&id==="raise_wage"))return;
      if(s.revisiting&&key==="TQ1"){
        s.q1_replay_choice=id;s.revisiting=false;
      }else{
        s.answers={...s.answers,[key]:id};s[node.flag]=id;
      }
      s.choicesMade=Object.keys(s.answers).length;
      s.nextScene=key==="TQ2"?"repeat":option.next;
      if(key==="TQ1"||key==="TQ2"){
        s.phase="branch";s.branchChoice=id;s.branchIndex=0;
        persist();return branchFilm();
      }
      s.phase="between";locked=true;
      persist();chrome();
      const done=()=>{locked=false;const next=s.nextScene;s.nextScene=null;startScene(next)};
      if(reduced.matches)return done();
      el.classList.add("jt-out");
      fxTimer=later(()=>{done();el.classList.remove("jt-out")},320);
    }
    function completeStage(){
      clear();
      for(const line of lines)if(line.setFlag)s[line.setFlag]=true;
      const end=stage.onEnd;
      for(const flag of end.setFlags||[])s[flag]=true;
      if(end.finish){
        s.phase="complete";s.closure=api.closure(s).join(" ");
        locked=true;
        onFinish({...s});
        return;
      }
      if(end.nextScene){
        if(reduced.matches)return startScene(end.nextScene);
        locked=true;chrome();el.classList.add("jt-out");
        return later(()=>{locked=false;el.classList.remove("jt-out");startScene(end.nextScene)},320);
      }
      if(end.allowLookAround){s.direction="forward";return wait()}
      if(end.openChoice){
        if(end.openChoice==="TQ3")s.direction="forward";
        return choice(end.openChoice);
      }
      const proceed=()=>end.nextStage?begin(scene.stages.find(st=>st.stageId===end.nextStage)):wait();
      if(end.autoTurnTo){
        locked=true;chrome();cue("knock");
        later(()=>cue("knock"),400);
        later(()=>{locked=false;turn(2,proceed)},reduced.matches?0:650);
      }else proceed();
    }
    function next(){
      if(s.phase!=="script"||observing||typing||locked||turning||peeking||portraitPending)return;
      if(s.stageId==="T00_S2"){
        if(s.scriptIndex!==0)return;
        s.scriptIndex=1;s.direction="forward";persist();
        sleep.hidden=true;locked=true;chrome();el.classList.add("jt-returning");
        later(()=>{locked=false;el.classList.remove("jt-returning");play()},reduced.matches?0:700);
        return;
      }
      const nextIndex=pages[s.scriptIndex].end+1;
      if(nextIndex>=lines.length)return completeStage();
      s.scriptIndex=nextIndex;play();
    }
    function inspect(id){
      if(typedOrBusy()||observing||rail.inert)return;
      const o=available(s.direction).find(x=>x.objectId===id&&!x.visualOnly);
      if(!o||(id==="t02_margaret"&&s.margaret_intro_played))return;
      const active=s.phase==="look"?trigger(o):null;
      const seen=s.exploredItems.includes(id);
      if(!seen)s.exploredItems=[...s.exploredItems,id];
      let message=o.textAfter?.find(rule=>s[rule.flag])?.text||(seen?o.repeatClickText:o.firstClickText)||o.firstClickText;
      if(!seen&&o.character){
        const who=o.character==="mother"?"mother":o.character;
        s.characterRelations={...s.characterRelations,[who]:s.characterRelations[who]+1};
      }
      let voice=(seen&&o.repeatSpeaker)||o.speaker||"narrator";
      if(o.clickSequence){
        const count=s[o.inspectCountKey]||0;s[o.inspectCountKey]=count+1;
        const item=o.clickSequence[Math.min(count,o.clickSequence.length-1)];
        voice=item.speaker;message=item.text;
        if(id==="t03_door"&&s.door_damaged)message+=" "+o.textAfter[0].text;
      }
      if(id==="t01_letter")s.letter_read=true;
      if(active)return begin(active,o.skipIntro?null:{speaker:voice,text:message});
      persist();
      observing=true;grace=0;
      if(o.clickOutput==="dialog"||voice!=="narrator")say({speaker:voice,text:message});
      else{
        strip.hidden=false;strip.textContent=message;speech.hidden=true;setVoice(voice);
        live.textContent=message;
      }
      chrome();
    }
    function restoreLine(){
      const current=pages[s.scriptIndex].line;
      speech.dataset.speaker=current.speaker;
      q(".jt-name").textContent=voices[current.speaker];
      setVoice(current.speaker,()=>{
        text.textContent=live.textContent=current.text;speech.hidden=false;chrome();
      });
    }
    function closeObservation(){
      observing=false;strip.hidden=true;speech.hidden=true;setVoice("");
      if(s.phase==="script"&&!peeking)return restoreLine();
      paint();chrome();
    }
    function peek(){
      if(peeking){
        peeking=false;help=false;s.direction=storyDirection;
        paint();restoreLine();
      }else{
        if(!canExplore()&&code!=="T04")return;
        peeking=true;storyDirection=s.direction;
        speech.hidden=true;setVoice("");paint();chrome();
      }
      el.focus({preventScroll:true});
    }
    async function opener(){
      s.phase="prelude";setVoice("narrator");locked=true;chrome();
      const opening=window.GATES_OBJECTS.picture("assets/novel/night-v6.webp");
      if(!opening.decoded)await opening.ready;
      if(signal.aborted)return;
      paint();caption.hidden=false;caption.textContent="";persist();ambience();
      study.hidden=false;
      if(reduced.matches){caption.textContent=api.prelude;return}
      let elapsed=0,previous=performance.now(),shot=0;
      const marks=[[2100,"dog"],[5000,"watch"],[7300,"dog"]];
      const update=now=>{
        if(signal.aborted)return;
        if(!document.hidden)elapsed+=Math.max(0,Math.min(now-previous,140));
        previous=now;
        if(shot<marks.length&&elapsed>=marks[shot][0])cue(marks[shot++][1]);
        const count=Math.max(0,Math.floor((elapsed-500)/33));
        if(caption.textContent.length!==Math.min(count,api.prelude.length)){
          caption.textContent=api.prelude.slice(0,count);
          if(sound)audio?.letter?.("narrator",api.prelude[count-1]);
        }
        if(elapsed<9000)frame=requestAnimationFrame(update);
        else caption.textContent=api.prelude;
      };
      frame=requestAnimationFrame(update);
    }
    function exitOpener(){
      cancelAnimationFrame(frame);study.hidden=true;
      s.prelude_played=true;locked=false;
      startScene("T00");
    }
    function typedOrBusy(){return typing||turning||locked;}
    // V13 and earlier saved a line and the answers, but not the reader’s
    // route through the room. Recover the preceding line or choice when
    // the new history reaches that original bookmark.
    function earlierBookmark(){
      if(s.phase==="prelude")return null;
      const page={...s,nextScene:null,direction:"forward",branchChoice:null,branchIndex:0};
      if(s.phase==="branch" && s.branchIndex>0)return {...s,branchIndex:s.branchIndex-1};
      if(s.phase==="script" && s.scriptIndex>0){
        const flag=lines[s.scriptIndex]?.setFlag;
        if(flag)page[flag]=false;
        page.scriptIndex--;
        page.direction=s.stageId==="T00_S2"?"back":s.direction;
        return page;
      }
      function lastLine(room,stageId,direction="forward"){
        const st=room.stages.find(item=>item.stageId===stageId);
        const introText=s.stageId===stageId?s.introText:null;
        for(const flag of st.onEnd.setFlags||[])page[flag]=false;
        return {...page,sceneId:room.sceneId,phase:"script",stageId,direction,choiceId:null,
          introText,scriptIndex:st.beats(page).length-1+(introText?1:0)};
      }
      if(s.phase==="choice" && !s.revisiting){
        if(s.choiceId==="TQ4")return {...page,phase:"look",choiceId:null,stageId:"",scriptIndex:0};
        if(s.choiceId==="TQ3")return lastLine(scenes.T02,"T02_S3");
        if(s.choiceId==="TQ2")return lastLine(scenes.T00S,"T00S_S0");
        if(s.choiceId==="TQ1")return lastLine(scenes.T00,"T00_S2");
      }
      if(s.stageId==="T00_S2" && s.phase==="script")return lastLine(scenes.T00,"T00_S1","back");
      if(s.stageId==="T00_S1")return lastLine(scenes.T00,"T00_S0");
      if(s.phase==="script" && stage?.trigger && stage.trigger!=="auto"){
        const object=scene.sceneInteractiveObjects.find(o=>o.objectId===stage.trigger);
        const flag=lines[0]?.setFlag;
        if(flag)page[flag]=false;
        if(s.stageId==="T01_WRITE"){page.writing_started=false;page.writingIndex=0}
        return {...page,phase:"look",stageId:"",introText:null,direction:object?.direction||s.direction};
      }
      const {id,role,edition,seen,scriptEdition}=s;
      const opening={id,role,edition,seen,scriptEdition,phase:"prelude",answers:{},choicesMade:0};
      const answers={...s.answers};
      const replay=s.q1_replay_choice && !answers.TQ3;
      const key=replay?"TQ1":["TQ4","TQ3","TQ2","TQ1"].find(k=>answers[k]);
      if(!key)return opening;
      if(!replay)delete answers[key];
      const early=key==="TQ1"||key==="TQ2";
      const base=early?{...opening,prelude_played:true,desk_shot_done:true,mother_left:true,
        mother_talk_done:true,lamp_extinguished:true}:page;
      const previous={...base,answers,choicesMade:Object.keys(answers).length,
        phase:"choice",choiceId:key,revisiting:!!replay,q1_replay_choice:early?null:s.q1_replay_choice,
        sceneId:replay?scenes.T00S.sceneId:nodes[key].sceneId,stageId:"",scriptIndex:0,introText:null};
      for(const [q,node] of Object.entries(nodes))previous[node.flag]=answers[q]||null;
      for(const flag of ["margaret_shields","margaret_hurt","crowd_withdrawn","cavalry_heard","t04_finale_done"])previous[flag]=false;
      if(key==="TQ3")previous.door_damaged=false;
      return previous;
    }
    function back(){
      if(signal.aborted||s.phase==="complete")return;
      if(observing){releaseType();closeObservation();return}
      if(peeking){
        if(turning){animation?.cancel();turning=false}
        return peek();
      }
      rewind(earlierBookmark);
    }
    function handle(action,objectId,answerId){
      if(signal.aborted)return;
      if(action==="back")return back();
      if(action==="speed"||action==="sound"){
        if(action==="sound")sound=!sound;
        else speed=({20:50,33:20,50:33})[speed];
        try{localStorage.setItem(prefsKey,JSON.stringify({sound,speed}))}catch{}
        prefsUI();if(sound){unlock();if(!el.dataset.cinema)ambience()}else air.stop();
        return;
      }
      if(s.phase==="prelude"){
        if(action==="study"&&!study.hidden)exitOpener();
        return;
      }
      if(locked||turning||portraitPending)return;
      if(action==="left"||action==="right")return turn(action==="left"?-1:1);
      if(action==="aim"&&!observing)return peeking?peek():followGoal();
      if(action==="skip"&&s.phase==="script"&&!observing&&s.stageId!=="T00_S2"){
        if(s.stageId==="T02_S1"&&!s.glass_broken){
          s.scriptIndex=lines.findIndex(l=>l.action==="glass");return play();
        }
        if(code==="T04"){
          const start=lines.findIndex(l=>l.finale);
          for(let k=0;k<start;k++)if(lines[k].setFlag)s[lines[k].setFlag]=true;
          s.scriptIndex=start;paint();return play();
        }
        return completeStage();
      }
      if(typing){finishText();grace=performance.now()+100;if(action!=="peek")return}
      if(observing)return closeObservation();
      if(action==="peek"&&s.phase==="script")return peek();
      if(action==="hint"){
        help=!help;
        el.classList.remove("jt-peek");return chrome();
      }
      if(action==="bed")return next();
      if(answerId)return answer(answerId);
      if(objectId)return inspect(objectId);
      if(s.stageId==="T00_S2"&&action!=="bed")return;
      if(action==="next"||performance.now()>=grace){
        grace=performance.now()+100;next();
      }
    }
    el.addEventListener("pointerdown",()=>{unlock();air.resume()},{signal,passive:true});
    el.addEventListener("click",e=>{
      const target=e.target.closest("[data-action],[data-object],[data-answer],a");
      if(target?.matches("a"))return;
      const d=target&&target!==el?target.dataset:{};
      handle(d.action,d.object,d.answer);
    },{signal});
    el.addEventListener("keydown",e=>{
      if(e.repeat||e.altKey||e.metaKey||e.ctrlKey||el.dataset.cinema)return;
      if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
        e.preventDefault();
        if(canTurn())handle(e.key==="ArrowRight"?"right":"left");
        else if(e.key==="ArrowLeft")back();
        else if(observing){releaseType();closeObservation()}
        else if(s.phase==="script")handle("next");
      }else if(e.key===" "||e.key==="Enter"){
        if(e.target.closest("a,button"))return;
        e.preventDefault();unlock();air.resume();
        const id=e.target.dataset.object;
        handle(id?"":s.phase==="prelude"?"study":s.phase==="look"||peeking?"aim":"next",id);
      }else if(e.key==="Escape"){
        if(observing){releaseType();closeObservation()}
        else if(peeking&&!turning&&!portraitPending)peek();
      }
    },{signal});
    let swipe;
    el.addEventListener("touchstart",e=>{swipe=e.touches[0]},{signal,passive:true});
    el.addEventListener("touchend",e=>{
      if(!swipe||!canTurn())return;
      const end=e.changedTouches[0],dx=end.clientX-swipe.clientX,dy=end.clientY-swipe.clientY;
      swipe=null;if(Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.5){e.preventDefault();handle(dx<0?"right":"left")}
    },{signal,passive:false});
    const ro=new ResizeObserver(layout);ro.observe(el);
    document.addEventListener("visibilitychange",()=>{
      if(document.hidden)air.pause();else air.resume();
    },{signal});
    prefsUI();el.focus({preventScroll:true});unlock();
    if(s.phase==="prelude")preload("assets/novel/study-v6.webp");
    else prepareRoom();
    if(s.phase==="branch"&&s.branchChoice)branchFilm();
    else if(s.phase==="between"&&scenes[s.nextScene])startScene(s.nextScene);
    else if(!scene||s.phase==="prelude"){if(s.prelude_played)exitOpener();else opener()}
    else{
      paint();ambience();
      if(s.phase==="choice"&&nodes[s.choiceId])choice(s.choiceId);
      else if(s.phase==="look"){
        wait();
      }
      else if(restoreStage())play();
      else startScene(code);
    }
    return ()=>{
      ac.abort();releaseType();cancelHold();ro.disconnect();animation?.cancel();air.destroy();clips.clear();
      for(const t of timers)clearTimeout(t);
      el.remove();
    };
  }

  // A single, reusable buffer and quiet envelopes. No new audio graph per animation frame.
  function makeAmbience(){
    let ctx,buf,bus,bed,mode,filmOutput;
    function stop(){
      if(bed){bed.stop();bed=null}
      if(bus)bus.gain.value=0;
      mode=null;
    }
    function init(){
      if(ctx)return true;
      try{
        ctx=new (window.AudioContext||window.webkitAudioContext)();
        bus=ctx.createGain();bus.connect(ctx.destination);
        filmOutput=ctx.createGain();filmOutput.gain.value=.40;filmOutput.connect(ctx.destination);
        buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*2.4),ctx.sampleRate);
        const data=buf.getChannelData(0);
        for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
        return true;
      }catch{return false}
    }
    function tone(freq,end,span,amp,dt=0,kind="sine"){
      const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+dt;
      o.type=kind;
      o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+span);
      g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+Math.min(.02,span/3));g.gain.exponentialRampToValueAtTime(.0001,t+span);
      o.connect(g);g.connect(bus);o.start(t);o.stop(t+span+.01);
    }
    function noise(freq,amp,span,dt=0){
      const o=ctx.createBufferSource(),g=ctx.createGain(),filter=ctx.createBiquadFilter(),t=ctx.currentTime+dt;
      o.buffer=buf;filter.type="lowpass";filter.frequency.value=freq;
      if(!span){o.loop=true;g.gain.value=amp}
      else{
        g.gain.setValueAtTime(.0001,t);
        g.gain.linearRampToValueAtTime(amp,t+span*.1);
        g.gain.exponentialRampToValueAtTime(.0001,t+span);
      }
      o.connect(filter);filter.connect(g);g.connect(bus);o.start(t);
      if(span)o.stop(t+span+.01);
      return o;
    }
    return {
      output(){return init()?filmOutput:null},
      enable(on){if(filmOutput)filmOutput.gain.value=on ? .40 : 0},
      start(next){
        if(mode===next||!init())return;
        stop();mode=next;bus.gain.value=.42;
        bed=noise(next==="night"?285:next==="study"?125:405,next==="crowd"?.13:.07);
      },
      play(name,boost){
        if(!ctx||ctx.state!=="running")return;
        switch(name){
          case "dog":tone(255,105,.2,.018,0,"triangle");tone(220,110,.22,.012,.19,"triangle");break;
          case "watch":tone(900,710,.17,.021);noise(2200,.013,.1);break;
          case "knock":noise(260,.5*boost,.45);tone(90,48,.4,.13*boost);break;
          case "seal":noise(370,.26,.12);break;
          case "paper":noise(3300,.04,.4);noise(2000,.07,.43,.17);break;
          case "roar":noise(710,.25,1.6);noise(450,.19,1.8,.21);break;
          case "gate":noise(720,.4,.63);tone(133,38,.64,.21,.06);noise(230,.44,.51,.2);break;
          case "step":tone(104,49,.14,.09);noise(480,.05,.11);break;
          case "wood":tone(135,90,.4,.06,0,"triangle");noise(470,.16,.46);break;
          case "glass":noise(7100,.17,.21);for(let k=0;k<10;k++)tone(1780+210*k,1740+210*k,.29,.022,k*.068);break;
          case "impact":tone(138,49,.16,.13);tone(2170,2050,.78,.012,.02);break;
          case "horses":for(let k=0;k<11;k++){const t=k*.15+(k%2)*.052;tone(220,84,.11,.05+k*.005,t);noise(1100,.06+k*.008,.088,t)}break;
        }
      },
      stop,pause(){ctx?.suspend().catch(()=>{})},
      resume(){if(ctx?.state==="suspended")ctx.resume().catch(()=>{})},
      destroy(){stop();ctx?.close().catch(()=>{})}
    };
  }
  api.mount=mount;
})();

;
/* assessment-map.js */
// A reading of the choices offered in Milton, independent of the presentation layer.
// Rows follow the actual menus. An ID names the scene and the action, never a rank.
// Value columns: care, justice, survival, duty, solidarity, dignity.
// Axis columns: principles/context, individual/group, now/later, caution/risk, discussion/authority.
(() => {
  "use strict";
  const values = {
    care:"Care & Compassion", justice:"Justice & Fairness", survival:"Security & Survival",
    duty:"Duty & Responsibility", solidarity:"Solidarity & Collective Welfare", dignity:"Autonomy & Human Dignity"
  };
  const axes = {
    grounds:["Principle-oriented","Context-sensitive"],
    scope:["Individual-oriented","Collective-oriented"],
    horizon:["Immediate needs","Long-term consequences"],
    risk:["Risk avoidance","Risk acceptance"],
    means:["Dialogue-oriented","Authority-oriented"]
  };
  const options = {};
  function row(scene, action, label, v, a, competing, strategy, deed, result, later, constraint, evidence, question) {
    const record = {
      id:scene+"."+action, action, label, scene,
      values:Object.fromEntries(Object.keys(values).map((id,i)=>[id,v[i]])),
      axes:Object.fromEntries(Object.keys(axes).map((id,i)=>[id,a[i]])),
      competing, strategy, deed, result, later, constraint, evidence, question
    };
    for (const [key,w] of [["primary",3],["secondary",2],["supporting",1]]) {
      record[key]=Object.keys(values).filter(id=>record.values[id]===w);
    }
    (options[scene]??=[]).push(record);
  }

  // Margaret. Only her deliberate responses count, including the first movement at the steps.
  row("MD01","shelter_fanny","Move Fanny away from the broken window",
    [3,0,3,1,0,0],[1,-2,-2,-2,null],["solidarity"],"protecting Fanny",
    "moved Fanny away from the broken window",
    "Fanny held on to your hand as you led her away.",
    "You may find it harder to see who needs help outside.",
    "You can move Fanny to safety. The people at the gate have little room to move.",
    "Fanny held your hand so tightly that her nails hurt.",
    "Who else might need your help while you look after Fanny?");
  row("MD01","recognise","Look for familiar faces in the crowd",
    [2,0,1,0,0,3],[2,-1,null,1,null],["survival"],"looking for someone you know",
    "looked for familiar faces in the crowd",
    "You recognised a man near the front, but you could not hear him.",
    "You might start to wonder whether everyone in the crowd wants the same thing.",
    "You can see the man from the window, but you cannot hear his words.",
    "You could not tell whether he wanted people to move forward or stop.",
    "What can you tell about his intentions from the window?");
  row("MD01","warn","Warn Thornton that people are getting crushed",
    [1,0,3,2,1,0],[1,1,-2,-1,-1],["dignity"],"warning Thornton about the danger",
    "warned Thornton that people were getting crushed",
    "Thornton had already recognised a voice in the crowd.",
    "Thornton may act sooner if he understands the danger.",
    "You are a guest in Thornton’s house. He decides how to respond.",
    "You saw the danger before you could hear what the workers were saying.",
    "What would you ask the workers if you could hear them clearly?");
  row("MD02","wait","Ask him to wait for the soldiers",
    [2,0,3,1,0,0],[1,-1,-2,-2,2],["dignity"],"waiting for help",
    "asked Thornton to wait for the soldiers",
    "Thornton asked what would happen if the door broke before the soldiers arrived.",
    "The workers may fear that he will never hear them out.",
    "The soldiers are on their way. You cannot tell when they will arrive.",
    "You worried about the danger Thornton would face outside.",
    "Who is still in danger while you wait for help?");
  row("MD02","speak","Ask him to speak to his workers",
    [2,2,0,1,0,3],[-2,1,0,2,-2],["survival"],"encouraging both sides to talk",
    "asked Thornton to speak to his workers",
    "He agreed and asked you to lock the door behind him.",
    "Talking face to face might help both sides understand each other.",
    "You can suggest a meeting. Thornton must take the risk of going outside.",
    "You wanted the workers to speak directly to the man who sets their pay.",
    "Would you give the same advice if you had to go outside first?");
  row("MD02","protect_recruits","Ask him to protect the Irish workers",
    [2,2,3,2,0,1],[-1,1,-2,-1,-1],["solidarity"],"speaking up for the Irish workers",
    "asked Thornton to protect the Irish workers",
    "Thornton promised to protect the people he had hired.",
    "The Irish workers may feel safer while the strikers worry about losing their jobs.",
    "The Irish workers are inside the mill. They cannot speak for themselves at the door.",
    "You reminded Thornton that the new workers also needed his help.",
    "How could Thornton protect the new workers and listen to the strikers?");
  row("MD03","family","Ask Boucher to think of his family",
    [3,0,1,2,0,1],[2,-2,-2,1,-2],["solidarity"],"reminding Boucher of his family",
    "asked Boucher to think of his family",
    "He asked who you thought he had come for.",
    "His reply may change how you see other parents who join a protest.",
    "You know his children are hungry. You do not know how he plans to feed them.",
    "You wanted him to go home for his children. He came to the mill for them.",
    "How would you respond to that warning if your children were hungry?");
  row("MD03","step_back","Ask the crowd to step back",
    [2,0,3,0,2,0],[1,2,-2,1,-1],["dignity"],"asking the crowd to move back",
    "asked the crowd to step back",
    "One man repeated your warning. People behind him kept pushing.",
    "Others may pass your warning on to people who cannot hear you.",
    "The people at the back cannot see how little room there is at the front.",
    "One man heard you and tried to help.",
    "How could you make room for people at the front without silencing them?");
  row("MD03","watch","Watch Boucher before you speak",
    [1,2,0,0,0,3],[2,-1,0,0,null],["survival"],"watching before speaking",
    "watched Boucher before speaking",
    "You missed another man bending down.",
    "Watching Boucher may help you judge him fairly, but you may miss danger elsewhere.",
    "You can see only part of the crowd.",
    "You wanted to know whether Boucher was pushing someone or trying to stay on his feet.",
    "How long can you watch before you need to act?");
  row("MD04","shield","Step in front of Thornton",
    [3,0,2,1,0,0],[-1,-2,-2,2,null],["dignity"],"shielding Thornton",
    "stepped between Thornton and the crowd",
    "You spread your arms to protect him.",
    "Some workers may think you support Thornton’s decision about their jobs.",
    "You have only a moment to act.",
    "You put yourself in the path of the stone.",
    "How can you protect Thornton and still show that you understand the workers?");
  row("MD04","call","Shout for the man to stop",
    [3,0,2,0,1,2],[1,1,-2,1,-2],["duty"],"asking the man to stop",
    "shouted for the man to stop",
    "One man lowered his arm, but the man with the stone kept his arm raised.",
    "Your words may reach some people and miss the person you most need to reach.",
    "You may have time to shout only once.",
    "You gave the man a chance to change his mind.",
    "What can you do if he ignores you?");
  row("MD04","pull","Try to pull Thornton back inside",
    [2,0,3,0,0,0],[2,-2,-2,-1,null],["dignity"],"getting Thornton out of danger",
    "tried to pull Thornton back inside",
    "Thornton tried to send you back to safety.",
    "Taking him inside could protect him but leave the workers without an answer.",
    "Thornton can refuse your help.",
    "You both tried to protect each other.",
    "What would you do if he refused to move?");

  // Boucher. Returning for a wage, taking part in a march and assenting to an attack are distinct acts.
  row("BD01","stay","Stay on strike for better pay",
    [0,3,0,1,3,1],[-2,2,2,2,null],["survival","care"],"striking for better pay",
    "stayed on strike for better pay",
    "Higgins and the Hales brought you some bread.",
    "The strike may improve wages if enough families can afford to wait.",
    "Jack is too weak to cry out. You have almost nothing left to sell.",
    "You needed help from other people to feed your children.",
    "Who should help feed the children while their parents are on strike?");
  row("BD01","return","Go back to work to feed your family",
    [2,0,3,3,0,1],[2,-2,-2,-1,null],["solidarity","justice"],"earning money for food",
    "went back to work to feed your family",
    "You could buy bread again. The other workers began to avoid you.",
    "If more workers return, the union may find it harder to win higher pay.",
    "Your wife is ill. A pay rise next month cannot feed Jack tonight.",
    "Going back to work gave your family money for bread.",
    "How long could you wait for better pay if your children were hungry?");
  row("BD01","higgins","Ask Nicholas Higgins for help",
    [2,0,2,3,2,1],[2,-1,-1,0,-2],["dignity"],"asking a neighbour for help",
    "asked Higgins for help",
    "Higgins learnt how little food you had left.",
    "Speaking up may encourage the union to help other families too.",
    "Higgins and the other strikers have also lost their wages.",
    "You trusted another worker enough to ask for help.",
    "What could you ask a neighbour for if his family was hungry too?");
  row("BD02","stand","Stay on strike with the other workers",
    [0,2,0,1,3,1],[-2,2,2,2,-1],["survival","duty"],"supporting the strike",
    "agreed to support the strike",
    "You agreed to stand with the other workers.",
    "The workers may win higher pay if enough of them stay on strike.",
    "Nobody can tell you when the strike will end.",
    "You made a promise to the other workers while your family waited for food.",
    "What would help you keep your promise and feed your family?");
  row("BD02","family","Tell Higgins your family needs food now",
    [2,0,3,3,0,2],[2,-2,-2,1,-1],["solidarity"],"putting your family first",
    "told Higgins your family needed food now",
    "Higgins stopped arguing with you.",
    "Some neighbours may feel you have let them down.",
    "Your family needs you. The other workers also rely on you.",
    "You explained why your children could not wait for the strike to end.",
    "How else could you support the workers if you had to go back to work?");
  row("BD02","question","Ask how the union will help hungry families",
    [1,3,1,2,2,2],[-1,1,1,1,-2],["survival"],"asking how the union will help",
    "asked how the union would help hungry families",
    "Higgins could not answer you.",
    "Other families might ask the union for help too.",
    "You can ask for help, but the union may have little money to share.",
    "You spoke up for families who could no longer afford to wait.",
    "What should the union do for families who cannot afford to stay on strike?");
  row("BD03","march","Join the march",
    [0,2,0,0,3,2],[-1,2,1,2,null],["survival"],"joining the protest",
    "joined the workers’ march",
    "You walked with the other workers towards the mill.",
    "Thornton may hear the loudest voices and assume they speak for everyone.",
    "The mill can hire other workers. You have little power on your own.",
    "You joined other workers who feared losing their jobs.",
    "How can you make your own views clear when you march with a crowd?");
  row("BD03","talk","Ask the men to talk to Thornton peacefully",
    [2,1,2,0,1,3],[-1,2,0,-1,-2],["solidarity"],"asking for peaceful talks",
    "asked the workers to talk to Thornton peacefully",
    "The crowd pushed you into the yard despite your protests.",
    "Some workers may doubt that Thornton will listen.",
    "You can ask both sides to talk, but you cannot make them listen.",
    "You tried to prevent a fight before the march reached the steps.",
    "Would you still ask for talks if you thought Thornton would refuse?");
  row("BD03","watch","Stay at the back and watch",
    [0,0,3,0,0,2],[2,-1,-1,-2,null],["solidarity"],"watching from the back",
    "stayed at the back of the march",
    "You saw the crowd grow angrier.",
    "You can see more from the back, but you may struggle to reach the people at the front.",
    "The people on the steps may not hear you.",
    "You kept your distance as other people moved forward.",
    "How could you speak up from the back of the crowd?");
  row("BD04","side","Stay silent and hope he hits Thornton",
    [0,1,0,0,2,0],[1,1,-2,2,null],["care","survival"],"siding with another worker",
    "sided with the man holding the stone",
    "The man threw the stone. It hit Margaret.",
    "Margaret’s injury may change how people in Milton see the strike.",
    "You cannot speak for every worker. You can choose whom to support.",
    "You wanted Thornton to suffer. Another man threw the stone.",
    "How much responsibility do you share for what he did?");
  row("BD04","stop","Shout for him to stop",
    [3,0,2,1,0,2],[-1,-1,-2,1,-2],["solidarity"],"speaking up to protect Margaret",
    "shouted for the man to stop",
    "The man paused. In Boucher’s story, the crowd left without hurting anyone.",
    "The workers can still demand better pay without hurting anyone.",
    "You can shout, but the man may ignore you.",
    "You reminded the workers that Margaret had brought food to their families.",
    "Would you have spoken up for someone you did not know?");

  // Thornton. The letter, arrival of cavalry, broken glass and injury are not choices.
  row("TQ1","ignore_strike","Wait for the strike to end",
    [0,0,2,3,0,1],[-2,0,1,1,2],["care","justice"],"waiting for the strike to end",
    "kept the mill closed and waited for the strike to end",
    "The mill stayed closed for several more days.",
    "The workers may resent the lost wages even after they return.",
    "You still have bills to pay. The workers have families to feed.",
    "You left wages unchanged and hired no replacements.",
    "If hunger forces workers back to the mill, have they really agreed to their pay?");
  row("TQ1","hire_irish","Hire workers from Ireland",
    [0,0,3,2,0,0],[2,0,-1,0,2],["justice","solidarity"],"replacing the strikers",
    "hired workers from Ireland",
    "The strikers saw the new workers enter the mill.",
    "The strikers may find it harder to negotiate for better pay.",
    "You have orders to fill. Both groups of workers need jobs.",
    "You chose who could work at the mill. The strikers had no say.",
    "What do you owe the people you hired and the people they replaced?");
  row("TQ1","raise_wage","Raise wages",
    [1,3,1,2,2,0],[1,2,-1,2,-1],["survival"],"agreeing to higher pay",
    "raised wages",
    "The workers returned. The mill made less profit.",
    "Workers may lose trust in you if you cannot keep paying the higher wages.",
    "The workers need money now. You do not yet know how much the mill will earn.",
    "You agreed to higher wages before deciding how to cover the cost.",
    "How can you make sure you can afford the wages you promise?");
  row("TQ2","cut_wage","Cut wages back to the old rate",
    [0,0,3,2,0,0],[2,0,-2,-1,2],["justice","duty"],"cutting wages to reduce costs",
    "cut wages back to the old rate",
    "The workers lost the extra pay and went on strike again.",
    "The workers may doubt your next promise.",
    "You can cut wages. Families may already have spent the extra money.",
    "You decided to cut wages without asking the workers.",
    "Who should decide when the mill can no longer afford a pay rise?");
  row("TQ2","raise_price","Raise the price of cloth",
    [0,2,1,3,1,0],[-1,1,1,2,1],["survival"],"raising prices to cover higher wages",
    "raised the price of cloth",
    "Prices rose. The workers still struggled to feed their families and went on strike again.",
    "If customers buy elsewhere, the mill may lose orders and workers may lose their jobs.",
    "You set the price, but customers decide whether to pay it.",
    "You chose to charge customers more so the workers could keep their pay rise.",
    "What happens to the workers if customers refuse to pay more?");
  row("TQ3","stay_indoor","Stay inside and wait for the cavalry",
    [1,0,3,2,0,0],[1,-1,-2,-2,2],["dignity"],"keeping the family safe inside",
    "stayed inside to wait for the cavalry",
    "The workers forced the door open before the cavalry arrived.",
    "The workers may think you will listen only if they force their way in.",
    "Your family is upstairs. You do not know when help will arrive.",
    "You kept the door locked while the workers waited outside.",
    "How long would you keep the workers waiting to protect your family?");
  row("TQ3","go_out_with_margaret","Go outside and face the workers",
    [1,2,0,2,0,3],[-1,1,-1,2,-2],["survival"],"meeting the workers in person",
    "went outside to face the workers",
    "You stood on the steps with Margaret close behind you.",
    "Speaking directly may make it easier to resume talks later.",
    "You put yourself at risk. Anyone who follows you faces the same danger.",
    "A worker could tell you directly what the crowd wanted.",
    "How should Margaret’s safety affect your decision to go outside?");
  row("TQ4","refuse_strict","Reject the workers’ demand",
    [0,0,1,3,0,2],[-2,-1,1,2,2],["justice","dignity"],"refusing to change the terms",
    "rejected the workers’ demand",
    "You refused to change your decision.",
    "The workers may see little reason to keep talking.",
    "You run the mill. The workers depend on the decisions you make.",
    "You told the workers that you alone would decide how to run the mill.",
    "How much say should workers have in the decisions that affect their jobs?");
  row("TQ4","hesitate","Stay silent until the cavalry arrive",
    [0,0,3,1,0,0],[2,0,-2,-1,1],["dignity"],"waiting for the soldiers",
    "stayed silent as you waited for the cavalry",
    "The workers grew angrier as they waited.",
    "The workers may take your silence as a sign that you will never listen.",
    "You expect help. The workers do not know if they will get an answer.",
    "You waited for the soldiers instead of answering the workers.",
    "What could you tell the workers before the soldiers arrive?");
  row("TQ4","threaten_troops","Tell the strikers they’ll never work here again",
    [0,0,3,1,0,0],[1,1,-2,1,2],["dignity","care"],"threatening the workers’ jobs",
    "threatened never to hire the workers again",
    "The crowd stepped back and Margaret challenged you.",
    "The workers may leave the yard and still feel angry about their pay.",
    "You can refuse to hire people who rely on the mill for their income.",
    "You warned the workers that the cavalry were coming and that you would never hire them again.",
    "How freely can workers speak if they risk losing their jobs?");

  // Earlier deluxe saves. Shared choices retain the same coding across editions.
  function earlier(scene, source, n, label, overrides={}) {
    const original=options[source][n];
    (options[scene]??=[]).push({...original,scene,id:scene+"."+original.action,label,...overrides});
  }
  earlier("JD01","TQ1",0,"Let the strike go on",{result:"The mill stays idle. Families have less to eat as the days pass."});
  earlier("JD01","TQ1",1,"Bring in workers from Ireland",{result:"The recruits arrive from the docks and the protests grow louder."});
  earlier("JD01","TQ1",2,"Raise the workers’ pay",{result:"The men go back to work. After wages, little profit remains."});
  earlier("JD02","TQ2",0,"Cut wages back to the old rate",{result:"The men ask for the raise again."});
  earlier("JD02","TQ2",1,"Charge more for the cloth",{result:"The wage rises, yet families still struggle to pay the new prices."});
  earlier("JD01R","JD01",0,"Let the strike go on",{
    deed:"chose to wait when the dispute reopened",
    evidence:"On the second visit to the wage dispute, a fresh raise is no longer on offer."
  });
  earlier("JD01R","JD01",1,"Bring in workers from Ireland",{
    deed:"recruited in Ireland when the dispute reopened",
    evidence:"Once the men renew their demand, you turn to workers from elsewhere."
  });
  earlier("JD03","TQ3",0,"Stay inside and wait for the cavalry",{
    deed:"stayed inside to wait for the cavalry", result:"The door gives way before help comes. You go outside too late to be heard."
  });
  earlier("JD03","TQ3",1,"Take Margaret’s advice and go out",{
    result:"The people closest to the steps draw back enough for a worker to speak."
  });
  earlier("JD04","TQ4",0,"Refuse their demand",{
    deed:"refused the workers’ demand", result:"The crowd shouts you down.",
    evidence:"You defend the terms on which you will employ people at the mill."
  });
  row("JD04","hesitate","Hesitate, unsure what to say",
    [0,0,2,1,0,1],[2,-1,0,-1,null],["dignity"],"pausing before making a commitment",
    "hesitated over an answer",
    "Men at the front take your silence for a deliberate delay.",
    "An unanswered question may cost the workers more confidence than an unwelcome reply.",
    "Hundreds wait for an answer that you are uncertain you can give.",
    "You pause. People in the crowd disagree about why you are silent.",
    "Who gets to decide what your silence means while others wait for an answer?");
  row("JD04","threaten_jobs","Threaten never to hire them again",
    [0,0,2,1,0,2],[1,-1,-2,2,2],["justice","survival"],"using the power to withhold work",
    "threatened to deny the men work",
    "The workers in front step back and Margaret challenges you.",
    "The workers may still fear for their jobs long after they leave the yard.",
    "You can deny employment to a man who cannot deny you ownership.",
    "You bring tomorrow’s hiring into the argument over today’s danger.",
    "How freely can someone protest if speaking up might cost him his next job?");

  window.GATES_ASSESSMENT_MAP = {values,axes,options};
})();


;
/* assessment-model.js */
// The same record always produces the same reading. Story history comes in by value.
// No ambient action, inspection, forced event, clock time or final vote enters the scores.
(() => {
  "use strict";
  const {values,axes,options}=window.GATES_ASSESSMENT_MAP;
  const names={margaret:"Margaret Hale",thornton:"John Thornton",boucher:"John Boucher"};
  const firstNames={margaret:"Margaret",thornton:"Thornton",boucher:"Boucher"};
  const ballots={workers:"The workers",owner:"Thornton",unsure:"I’m not sure"};
  const articles={care:"care",justice:"fairness",survival:"safety and survival",duty:"responsibility",solidarity:"solidarity",dignity:"human dignity"};
  const prefixes={margaret:["MD"],thornton:["TQ","JD"],boucher:["BD"]};
  const average=ns=>ns.length?ns.reduce((sum,n)=>sum+n,0)/ns.length:null;
  const upper=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const readable=(obj,k)=>Object.hasOwn(obj,k)?obj[k]:null;
  function menus(role,run){
    const trail=Array.isArray(run?.trail)?run.trail:[];
    if (run?.role && run.role!==role) return [];
    const valid=[];
    for(const t of trail){
      if(!t || !Object.hasOwn(options,t.scene))continue;
      const prefix=prefixes[role].find(p=>t.scene.startsWith(p));
      if(!prefix || (valid.length && !valid[0].scene.startsWith(prefix)))continue;
      const list=options[t.scene];
      const name=t.optionId ?? t.value;
      // All editions save zero-based indices. Stable IDs also permit independent replay.
      const option=Number.isInteger(t.index)?list[t.index]:name!=null ?
        list.find(o=>o.id===name||o.action===name) : list.find(o=>o.label===t.label);
      if(!option)continue;
      const choice={...option,role,index:list.indexOf(option),questionForReader:option.question,
        label: t.label || option.label, question: t.question || "",
        result: t.result || option.result, insight:t.insight || option.evidence};
      const i=valid.findIndex(r=>r.scene===t.scene);
      if(i>=0)valid[i]=choice;
      else valid.push(choice);
    }
    // A repeat can replace evidence at that question. It cannot create another opportunity.
    const first=valid.find(r=>r.scene==="JD01"||r.scene==="TQ1");
    const opens=valid.find(r=>r.scene==="JD03")?.action==="go_out_with_margaret";
    return valid.filter(r=>{
      if(["JD02","JD01R","TQ2"].includes(r.scene))return first?.action==="raise_wage";
      if(r.scene==="JD04")return opens;
      return true;
    });
  }
  function finished(role,list){
    const ids=new Set(list.map(r=>r.scene));
    if(role!=="thornton")return [1,2,3,4].every(i=>ids.has(prefixes[role][0]+"0"+i));
    const first=list.find(r=>["TQ1","JD01"].includes(r.scene));
    if(!first)return false;
    const pay=first.action==="raise_wage";
    if(ids.has("JD01"))return ids.has("JD03") && (!pay || (ids.has("JD01R")&&ids.has("JD02"))) &&
      (ids.has("JD04") || list.find(r=>r.scene==="JD03").action==="stay_indoor");
    return ids.has("TQ3") && ids.has("TQ4") && (!pay || ids.has("TQ2"));
  }
  function valuesFor(list){
    return Object.entries(values).map(([id,label])=>{
      let numerator=0,denominator=0,evidence=0,opportunities=0;
      for(const r of list){
        const max=Math.max(...options[r.scene].map(o=>o.values[id]));
        denominator+=max;
        numerator+=r.values[id];
        if(max>0)opportunities++;
        if(r.values[id]>0)evidence++;
      }
      return {id,label,evidence,opportunities,numerator,denominator,
        score:denominator?100*numerator/denominator:null,top:false,detail:""};
    });
  }
  function describeLife(role,items) {
    if(!items.length)return "This account has no recorded choices yet.";
    const take=id=>items.find(r=>r.scene===id);
    const last=items.at(-1);
    if(role==="margaret" && take("MD01") && take("MD04")){
      return "As the crowd gathered, you "+take("MD01").deed+". On the steps you "+take("MD04").deed+". "+take("MD04").later;
    }
    if(role==="boucher" && take("BD01") && take("BD02")){
      return "At home you "+take("BD01").deed+". "+take("BD01").result+" When Higgins asked you to support the strike, you "+take("BD02").deed+". "+take("BD02").constraint;
    }
    if(role==="thornton" && (take("JD01")||take("TQ1"))){
      const finance=take("JD02")||take("TQ2"), response=take("JD01R");
      const policy=take("JD01")||take("TQ1");
      return "You "+policy.deed+". "+(finance?"When the figures came in, you "+finance.deed+". ":"")+
        (response?"Finally you "+response.deed+". ":"")+(finance||policy).later;
    }
    return "You "+last.deed+". "+last.constraint;
  }
  function valuesAcross(lives,all){
    const citations=new Set();
    const result=Object.entries(values).map(([id,label])=>{
      const rows=lives.map(l=>l.values.find(v=>v.id===id));
      const score=average(rows.map(r=>r.score).filter(n=>n!=null));
      const evidence=rows.reduce((n,r)=>n+r.evidence,0);
      const opportunities=rows.reduce((n,r)=>n+r.opportunities,0);
      const contributing=all.filter(r=>r.values[id]>0).sort((a,b)=>b.values[id]-a.values[id]);
      const first=contributing.find(r=>r.values[id]===contributing[0].values[id]&&!citations.has(r.id))||contributing[0];
      if(first)citations.add(first.id);
      const second=contributing.find(r=>r.role!==first.role)||contributing.find(r=>r!==first);
      let detail;
      if(score===null)detail="Insufficient evidence. None of the decisions you faced offered a clear way to express this value.";
      else if(!first)detail="Other claims took precedence in the choices available here. This tells us little about what you would value elsewhere.";
      else if(!second)detail="One moment suggests this reading. As "+firstNames[first.role]+", you "+first.deed+". "+first.evidence;
      else detail="As "+firstNames[first.role]+", you "+first.deed+". "+first.evidence+" "+(first.role===second.role?"In the same account":"As "+firstNames[second.role])+", you also "+second.deed+".";
      return {id,label,score,evidence,opportunities,detail,top:false};
    });
    // Display ties favour wider independent support and finally the fixed manuscript order.
    result.sort((a,b)=>(b.score??-1)-(a.score??-1) || b.evidence-a.evidence);
    result.slice(0,3).forEach(r=>r.top=r.evidence>0);
    return result;
  }
  const clues={
    grounds:["holding to a principle","responding to the particular circumstances"],
    scope:["one person or household","the interests of a group"],
    horizon:["a need that could not wait","a consequence beyond the day"],
    risk:["limiting the immediate danger","accepting a risk"],
    means:["persuasion","the use of authority"]
  };
  function axesAcross(lives,all){
    const variations={
      grounds:"A rule can guide one decision and bend under the weight of another.",
      scope:"The answer changes with the number of people whose welfare is at stake.",
      horizon:"Some problems could wait until the strike ended. Others needed an answer that same day.",
      risk:"You took different risks depending on who was in danger.",
      means:"Sometimes you tried to persuade people. At other times you used your authority."
    };
    const used=new Set();
    return Object.entries(axes).map(([id,[left,right]])=>{
      const totals=lives.map(l=>average(l.choices.map(c=>c.axes[id]).filter(n=>n!=null)));
      const score=average(totals.filter(n=>n!=null));
      const selected=all.filter(i=>i.axes[id]!=null);
      const evidence=selected.length;
      const lead=score>0?1:-1;
      const ranked=[...selected].sort((a,b)=>lead*(b.axes[id]-a.axes[id]));
      const pick=side=>side.find(x=>x.axes[id]===side[0].axes[id]&&!used.has(x.id))||side[0];
      const first=pick(ranked),other=pick([...ranked].reverse());
      if(first)used.add(first.id);
      const both=first && first.axes[id]*other.axes[id]<0;
      const witness=r=>firstNames[r.role]+", you "+r.deed;
      let detail;
      if(!first)detail="Insufficient evidence for this contrast.";
      else if(both){
        used.add(other.id);
        detail="As "+witness(first)+". "+(first.role===other.role?"Elsewhere you "+other.deed:"As "+witness(other))+". "+variations[id];
      }
      else if(first.axes[id]===0)detail="As "+witness(first)+". There is no clear lean towards either end here.";
      else detail=(evidence===1?"Only one choice speaks to this. ":"")+"As "+witness(first)+". That choice gives particular weight to "+clues[id][lead===1?1:0]+".";
      return {id,left,right,score,evidence,detail};
    });
  }
  function costOfChoice(ranked,all) {
    const priority=k=>ranked.findIndex(v=>v.id===k);
    const candidates=all.flatMap(r=>r.primary.flatMap(a=>r.competing.filter(b=>a!==b).map(b=>({a,b,r}))));
    candidates.sort((x,y)=>priority(x.a)+priority(x.b)-priority(y.a)-priority(y.b));
    const best=candidates[0];
    if(!best)return {label:"The cost of a choice",text:"There is too little evidence here to name a conflict."};
    const {a,b,r}=best;
    return {label:upper(articles[a])+" and "+articles[b],text:"As "+firstNames[r.role]+", you "+r.deed+". "+r.constraint+" "+r.later};
  }

  // These five comparisons use concrete pairs of acts. Stories remain parallel accounts.
  // A change of position alone is never grounds for assigning a double standard.
  function compare(rows){
    const get=(...scenes)=>scenes.map(scene=>rows.find(r=>r.scene===scene)).find(Boolean);
    const pairs=[];
    const same="Consistency",shift="Contextual Shift",conflict="Moral Tension",standard="Potential Double Standard";
    function add(kind,title,summary,text,question) {
      pairs.push({kind,title,summary,text:text+" "+question,question});
    }
    const advice=get("MD02"), door=get("TQ3","JD03");
    if(advice && door){
      const waited=door.action==="stay_indoor", early=door.scene==="JD03";
      const threshold=waited
        ? (early?"The door gave way before help came. You went out too late to be heard.":"The workers broke the bolt and forced the door open. You had to step outside.")
        : "A worker could finally address the man who set his wages. Margaret stood within reach of the same crowd.";
      const start="As Margaret, you "+advice.deed+". As Thornton, you "+door.deed+". "+threshold+" ";
      if(advice.action==="speak" && waited){
        add(standard,"Who must open the door?",
          "You asked Thornton to face the workers, then waited for help when the decision was yours.",
          start+"You wanted Thornton to show the workers he would listen by meeting them face to face. When you stood behind that door, you also had to think about your mother and sister upstairs. The workers needed an answer, but your family needed protection. You could see the danger more clearly when you had to face it yourself.",
          "Would you have been willing to stand beside him on the steps?");
      }else if(advice.action==="speak"){
        add(same,"A hearing on the steps",
          "You followed your own advice and went outside. Margaret took a risk by following you.",
          start+"You wanted Thornton to hear the workers out. When you played Thornton, you went outside to do just that. His mother and sister still feared for his safety. Margaret followed him, so she faced the same risk. Your choice affected people who had no say in it.",
          "How much risk can you accept on someone else’s behalf?");
      }else if(advice.action==="wait"){
        add(waited?same:shift,"The time it takes for help to come",
          waited?"Both times, you chose to wait inside. The workers had to wait outside.":"As a guest, you advised Thornton to wait. As the owner, you went outside.",
          start+(waited
            ?"Both times, you put the family’s safety first. Waiting for help gave you time to think, but it also meant the workers had to wait outside. Thornton could send for the soldiers. A worker at the gate had no way to know if anyone would answer his questions about pay or work."
            :"A guest can see the danger in the yard. The owner also knows who may suffer if the door gives way. Going outside may have meant accepting greater danger for yourself in the hope of keeping it from the people behind you."),
          "Who was in danger while you waited?");
      }else{
        add(waited?conflict:shift,"Two groups at one gate",
          waited?"You spoke for the workers inside the mill, then kept the workers outside at a distance.":"You wanted to protect the new workers and listen to the strikers who feared losing their jobs.",
          start+"The workers from Ireland and the strikers at the gate both need jobs. Thornton decides who works at the mill. The new workers want to know if they are safe, while the strikers want to know if they still have jobs. "+(waited
            ?"A closed door might buy safety for the household while leaving two groups of frightened workers to imagine what the other intends."
            :"Meeting one group face to face still leaves the other to depend on a promise made outside its hearing."),
          "How could Thornton address the concerns of both groups?");
      }
    }
    const appeal=get("MD03"), bread=get("BD01"), union=get("BD02");
    if(appeal && bread && union){
      const home=bread.action==="return", strike=bread.action==="stay", called=appeal.action==="family";
      const household="As Margaret, you "+appeal.deed+". As Boucher, you "+bread.deed+". When you spoke to Higgins, you "+union.deed+". ";
      const response=called?"Boucher asked you who you thought he had come for. He was thinking of his children too. ":
        appeal.action==="watch"?"You could see Boucher’s face in the crowd. You could not tell when his children had last eaten. ":
        "A call to step back sounds simple to someone who has a safe place to go. ";
      const reading=home
        ?"You could buy bread again, but the other strikers avoided you. Every worker who goes back makes it harder for the rest to negotiate for higher pay."
        :strike?"His children had no say in the strike, but they went hungry too. The same empty cupboard gave him two reasons to act. He needed food now and better wages for the winter."
        :"The request for help brings a private need into a neighbour’s house. Higgins can share what little he has. He cannot promise a date for the next wage.";
      add(called && home?same:called && strike?conflict:shift,"Who is a father acting for?",
        called && home?"You asked Boucher to think of his children. As Boucher, you went back to work to feed them.":
        called && strike?"You called a father away from danger, yet as that father you accepted the costs of striking.":
        "A visitor can see a hungry household. Only the father must choose how long it can wait.",
        household+response+reading,
        "How would you choose between feeding your family tomorrow and fighting for better pay next winter?");
    }
    const policy=get("TQ1","JD01"), expense=get("TQ2","JD02"), later=get("JD01R");
    if(policy && bread) {
      const pause=policy.action==="ignore_strike", hire=policy.action==="hire_irish";
      const strike=bread.action==="stay", home=bread.action==="return";
      const terms=expense?" When the cost came due, you "+expense.deed+".":"";
      const reprise=later?" You then "+later.deed+".":"";
      const business=pause
        ?"Every day the mill stays closed, Thornton loses money and the workers go without pay. Thornton knows when his bill is due. The workers have no way to tell how long the strike will last."
        : hire?"Thornton can fill his orders without agreeing to higher wages. The strikers now fear they may lose their jobs, so they have less power to negotiate. The men from Ireland also need work to feed their families."
        :expense?.action==="cut_wage"?"Cutting wages helps the mill cover its costs. The workers lose money they were counting on. Some families may already have spent that money on food or rent."
        :"Charging more for cloth lets Thornton keep paying higher wages for now. If customers buy cheaper cloth elsewhere, the mill may lose the orders that keep the workers employed.";
      const family=home?"A father with an empty cupboard has to ask what a day’s delay will cost his child.":
        strike?"A father who waits for better pay must find someone to help feed his children in the meantime.":
        "A neighbour can offer food or sympathy. He has no power to alter the wage entered in the book.";
      add((pause&&strike)||(hire&&home)?same:pause&&home?shift:conflict,"Two ways of counting a day",
        pause&&strike?"You accepted delay in both accounts. The owner counted days in bills, the father in meals.":
        hire&&home?"Both times, you wanted work to start again. You could choose who got a job only when you played the owner.":
        "As the owner, you could decide who would cover the cost. As a father, you had to decide what your family could live without.",
        "As Thornton, you "+policy.deed+"."+terms+reprise+" As Boucher, you "+bread.deed+". "+business+" "+family,
        "Who should pay the cost of another day on strike, and what would that cost mean for you?");
    }
    const order=get("JD04","TQ4","JD03"), demonstration=get("BD03");
    if(order && demonstration){
      const authority=["threaten_jobs","threaten_troops"].includes(order.action), delay=order.action==="hesitate" || order.action==="stay_indoor";
      const march=demonstration.action==="march", seek=demonstration.action==="talk";
      const limits={
        threaten_jobs:"The power to close a factory door to a man tomorrow reaches into the argument he can afford to make today.",
        threaten_troops:"Thornton can threaten people with the loss of their jobs. The workers need those jobs to feed their families. Speaking together gives them a better chance of being heard.",
        refuse_strict:"A refusal by the owner can settle a question for hundreds of families. A single worker’s refusal to accept his wage carries far less weight.",
        hesitate:order.scene==="JD04"?"The man on the steps may still be looking for words while those at his feet begin to hear contempt in his silence.":
          "Every moment gained by the man waiting for help is another moment lost to someone who needs an answer before the horses come.",
        stay_indoor:"The owner can ask for protection and expect an answer. A worker who asks for a hearing has no such assurance."
      };
      if(limits[order.action]){
        const issue=march?"Walking together may express a demand to be heard. It tells us little about what any one marcher would consent to once he arrived.":
          seek?"A call for a meeting costs the worker some standing among his companions. Only the owner can agree to the meeting they seek.":
          "Keeping back may spare a worker the first rush of danger. It may also put his voice beyond the hearing of the man in charge.";
        add(march && authority?conflict:delay&&!seek&&!march?same:shift,"The right to be heard",
          march&&authority?"As the owner, you tried to stop the protest. As a worker, you joined it.":
          delay&&!seek&&!march?"In both accounts you put some distance between yourself and the first rush of the crowd.":
          "The owner could determine the terms of an answer. The worker had to find a way to ask.",
          "As Thornton, you "+order.deed+". As Boucher, you "+demonstration.deed+". "+limits[order.action]+" "+issue+" The workers can ask Thornton to listen, but he still decides who works at the mill.",
          "At what point does keeping order take away the means of asking for change?");
      }
    }
    const step=get("MD04"),stone=get("BD04");
    if(step && stone){
      const stopped=stone.action==="stop";
      const action={
        shield:"From the steps, you could put your body in the way. In the crowd, your influence lay in what a companion might hear you say.",
        call:"A call from the steps must cross the distance between two classes. A call within the crowd can trade on a fellow worker’s trust.",
        pull:"From the steps, you could reach the man in danger. From the crowd, you were close to the man who could still lower his hand."
      }[step.action];
      const outcome=stopped?"In Boucher’s account the man pauses. In Margaret’s, she is hurt. The two tellings leave the same protective impulse with quite different consequences.":
        "Sharing someone’s anger and throwing the stone are different acts. Your assent still matters to the man who looks to his companions before he acts.";
      add(stopped?same:conflict,"A hand in the crowd",
        stopped?"You tried to protect someone in both stories. Your position changed what you could do.":
        "As Margaret, you tried to protect Thornton. As Boucher, you wanted the stone to hit him.",
        "As Margaret, you "+step.deed+". As Boucher, you "+stone.deed+". "+action+" "+outcome,
        stopped?"Would you judge the two attempts alike if you knew nothing of how either ended?":"When does sharing a grievance become a responsibility to challenge the person beside you?");
    }
    const priority=[standard,conflict,shift,same];
    return pairs.sort((a,b)=>priority.indexOf(a.kind)-priority.indexOf(b.kind));
  }

  function beforeAfter(run,all){
    const first=readable(ballots,run?.first),second=readable(ballots,run?.second);
    if(!first)return {first:null,second:null,text:"The first judgment was not recorded. Your actions alone cannot supply it."};
    if(!second)return {first,second:null,text:"Your first judgment is preserved. A comparison will be possible once you have answered the question again."};
    const wage=all.find(r=>["TQ1","JD01"].includes(r.scene)),food=all.find(r=>r.scene==="BD01");
    const context=wage&&food?"At the mill, you "+wage.deed+". At home with Jack, you "+food.deed+". ":"";
    const readings={
      workers:{
        workers:"You supported the workers both times. You saw what it costs to keep the mill open. How would you support the workers’ demand for better pay if someone at the protest were in danger?",
        owner:"You first supported the workers and now support Thornton. Did the pressure to fill orders and pay wages change your mind? Who should cover the mill’s losses?",
        unsure:"You supported the workers at first. Now you are unsure. The mill has bills to pay and the families need food. What should Thornton do first?"
      },
      owner:{
        workers:"You first supported Thornton and now support the workers. Did seeing Boucher’s family go hungry change your mind? How do you feel about the way the crowd acted at the gates?",
        owner:"You supported Thornton both times. He sets the wages, and some families cannot afford food. What responsibility does he have for those families?",
        unsure:"You supported Thornton at first. Now you are unsure. Who should help families that have run out of food? What could Thornton and the union each do?"
      },
      unsure:{
        workers:"You were unsure at first. Now you support the workers. How much choice does a father have about going back to work when his children are hungry?",
        owner:"You were unsure at first. Now you support Thornton. Did the risk of losing orders change your mind? What choices did he have that his workers lacked?",
        unsure:"You were unsure both times. The mill needs to pay its bills, and families need to eat. Which costs should Thornton cover? How could the rest of Milton help?"
      }
    };
    return {first,second,text:context+readings[run.first][run.second]};
  }
  function portraitOf(axes,ranked,all,feature){
    const by=id=>axes.find(a=>a.id===id)?.score??0;
    if(!all.length)return {name:"An Unwritten Page",summary:"No decisions from these accounts have been recorded.",protection:"",strength:"",blindSpot:"",contradiction:""};
    const ground=by("grounds"),scope=by("scope"),time=by("horizon"),risk=by("risk"),means=by("means");
    const names=[
      ["The Listening Advocate","means",-1,"a hearing for people with unequal power",means<-.5 && scope>0],
      ["The Careful Mediator","means",-1,"a chance to talk before the moment passes",means<-.5],
      ["The Keeper of Promises","grounds",-1,"keeping an undertaking despite its cost",ground<-.35 && time>=0],
      ["The Collective Advocate","scope",1,"what people might secure together",scope>.45 && means<=.35],
      ["The Reluctant Custodian","means",1,"the protection that authority might offer",means>.55 && risk<0],
      ["The Keeper of Order","means",1,"the power to settle a dispute",means>.55],
      ["The Cautious Observer","risk",-1,"time to consider what could be lost",risk<-.35],
      ["The Willing Witness","risk",1,"a willingness to take a risk in public",risk>.55],
      ["The Practical Guardian","horizon",-1,"the claims of the present hour",time<-.45],
      ["The Independent Voice","scope",-1,"the needs of one person amid many",scope<-.2],
      ["The Patient Reformer","horizon",1,"what a decision may mean tomorrow",time>.3],
      ["The Attentive Witness","grounds",1,"the circumstances of a particular moment",ground>.15],
      ["A Divided Counsel","scope",0,"competing obligations",true]
    ];
    const [name,axis,sign,object]=names.find(n=>n[4]);
    const strongest=[...all].sort((a,b)=>sign*((b.axes[axis]??0)-(a.axes[axis]??0)))[0];
    const main=ranked[0];
    const best=[...all].sort((a,b)=>b.values[main.id]-a.values[main.id])[0];
    const possible=all.find(r=>r!==best && r.role!==strongest.role && r.competing.includes(main.id))||
                   all.find(r=>r!==best && r.role!==strongest.role)||all.at(-1);
    const nearest="As "+firstNames[best.role]+", you "+best.deed+". ";
    const example="As "+firstNames[strongest.role]+", you "+strongest.deed+".";
    const strengths={
      MD01:["You put one frightened person within reach of safety.","You looked for a person where others saw a mass.","You gave the man in charge a chance to respond."],
      MD02:["You left room for help to arrive before anyone crossed the yard.","You wanted the workers to speak directly to the person who set their wages.","You remembered the workers whose voices could not reach the room."],
      MD03:["You spoke to a father by name when it was easy to see only a crowd.","You found a listener who could pass the warning along.","You let a man’s conduct speak before judging him."],
      MD04:["You accepted danger on another person’s behalf.","You trusted that someone still had the power to stop.","You looked for a way to get one person out of reach."],
      BD01:["You supported the workers’ demand for better pay.","You secured a meal when every hour counted.","You gave someone else a chance to help."],
      BD02:["You allowed the union to count on you.","You told Higgins why your family could not wait.","You asked the union to live up to its promise of mutual help."],
      BD03:["You joined other workers to show Thornton how many people feared losing their jobs.","You tried to preserve a place for words in the dispute.","You kept enough distance to see a change in the crowd."],
      BD04:["You recognised the force of a fellow worker’s grievance. The difficult part was where to draw the line.","You were prepared to challenge someone on your own side."],
      TQ1:["You left open the possibility of the same workers coming back.","You found a way to meet orders while the dispute continued.","You showed that the terms of work could change."],
      TQ2:["You responded to a cost that could put future wages at risk.","You tried to honour an agreement while covering a loss."],
      TQ3:["You took the safety of the household seriously.","You made yourself available to answer in person."],
      TQ4:["You made the terms unmistakable.","You waited for the soldiers instead of answering the workers.","You warned the workers that the cavalry were on their way and that they could lose their jobs."],
      JD04:["You left little doubt about your answer.","You paused before committing the mill to an answer.","You made clear how much power an employer could wield."]
    };
    const alias={JD01:"TQ1",JD01R:"TQ1",JD02:"TQ2",JD03:"TQ3"};
    const candidate=all.find(r=>r!==best && r!==strongest && r!==possible && r.primary.length)||best;
    const observed=strengths[alias[candidate.scene]||candidate.scene][candidate.index];
    return {
      name,
      summary:example+" "+(sign?"That decision suggests particular attention to "+object+".":"It is difficult to give any single habit the last word here."),
      protection:nearest+best.evidence,
      strength:"As "+firstNames[candidate.role]+", you "+candidate.deed+". "+observed,
      blindSpot:"As "+firstNames[possible.role]+", you "+possible.deed+". "+possible.later,
      contradiction:feature?.summary||"There is too little evidence to compare two positions yet."
    };
  }
  function build(records={}){
    const lives=Object.entries(names).map(([role,name])=>{
      const choices=menus(role,records?.[role]);
      return {role,name,choices,values:valuesFor(choices),text:describeLife(role,choices)};
    });
    const all=lives.flatMap(l=>l.choices);
    const ready=lives.every(l=>finished(l.role,l.choices));
    const ranked=valuesAcross(lives,all), tendencies=axesAcross(lives,all);
    const comparisons=compare(all),judgment=beforeAfter(records?.margaret,all);
    const portrait=portraitOf(tendencies,ranked,all,comparisons[0]);
    const question=all.find(r=>r.values[ranked[0].id]===3 && r.competing.includes(ranked[1].id))?.questionForReader||
      all.find(r=>r.values[ranked[0].id]===3)?.questionForReader||
      all[0]?.questionForReader||"Would you make the same moral judgment if you were the one who had to bear its consequences?";
    return {ready,complete:ready&&!!judgment.first&&!!judgment.second,portrait,values:ranked,
      tension:costOfChoice(ranked,all),axes:tendencies,lives,comparisons,judgment,question};
  }
  window.GATES_ASSESSMENT={build};
})();


;
/* milton-map.js */
(() => {
  "use strict";

  // Coordinates are the centres of the portraits in the engraved plate.
  // Each crop specifies [asset, width, horizontal focal point, top offset] in percent.
  const characters = {
    margaret: {
      name: "Margaret Hale", role: "Minister’s daughter", pronoun: "she", lead: true,
      at: [857, 373], crop: ["cast/margaret", 112, 48, 4],
      position: "A newcomer with friends on both sides of the mill gates.",
      background: "Margaret has left the quiet of rural southern England for Milton with her parents. Her visits to working families introduce her to the hardships of mill life. At home, among her father’s pupils, she meets a man who owns a mill.",
      matters: "Caring for her family, speaking honestly and treating people of every rank with dignity.",
      stakes: "The trust of her friends and the freedom to act on her own conscience."
    },
    thornton: {
      name: "John Thornton", role: "Mill owner", pronoun: "he", lead: true,
      at: [440, 517], crop: ["cast/thornton", 122, 50, 4],
      position: "The master of Marlborough Mills and the head of his household.",
      background: "Thornton began earning his living young. Years of hard work and careful accounting have made him a manufacturer. Each day the machinery stands idle, he still has bills to pay and orders to fill.",
      matters: "Independence, his duty to his family and the future of the business.",
      stakes: "His mill, his standing in Milton and the security his family took years to recover."
    },
    boucher: {
      name: "John Boucher", role: "Worker on strike", pronoun: "he", lead: true,
      at: [1314, 532], crop: ["cast/boucher", 119, 48, 4],
      position: "A striking mill worker and a father with a family to feed.",
      background: "Boucher has joined his fellow workers in their struggle for better wages. After weeks without a regular income, his family is running out of food. His wife is ill, and even the youngest children have begun to go hungry.",
      matters: "His family’s survival, a fair wage and the dignity of standing alongside his neighbours.",
      stakes: "His family’s health, his livelihood and the support of his fellow workers."
    },
    hale: {
      name: "Richard Hale", role: "Margaret’s father", pronoun: "he",
      at: [575, 106], crop: ["cast/hale", 132, 46.5, 4],
      position: "A former clergyman making a living as a private tutor.",
      background: "A crisis of conscience led Mr. Hale to give up his parish in the South. In Milton he teaches the classics to men who had little time for books in their youth. John Thornton is among his pupils.",
      matters: "Intellectual freedom, a clear conscience and his responsibility to his family.",
      stakes: "His family’s security and their faith in his judgement."
    },
    mrsHale: {
      name: "Mrs. Hale", role: "Margaret’s mother", pronoun: "she",
      at: [1142, 106], crop: ["cast/mrs-hale", 130, 46, 5],
      position: "A clergyman’s wife far from her familiar southern home.",
      background: "Mrs. Hale misses the open country and old neighbours of the South. As her health declines, she comes to rely on her daughter and her devoted servant, Dixon, for the ordinary comforts of the day.",
      matters: "The familiar ways of home and the comfort of having her family close.",
      stakes: "Her health, her independence and her sense of belonging."
    },
    dixon: {
      name: "Dixon", role: "Mrs. Hale’s maid", pronoun: "she",
      at: [1398, 106], crop: ["cast/dixon", 125, 47, 5],
      position: "Mrs. Hale’s long-serving personal maid and confidante.",
      background: "Dixon knew her mistress long before the move to Milton. She notices every sign of fatigue and speaks her mind when she thinks the household is asking too much of Mrs. Hale.",
      matters: "Loyalty, practical care and the dignity of the woman she serves.",
      stakes: "A cherished companion and the home in which she has spent much of her life."
    },
    doctor: {
      name: "Dr. Donaldson", role: "Family doctor", pronoun: "he",
      at: [1639, 106], crop: ["cast/donaldson", 127, 51, 4],
      position: "A Milton physician who attends Mrs. Hale.",
      background: "Dr. Donaldson brings medical knowledge into a household troubled by illness. His advice helps those who nurse Mrs. Hale understand what she needs and how much strain she can bear.",
      matters: "His patient’s comfort and the duty to speak plainly with her family.",
      stakes: "The family’s confidence and a chance to ease his patient’s suffering."
    },
    mother: {
      name: "Mrs. Thornton", role: "Thornton’s mother", pronoun: "she",
      at: [159, 246], crop: ["cast/mother", 122, 56, 0],
      position: "The matriarch of a prosperous manufacturing family.",
      background: "Mrs. Thornton remembers when every penny her son earned had to stretch to feed them all. She takes fierce pride in the position he has won and keeps a close watch over the household beside the mill.",
      matters: "Family loyalty, self-reliance and respect for her son’s work.",
      stakes: "Her children’s safety and the hard-won security of their home."
    },
    fanny: {
      name: "Fanny Thornton", role: "Thornton’s sister", pronoun: "she",
      at: [159, 472], crop: ["cast/fanny", 119, 56, 0],
      position: "John’s younger sister, raised in the comforts his success affords.",
      background: "Fanny enjoys music, society and the pleasures of a well-appointed home. The house stands so close to the mill yard that the sounds of the dispute reach even her drawing room.",
      matters: "Personal safety, companionship and the comforts of home.",
      stakes: "The shelter of a household she has always taken for granted."
    },
    porter: {
      name: "Mill Porter", role: "Gatekeeper", pronoun: "he",
      at: [178, 737], crop: ["cast/gatekeeper", 131, 47, 5],
      position: "An employee entrusted with the entrance to Marlborough Mills.",
      background: "The porter knows the daily traffic of carts, hands and visitors. In the uneasy days of a strike, guarding the entrance places him face to face with men who ordinarily pass through it to work.",
      matters: "Doing his duty and keeping people on either side of the gates safe.",
      stakes: "His safety, his wages and the confidence of his employer."
    },
    bessy: {
      name: "Bessy Higgins", role: "Mill worker", pronoun: "she",
      at: [1163, 313], crop: ["cast/bessy", 122, 49, 2],
      position: "A mill worker, Nicholas Higgins’s daughter and Margaret’s friend.",
      background: "Years of breathing cotton dust in the mill have damaged Bessy’s lungs. She has little strength for work now. During Margaret’s visits, the two young women talk about their families, their fears and the country beyond Milton.",
      matters: "Her father’s welfare, honest friendship and the comfort of being heard.",
      stakes: "Her remaining health and the companionship that lightens long days at home."
    },
    higgins: {
      name: "Nicholas Higgins", role: "Trade unionist", pronoun: "he",
      at: [1528, 348], crop: ["cast/higgins", 131, 50, 2],
      position: "A mill worker, father and committed trade unionist.",
      background: "Higgins believes a master will listen to many workers speaking together where he might dismiss one man alone. At home, his daughter’s illness reminds him how dearly a working family can pay for a living.",
      matters: "Solidarity, fair pay and his duty to his daughters.",
      stakes: "The workers’ bargaining power, his neighbours’ trust and his family’s livelihood."
    },
    wife: {
      name: "Mrs. Boucher", role: "Boucher’s wife", pronoun: "she",
      at: [1624, 568], crop: ["novel/wife", 204, 70, 0],
      position: "An ailing mother in a household dependent on mill wages.",
      background: "Mrs. Boucher is too ill to rise from bed. With no regular wages coming in, the family has less and less to put on the table. Every day of the strike is measured out in smaller portions.",
      matters: "Food for the children and the care she needs to recover.",
      stakes: "Her health and her children’s well-being."
    },
    children: {
      name: "Boucher Children", role: "Jack & siblings", pronoun: "they", group: true,
      at: [1526, 766], crop: ["novel/jack", 202, 75, 0],
      position: "Little Jack and his siblings depend on their father’s wages.",
      background: "Little Jack is one of the youngest in the Boucher household. The children know little of the arguments over pay. They know the sound of an empty cupboard and how long the wait can be between meals.",
      matters: "Enough to eat, a warm bed and the reassurance of a parent nearby.",
      stakes: "Their strength, their health and their sense of safety at home."
    },
    irish: {
      name: "Irish Workers", role: "New mill hands", pronoun: "they", group: true,
      at: [596, 766], crop: ["novel/factory-v6", 600, 42, -200],
      position: "Labourers recruited from Ireland to work during the strike.",
      background: "The promise of wages has brought these workers to Milton. Some know little of the dispute that has stopped the mill. The very work that might feed their families threatens the bargaining power of the strikers.",
      matters: "A reliable wage, safe working conditions and fair treatment in an unfamiliar town.",
      stakes: "Their employment, their safety and the money spent on the journey."
    },
    strikers: {
      name: "Striking Workers", role: "Seeking fair pay", pronoun: "they", group: true,
      at: [1052, 768], crop: ["novel/jt-house-3", 235, 48, -13],
      position: "Mill hands who have stopped work together to press for better pay.",
      background: "By withholding their labour the workers hope to bring the owners to terms. A shared cause brings them together, yet the same week without wages can mean a little less comfort in one house and hunger in the next.",
      matters: "Fair wages, a voice in their working lives and loyalty to one another.",
      stakes: "Their livelihoods, their unity and the welfare of the families who depend on them."
    }
  };

  const ties = {
    family: "Family",
    friend: "Friends",
    work: "Work",
    dispute: "Conflict",
    care: "Care"
  };
  // The words following a | begin a new line. All labels share the plate’s
  // coordinate system. A bearing in degrees chooses a point on a portrait.
  // "foot" leaves below the measured caption. Optional bends skirt neighbours.
  // A pair of captions gives each profile its own perspective, e.g. the
  // tutor's profile calls Thornton his pupil, and Thornton's calls Hale his tutor.
  function link(from, to, tie, text, x, y, start, end, labels, before = [], after = []) {
    return { from, to, tie, text, x, y, start, end, labels, before, after };
  }
  const relationships = [
    link("hale", "margaret", "family", "Father & daughter", 713, 257, "foot", 226, ["Father","Daughter"]),
    link("mrsHale", "margaret", "family", "Mother & daughter", 997, 252, "foot", 315, ["Mother","Daughter"]),
    link("hale", "mrsHale", "family", "Married", 858, 106, 0, 180, ["Husband","Wife"]),
    link("dixon", "mrsHale", "care", "Maid", 1270, 106, 180, 0, ["Maid","Employer"]),
    link("doctor", "mrsHale", "care", "Doctor", 1381, 22, 248, 287, ["Doctor","Patient"], [[1559,22]], [[1214,22]]),
    link("mother", "thornton", "family", "Mother & son", 345, 374, 34, 225, ["Mother","Son"]),
    link("fanny", "thornton", "family", "Siblings", 285, 487, 0, 180, ["Sister","Brother"]),
    link("mother", "fanny", "family", "Mother & daughter", 159, 384, "foot", 270, ["Mother","Daughter"]),
    link("porter", "thornton", "work", "Mill staff", 267, 643, 316, 140, ["Employee","Employer"]),
    link("hale", "thornton", "friend", "Tutor & pupil", 486, 321, 151, 275, ["Tutor","Pupil"], [[467,184]]),
    link("margaret", "thornton", "friend", "Acquaintances", 635, 461, 158, 339, ["Tutor’s daughter","Father’s pupil"]),
    link("margaret", "bessy", "friend", "Friends", 1017, 331, 344, 170, ["Close friend","Close friend"]),
    link("margaret", "higgins", "friend", "Friends", 1182, 454, 25, 154, ["Bessy’s friend","Bessy’s father"]),
    link("bessy", "higgins", "family", "Father & daughter", 1347, 325, 10, 190, ["Daughter","Father"]),
    link("higgins", "boucher", "dispute", "Union|tensions", 1446, 506, 149, 330, null, [[1417,408]]),
    link("boucher", "wife", "family", "Married", 1488, 552, 7, 190, ["Husband","Wife"]),
    link("boucher", "children", "family", "Family", 1477, 688, 38, 230, ["Father","Children"], [[1453,625]]),
    link("thornton", "strikers", "dispute", "Wage dispute", 824, 647, 21, 224, null, [[652,584]]),
    link("boucher", "strikers", "friend", "On strike", 1132, 648, 144, 311, ["Fellow striker","Fellow strikers"]),
    link("thornton", "irish", "work", "New hires", 645, 674, 41, 270, ["Employer","New hires"], [[617,620]]),
    link("irish", "strikers", "dispute", "Rivals for work", 825, 767, 0, 180),
    link("margaret", "boucher", "care", "Family support", 1089, 500, 37, 188)
  ];

  // On narrow screens the full map becomes an index grouped by household.
  const households = [
    [858, 16, "The Hales", ["margaret","hale","mrsHale","dixon","doctor"]],
    [241, 97, "The mill", ["thornton","mother","fanny","porter","irish"]],
    [1450, 252, "The workers", ["boucher","wife","children","bessy","higgins","strikers"]]
  ];
  const glossary = [
    ["The Mill Owners", "Those who own and manage the factories. They control production and employment while facing financial risks and market competition."],
    ["The Workers", "Those who depend on wages earned through industrial labour to support themselves and their families."],
    ["The Strike", "A collective refusal to work in an attempt to persuade employers to meet workers’ demands."],
    ["The Trade Union", "An organisation through which workers act together to protect their shared interests."],
    ["Replacement Workers", "Workers recruited to continue production while others are on strike."],
    ["The Industrial North and the Rural South", "In Milton, mill bells set the hours of work and the price of cotton can alter a family’s fortunes. In Margaret’s southern village, the seasons and the parish shaped daily life. Each place colours what its people expect of one another."]
  ];

  const width = 1760, height = 896;
  const at = (x, y) => `left:${x / width * 100}%;top:${y / height * 100}%`;
  const leads = ["thornton", "boucher", "margaret"];

  // The build applies the crops above to a single sheet in character order.
  // The dialogue still uses the original, large portraits.
  const sheet = "assets/people-v13.webp";
  const cells = new Map(Object.values(characters).map((p,i)=>[p.crop[0],i]));
  function portrait(person) {
    const cell=cells.get(person.crop[0]);
    return `<span aria-hidden="true" class="mp-ring${person.group ? " mp-group" : ""}${person.lead ? " mp-gilded" : ""}">
      <span class="mp-picture"><img alt="" src="${sheet}" draggable="false"
        style="width:400%;left:${-100*(cell%4)}%;top:${-100*Math.floor(cell/4)}%"></span>
    </span>`;
  }

  function marker(id) {
    const p = characters[id], [x, y] = p.at, r = p.lead ? 78 : 50;
    const delay = { margaret: .1, thornton: .2, boucher: .3 }[id] || 0;
    return `<button type="button" class="mp-person ${p.lead ? "mp-lead" : ""}" data-person="${id}" aria-haspopup="dialog"
      style="--mp-x:${x/width*100}%;--mp-y:${(y-r)/height*100}%;--mp-diameter:${200*r/width}cqw;--mp-lag:${delay.toFixed(3)}s">
      ${portrait(p)}<span class="mp-name">${p.name}</span><span class="mp-role">${p.role}</span>
    </button>`;
  }

  // Keep the cross-household links legible without labelling every line.
  const keyLinks = new Set(["hale:thornton", "margaret:bessy", "margaret:boucher", "thornton:strikers"]);
  function connection(edge) {
    const words = edge.text.split("|");
    return `<g class="mp-link mp-${edge.tie}${keyLinks.has(edge.from + ":" + edge.to) ? " mp-key-link" : ""}">
      <path fill="none" pathLength="1"/>
      <text text-anchor="middle">${words.map((line,i) =>
        `<tspan x="${edge.x}" y="${edge.y + 5 + (i-(words.length-1)/2)*18}">${line}</tspan>`
      ).join("")}</text></g>`;
  }

  function profile(id, previous) {
    const p = characters[id];
    const him = { he: "Him", she: "Her", they: "Them" }[p.pronoun];
    const he = { he: "He Stands", she: "She Stands", they: "They Stand" }[p.pronoun];
    const neighbours = relationships.filter(e => e.from === id || e.to === id).map(e => {
      const other = e.from === id ? e.to : e.from;
      const relation = e.labels ? e.labels[e.from === other ? 0 : 1] : e.text.replaceAll("|", " ");
      return `<li class="mp-${e.tie}"><button type="button" data-open="${other}">
        <strong>${characters[other].name}</strong>
        <span>${relation}</span></button></li>`;
    }).join("");
    return `<article class="mp-entry">
      <div class="mp-profile-controls">
        <button class="mp-profile-back" type="button" autofocus>
          <span aria-hidden="true">←</span> Back to ${previous ? characters[previous].name : "map"}
        </button>
        <button class="mp-close" type="button" aria-label="Close profile">×</button>
      </div>
      <header>${portrait(p)}<h2 id="mp-profile-name">${p.name}</h2>
        <p class="mp-role">${p.role}</p><p class="mp-position">${p.position}</p>
      </header>
      <div class="mp-bio">
        <h3>Connections</h3><ul>${neighbours}</ul>
        <details><summary>Read their story</summary>
          <p>${p.background}</p>
          <h3>What Matters to ${him}</h3><p>${p.matters}</p>
          <h3>What ${he} to Lose</h3><p>${p.stakes}</p>
        </details>
      </div>
    </article>`;
  }

  function flourish() {
    const branch = `<path d="M2 0Q14-10 28 0T53 0Q64-8 68-2Q70 3 65 3Q60 3 62 0M13-4Q27-14 45-7M26-1Q40 14 59 6M55-3H154M74 1H123"/>
      <path fill="currentColor" d="M21-5Q28-13 37-8Q30-4 21-5M38 6Q47 2 57 7Q47 10 38 6M76-3l8-2 8 2-8 2zM151-3l4-2 4 2-4 2z"/>`;
    return `<svg class="mp-flourish" viewBox="-160 -13 320 26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".85">
      <g>${branch}</g><g transform="scale(-1 1)">${branch}</g>
      <path d="M0-11Q6-3 0 7Q-6-3 0-11Z"/><circle cy="10" r="1.2" fill="currentColor"/></svg>`;
  }

  function plate(returning) {
    const returnLink = '<a class="mp-return">Return to story</a>';
    return `<nav class="mp-upper" aria-label="Page controls">${returning ? returnLink : ""}
      <button type="button" class="mp-skip">Skip animation</button></nav>
      <header class="mp-heading">
        <h1 tabindex="-1">${flourish()}The People of Milton${flourish()}</h1>
        <p>Select any portrait to explore their connections.</p>
      </header>
      <div class="mp-chart" id="mp-chart" role="region" aria-label="Portrait map of Milton">
        <svg class="mp-lines" viewBox="0 0 ${width} ${height}" aria-hidden="true">
          ${relationships.map(connection).join("")}
        </svg>
        ${households.map(([x,y,title,group]) => `
          <section class="mp-set">
            <h2 class="mp-house" style="${at(x,y)}">${title}</h2>
            ${group.map(marker).join("")}
          </section>`).join("")}
      </div>
      <div class="mp-lower">
        <ul class="mp-key" aria-label="Connections">${Object.entries(ties).map(([tie, text]) => `<li class="mp-${tie}">${text}</li>`).join("")}</ul>
        <details class="mp-context"><summary>Understanding Milton</summary>
          <dl>${glossary.map(([term,desc]) => `<div><dt>${term}</dt><dd>${desc}</dd></div>`).join("")}</dl>
        </details>
        <footer class="mp-foot">
          ${returning ? returnLink : `<nav aria-label="Story navigation">
            <a class="mp-back">Back</a><a class="mp-next">Continue</a></nav>`}
        </footer>
      </div>
      <dialog class="mp-dialog" aria-labelledby="mp-profile-name"></dialog>`;
  }

  // Round each corner of a short, hand-routed path without overshooting.
  function roundPath(points) {
    function inset([x,y], [u,v]) {
      const factor = Math.min(.5, 36 / (Math.hypot(u-x, v-y) || 1));
      return [x + (u-x)*factor, y + (v-y)*factor];
    }
    const commands = [`M${points[0]}`];
    for (let i = 1; i < points.length-1; i++) {
      const p = points[i];
      commands.push(`L${inset(p,points[i-1])}Q${p} ${inset(p,points[i+1])}`);
    }
    return commands.join("") + "L" + points[points.length-1];
  }

  function mount(root, { back = "#prologue", continueTo = "#perspectives", skipIntro = false } = {}) {
    const returning = back === continueTo;
    const atlas = document.createElement("section");
    atlas.className = "mp-atlas";
    atlas.innerHTML = plate(returning);
    const find = css => atlas.querySelector(css);
    const all = css => Array.from(atlas.querySelectorAll(css));
    const chart = find(".mp-chart");
    const nodes = new Map(all(".mp-person").map(n => [n.dataset.person, n]));
    const links = all(".mp-link"), lines = find(".mp-lines");
    const dialog = find(".mp-dialog"), skip = find(".mp-skip");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const lifecycle = new AbortController();
    const { signal } = lifecycle;
    let entrance, departure, frame, marked = "", leaving = false;
    const listen = (target, type, fn) => target.addEventListener(type, fn, {signal});
    if (returning) all(".mp-return").forEach(a => a.href = continueTo);
    else {
      find(".mp-back").href = back;
      find(".mp-next").href = continueTo;
    }
    root.replaceChildren(atlas);

    // Convert the real rendered ring centres and caption edges back into
    // viewBox units so resizing, font loading and zoom preserve the joins.
    function draw() {
      if (signal.aborted || !lines.clientWidth) return;
      const rect = chart.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const scale = width / rect.width;
      const geometry = {};
      nodes.forEach((button, id) => {
        const card = button.getBoundingClientRect();
        geometry[id] = {
          x: (card.left + card.width/2 - rect.left)*scale,
          y: (card.top + card.width/2 - rect.top)*scale,
          r: card.width/2*scale + 3,
          foot: (card.bottom - rect.top)*scale + 5
        };
      });
      function endpoint(id, angle) {
        const {x, y, r, foot} = geometry[id];
        if (angle === "foot") return [x,foot];
        const a = angle * Math.PI/180;
        return [x + r*Math.cos(a), y + r*Math.sin(a)];
      }
      relationships.forEach((edge, index) => {
        const points = [endpoint(edge.from, edge.start), ...edge.before,
          [edge.x,edge.y], ...edge.after, endpoint(edge.to, edge.end)];
        links[index].querySelector("path").setAttribute("d", roundPath(points));
      });
    }
    function scheduleDraw() {
      if (frame || signal.aborted) return;
      frame = requestAnimationFrame(() => { frame = 0; draw(); });
    }
    const resize = new ResizeObserver(scheduleDraw);
    resize.observe(chart);
    document.fonts?.ready.then(scheduleDraw);

    function finishIntro() {
      clearTimeout(entrance);
      atlas.classList.remove("mp-opening");
      if (document.activeElement === skip) find("h1").focus({preventScroll:true});
      skip.hidden = true;
    }
    if (skipIntro || returning || motion.matches) finishIntro();
    else {
      atlas.classList.add("mp-opening");
      entrance = setTimeout(finishIntro, 990);
      let audible = true;
      try { audible = JSON.parse(localStorage.getItem("gates-vn-prefs"))?.sound !== false; } catch {}
      const audio = window.GATES_EXPLORE_AUDIO;
      if (audible && audio?.unlock) {
        audio.unlock().then(ok => { if (ok && !signal.aborted && !skip.hidden) audio.turn(); });
      }
    }
    listen(skip, "click", finishIntro);
    listen(motion, "change", finishIntro);
    function highlight(id = "") {
      if (id === marked || leaving) return;
      marked = id;
      const connected = new Set([id]);
      relationships.forEach((edge,i) => {
        const related = edge.from === id || edge.to === id;
        if (related) { connected.add(edge.from); connected.add(edge.to); }
        links[i].classList.toggle("mp-lit", related);
      });
      nodes.forEach((button, key) => {
        button.classList.toggle("mp-dim", !!id && !connected.has(key));
        button.classList.toggle("mp-selected", key === id);
      });
      chart.classList.toggle("mp-studying", !!id);
    }
    // Stay in the same dialog so closing it still returns to the original
    // portrait on the map, even after following several relationships.
    const visits = [];
    let currentProfile;
    function showProfile(id, restore) {
      finishIntro();
      if (!dialog.open) visits.length = 0;
      currentProfile = id;
      highlight(id);
      dialog.innerHTML = profile(id, visits.at(-1)?.id);
      if (restore?.expanded) dialog.querySelector("details").open = true;
      if (!dialog.open) dialog.showModal();
      const target = restore ? `[data-open="${restore.link}"]` : ".mp-profile-back";
      dialog.querySelector(target).focus({preventScroll:true});
      dialog.scrollTop = restore?.scrollTop ?? 0;
    }
    nodes.forEach((button,id) => {
      listen(button, "pointerenter", evt => {
        if (evt.pointerType !== "touch" && !dialog.open) highlight(id);
      });
      listen(button, "pointerleave", () => { if (!dialog.open) highlight(); });
      listen(button, "focus", () => { if (button.matches(":focus-visible")) highlight(id); });
      listen(button, "blur", () => { if (!dialog.open) highlight(); });
      listen(button, "click", () => showProfile(id));
    });
    listen(dialog, "click", evt => {
      if (evt.target === dialog || evt.target.closest(".mp-close")) return dialog.close();
      if (evt.target.closest(".mp-profile-back")) {
        const previous = visits.pop();
        if (!previous) return dialog.close();
        return showProfile(previous.id, previous);
      }
      const button = evt.target.closest("[data-open]");
      if (button) {
        visits.push({ id: currentProfile, link: button.dataset.open, scrollTop: dialog.scrollTop,
          expanded: dialog.querySelector("details").open });
        showProfile(button.dataset.open);
      }
    });
    listen(dialog, "close", () => { if (!dialog.open) highlight(); });
    // Native focus, Enter and Space work even without the directional keys.
    const arrows = new Map([["ArrowUp",[0,-1]],["ArrowDown",[0,1]],
      ["ArrowLeft",[-1,0]],["ArrowRight",[1,0]]]);
    listen(atlas, "keydown", evt => {
      if (dialog.open || leaving || evt.altKey || evt.ctrlKey || evt.metaKey) return;
      if (evt.key === "Escape") {
        finishIntro();
        highlight();
        return;
      }
      if (!arrows.has(evt.key)) return;
      const active = evt.target.closest(".mp-person");
      if (!active) return;
      const [dx,dy] = arrows.get(evt.key);
      const start = active.getBoundingClientRect();
      let nearest, best = Infinity;
      for (const candidate of nodes.values()) {
        if (candidate === active) continue;
        const box = candidate.getBoundingClientRect();
        if (!box.width) continue;
        // Use the centre of each ring, independently of its caption height.
        const x = box.left - start.left + (box.width - start.width)/2;
        const y = box.top - start.top + (box.width - start.width)/2;
        const forward = dx*x + dy*y, across = Math.abs(dy*x - dx*y);
        if (forward < 1 || forward + 2*across >= best) continue;
        nearest = candidate;
        best = forward + 2*across;
      }
      if (nearest) { evt.preventDefault(); nearest.focus(); }
    });

    if (!returning) listen(find(".mp-next"), "click", evt => {
      if (motion.matches || evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;
      evt.preventDefault();
      if (leaving) return;
      finishIntro();
      highlight();
      leaving = true;
      const size = Math.min(innerWidth*.245, innerHeight*.38, 175);
      const gap = Math.min(innerWidth*.313, 340);
      const shelf = document.createElement("div");
      shelf.className = "mp-shelf";
      shelf.setAttribute("aria-hidden", "true");
      atlas.append(shelf);
      const rings = leads.map(id => nodes.get(id).querySelector(".mp-ring"));
      const bounds = rings.map(ring => ring.getBoundingClientRect());
      rings.forEach((original, i) => {
        const r = bounds[i];
        const copy = original.cloneNode(true);
        const x = (innerWidth-size)/2 + (i-1)*gap;
        const y = (innerHeight-size)/2;
        copy.style.cssText = `width:${size}px;left:${x}px;top:${y}px`;
        shelf.append(copy);
        copy.animate([
          {transform:`translate(${r.x + r.width/2 - x - size/2}px,${r.y + r.height/2 - y - size/2}px) scale(${r.width/size})`},
          {transform:"none"}
        ], {duration:510,easing:"cubic-bezier(.26,.72,.3,1)",fill:"both"});
      });
      atlas.classList.add("mp-leaving");
      departure = setTimeout(() => { location.hash = continueTo; }, 680);
    });
    return () => {
      lifecycle.abort();
      resize.disconnect();
      clearTimeout(entrance);
      clearTimeout(departure);
      cancelAnimationFrame(frame);
      if (dialog.open) dialog.close();
      atlas.remove();
    };
  }

  window.GATES_MAP = Object.freeze({ mount, sheet });
})();

;
/* record-chapters.js */
/* The six manuscript leaves read the assessment in its original units. They
   do not score a choice, alter a run, or reconstruct a missing judgment. */
(() => {
  "use strict";
  const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const roman=["","I","II","III","IV","V","VI"];
  const titles=["","Your Moral Portrait","What You Chose to Protect","How You Make Decisions",
    "Three Lives, One Conscience","The Contradiction Within You","A Question to Take with You"];
  const message="The freedom to choose is unequally distributed, and so is the burden of the consequences.";
  const paragraph=(text,kind="")=>text?`<p class="${kind}">${esc(text)}</p>`:"";
  const speakers={margaret:"Margaret",thornton:"Thornton",boucher:"Boucher"};
  const rhythm=(r)=>r.comparisons.length>0 &&
    r.comparisons.every(c=>c.kind==="Consistency"||c.kind==="Contextual Shift") &&
    r.comparisons.filter(c=>c.kind==="Consistency").length>r.comparisons.length/2;
  function title(n,r){
    return n===5&&rhythm(r)?"The Convictions You Carried":titles[n];
  }
  function feature(r){
    return rhythm(r)?r.comparisons.find(c=>c.kind==="Consistency"):r.comparisons[0];
  }

  // Keep the actions selected by portraitOf at the head of the letter.
  // The rest addresses the habit it suggests. Chapter III keeps the three
  // independent examples in the model's own words.
  const emblems={
    "The Listening Advocate":[
      "bell","A hearing means most to those least sure of it.",
      "I wonder if you remember how far a voice must carry from the yard to the counting house. You have an ear for the quieter party in a dispute. There is a kindness in that. But a man may go home hungry even after he has been heard with the greatest courtesy."
    ],
    "The Careful Mediator":[
      "hands","You seek understanding where others see division.",
      "You make room for an answer even in the few seconds before a crowd moves. A good deal of harm can be spared in those seconds. There is one difficulty I would leave with you. How long can the person with the least to eat afford to keep the conversation going?"
    ],
    "The Keeper of Promises":[
      "lamp","A promise gives the uncertain morning a little light.",
      "A person who takes you at your word can make some provision for tomorrow. That is a considerable gift in a town where so little is certain. Yet a promise made in one room may have to be kept in another, by someone who had no share in the making of it."
    ],
    "The Collective Advocate":[
      "rope","You know what many hands can hold together.",
      "One man asking for better terms can be turned away. A whole street may get an answer. You recognise the difference and give your neighbours something to count on. I hope you will spare a thought for the household at the end of the street that cannot last another day."
    ],
    "The Reluctant Custodian":[
      "lock","You feel the weight of the key in your hand.",
      "You know the fear of having other people’s safety in your keeping. Your first thought is to put some limit on what can happen to them. A bolt drawn in good faith may do that very well. It is harder, afterwards, to hear the person knocking on the other side."
    ],
    "The Keeper of Order":[
      "ledger","You bring a steady hand to a disputed account.",
      "There are moments when everyone in a room is waiting for somebody to give a plain answer. You can bear the responsibility of giving it. There is another responsibility that follows close behind. Who will tell you what your answer costs once the people most affected have left the room?"
    ],
    "The Cautious Observer":[
      "glass","You allow a moment for the danger to declare itself.",
      "In the time it takes to draw breath you may see a danger that escaped the first person to act. There is real care in that pause. The clock in the yard, however, keeps a different hour for a father who must find food before his children wake again."
    ],
    "The Willing Witness":[
      "lantern","You let others see where you stand.",
      "It is a comfort to look up in a frightening moment and see that somebody else is prepared to be seen there too. You can offer that comfort. When you step forward, take a moment to look behind you. Someone who trusts your judgment may be following very close."
    ],
    "The Practical Guardian":[
      "key","The need before you has a name and a face.",
      "An empty plate and a threatened injury both set a very short term for deliberation. You understand the relief of having somebody attend to the trouble at hand. It takes a second kind of care to come back the following morning and ask why the same trouble has returned."
    ],
    "The Independent Voice":[
      "quill","You can hear a single voice in a crowded street.",
      "You are willing to give one person’s circumstances a hearing even when the neighbourhood has made up its mind. Many a private grief would go unmentioned without such attention. I wonder what you might discover if you asked how many families along the same street were keeping that grief to themselves."
    ],
    "The Patient Reformer":[
      "tree","You look for what might take root tomorrow.",
      "It takes imagination to see next winter’s wage in a dispute that may be settled tonight. You give the future a place at the table. I should like to know who can afford to sit there with you, and who must leave early to look for the price of a loaf."
    ],
    "The Attentive Witness":[
      "eye","A little more light can alter a judgment.",
      "You are prepared to look again when a familiar question comes to you in an unfamiliar room. That habit can save a stranger from a great injustice. There is a quiet hazard in it, too. The person whose circumstances you know best may always seem to have the better claim."
    ],
    "A Divided Counsel":[
      "scales","You have kept more than one claim in view.",
      "I could make a neat account of your decisions only by leaving some of them out. You have kept an ear open for obligations that pull in different directions. That may be a kindness to both parties. It can be hard on the person who depends on knowing what you will do."
    ],
    "An Unwritten Page":["book","The first leaf is still waiting.",""]
  };
  const emblem=r=>emblems[r.portrait.name]||emblems["An Unwritten Page"];
  const motto=r=>emblem(r)[1];
  function letter(r){
    const body=emblem(r)[2];
    if(!body)return r.portrait.summary;
    const p=r.portrait;
    const examples=[p.summary,p.protection,p.strength,p.blindSpot].filter(Boolean).map(s=>s.split(". ")[0]);
    const first=examples[0],other=examples.find(s=>s.split(",")[0]!==first.split(",")[0]);
    return first+". "+(other?other+". ":"")+body;
  }

  // Small copperplates, shared by the manuscript and the offline PDF. Each
  // is a complete SVG. The white reserves take the colour of the paper.
  const ink="#30251d";
  const stroke=(d,w=1,fill="none")=>`<path d="${d}" stroke-width="${w}" fill="${fill}"/>`;
  const dark=d=>stroke(d,.6,ink);
  const white=(d,w=1.45)=>stroke(d,w,"#fff");
  const circle=(x,y,r,w=1,fill="none")=>`<circle cx="${x}" cy="${y}" r="${r}" stroke-width="${w}" fill="${fill}"/>`;
  const group=(t,s)=>`<g transform="${t}">${s}</g>`;
  const mirror=(x,s)=>s+group(`translate(${2*x} 0) scale(-1 1)`,s);
  const round=n=>+n.toFixed(2);
  const svg=(w,h,content,alt)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${3*w}" height="${3*h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${esc(alt)}">${content}</svg>`;
  const rays=(n,r1,r2)=>repeat(n,i=>{
    const inner=r1+(i%3)*2,outer=r2-(i*7%13)-2*(i%5);
    return group(`rotate(${round(360*i/n)})`,stroke(`M0 -${inner}V-${outer}`,i%3?.48:.94));
  });
  const leaf=white("M0 0Q-8-9 0-24Q8-10 0 0Z",1)+
    dark("M0 0Q-7-8 0-23L-1-13Z")+stroke("M0-1V-16M0-6L3-10M0-10L3-14M0-13L2-17",.55);
  const olive=stroke("M-6 62Q-112 54-101-29M-18 62Q-84 55-99 8",1)+
    repeat(9,i=>{
      const a=i*.179,x=-101*Math.cos(a+.035),y=59*Math.sin(a+.035)-3;
      return group(`translate(${round(x)} ${round(y)}) rotate(${round(-i*10-20)})`,
        group("rotate(-24) scale(.9 1.08)",leaf)+group("rotate(42) scale(.74 .81)",leaf)+
        (i%3===0?circle(-1,-9,2.6,1,"#fff")+circle(-.15,-8.45,1,.5,ink):""));
    })+group("translate(-101 -23) rotate(22)",leaf);
  function book(){
    const half=dark("M0 48Q-31 34-66 43L-52 13Q-23 6 0 24Z")+
      white("M0 46Q-24 33-64 42L-64 36L-51 9Q-24 4 0 21Z")+
      white("M0 41Q-27 28-64 36L-51 6Q-20 0 0 19Z")+
      stroke("M-62 38Q-27 31-3 42M-63 40Q-34 34-3 44M-47 8L-58 34M-8 17L-6 34",.69)+
      repeat(7,i=>stroke(`M${-44-i*1.34} ${10+i*3.04} Q-24 ${7+i*2.67} -11 ${17+i*3}`,.62));
    return mirror(0,half)+dark("M-6 45Q0 47 6 45Q5 55 0 52Q-5 54-6 45Z");
  }
  function balances(){
    const pan=stroke("M0 0L-22 34H22L0 0V34",1.1)+
      dark("M-23 34Q0 60 23 34L17 33Q4 42-23 34Z")+
      stroke("M-19 34Q0 45 19 34M-8 43Q0 48 8 43",.7)+circle(0,-1,2.2,1.2,"#fff");
    return dark("M-17 33Q-12 29-5 28L-2 18L-2-34L0-51L3-34V22L6 28L17 33V36H-17Z")+
      white("M-4 16L-3-22H2L4 16Z")+stroke("M1-20V16M-4-17H3M-4 12H4M-8 29H8",1.25)+
      group("rotate(-7)",mirror(0,dark("M0-33C-8-43-27-24-45-31C-55-34-50-44-44-39C-50-40-48-30-37-34Q-6-44 0-38Z")+circle(-46,-31,1.9)))+
      group("translate(-45 -25.7)",pan)+group("translate(45 -36.9)",pan)+
      circle(0,-35,5,1.4,"#fff")+circle(0,-35,2,.9,ink)+circle(0,-50,2.4);
  }
  function flame(){
    return dark("M0 0C-17-5 0-18-4-28C10-17 13-4 0 0Z")+
      white("M-1-2Q-6-7 0-14Q5-4-1-2Z",.52);
  }
  function lamp(){
    const body=white("M-34 3Q-26-2-14 0H14Q38 7 50-7L53-4Q41 4 37 15Q35 23 11 26H-13Q-40 18-34 3Z")+
      dark("M-33 7Q-24 24 25 21Q13 28-10 25Q-29 22-33 7Z")+
      stroke("M-34 6Q23 13 42 3M-33 8Q12 15 40 6M-29 1Q-9 7 21 4",1.1)+
      repeat(14,i=>stroke(`M${-28+i*4.5} 10l${i<7?5:2} ${i<7?5+i:11-(i-7)}`,.74))+
      mirror(0,white("M0 26H-12Q-8 37-23 41L-25 45H0",1.5)+stroke("M0 30H-9M0 33H-9M0 41H-23M-7 34L-13 40",1))+
      white("M-20 0Q-18-4-9-4L-7-10H7L10-4Q18-4 22 0Q4 4-20 0Z")+
      stroke("M-8-4H9M-7-8H6M0-18V-10",1.5)+group("translate(0 -14)",flame());
    return stroke("M-27 15C-56 16-67-18-47-21C-29-23-38 6-51-6Q-56-13-47-14Q-41-14-45-10",3.2)+
      stroke("M-36 11C-53 9-61-21-44-17",1)+body;
  }
  function shield(lock){
    const half=white("M0-46Q-25-28-46-30C-45 9-29 33 0 49",2.3)+
      stroke("M0-40Q-20-27-41-26Q-40 14 0 43M0-34Q-14-24-36-22Q-35 12 0 37",.85)+
      dark("M-36-22Q-27 10 0 36Q-33 15-36-22Z")+
      repeat(8,i=>circle(-37+i*i*.54,-19+i*7,1.05,.25,ink));
    const key=group("rotate(39) translate(8 6)",circle(0,-30,11,3,"#fff")+circle(0,-30,7,1.35)+
      white("M-3-19H3V16H15V21H11V26H15V31H2V35H-3Z",2.3)+
      stroke("M1-16V32M-6-13H6M-6-10H6M-5 13H5M4 20V28",1.75));
    return mirror(0,half)+(lock?
      stroke("M-11 1V-9C-11-27 11-27 11-9V1",4.5)+dark("M-16-5H16V15Q0 24-16 15Z")+
      white("M-2 6A4 4 0 1 1 2 6L4 13H-4Z",.5):key);
  }
  function quill(){
    return white("M-9 32C-3 22-16 9 12-20L8-11L21-29Q36-43 61-50Q58-28 49-23L41-20L48-19Q35 1 16 7L21 3Q2 12-9 32Z")+
      dark("M-17 45Q3-1 60-49Q4 6-14 45Z")+
      repeat(15,i=>stroke(`M${-4+i*3.61} ${round(13-4.9*i+.07*i*i)} l${3+i*.135} -${i<3?10+i:17-i*.55}`,.85))+
      repeat(14,i=>stroke(`M${-3+i*3.7} ${round(20-4.9*i+.067*i*i)}l${9+i*.3} -${6+i*.38}`,.79));
  }
  function hourglass(){
    const dome=white("M-30-37C-29-11-10-11-3 0H3C10-11 29-11 30-37Z")+
      stroke("M-26-31Q-23-17-11-11M26-32Q25-17 10-10M22-28Q21-18 14-15",.85);
    const rim=dark("M-40-38L-43-44Q-42-49 0-49Q42-49 43-44L40-38Z")+
      stroke("M-41-35H41M-36-34V-2M-33-32V0M33-32V0M36-34V-2",1.85)+
      white("M-40-43Q0-40 40-43Q0-46-40-43Z",.25);
    const half=rim+dome+mirror(0,circle(-35,-31,3.4,1.1,"#fff")+circle(-35,0,3.1,1.3,"#fff"));
    return half+group("scale(1 -1)",half)+dark("M-21-19H21Q3-6 0 0Q-3-6-21-19M-27 36Q0 10 27 36Z")+
      repeat(7,i=>circle(i%2*.8,i*3,.5,.25,ink))+stroke("M-18-22H16M-19 30Q0 14 19 30",.7);
  }
  function lantern(){
    return circle(0,-42,10,2)+dark("M-29-19L-15-28L-12-35H12L16-28L29-19Z M-21 30H21L28 41L23 45H-23L-28 41Z")+
      white("M-24-18H24L20 29H-20Z",2.2)+stroke("M-20-16L-16 26M20-16L16 26M-29-15H29M-24 26H24",1.4)+
      repeat(12,i=>stroke(`M${i-16} -13l-1 9M${i+7} -13l-1 6M${i+9} 20l-3 3M${i-20} 20l3 3`,.6))+
      group("translate(0 14) scale(.8 .9)",flame())+
      dark("M-8 25Q-5 12 0 15Q5 12 8 25Z")+stroke("M-20 47H20",1.3);
  }
  function tree(){
    const limb=dark("M0 27Q-12-9-41-15Q-17-14-8-1L-9-12Q2 7 3 24Z")+
      group("translate(-29 -11) rotate(-73)",leaf)+group("translate(-23 -10) rotate(-15)",leaf)+
      group("translate(-11 5) rotate(-74)",leaf);
    return dark("M0 24Q3 7-2-33Q4-18 4 0L13-8Q4 12 6 25Z")+limb+group("scale(-.93 .98) translate(1 -9)",limb)+
      group("translate(-1 -24)",leaf)+
      stroke("M-59 30L-10 28L55 30M-43 33L45 34M-31 36L17 36",1.06)+
      mirror(0,stroke("M1 24Q-14 16-37 27M-15 23Q-29 21-50 29M-4 24Q-23 22-37 28",1.2)+
        repeat(7,i=>stroke(`M${-4-i*3} ${23+i*.25}l-4 4`,.77)));
  }
  function eye(){
    return white("M-63 0Q0-61 63 0Q0 57-63 0Z",2.75)+
      stroke("M-54-12Q-2-64 49-15M-41 21Q3 49 49 14",1)+
      circle(0,0,28,1.8)+rays(52,11,29)+circle(0,0,24,1)+circle(0,0,15,1,ink)+circle(-6,-7,4.1,.8,"#fff")+
      mirror(0,repeat(10,i=>stroke(`M${-52+i*2.4} ${-3-i*1.68}l-1 ${5+i*.2} M${-51+i*2.4} ${-13-i*1.87}l-5 -6`,.8)));
  }
  function bell(){
    return group("rotate(15)",circle(0,-40,7,3)+circle(0,32,9,1,ink)+
      white("M-42 25C-20 6-37-30-5-33L-3-37H3L6-32C39-29 20 8 42 25Q0 41-42 25Z",2.3)+
      dark("M-40 26Q-1 12 40 26Q-1 37-40 26Z")+
      stroke("M-24-19Q0-30 24-19M-26-15Q0-26 26-15M-35 16Q0 6 35 16M-37 19Q0 8 37 19",1.2)+
      repeat(9,i=>stroke(`M${-24+i*1.63} ${-12-i*.38}q-2 21 -6 24M${24-i*1.45} ${-11-i*.39}q2 17 5 23`,i%3===0?1.5:.8)))+
      mirror(0,stroke("M-43-11Q-55 0-47 17M-47-18Q-64-1-53 18",1.45));
  }
  function hands(rope){
    const cord=white("M-95-2C-25-2 17-14 95-6L95 6C17-1-25 10-95 10Z",2)+
      repeat(36,i=>stroke(`M${-94+5.2*i} ${round(-2-5*Math.sin(i*.068))}l5.1 10`,i%2?.65:1.6));
    const grip=white("M-88 21L-62 9Q-58 2-53-6L-39-17Q-34-20-33-16Q-28-22-25-16Q-19-18-17-12Q-13-14-12-8L-15 7Q-20 18-40 19L-79 45Z")+
      stroke("M-33-16L-40-3Q-41 4-36 3M-25-16L-32-1Q-33 6-28 5M-17-12L-24 0Q-26 9-21 7M-43-11Q-50-4-51 0M-44 16Q-28 15-23 9",1.2)+
      white("M-57 0Q-53-11-39-13Q-31-13-31-10Q-33-5-42-5L-47 5",1.4)+stroke("M-50 8Q-42 3-41-5M-46-9L-38-10",1)+
      repeat(8,i=>stroke(`M${-56+i*3} ${12-i*.66}l-3 5`,.69));
    const offered=white("M-70-10L-54-13Q-36-23-20-13L-4-8Q-1-3-6-2L-21-5L-9-1L-1 1Q2 4-4 6L-8 6Q-7 10-15 11Q-13 15-23 17Q-24 22-35 22L-56 14L-72 13Z")+
      stroke("M-8 6L-25-1M-14 11L-29 5M-23 17L-34 11M-47-5L-34-10M-53 5Q-45 10-35 11M-55 0L-46 1",1.08)+
      repeat(8,i=>stroke(`M${-51+i*3.1} ${11+i*1.16}l2 -4`,.66));
    const cuff=white("M-75-16L-58-15V17L-75 19Z",1.5)+dark("M-91-20L-68-18L-67 21L-91 25Z")+
      stroke("M-64-15L-63 15M-66 9H-59",1.2)+circle(-63,-9,2,1,ink)+
      repeat(6,i=>white(`M-87 ${-15+i*6.2}l15 -1l-15 2`,.2));
    return rope?cord+group("translate(-6 -1)",grip+group("translate(-6 65) rotate(25)",cuff))+
      group("scale(-1 -1) translate(-6 6)",grip+group("translate(-6 65) rotate(25)",cuff)):
      mirror(0,group("translate(-2 1) rotate(6)",offered+cuff))+
      group("translate(0 -14) scale(.82)",mirror(0,stroke("M0 0Q-18-6-28-29",1.4)+
        group("translate(-8 -5) rotate(-12)",leaf)+group("translate(-12 -8) rotate(-66)",leaf)));
  }
  const plates={
    bell:["A bell sounding over the yard",bell],
    hands:["Two outstretched hands and an olive sprig",()=>hands(false)],
    lamp:["An oil lamp alight",lamp],
    rope:["Hands holding a common rope",()=>hands(true)],
    lock:["A locked shield",()=>shield(true)],
    ledger:["A balance over an open ledger",()=>group("translate(0 15) scale(.95 .8)",book())+group("translate(0 -10) scale(.79)",balances())],
    glass:["An hourglass",hourglass],
    lantern:["A lit lantern",lantern],
    key:["A shield and a key",()=>shield(false)],
    quill:["A quill poised above a book",()=>book()+quill()],
    tree:["A sapling",tree],
    eye:["An open eye",eye],
    scales:["A pair of scales",balances],
    book:["An open book",book]
  };
  function portraitPlate(r){
    const [alt,carving]=plates[emblem(r)[0]];
    const halo=group("scale(1.35 1)",rays(118,39,70))+
      circle(0,0,57,.52)+circle(0,0,55,.46);
    return svg(300,160,group("translate(150 79)",halo+mirror(0,olive)+carving()+
      dark("M0 58L5 64L0 70L-5 64Z")+mirror(0,stroke("M-7 63Q-26 71-43 61M-10 65Q-21 69-32 65",.9))),alt);
  }

  // A single drawing of the mill, seen first with both leaves shut and then
  // with the left leaf turning back into the yard.
  function millPlate(open){
    const chimney=dark("M-6 0L-4-99H4L6 0Z M-5-102H5V-100H-5Z")+
      repeat(25,i=>white(`M-3 ${-97+i*3.7}h3l-3 1`,.15));
    const smoke=stroke("M0-102Q-4-111-17-108Q-24-115-35-111Q-44-117-52-114Q-62-121-74-117M-5-104Q-14-105-20-104Q-29-110-38-107Q-56-113-66-111",.6)+
      repeat(17,i=>stroke(`M${-4-i*3.2} ${-106-i*.58}q-3 -2 -6 3`,.5));
    const factory=group("translate(-118 -16)",chimney+smoke)+
      group("translate(-66 -22) scale(.76 .84)",chimney+smoke)+
      group("translate(34 -21) scale(.74)",chimney+smoke)+
      white("M-171-4V-53L-156-72H-77L-63-62H-30L-18-49H42L59-57L78-40V-4Z",.82)+
      dark("M-171-52L-156-72H-77L-63-54L-75-63H-127L-139-52ZM-52-61H-30L-18-50H-44ZM-38-48H42V-44H-38Z")+
      stroke("M-171-50H-63M-127-62H-70M-138-53H-61M-137-53V-12M-64-52V-11M-139-49H-62M-43-46V-12M-169-39H-64M-163-26H-56M-62-32H48M-37-42H53",.74)+
      repeat(3,j=>repeat(11,i=>group(`translate(${-161+i*10} ${-45+j*13})`,
        dark("M0 0Q2-2 4 0V6H0Z")+white("M1 1H1.7V4H1Z",.1))))+
      repeat(2,j=>repeat(11,i=>group(`translate(${-54+i*10} ${-38+j*13})`,
        dark("M0 0Q2-2 4 0V6H0Z")+white("M1 1H1.7V4H1Z",.1))))+
      repeat(14,i=>stroke(`M${-169+i*5} -50l6 -10`,.52));
    const yard=repeat(80,i=>{
      const x=i*41%405-205,y=round(2.5+(i*19%24)-Math.abs(x)*.034);
      return stroke(`M${x} ${y}l${7+i*3%27} ${round(Math.sin(i)*1.34)}`,i%4?.56:1.23);
    })+mirror(0,repeat(7,i=>stroke(`M${-75+i*10} -1l${-38+i*6} ${17+i*.7}`,.66)));
    const stone=white("M-96 0V-90H-76V0Z",1.6)+
      dark("M-80-91H-76V0H-80Z M-99-92H-73V-88H-99Z M-101-96H-71V-94H-101Z M-98-7H-74V0H-98Z")+
      white("M-98-97L-90-102H-82L-74-97Z")+
      circle(-86,-107,6,1.1,"white")+dark("M-88-102Q-82-109-86-113Q-76-106-88-102Z")+
      repeat(8,i=>stroke(`M-96 ${-85+10*i}l20 -.5M-96 ${-84+10*i}l16 .25 M-94 ${-82+10*i}v6 M-92 ${-82+10*i}v4`,.7))+
      repeat(41,i=>stroke(`M-80 ${-87+2*i}l${-3-i%5} 2`,.55));
    const side=white("M-173-1V-18L-96-47V0Z",1)+dark("M-173-20L-96-50V-46L-173-17Z")+
      repeat(12,i=>stroke(`M${-171+6*i} ${-18-i*2.42}v${12+i*2.45}`,1.07))+
      stroke("M-167-10L-96-36M-169-6H-96",1.26);
    const iron=repeat(10,i=>{
      const y=-71-Math.sin(Math.PI*i/18)*15;
      return group(`translate(${-72+i*7.48} 0)`,
        stroke(`M0 -3V${round(y)}`,1.65)+group(`translate(0 ${round(y)})`,
          dark("M-2 0L0-7L2 0L0 2Z")+stroke("M-2 3H2",1.1))+
        circle(0,-14,1.75,.5,ink));
    })+
      stroke("M-75-64Q-29-80 0-79M-75-55Q-30-69 0-68M-75-5H0V-88M-75-16H0M-75-24H0",2.05)+
      stroke("M-75-61Q-34-77 0-76M-75-8H0M-75-21H0",.6)+
      repeat(5,i=>group(`translate(${-66+i*14.65} -32)`,
        stroke("M0 9C-11-7-2-16 0-10C2-16 10-5 0 9M0-11V-21",1.23)))+
      group("translate(-35 -52)",circle(0,0,11,2,"#fff")+circle(0,0,9,.7)+
        repeat(8,i=>group(`rotate(${45*i})`,dark("M0-9L2-3L0 0L-2-3Z")))+circle(0,0,3,1,"#fff"));
    const gate=mirror(0,side+stone)+group("scale(-1 1)",iron)+
      (open?group("matrix(.56 -.24 0 1 -33 -18)",iron):iron)+
      dark("M-2-88Q0-98 2-88L0-81Z M0-43H8V-34H0Z");
    const birds=stroke("M60-107Q65-111 68-106Q72-113 80-112M17-124Q21-127 23-123Q27-128 32-127M-25-99Q-20-102-18-98Q-16-101-10-102M105-92Q109-98 113-91Q116-94 119-95",.87);
    const man=white("M-13 31L-11 11L-4 6V-3L5-5L7 3L5 7L12 12L16 31Z",.8)+
      dark("M-15 31Q-17 8-5 7L2 13L6 8L11 12L14 30Z M-8-6Q-8-10-3-9L4-9Q8-9 7-4H11V-2H-9Z M-8-3H-2L0 2L-4 9Z")+
      stroke("M5-1L7 3H5L4 6H2M-5 5L4 11",1)+
      repeat(5,i=>white(`M${-12+i*4} 28l3 -14l-2 14Z`,.2));
    const cap=man.replace("M-8-6Q-8-10-3-9L4-9Q8-9 7-4H11V-2H-9Z","M-9-4Q-6-14 7-8L11-3L-9-2Z");
    const crowd=repeat(15,i=>{
      const x=57+i*9.3,y=-37-((i*7)%13)*1.1+Math.abs(i-6)*2;
      return group(`translate(${x} ${y}) scale(${i%3===1?.79:-.76} .92)`,i%3===0?man:cap);
    })+repeat(8,i=>group(`translate(${52+i*19} ${-29+(i*17%12)}) scale(${i%3===1?-1:1.05} 1.09)`,i%3===0?cap:man));
    const bowl=white("M-34 0Q-31 21-11 24V27H11V24Q31 21 34 0Z",1.53)+
      dark("M-28 12Q-7 24 30 9Q24 21 8 24H-9Q-25 20-28 12Z")+
      repeat(18,i=>stroke(`M${-31+i*3.55} 5l${i<10?6:2} 10`,.66))+
      white("M-34 0C-34-11 34-11 34 0C34 10-34 10-34 0Z",1.6)+
      stroke("M-30 1Q0-12 30 1M-29 3Q-3-6 24 2M-23 3Q-4-2 19 3",.92);
    const foreground=group("translate(-122 -32) rotate(-7) scale(.94 1.1)",book()+mirror(0,stroke("M-33 8L-39 30M-28 9L-34 31M-15 13L-18 33",.7)+
      repeat(6,i=>stroke(`M${-23-i*.51} ${15+i*2.8}l-.5 1.4m2.4-1l1 1M${-41-i*1.07} ${10+i*2.9}l-2 1.2l2 -.4`,.5))))+
      group("translate(126 -9) rotate(5)",bowl);
    const drawing=yard+factory+birds+gate+(open?crowd+foreground:"");
    return svg(460,176,group("translate(230 141)",drawing),
      open?"An iron gate ajar, with a mill, an open ledger, a crowd and an empty bowl":"The iron gates of Marlborough Mills");
  }
  function illustration(n,r){
    if(n===1)return portraitPlate(r);
    if(n===4||n===5)return millPlate(n===5);
    return "";
  }

  function heading(n,r){
    return `<header class="mc-head"><div class="mc-chapter">Chapter ${roman[n]}</div><h2>${esc(title(n,r))}</h2></header>`;
  }
  const divider=`<svg class="mc-divider" viewBox="0 0 250 30" aria-hidden="true">${mirror(125,
    stroke("M0 15Q48 16 94 14C103 13 105 9 102 8S95 10 101 14Q114 22 125 15M48 18Q86 13 96 19T110 20M109 5Q116 4 125 15M106 12Q117 17 123 16",1)+
    stroke("M112 17Q116 26 125 22Q117 22 112 17M106 11Q110 5 117 12Q113 9 106 11",.6,"currentColor"))}
    <path fill="currentColor" d="M125 6l4 9-4 8-4-8Z"/></svg>`;
  function portrait(r){
    return `<figure class="mc-carving">${illustration(1,r)}</figure>
      <h3 class="mc-name">${esc(r.portrait.name)}</h3>
      <blockquote class="mc-motto">“${esc(motto(r))}”</blockquote>
      <div class="mc-letter"><p class="mc-greeting">Dear Reader,</p>${paragraph(letter(r))}</div>${divider}`;
  }

  // The chart follows manuscript order even though values are ranked in
  // the report. The radial scale has no floor. A real zero is at the pole,
  // and a missing observation leaves an explicit break in the line.
  const bearings=["care","justice","survival","duty","solidarity","dignity"];
  const icons=[
    "M0 9C-17-1-6-13 0-6C6-13 17-1 0 9ZM-6-3Q-6-6-3-5",
    "M0-10V8M-5 9H5M-9-5H9M-6-5L-10 2H-2L-6-5M6-5L2 2H10L6-5M-10 2Q-6 7-2 2M2 2Q6 7 10 2",
    "M0-10Q4-7 9-7Q9 4 0 10Q-9 4-9-7Q-4-7 0-10ZM0-6L5-4Q5 2 0 6Z",
    "M-8 5Q0 3 8 5V8H-8ZM0-9Q7-4 0 1Q-7-2 0-9ZM-5 4Q-4 1 0 1Q4 1 5 4",
    "M0 8V0Q-9 2-9-8Q0-7 0 0Q0-7 9-8Q8 2 0 0M0 5Q-4 1-10 2Q-8 7 0 7Q8 7 10 2Q4 1 0 5",
    "M-8 10L6-7M-4 5Q-3-9 9-10Q7 3-4 5ZM1 0V-4M2 1L5-1"
  ];
  const point=(i,r)=>[round(r*Math.sin(i*Math.PI/3)),round(-r*Math.cos(i*Math.PI/3))];
  const ring=r=>repeat(6,i=>(i?"L":"M")+point(i,r).join(" "))+"Z";
  const spoke=(v,i,selected)=>{
    const [x,y]=point(i,135);
    return `<g class="mc-spoke" data-dimension="${v.id}" data-selected="${selected}" aria-hidden="true">
      <path d="M0 0L${x} ${y}" class="mc-meridian"/>
      <path d="M0 0L${x} ${y}" stroke="transparent" stroke-width="16"/>
      <g transform="translate(${x},${y})">
        <circle r="16" class="mc-rose"/>
        <circle r="13.4" stroke-width=".6"/>
        <path d="${icons[i]}" stroke-width="1.4"/>
      </g></g>`;
  };
  function compass(r){
    const entries=bearings.map(id=>r.values.find(v=>v.id===id));
    const points=entries.map((v,i)=>v.score==null?null:point(i,111*v.score/100));
    const broken=points.includes(null);
    const path=broken?points.map((p,i)=>{
      const q=points[(i+1)%6];
      return p&&q?"M"+p.join(" ")+"L"+q.join(" "):"";
    }).join(""):"M"+points.map(p=>p.join(" ")).join("L")+"Z";
    const most=r.values[0];
    return `<figure class="mc-chart">
      <svg class="mc-dial" viewBox="-156 -156 312 312" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="mc-graticule">
          ${circle(0,0,111,.75)}${circle(0,0,115,.46)}
          ${repeat(120,i=>group(`rotate(${i*3})`,stroke(`M0 -115V-${i%5===0?106:111}`,i%5===0?.85:.45)))}
          ${repeat(6,i=>group(`rotate(${i*60+30})`,stroke("M0-96L4-104L0-109L-4-104ZM0-117V-96",.79)))}
          ${stroke(ring(111),1.15)}
          <g stroke-dasharray="2 3">${repeat(4,i=>stroke(ring(111*(i+1)/5),.8))}</g>
          ${repeat(6,i=>group(`rotate(${i*60})`,stroke("M0 0L-3-18L0-36L3-18Z",.8)+stroke("M0-33V-1L3-18Z",.3,ink)))}
        </g>
        ${entries.map((v,i)=>spoke(v,i,v===most)).join("")}
        ${path?`<path class="mc-trace" d="${path}" pathLength="1" fill="${broken?"none":"currentColor"}"/>`:""}
        ${points.map((p,i)=>p?`<g class="mc-knot" data-dimension="${entries[i].id}" data-selected="${entries[i]===most}" transform="translate(${p.join(" ")})">
          <circle r="10" fill="transparent" stroke="none"/><circle r="4.1" class="mc-point"/></g>`:"").join("")}
      </svg>
      ${entries.map((v,i)=>{
        const [first,second]=v.label.split(" & ");
        return `<button type="button" class="mc-bearing mc-bearing-${i}" data-dimension="${v.id}"
          aria-pressed="${v===most}" aria-label="${esc(v.label)}${v.score==null?", insufficient evidence":""}">
          ${esc(first)} <span>&amp; ${esc(second)}</span></button>`;
      }).join("")}
    </figure>`;
  }
  const meaning={
    care:"You made another person’s distress a reason to act.",
    justice:"You asked what one person could fairly expect of another.",
    survival:"You tried to secure the means of getting through the day.",
    duty:"You gave weight to the promises a position carries with it.",
    solidarity:"You considered what people could hold on to together.",
    dignity:"You allowed another person a voice in deciding their own future."
  };
  function valueDetail(v,r){
    let text=v.detail;
    if(v.score!=null&&!v.evidence){
      const competing=r.lives.flatMap(l=>l.choices).find(c=>c.competing.includes(v.id));
      if(competing)text+=` As ${speakers[competing.role]}, you ${competing.deed}. ${competing.constraint}`;
    }
    return `<h4>${esc(v.label)}</h4>${paragraph(text)}`;
  }
  function values(r){
    const missing=r.values.filter(v=>v.score==null);
    const main=r.values.filter(v=>v.top);
    return `<h3 class="mc-subheading">The Compass of Your Values</h3>
      ${compass(r)}
      ${missing.map(v=>paragraph(v.label+" — Insufficient evidence.","mc-note")).join("")}
      <p class="mc-note">Choose a point on the compass to read the evidence.</p>
      <div class="mc-evidence" role="status" aria-live="polite" aria-atomic="true">${valueDetail(r.values[0],r)}</div>
      ${main.length?divider+`<h3>What Mattered Most</h3>
        <div class="mc-priorities">${main.map(v=>`<p><em>${esc(v.label)}</em> ${esc(meaning[v.id])}</p>`).join("")}</div>`:""}
      <div class="mc-reading">${r.portrait.protection?paragraph(r.portrait.protection):""}
      <h4>${esc(r.tension.label)}</h4>${paragraph(r.tension.text)}
      <details><summary>How to read the compass</summary>
        <p>Each spoke runs from the centre to the strongest evidence your route made possible. Each life in which you could express a value carries equal weight. A blank means there was no such opportunity. The six readings stand on their own.</p>
      </details></div>`;
  }
  const ends={
    grounds:["Principle","Context"],scope:["Individual","Collective"],
    horizon:["Immediate Needs","Long-term Consequences"],
    risk:["Caution","Risk-taking"],means:["Dialogue","Authority"]
  };
  function axis(a,i){
    const [left,right]=ends[a.id];
    const x=a.score==null?null:50+25*a.score;
    const reading=x==null?"Insufficient evidence":x===50?"Even balance":"Closer to "+(x<50?left:right);
    return `<details class="mc-axis" style="--mc-lag:${i*180}ms" data-axis="${a.id}">
      <summary>
        <span class="mc-poles"><span>${left}</span><span>${right}</span></span>
        <span class="mc-track">
          <svg viewBox="0 0 480 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 10Q155 9.3 236 10T480 10" stroke-width="1.55"/>
            ${repeat(21,j=>stroke(`M${j*24} ${j%10===0?1:j%5===0?5:7}V${j%10===0?19:j%5===0?15:13}`,j%10===0?1.5:.75))}
          </svg>
          ${x===null?"":`<i class="mc-inkdot" style="left:${x}%"></i>`}
        </span><span class="${x==null?"mc-note":"mc-quiet"}">${reading}</span>
      </summary>
      ${paragraph(a.detail)}
    </details>`;
  }
  function tendencies(r){
    const text=r.portrait;
    return `<p class="mc-note">Choose an ink line to trace the decisions behind it.</p>
      <div class="mc-axes">${r.axes.map(axis).join("")}</div>${divider}
      <div class="mc-reading mc-analysis">
       ${[["Your Instinct",text.summary],["Your Strength",text.strength],["Your Blind Spot",text.blindSpot]].map(([h,p])=>
         p?`<h3>${h}</h3>${paragraph(p)}`:"").join("")}
      </div>`;
  }

  // These are the three moments at the threshold. Use their stable action
  // names so the earlier Thornton route and the current one share the art.
  const scenes={margaret:["MD02"],thornton:["TQ3","JD03"],boucher:["BD01"]};
  const reflections={
    wait:["Thornton’s safety as he prepared to face the crowd alone.",
      "The workers might think Thornton refused to listen.",
      "Thornton’s family may see the soldiers as a source of protection. The workers may see them as a threat."],
    speak:["The workers’ chance to talk to the man who set their pay.",
      "Thornton had to go outside without knowing how the crowd would react.",
      "Asking someone else to face a crowd is easier than facing it yourself."],
    protect_recruits:["The Irish workers inside the mill.",
      "The strikers might think the new workers would take their jobs for good.",
      "Both groups needed work. Thornton decided who got the jobs."],
    stay_indoor:["Your mother and sister upstairs.",
      "The workers could only guess what you were deciding behind the door.",
      "Your family could call for help. A father at the gate could ask for a meeting, but you could refuse."],
    go_out_with_margaret:["A worker’s chance to speak directly to the man who could change his pay.",
      "You and anyone who followed you could get hurt.",
      "You chose to go outside. Margaret chose to follow you."],
    stay:["The workers’ chance to win better pay together.",
      "Jack needed food before the strike could end.",
      "You could stay on strike only as long as other families could share their bread."],
    return:["The next meal for the people who depended on your wage.",
      "Going back to work for the old wages could make it harder for the strikers to win better pay.",
      "You might still need help from the neighbours who felt you had let them down."],
    higgins:["Your family’s chance to get help from a neighbour.",
      "You had to tell Higgins how little food you had left. His family might be hungry too.",
      "Higgins could share his bread, but he could not set your wages."]
  };
  const representative=l=>l.choices.find(c=>scenes[l.role].includes(c.scene))||l.choices[0];
  const copper=`<svg class="mc-copper" viewBox="-54 -54 108 108" stroke="currentColor" fill="none" aria-hidden="true">
      ${circle(0,0,51.5,.8)}${circle(0,0,49.5,1.45)}${circle(0,0,46,.7)}
      ${repeat(60,i=>group(`rotate(${6*i})`,stroke("M0-51L1-49",.64)))}
    </svg>`;
  function face(l){
    const chosen=representative(l);
    return `<button type="button" data-life="${l.role}" aria-expanded="false" class="mc-face">
      <span class="mc-medallion">${copper}<img src="assets/cast/${l.role}.webp" alt="" width="156" height="156"></span>
      <span class="mc-sitter">${esc(l.name)}</span>
      <span class="mc-deed">${chosen?"You "+esc(chosen.deed)+".":"No choice recorded."}</span>
    </button>`;
  }
  function reflection(l){
    const chosen=representative(l);
    const lines=chosen&&reflections[chosen.action]||[];
    return `<h3>${esc(l.name)}</h3>${paragraph(l.text)}
      ${lines.map((line,i)=>`<h4>${["What you protected","What you risked","What you overlooked"][i]}</h4>${paragraph(line)}`).join("")}
      ${l.choices.length?`<details><summary>Trace the choices</summary><ol>
        ${l.choices.map(c=>`<li><em>${esc(c.label)}</em>${paragraph(c.insight||c.result)}</li>`).join("")}
      </ol></details>`:""}`;
  }
  function lives(r){
    const main=feature(r);
    const other=r.comparisons.filter(c=>c!==main);
    return `<p class="mc-note">Choose a portrait to read that life again.</p>
      <div class="mc-faces">${r.lives.map(face).join("")}</div>
      <div class="mc-reflection mc-reading" aria-live="polite" hidden></div>
      <svg class="mc-confluence" viewBox="0 0 600 66" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M100 0C100 40 270 13 300 62M300 0V62M500 0C500 40 330 13 300 62"/>
        <path d="M296 56L300 64L304 56L300 52Z" fill="currentColor"/>
      </svg>
      <figure class="mc-factory">${illustration(4,r)}</figure>
      <div class="mc-reading mc-common">
        <h3>On Either Side of the Gate</h3>
        ${paragraph(main?.summary||r.portrait.contradiction)}
        ${main?.summary!==r.portrait.contradiction?paragraph(r.portrait.contradiction):""}
        ${other.map(c=>`<details><summary>${esc(c.title)}</summary>
          <h4>${esc(c.kind)}</h4>${paragraph(c.text)}</details>`).join("")}
      </div>`;
  }
  function contradiction(r){
    const main=feature(r),j=r.judgment;
    const passage=main?.text||r.portrait.contradiction;
    const body=main?.question&&passage.endsWith(main.question)?passage.slice(0,-main.question.length).trim():passage;
    const paragraphs=body.split(/ (?=As (?:Margaret|Thornton|Boucher), )/);
    return `<figure class="mc-factory">${illustration(5,r)}</figure>
      <div class="mc-reading mc-threshold">
        ${paragraphs.map(p=>paragraph(p)).join("")}
        ${paragraph(main?.question,"mc-question")}
      </div>
      <blockquote class="mc-door">“The door had not changed.<br>Your position had.”</blockquote>
      <div class="mc-judgments">
        <div class="mc-slip"><h4>Your First Judgment</h4><p>${esc(j.first||"Unrecorded")}</p></div>
        <svg viewBox="0 0 132 38" preserveAspectRatio="none" aria-hidden="true"><path d="M1 19C57 49 64-3 51 8S76 46 82 18S67 17 87 23Q101 31 131 16"/></svg>
        <div class="mc-slip"><h4>Your Final Judgment</h4><p>${esc(j.second||"Unrecorded")}</p></div>
      </div>
      <div class="mc-reading">${paragraph(j.text)}</div>`;
  }
  function last(r){
    return `<h2 class="mc-quiet">${title(6,r)}</h2>${divider}
      <p class="mc-closing-question">${esc(r.question)}</p>
      <blockquote class="mc-message">“${message}”</blockquote>
      <div class="mc-sign"><span>Milton, England</span>
        <img class="mc-wax" src="assets/manuscript/seal.webp" alt="N &amp; S" width="92" height="92">
      </div>`;
  }
  const sections=[null,portrait,values,tendencies,lives,contradiction,last];
  function html(n,r){
    return `<article class="mc-page mc-${n}" data-chapter="${n}" aria-label="${esc(title(n,r))}">
        ${n===6?"":heading(n,r)}${sections[n](r)}</article>`;
  }

  // All listeners live on the current leaf. Turning the page removes them
  // with their elements, including any temporarily opened evidence.
  function bind(el,n,r){
    const root=el.matches(".mc-page")?el:el.querySelector(".mc-page");
    if(!root)return;
    if(n===2){
      const chart=root.querySelector(".mc-chart"),evidence=root.querySelector(".mc-evidence");
      const controls=chart.querySelectorAll("[data-dimension]");
      let id=r.values[0].id;
      const choose=event=>{
        const next=event.target.closest("[data-dimension]")?.dataset.dimension;
        if(!next||next===id)return;
        id=next;
        controls.forEach(c=>{
          const active=c.dataset.dimension===id;
          if(c.tagName==="BUTTON")c.setAttribute("aria-pressed",String(active));
          else c.dataset.selected=String(active);
        });
        evidence.innerHTML=valueDetail(r.values.find(v=>v.id===id),r);
      };
      chart.addEventListener("click",event=>{
        if(!event.target.closest("[data-dimension]"))return;
        choose(event);
        evidence.scrollIntoView({block:"nearest"});
      });
      chart.addEventListener("focusin",choose);
      chart.addEventListener("pointerover",e=>{
        if(e.pointerType==="mouse"||e.pointerType==="pen")choose(e);
      });
    }
    if(n===4){
      const faces=root.querySelectorAll("[data-life]");
      const review=root.querySelector(".mc-reflection");
      faces.forEach(button=>button.addEventListener("click",()=>{
        const expand=button.getAttribute("aria-expanded")!=="true";
        faces.forEach(b=>b.setAttribute("aria-expanded",String(b===button&&expand)));
        review.hidden=!expand;
        review.innerHTML=expand?reflection(r.lives.find(l=>l.role===button.dataset.life)):"";
        if(expand)review.scrollIntoView({block:"nearest"});
      }));
    }
  }
  window.GATES_CHAPTERS=Object.freeze({html,bind,title,illustration,letter,motto,feature,message,representative,reflections});
})();

;
/* record.js */
/* The score is owned by assessment-model. This reader only handles the manuscript. */
(() => {
  "use strict";
  const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const roman=["I","II","III","IV","V","VI"];
  const message="The freedom to choose is unequally distributed, and so is the burden of the consequences.";
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const url=name=>"assets/manuscript/"+name+".webp";
  const materials={};
  let context;
  function muted(){
    try{return JSON.parse(localStorage.getItem("gates-vn-prefs")||"{}").sound===false || localStorage.getItem("gates-muted")==="true"}
    catch{return false}
  }
  function prime(){
    if(!materials.paper){
      for(const [key,name] of Object.entries({paper:"parchment",roller:"roller",seal:"seal",ribbon:"ribbon"})){
        const image=new Image();materials[key]=image;image.src=url(name);
        image.decode().catch(()=>{});
      }
      document.fonts?.load('italic 400 23px "EB Garamond"').catch(()=>{});
      document.fonts?.load('italic 400 32px "Cormorant Garamond"').catch(()=>{});
      for(const name of ["Cormorant Garamond","EB Garamond","Cinzel","Pinyon Script"])
        document.fonts?.load('400 20px "'+name+'"').catch(()=>{});
    }
  }
  // Short envelopes, with no autoplay and no external sound files.
  function audio(kind){
    if(muted())return;
    try{
      if(!context||context.state==="closed")context=new AudioContext();
      const c=context;c.resume().catch(()=>{});
      const now=c.currentTime;
      function sample(at,dur,hz,volume,noise=false,to=hz){
        const src=noise?c.createBufferSource():c.createOscillator(),gain=c.createGain(),start=now+at;
        if(noise){
          const n=Math.ceil(c.sampleRate*dur),buf=c.createBuffer(1,n,c.sampleRate);
          const ch=buf.getChannelData(0);
          for(let i=0;i<n;i++)ch[i]=Math.random()*2-1;
          src.buffer=buf;
          const f=c.createBiquadFilter();f.type="bandpass";f.Q.value=1.45;
          f.frequency.setValueAtTime(hz,start);f.frequency.exponentialRampToValueAtTime(to,start+dur);
          src.connect(f);f.connect(gain);
        }else{
          src.frequency.setValueAtTime(hz,start);src.frequency.exponentialRampToValueAtTime(to,start+dur);
          src.connect(gain);
        }
        gain.gain.setValueAtTime(.00001,start);
        gain.gain.exponentialRampToValueAtTime(volume,start+Math.min(dur*.12,.043));
        gain.gain.exponentialRampToValueAtTime(.00001,start+dur);
        gain.connect(c.destination);src.start(start);src.stop(start+dur+.01);
      }
      if(kind==="bell"){
        sample(0,1.75,600,.075,true,185);
        for(let i=0;i<6;i++)sample(i*.085+i*i*.012,.18,116-i*8,.023/(i+1),false,53);
        [131,263,395,559,796].forEach((hz,i)=>sample(.52,3.8-i*.48,hz,.036/(i+1)));
      }else if(kind==="wax"){
        [0,.036,.087,.154].forEach((t,i)=>sample(t,.11,3350-610*i,.2-i*.025,true,790));
        sample(.32,.32,159,.03,false,65);
      }else if(kind==="stamp"){
        sample(0,.35,148,.079,false,43);sample(0,.18,1100,.125,true,355);
      }else if(kind==="ink"){
        for(let i=0;i<9;i++)sample(i*.134,.16,2900,.023,true,1300);
      }else{
        const n=kind==="unroll"?14:4;
        for(let i=0;i<n;i++)sample(i*.159,.46,750+500*Math.sin(i*2.4),.038,true,2110);
      }
    }catch{/* The letter is fully readable with sound unavailable. */}
  }
  function fadeSound(){
    if(!context)return;
    const c=context;context=null;c.close().catch(()=>{});
  }
  function farewell(main){
    if(reduced.matches)return Promise.resolve();
    const group=document.querySelectorAll(".site-header,.site-footer,main");
    document.body.setAttribute("data-record-cut","");

    const anims=Array.from(group,el=>el.animate({opacity:[1,0]},{duration:740,easing:"ease-in",fill:"forwards"}));
    return Promise.allSettled(anims.map(a=>a.finished)).then(()=>{for(const a of anims)a.cancel()});
  }
  const crest=`<svg viewBox="0 0 270 82" class="rec-crest" fill="none" stroke="currentColor" aria-hidden="true">
    <defs><g id="rec-spray"><path d="M4 53Q27 50 41 60C79 85 110 56 80 42C65 34 47 51 61 59C67 64 72 56 67 54M31 55C54 42 70 67 89 66S103 38 87 32C78 27 69 34 75 38M52 64Q31 74 11 63M104 37Q103 50 117 68"/>
    <path fill="currentColor" stroke="none" d="M13 54Q23 44 33 54Q25 50 13 54M22 60Q34 60 43 65Q29 66 22 60M40 52Q53 37 59 40Q54 47 40 52M90 72Q119 63 107 51Q110 67 90 72M97 36Q83 18 94 14Q95 29 97 36M99 37Q96 26 103 23Q106 28 99 37M35 69Q50 76 57 68Q50 80 35 69"/></g></defs>
    <use href="#rec-spray"/><use href="#rec-spray" transform="translate(270,0) scale(-1,1)"/>
    <ellipse cx="135" cy="43" rx="26" ry="31"/><ellipse cx="135" cy="43" rx="29" ry="34" stroke-dasharray="1 2"/>
    <path d="M120 12Q122 1 135 10Q148 1 150 12M135 3v7M119 70Q129 81 135 74Q141 81 151 70"/>
    <text x="134" y="51" font-size="20" font-family="Pinyon Script,serif" text-anchor="middle" stroke-width=".45" fill="currentColor">N&amp;S</text></svg>`;
  const quill=`<svg viewBox="0 0 32 24" aria-hidden="true" width="30" height="23" fill="currentColor"><path d="M1 23 12 12Q14 4 30 1L25 8l-4 1 3 1Q19 15 12 15L2 24Zm7-5L26 4Q15 10 8 18" fill-rule="evenodd"/></svg>`;
  const greeting=model=>`<div class="rec-greeting">${crest}
      <h1 tabindex="-1">A Record of Your Choices</h1><p class="rec-sub">An Examination of Conscience</p>
      <div class="rec-filigree" aria-hidden="true">❧</div>
      <div class="rec-letter"><p>Dear Traveller,</p>
      <p>You have stood behind the factory gates, among the striking workers, and between two worlds that struggled to understand one another.</p>
      <p>${escape(model.portrait.summary)}</p></div></div>`;
  function pathHTML(lives){
    return lives.map(l=>`<section><h3>${escape(l.name)}</h3><ol>${l.choices.map(c=>`<li><em>${escape(c.question||c.scene)}</em><p><strong>${escape(c.label)}</strong></p><p>${escape(c.result)}</p>${c.followup?`<p>When the strike resumed, you chose “${escape(c.followup)}”.</p>`:""}</li>`).join("")}</ol></section>`).join("");
  }
  function fullPaths(runs,model){
    return model.lives.map(l=>{
      const r=runs[l.role],choices=r.trail.map(c=>({...c}));
      if(l.role==="margaret"&&Number.isInteger(r.preludeChoice)){
        const p=window.GATES_ROLES.margaret.prelude;
        choices.unshift({question:p.question,label:p.options[r.preludeChoice]?.label});
      }
      return {...l,choices};
    });
  }
  // A single reading and the full assessment use the very same scroll.
  // The cover is readable immediately. Only a signed comparison has chapters.
  function mount(main,runs,revisit,sheet=null){
    const model=sheet ? sheet.model : window.GATES_ASSESSMENT.build(runs);
    const signed=!!model?.complete;
    if(!sheet && !signed){main.innerHTML='<article class="layout history"><h1>One reading is missing</h1><a href="#history">Back to my history</a></article>';return;}
    prime();
    const chapters=window.GATES_CHAPTERS,report={...model,runs},paths=signed ? fullPaths(runs,model) : [];
    const sections=signed ? roman.map((_,i)=>chapters.title(i+1,report)) : [];
    const ctrl=new AbortController(),{signal}=ctrl;
    const key=signed ? "gates-letter-page:"+runs.margaret.id : null;
    const skip=reduced.matches;
    let chapter=0,turn=0,stopped=false;
    try{if(revisit && key && !sheet)chapter=Math.max(0,Math.min(6,parseInt(localStorage.getItem(key),10)||0))}catch{}
    const pending=new Set();
    function later(fn,time){
      const id=setTimeout(()=>{pending.delete(id);if(!signal.aborted)fn()},time);pending.add(id);return id;
    }
    function clear(){for(const t of pending)clearTimeout(t);pending.clear()}
    const roller=where=>`<div class="rec-roll rec-${where}" aria-hidden="true"><b></b><canvas width="1040" height="107"></canvas><i></i></div>`;
    const stage=revisit||skip?"open":"silence";
    const title=sheet?.title || "Overall Assessment";
    main.innerHTML=`<div class="rec-wrap" data-step="${stage}" tabindex="-1" role="region" aria-label="${escape(title)}">
      <div class="rec-glow"></div>
      <div class="rec-silence">${model?.ready ? "<p>You have lived three lives.</p><p>You have made your choices.</p><p>But what have your choices revealed about you?</p>" : ""}</div>
      <div class="rec-desk">
        <div class="rec-closed-copy"><p>Milton, England</p><p>A letter for you</p></div>
        <div class="rec-scroll">
          <div class="rec-surface"><div class="rec-well">
            <div class="rec-view" id="rec-leaf" tabindex="0" role="region" aria-label="Manuscript" aria-live="polite"></div>
            <button class="rec-more" aria-controls="rec-leaf" data-rec="more" hidden>Read on</button>
            ${!signed ? `<div class="rec-forward">${sheet.nav}</div>` : `<nav class="rec-controls" aria-label="Manuscript chapters">
              <button data-rec="prev" aria-label="Previous Chapter">← <span>Previous Chapter</span></button>
              <div>${roman.map((r,i)=>`<button aria-label="Chapter ${r}, ${escape(sections[i])}" data-page="${i+1}">${r}</button>`).join("")}</div>
              <button data-rec="next" aria-label="Next Chapter"><span>Next Chapter</span> ${quill}</button>
            </nav>`}</div>
          </div>
          ${roller("top")}${roller("bottom")}
          <div class="rec-ties" aria-hidden="true"><i></i><i></i></div>
          <button class="rec-wax" data-rec="break" aria-label="Break the seal"><img src="${url("seal")}" alt="">
            <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M35 5 44 28 39 34 54 48 52 54 61 61 55 68 63 74 62 96M40 34 32 30 24 35 12 32M54 48 67 43 71 32 89 27"/></svg>
          </button>
        </div>
      </div>
      <a class="rec-history" href="#history">My history</a>
      <button class="rec-skip" data-rec="skip">Skip animation</button>
      <div class="rec-actions" hidden>
        <button data-rec="keep" aria-label="Keep This Record, PDF">Keep This Record <small>PDF</small></button>
        <button data-rec="revisit">Revisit Your Choices</button>
        <button data-rec="again">Begin Again</button>
      </div>
      <dialog class="rec-review" aria-label="Revisit Your Choices"><form method="dialog"><button>Close ×</button></form><h2>Revisit Your Choices</h2>${pathHTML(paths)}</dialog>
      <div class="rec-status" role="status"></div>
    </div>`;
    const q=sel=>main.querySelector(sel),root=q(".rec-wrap"),view=q(".rec-view"),well=q(".rec-well"),seal=q(".rec-wax"),dialog=q(".rec-review");
    const prev=q('[data-rec="prev"]'),next=q('[data-rec="next"]'),skipButton=q(".rec-skip");
    root.toggleAttribute("data-still",skip);
    const more=q(".rec-more");
    function measurePage(){
      const overflow=view.scrollHeight-view.clientHeight;
      more.hidden=overflow<3;
      const last=overflow-view.scrollTop<3;
      const label=last?"Back to top":"Read on";
      if(more.textContent!==label)more.textContent=label;
      view.classList.toggle("rec-further",!last);
    }
    const pageSize=new ResizeObserver(measurePage);
    view.addEventListener("scroll",measurePage,{signal,passive:true});
    function step(name){
      root.dataset.step=name;
      well.inert=name!=="open";seal.disabled=name!=="sealed";
      q(".rec-silence").hidden=name!=="silence";
      q(".rec-history").hidden=!["open","sealed"].includes(name);
      skipButton.hidden=skip||name==="open"||name==="closing";
      q(".rec-actions").hidden=name!=="open"||chapter!==6;
      if(name==="sealed")seal.focus({preventScroll:true});
    }
    // Project the paper grain around a cylinder. The lit image stays fixed in
    // the room while bands travel with the roller at cos(latitude) speed.
    const skins=Array.from(root.querySelectorAll(".rec-roll canvas"),c=>c.getContext("2d"));
    function wind(progress){
      const roller=materials.roller;
      if(skip||!roller.naturalWidth)return;
      skins.forEach((ctx,i)=>{
        const {width:w,height:h}=ctx.canvas,offset=progress*(i?1:-1);
        for(let y=0;y<h;y+=2){
          const a=Math.asin((y+.5)/h*2-1),fraction=(a/Math.PI+offset+12)%1;
          const sy=35+fraction*56;
          ctx.drawImage(roller,223,sy,1068,1.8,0,y,w,2);
        }
      });
    }
    let rollFrame=0;
    function travel(reverse=false){
      const start=performance.now();
      function frame(now){
        if(signal.aborted)return;
        const t=Math.max(0,Math.min(1,(now-start)/(reverse?1550:2800)));
        const ease=t*t*(3-2*t),f=reverse?1-ease:ease;
        root.style.setProperty("--released",f);
        wind(f*3);
        if(!reverse && sheet && f>.58 && !view.firstChild){
          view.innerHTML=sheet.body;
          root.setAttribute("data-ink","");
        }
        if(t<1)rollFrame=requestAnimationFrame(frame);
        else if(reverse){step("gone");later(()=>{location.hash="home"},550)}
        else open();
      }
      rollFrame=requestAnimationFrame(frame);
    }
    function label(){
      root.dataset.chapter=chapter;
      if(!signed)return;
      prev.disabled=chapter===0;next.disabled=chapter===6;
      for(const b of root.querySelectorAll("button[data-page]")){
        if(Number(b.dataset.page)===chapter)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
      }
      q(".rec-actions").hidden=chapter!==6||root.dataset.step!=="open";
      try{localStorage.setItem(key,String(chapter))}catch{}
    }
    function render(focus=true){
      if(chapter || !view.querySelector(".rec-reading"))
        view.innerHTML=chapter ? chapters.html(chapter,report) : sheet ? sheet.body : greeting(model);
      label();view.scrollTop=0;
      view.setAttribute("aria-label",chapter?sections[chapter-1]:title);
      if(chapter)chapters.bind(view,chapter,report);
      pageSize.disconnect();
      pageSize.observe(view);
      if(view.firstElementChild)pageSize.observe(view.firstElementChild);
      measurePage();
      if(focus)view.focus({preventScroll:true});
      if(chapter===6&&!skip)later(()=>{if(chapter===6)audio("stamp")},2000);
    }
    function change(n){
      if(!signed||turn||n<0||n>6||n===chapter||root.dataset.step!=="open")return;
      const dir=n>chapter?1:-1;chapter=n;clear();
      if(skip)return render();
      turn=dir;audio("paper");root.dataset.turn=dir;
      const slide=(a,b,from,to,ms)=>view.animate([{opacity:from,transform:"translateY("+a+"px)"},{opacity:to,transform:"translateY("+b+"px)"}],{duration:ms,easing:"ease-in-out"});
      slide(0,-dir*42,1,0,225);
      later(()=>{render();slide(dir*42,0,0,1,330)},210);
      later(()=>{turn=0;delete root.dataset.turn},555);
    }
    function open(){
      clear();cancelAnimationFrame(rollFrame);
      root.style.setProperty("--released",1);step("open");render();
      if(!skip&&!revisit&&!sheet)later(()=>audio("ink"),790);
    }
    function unseal(){
      if(root.dataset.step!=="sealed")return;
      clear();
      if(skip)return open();
      audio("wax");step("opening");root.focus({preventScroll:true});
      later(()=>{audio("unroll");travel()},680);
    }
    function bypass(){
      if(!["silence","sealed","opening"].includes(root.dataset.step))return;
      fadeSound();
      root.setAttribute("data-ink","");
      open();
    }
    function again(){
      clear();if(skip){location.hash="home";return}
      step("closing");audio("unroll");travel(true);
    }
    async function keep(btn){
      const status=q(".rec-status");
      btn.disabled=true;status.textContent="Preparing your record…";
      try{
        const stamp=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric"}).format(runs.margaret.secondAt||runs.margaret.completedAt);
        await window.GATES_PDF.save({model:report,paths,roman,sections,message,stamp,paper:materials.paper,seal:materials.seal});
        if(!signal.aborted)status.textContent="Your PDF is ready.";
      }catch(err){
        console.error(err);
        if(!signal.aborted)status.textContent="The PDF could not be saved. Please try again.";
      }finally{btn.disabled=false;later(()=>{status.textContent=""},4000)}
    }
    root.addEventListener("click",e=>{
      if(stopped)return;
      if(root.dataset.step==="silence")return bypass();
      const button=e.target.closest("button");
      if(e.target===dialog){
        const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
      }
      if(!button)return;
      if(button.dataset.page)return change(Number(button.dataset.page));
      switch(button.dataset.rec){
        case "more":{
          const top=view.classList.contains("rec-further") ?
            view.scrollTop + Math.max(view.clientHeight-46,view.clientHeight*.75) : 0;
          view.scrollTo({top,behavior:skip?"instant":"smooth"});
          break;
        }
        case "break":unseal();break;
        case "skip":bypass();break;
        case "prev":change(chapter-1);break;
        case "next":change(chapter+1);break;
        case "keep":keep(button);break;
        case "revisit":dialog.showModal();dialog.scrollTop=0;break;
        case "again":again();break;
      }
    },{signal});
    document.addEventListener("keydown",e=>{
      if(root.inert||e.repeat||e.altKey||e.ctrlKey||e.metaKey||dialog.open||e.defaultPrevented)return;
      if(e.key===" "&&["silence","opening"].includes(root.dataset.step)){e.preventDefault();bypass();return}
      if(!signed||root.dataset.step!=="open"||e.target.closest('[role=tablist],[role=slider]'))return;
      if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();change(chapter+(e.key==="ArrowRight"?1:-1))}
    },{signal});
    step(stage);
    if(stage==="open")open();
    else {
      root.focus({preventScroll:true});
      later(()=>{
        step("sealed");
        // A click may break the wax sooner, but no click is needed to read.
        later(unseal,1450);
      },model?.ready?6190:980);
    }
    return ()=>{stopped=true;clear();pageSize.disconnect();ctrl.abort();cancelAnimationFrame(rollFrame);fadeSound()};
  }
  window.GATES_RECORD={mount,prime,farewell};
})();

;
/* record-pdf.js */
(function paperPDF(){
  "use strict";
  // A small offline writer for the Latin text of this project. The paper is a
  // single shared image. Rules and text remain vector graphics and text.
  const encoder=new TextEncoder(), bytes=s=>encoder.encode(s);
  const ink=".19 .137 .106",wine=".44 .176 .176",umber=".425 .304 .212",gold=".63 .51 .31";
  const cp={"’":146,"‘":145,"“":147,"”":148,"…":133,"—":151,"–":150,"•":149};
  function literal(line){
    return "("+Array.from(line).map(c=>{
      const n=cp[c]??c.charCodeAt(0);
      if(n>255)return c==="→"?"->":"?";
      return n>126||"\\()".includes(c)?"\\"+n.toString(8).padStart(3,"0"):c;
    }).join("")+")";
  }
  const fixed=v=>v.toFixed(2);
  const size=595, height=842, start=55,end=size-start, width=end-start;
  function make(data){
    const {model:m,sections,roman,message,stamp,paper}=data;
    const page=document.createElement("canvas");page.width=850;page.height=1203;
    const ctx=page.getContext("2d");
    ctx.fillStyle="#eadbbc";ctx.fillRect(0,0,page.width,page.height);
    if(paper?.width)ctx.drawImage(paper,0,0,page.width,page.height);
    const age=ctx.createRadialGradient(425,602,150,425,602,785);
    age.addColorStop(0,"#fff7de21");age.addColorStop(1,"#96652d32");ctx.fillStyle=age;ctx.fillRect(0,0,850,1203);
    const texture=Uint8Array.from(atob(page.toDataURL("image/jpeg",.76).split(",")[1]),c=>c.charCodeAt(0));
    const objects=[null,null,null]; // catalog and page tree are filled last
    const object=s=>objects.push([bytes(s)])-1;
    const stream=(dictionary,data)=>objects.push([bytes(`<< ${dictionary} /Length ${data.length} >>\nstream\n`),data,bytes("\nendstream")])-1;
    const fill=stream("/Type /XObject /Subtype /Image /Width 850 /Height 1203 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode",texture);
    const images={},jpeg=s=>Uint8Array.from(atob(s.split(",")[1]),c=>c.charCodeAt(0));
    for(const [key,img] of Object.entries(data.art||{})){
      if(!img?.width)continue;
      const slice=document.createElement("canvas"),g=slice.getContext("2d");
      slice.width=img.naturalWidth||img.width;slice.height=img.naturalHeight||img.height;
      g.drawImage(page,0,0,slice.width,slice.height);g.globalCompositeOperation="multiply";g.drawImage(img,0,0);
      images[key]=stream(`/Type /XObject /Subtype /Image /Width ${slice.width} /Height ${slice.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode`,jpeg(slice.toDataURL("image/jpeg",.91)));
    }
    const refs=Object.entries(images).map(([n,id])=>"/"+n+" "+id+" 0 R").join(" ");
    const fonts=["Times-Roman","Times-Italic","Times-Bold"].map(f=>object(`<< /Type /Font /Subtype /Type1 /BaseFont /${f} /Encoding /WinAnsiEncoding >>`));
    let out,y,k;
    const pages=[];
    const line=(x,y1,toX,toY,color=gold,weight=.5)=>{out+=`${color} RG ${weight} w ${fixed(x)} ${fixed(height-y1)} m ${fixed(toX)} ${fixed(height-toY)} l S\n`};
    const measure=(pt,font)=>{
      ctx.font=(font===1?"italic ":font===2?"bold ":"")+pt+"px 'Times New Roman', Times, serif";
    };
    function write(text,x,top,pt,font=0,color=ink,align="left",room=width){
      let str=String(text).replace(/\s+/g," ").trim();measure(pt,font);
      const w=ctx.measureText(str).width;
      const span=Math.min(w,room);
      out+=`BT /F${font} ${fixed(pt)} Tf ${color} rg ${fixed(100*span/(w||1))} Tz ${fixed(x-(align==="center"?span/2:align==="right"?span:0))} ${fixed(height-top)} Td ${literal(str)} Tj ET\n`;
    }
    function para(s,pt=14,font=0,color=ink,center=false,margin=0){
      if(!s)return;
      pt*=k;measure(pt,font);
      const rows=[];let row="";
      for(const word of String(s).trim().split(/\s+/)){
        const next=row?row+" "+word:word;
        if(ctx.measureText(next).width>width-2*margin-4 && row){rows.push(row);row=word}
        else row=next;
      }
      if(row)rows.push(row);
      for(const text of rows){
        y+=pt*1.33;
        write(text,center?size/2:start+margin,y,pt,font,color,center?"center":"left",width-margin*2);
      }
      y+=8*k;
    }
    function rubric(s){para(s,16,1,wine)}
    function heading(n,extra=""){
      y+=5*k;
      line(start,y+16*k,start+37,y+16*k);
      line(end-37,y+16*k,end,y+16*k);
      y+=22*k;
      write(roman[n]+".  "+sections[n]+extra,size/2,y,21*k,0,wine,"center",width-94);
      y+=13*k;
    }
    function rule(x,x2,top,mark,axis=false){
      line(x,top,x2,top);
      for(let j=0;j<=10;j++){
        const pos=x+(x2-x)*j/10,h=(j===0||j===10||axis&&j===5)?5:2;
        line(pos,top-h,pos,top+h);
      }
      if(mark!==null){
        const pos=x+(x2-x)*Math.max(0,Math.min(1,mark));
        out+=`${wine} rg ${fixed(pos-2.45)} ${fixed(height-top-2.45)} 4.9 4.9 re f\n`;
      }
    }
    // The section, including all its evidence, is fitted before writing a page.
    // Text is reflowed at each candidate type size, never cropped to a box.
    function add(draw){
      for(let i=0;i<=24;i++){
        k=1.08-i*.025;
        y=68;out=`q 595 0 0 842 0 0 cm /Paper Do Q\n${gold} RG .55 w 26 26 543 790 re S 29 29 537 784 re S\n`;
        write("N & S    /    M I L T O N",start,53,9,2,umber);
        write(stamp,end,53,10,1,umber,"right");
        line(start,62,end,62);
        draw();
        if(y<777)break;
      }
      if(y>=777)throw Error("Unexpected print length");
      line(start,785,end,785);
      write("When the Gates Break",start,801,10,1,umber);
      write(String(pages.length+1),end,801,11,0,wine,"right");
      const body=stream("",bytes(out));
      pages.push(object(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F0 ${fonts[0]} 0 R /F1 ${fonts[1]} 0 R /F2 ${fonts[2]} 0 R >> /XObject << /Paper ${fill} 0 R ${refs} >> >> /Contents ${body} 0 R >>`));
    }
    const v=m.portrait,chapters=window.GATES_CHAPTERS,paths=data.paths||m.lives;
    const insert=(name,cx,w,h)=>{
      if(!images[name])return;
      w*=k;h*=k;
      out+='q '+fixed(w)+' 0 0 '+fixed(h)+' '+fixed(cx-w/2)+' '+fixed(height-y-h)+' cm /'+name+' Do Q\n';
      y+=h+6*k;
    };
    const engraving=(name,w,h)=>insert(name,size/2,w,h);
    add(()=>{
      para("A Record of Your Choices",31,0,ink,true);
      para("An Examination of Conscience",19,1,umber,true);
      heading(0);engraving("emblem",199,106);
      para(v.name,24,1,wine,true);
      para("“"+chapters.motto(m)+"”",15,1,umber,true);
      para("Dear Traveller,",17,1,wine);
      para(chapters.letter(m),15);
      rubric("What you protected");para(v.protection);
    });
    function compass(){
      const cx=size/2,cy=y+122*k,R=86*k;
      const d=["care","justice","survival","duty","solidarity","dignity"].map(id=>m.values.find(v=>v.id===id));
      const pos=(i,f)=>[cx+Math.sin(i*Math.PI/3)*R*f,cy-Math.cos(i*Math.PI/3)*R*f];
      const points=d.map((v,i)=>v.score==null?null:pos(i,v.score/100));
      for(let i=0;i<6;i++){
        const j=(i+1)%6;
        line(cx,cy,...pos(i,1),umber,.45);
        for(let n=1;n<=5;n++)line(...pos(i,n/5),...pos(j,n/5),gold,n===5?.95:.45);
        if(points[i]&&points[j])line(...points[i],...points[j],wine,1.8);
        if(points[i]){
          const [x,py]=points[i];
          out+=wine+' rg '+fixed(x-1.85)+' '+fixed(height-py-1.85)+' 3.7 3.7 re f\n';
        }
        const [x,ty]=pos(i,1.18),align=i%3===0?"center":i<3?"left":"right";
        const [a,b]=d[i].label.split(" & ");
        write(a,x,ty-1,12*k,2,wine,align,118);
        write("& "+b,x,ty+12*k,11*k,1,ink,align,118);
      }
      y+=260*k;
    }
    add(()=>{
      heading(1);para("The Compass of Your Values",18,1,umber,true);compass();
      for(const d of m.values.filter(x=>x.top)){rubric(d.label);para(d.detail)}
      rubric(m.tension.label);para(m.tension.text);
    });
    add(()=>{
      heading(1," · Evidence");
      for(const d of m.values){
        rubric(d.label);
        para(d.score==null?"Insufficient evidence.":d.detail);
        const traces=m.lives.map(l=>{
          const a=l.values.find(v=>v.id===d.id);
          return l.name+"  "+(a?.score==null?"—":a.numerator+" / "+a.denominator);
        });
        para(traces.join("     ·     "),11,1,umber);
      }
      para("Each fraction records the evidence in one life against the weight available on that route. Each life with evidence has an equal voice. A dash marks a value the choices could not reveal.",12,1,umber);
    });
    add(()=>{
      heading(2);
      for(const a of m.axes){
        y+=19*k;
        write(a.left,start,y,13*k,1,wine);write(a.right,end,y,13*k,1,wine,"right");
        rule(start,end,y+12,a.score==null?null:.5+a.score/4,true);
        y+=18;para(a.score==null?"Insufficient evidence.":a.detail);
      }
      rubric("Your Instinct");para(v.summary);
      rubric("Your Strength");para(v.strength);rubric("Your Blind Spot");para(v.blindSpot);
    });
    function comparison(c){if(c){rubric(c.kind+"  ·  "+c.title);para(c.text)}}
    add(()=>{
      heading(3);engraving("gate",230,88);
      for(const l of m.lives){
        rubric(l.name);para(l.text);
        const c=chapters.representative?.(l);
        const lines=chapters.reflections?.[c?.action]||[];
        lines.forEach((s,i)=>para(["What you protected","What you risked","What you overlooked"][i]+" — "+s,12,1));
      }
    });
    const main=chapters.feature(m),others=m.comparisons.filter(c=>c!==main);
    if(others.length)add(()=>{heading(3," · continued");others.forEach(comparison)});
    add(()=>{
      heading(4);engraving("threshold",252,96);
      para(v.contradiction);comparison(main);
      y+=12;line(start,y,end,y);y+=18;
      para("Your First Judgment   ·   "+m.judgment.first,16,1,wine,true);
      para("Your Final Judgment   ·   "+m.judgment.second,16,1,wine,true);
      para(m.judgment.text);y+=13;
    });
    add(()=>{
      heading(5);y+=90;
      para(m.question,25,1,ink,true,26);y+=30;
      line(start+105,y,end-105,y);y+=22;
      para("“"+message+"”",21,1,wine,true,25);
      y+=60;para("Milton, England",21,1,umber,true);
      engraving("seal",72,73);
    });
    for(const l of paths)add(()=>{
      para("Revisit Your Choices",22,0,ink,true);para(l.name,20,1,wine,true);
      l.choices.forEach((c,i)=>{
        y+=12;line(start,y,end,y);y+=5;
        para((i+1)+".  "+(c.question||c.scene),14,1,umber);
        para(c.label,14,2,wine);
        para(c.result,13);para(c.insight,13,1);
        if(c.followup)para("When the strike resumed, you chose “"+c.followup+"”.",13,1,umber);
      });
    });
    objects[1]=[bytes("<< /Type /Catalog /Pages 2 0 R >>")];
    objects[2]=[bytes(`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map(id=>id+" 0 R").join(" ")}] >>`)];
    const parts=[bytes("%PDF-1.4\n%MILTON\n")],offsets=[];
    let length=parts[0].length;
    for(let i=1;i<objects.length;i++){
      offsets.push(length);
      for(const b of [bytes(`${i} 0 obj\n`),...objects[i],bytes("\nendobj\n")]){parts.push(b);length+=b.length}
    }
    parts.push(bytes(`xref\n0 ${objects.length}\n0000000000 65535 f \n${offsets.map(o=>String(o).padStart(10,"0")+" 00000 n \n").join("")}trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${length}\n%%EOF`));
    return new Blob(parts,{type:"application/pdf"});
  }
  async function prepare(data){
    const art={};
    await Promise.all([["emblem",1],["gate",4],["threshold",5]].map(async ([key,n])=>{
      const img=new Image();
      img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(window.GATES_CHAPTERS.illustration(n,data.model));
      try{await img.decode();art[key]=img}catch{}
    }));
    for(const img of [data.paper,data.seal])if(img?.decode)await img.decode().catch(()=>{});
    if(data.seal?.naturalWidth)art.seal=data.seal;
    return {...data,art};
  }
  async function save(data){
    const prepared=await prepare(data);
    let blob;
    try{blob=make(prepared)}catch(err){
      // Standalone file URLs can give raster assets opaque origins.
      if(err.name!=="SecurityError")throw err;
      blob=make({...prepared,paper:null,art:{}});
    }
    const url=URL.createObjectURL(blob),link=document.createElement("a");
    link.href=url;link.download="Milton-A-Record-of-Your-Choices.pdf";
    document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
  }
  window.GATES_PDF={make,save,prepare};
})();

;
/* reading-boucher.js */
// Read the two decisions at home together, then the march and the stone.
// These are degrees of commitment in a dilemma, never lifetime totals.
(() => {
  "use strict";
  function boucher(run) {
    if (run.trail.length !== 4 || !run.trail.every(({scene,index},i) =>
      scene === "BD0" + (i+1) && Number.isInteger(index) && index >= 0 && index < (i === 3 ? 2 : 3))) return null;
    const [home, union, march, stone] = run.trail.map(item => item.index);
    const spoke = stone === 1;
    const worked = home === 1;
    const title = spoke
      ? (worked && union !== 0 ? "The Compassionate Realist" :
        march === 2 ? "The Quiet Protector" : union === 0 ? "The Loyal Dissenter" : "The Reluctant Peacemaker")
      : (march === 1 ? "The Conflicted Realist" : march === 2 ? "The Silent Witness" : "The Angry Provider");
    const intro = spoke ? (worked && union !== 0
      ? "You risked your workmates’ anger twice, once for Jack’s supper and once for Margaret’s safety."
      : [
        "You marched with the men who feared for their jobs. You broke ranks when Margaret stood in danger.",
        "The crowd drowned out your plea for talks. When you spoke up for Margaret, one man listened.",
        "You kept to the back until you saw Margaret on the steps. Then you made yourself heard."
      ][march]) : [
        "You marched for a wage you could live on. At the gates, you wanted Thornton to hurt too.",
        "You called for peace. Then part of you hoped the stone would hit Thornton.",
        "You kept your distance from the crowd. You still shared the wish to see Thornton suffer."
      ][march];

    const family = [[2,3,3],[2,4,4],[2,4,3]][home][union];
    const together = [[4,2,3],[3,1,2],[3,2,3]][home][union];
    const atHome = [
      ["You relied on neighbours for bread and stayed out for better wages.",
       "You stood by the union until the bread ran low. Then you asked Higgins to put the children first.",
       "You stayed on strike, then asked how other families could afford to do the same."],
      ["You earned Jack’s supper, then gave up your wages to stand with the men again.",
       "The men avoided you when you went back. You told Higgins what a day’s pay meant to Jack.",
       "You went back to work, then asked the union to help the families still on strike."],
      ["You went to Higgins for help. You left ready to wait for better wages, with Jack still hungry.",
       "You asked Higgins for help. When he spoke of future wages, you brought him back to tonight’s supper.",
       "You asked Higgins for help, then spoke for other hungry families. He had no answer."]
    ][home][union];
    const inCrowd = (spoke ? [
      "You joined the march, then challenged the man with the stone.",
      "You urged talks and called out to stop the throw.",
      "You watched from the back until you saw Margaret in danger."
    ] : [
      "You joined the march but let the man with the stone act.",
      "You urged talks but kept quiet on the steps.",
      "You watched from the back and stayed silent on the steps."
    ])[march];
    return {
      title, intro,
      axes: [
        ["Empathy", spoke ? (union === 2 && !worked ? 4 : 3) : (union === 2 || march === 1 ? 2 : 1),
          spoke ? (union === 2 ? "You spoke for hungry families and remembered who had fed them." : "You saw the danger to Margaret even as you feared for your job.")
            : (union === 2 ? "You spoke up for hungry families. On the steps, you wanted Thornton to suffer." :
              march === 1 ? "You wanted nobody hurt until you saw the stone above the crowd." : "Your anger at Thornton left little room for the danger to Margaret.")],
        ["Initiative", (spoke ? [3,3,2] : [2,2,1])[march], inCrowd],
        ["Risk-taking", worked || spoke || union === 0 ? 3 : (march === 2 ? 1 : 2),
          worked ? "You went back to work knowing the men might blame you." :
            spoke ? "You risked turning an angry crowd against you." :
            union === 0 ? "You risked another day without wages to keep the strike going." :
            march === 2 ? "You stayed out of the crush at the gates." : "You went with the crowd but held back on the steps."],
        ["Solidarity", together, [
          worked ? "You rejoined the strike after earning money for bread." : "You stood with Higgins even while Jack went hungry.",
          worked ? "You kept working despite the strikers’ anger." : "You told Higgins your family could no longer wait.",
          worked ? "You left the strike but still spoke for the strikers’ children." : "You asked what the union owed the families it spoke for."
        ][union]],
        ["Family", family, [
          "You put the hope of a better wage ahead of food tonight.",
          "You insisted on food now, even if the men blamed you.",
          worked ? "Even after you earned money for bread, you pressed Higgins about hungry children." :
            "You tried to get the union to help feed Jack."
        ][union]]
      ],
      priorities: [["Feeding Jack",family],["Staying on strike",together]].sort((a,b) => b[1]-a[1]),
      conflict: atHome,
      notes: [
        {quote:"…our lile Jack lying a-bed, too weak to cry…",speaker:"Boucher",chapter:"XIX",
          choice:[
            "You stayed on strike. Higgins and the Hales brought bread for the children.",
            "You returned to work to feed Jack. Higgins was furious.",
            "You turned to Higgins. He wanted you to think about wages after the strike."
          ][home]},
        {quote:"It was not Boucher that threw the stone",speaker:"Margaret",chapter:"XXV",
          context:"After the stone hits her, Margaret defends Boucher.",
          choice: spoke ? "You shouted “Stop!” The worker lowered the stone. Margaret was safe."
            : "You stayed silent. As in the novel, another man threw the stone and it hit Margaret."}
      ],
      question:spoke ? "Would you still have shouted if Thornton had stood there alone?" :
        "If Jack had eaten his fill that week, would you still have wished Thornton harm?"
    };
  }
  window.GATES_BOUCHER_READING = boucher;
})();

;
/* reading-roles.js */
// Read one completed route. Levels describe how a choice held up when the
// situation changed. A forced event (including the injury) never adds points.
(() => {
  "use strict";

  function matches(run, role, scenes, counts) {
    return run?.role === role && Array.isArray(run.trail) && run.trail.length === scenes.length &&
      scenes.every((scene, i) => {
        const item = run.trail[i];
        return item?.scene === scene && Number.isInteger(item.index) && item.index >= 0 && item.index < counts[i];
      });
  }

  function margaret(run) {
    if (!matches(run, "margaret", ["MD01","MD02","MD03","MD04"], [3,3,3,3])) return null;
    const [glass, advice, crowd, first] = run.trail.map(item => item.index);
    // The bedside exchange supplies context without changing the levels.
    const home = Number.isInteger(run.preludeChoice) ? [
      "You made your mother smile with a memory of the garden.",
      "You lifted your mother’s shoulder to ease her pain.",
      "You told your mother you missed Helstone too."
    ][run.preludeChoice] : "";
    const empathy = [
      "You thought of Boucher’s children, though he saw their needs differently.",
      "You spoke for the people struggling to stand at the front.",
      "You paused to see whether Boucher was pushing someone or trying to stand."
    ][crowd];
    // At the window and below it, who can move, and who can be heard?
    const conflict = [
      ["You could lead Fanny to safety. You hoped Boucher would go home for his children. He had come for them.",
       "Fanny could follow you away from the glass. The men at the gate had nowhere to go.",
       "Fanny took your hand when you helped her. You hesitated when Boucher reached out. Did he need help too?"],
      ["You recognised a face in the crowd. Boucher’s answer reminded you how little you knew about his reasons for coming.",
       "You couldn’t hear the man below the window. On the steps, one man heard you and repeated your warning.",
       "You looked for a face you knew. As you watched Boucher, you missed another man reaching for a stone."],
      ["You saw the danger at the gate. Boucher saw the danger of going home to hungry children.",
       "You warned Thornton about the crush, then asked the crowd to step back. One man listened. The pushing continued.",
       "You saw people getting crushed. When Boucher reached out, you paused to see if he was pushing or falling."]
    ][glass][crowd];
    const initiative = [
      "You led Fanny away from the glass.",
      "You searched for familiar faces.",
      "You called Thornton to the window."
    ][glass] + " " + [
      "Then you called to Boucher about his children.",
      "Then you asked the crowd to step back.",
      "On the steps, you waited before speaking."
    ][crowd];
    // Put the advice to Thornton alongside the player's first independent
    // response to the stone. The subsequent injury is common to every path.
    const mediation = [[1,3,1],[3,4,2],[2,3,2]][advice][first];
    const protection = [[4,3,4],[3,2,3],[4,3,4]][glass][first];
    const safety = [
      "You moved Fanny away from danger.",
      "You watched the crowd from the window.",
      "You spoke up for people trapped at the gate."
    ][glass] + " " + [
      "Then you shielded Thornton yourself.",
      "Then you tried to stop the throw by shouting.",
      "Then you tried to bring Thornton indoors."
    ][first];
    return {
      title: [
        ["The Cautious Protector","The Cautious Peacemaker","The Watchful Protector"],
        ["The Mediator on the Steps","The Persistent Mediator","The Reluctant Mediator"],
        ["The Steadfast Protector","The Strangers’ Advocate","The Quiet Protector"]
      ][advice][first],
      intro: [
        ["You asked Thornton to wait for help. When he went outside, you put yourself in his place.",
         "You wanted the soldiers to arrive first. On the steps, you tried to stop the throw yourself.",
         "You wanted Thornton to stay inside. When he went out, you tried to bring him back."],
        ["You urged Thornton to face his workers. Then you stood between him and the stone.",
         "You asked Thornton to speak to his workers. When a man raised a stone, you spoke up yourself.",
         "You urged Thornton to face his workers. Moments later, you tried to pull him out of danger."],
        ["You asked Thornton to protect the Irish workers. On the steps, you became his shield.",
         "You spoke for the Irish workers inside the mill. Outside, you called out to the man with the stone.",
         "You asked Thornton to keep the new workers safe. Then you tried to take him to safety too."]
      ][advice][first],
      axes: [
        ["Empathy", crowd === 0 ? 2 : (glass === 0 ? 3 : 4), [home,empathy].filter(Boolean).join(" ")],
        ["Initiative", [[3,4,2],[3,3,2],[4,4,2]][glass][crowd], initiative],
        ["Risk-taking", [3,2,3][first], [
          "You stepped into the path of a stone aimed at someone else.",
          "You tried to stop the throw from where you stood.",
          "You moved within reach of Thornton as the man took aim."
        ][first]],
        ["Mediation", mediation, [
          "You asked Thornton to wait for the soldiers.",
          "You urged Thornton to talk to the strikers.",
          "You spoke for the Irish workers inside."
        ][advice] + " " + [
          "You stepped between the two sides before speaking.",
          "You appealed directly to the man with the stone.",
          "You tried to pull Thornton back inside."
        ][first]],
        ["Protection", protection, safety]
      ],
      priorities: [["Keeping people safe",protection],["Opening a dialogue",mediation]].sort((a,b) => b[1]-a[1]),
      conflict,
      notes: [
        {quote:"Speak to them kindly.", speaker:"Margaret", chapter:"XXII",
          context:"Margaret urges Thornton to face the strikers.",
          choice:[
            "You asked him to wait for the soldiers. He feared the door would give way first.",
            "You gave him the same advice. He asked you to bolt the door behind him.",
            "You asked him to protect the workers from Ireland. He promised he would."
          ][advice]},
        {quote:"He is one man, and you are many", speaker:"Margaret", chapter:"XXII",
          context:"Margaret spreads her arms to shield Thornton. A stone strikes her.",
          choice:[
            "You stepped in front of him at once. Your plea came out in a whisper.",
            "You shouted first. One man lowered his arm, but another threw the stone that hit you.",
            "You tried to pull Thornton inside first. He turned away, trying to protect you too."
          ][first]}
      ],
      question:[
        "What would you ask Boucher now that you’ve heard his answer?",
        "If the men at the back could hear you, what would you ask them to do?",
        "How long could you watch before you had to act?"
      ][crowd]
    };
  }

  function thornton(run) {
    const raise = run?.trail?.[0]?.index === 2;
    if (!matches(run, "thornton", raise ? ["TQ1","TQ2","TQ3","TQ4"] : ["TQ1","TQ3","TQ4"],
      raise ? [3,2,2,3] : [3,2,3])) return null;
    const opening = run.trail[0].index;
    const costs = raise ? run.trail[1].index : null;
    const out = run.trail.at(-2).index === 1;
    const stance = run.trail.at(-1).index;
    const policies = ["ignore_strike","hire_irish"];
    let policy = opening;
    if (raise) {
      policy = run.q1_replay_choice != null ? policies.indexOf(run.q1_replay_choice) :
        ["Wait for the strike to end","Hire workers from Ireland"].indexOf(run.trail[1].followup);
      if (policy < 0) return null;
    }
    const hired = policy === 1;
    const authority = (raise ? [3,2,3] : [4,2,4])[stance];
    const compromise = raise ? (costs === 0 ? 2 : 3) : (out ? 2 : 1);
    // A second strike can lead to either policy. Keep the initial wage
    // decision and its cost visible even when the final demand changes.
    const settlement = raise ? ([
      "You took back the pay rise when profits fell.",
      "You kept wages up, but higher prices left families hungry."
    ][costs] + (hired ? " When the strike resumed, you hired workers from Ireland." :
      " When the strike resumed, you kept the mill shut.")) : [
      "You kept the gates shut. Your bill was due in two weeks. Some workers were almost out of money.",
      "You gave the Irish workers jobs. The strikers saw other men going in to take their places."
    ][policy];
    const initiative = (hired ? "You hired workers from Ireland." : "You waited for the strike to end.") +
      (out ? " You opened the door to the strikers yourself." : " You stayed indoors when the strikers arrived.");
    const empathy = raise ? [
      "You gave the workers the pay they asked for, but only for a few days.",
      "You asked your customers to cover the cost of the workers’ pay rise."
    ][costs] : (hired ? "You found work for one group at the expense of another." :
      "You let the strike continue as the workers’ savings ran low.");
    return {
      title: (out ? ["The Resolute Owner","The Hesitant Listener","The Reluctant Enforcer"] :
        ["The Guarded Owner","The Cautious Owner","The Guarded Enforcer"])[stance],
      intro: (out ? [
        "You opened the door to hear the workers. You kept the final decision for yourself.",
        "You stepped outside to face the workers. When they spoke, you let them wait for an answer.",
        "You faced the strikers, then threatened to dismiss the very people you needed to run the mill."
      ] : [
        "You kept the door locked to protect your family. When it gave way, you stood firm on the steps.",
        "You waited for the cavalry behind a locked door. You kept waiting even after the door gave way.",
        "You wanted the cavalry to protect your family. Outside, you warned the strikers they could lose their jobs."
      ])[stance],
      axes: [
        ["Empathy", raise ? (costs === 1 ? 3 : 2) : (hired || out ? 2 : 1), empathy],
        ["Initiative", hired ? (out ? 4 : 3) : (out ? 3 : 1), initiative],
        ["Risk-taking", out ? 3 : 1, out ? "You went out before the soldiers arrived. Margaret followed you." :
          "You stayed with your family until the workers forced the door open."],
        ["Authority", authority, [
          "You insisted that you alone could decide how to run the mill.",
          "You held back your answer and waited for the soldiers.",
          "You backed your threat of dismissal with a warning about the cavalry."
        ][stance]],
        ["Compromise", compromise, raise ? (costs === 0 ?
          "The workers returned on your promise of higher pay. They walked out again when you cut it." :
          "You kept your promise to the workers by charging more for cloth.") : (out ?
          "You agreed to meet the strikers, though you had kept wages unchanged." :
          "You left wages unchanged and kept the door locked.")]
      ],
      priorities: [["Keeping control",authority],["Finding agreement",compromise]].sort((a,b) => b[1]-a[1]),
      conflict: settlement,
      notes: [
        {quote:"I will go.",speaker:"Thornton",chapter:"XXII",
          context:"Margaret asks Thornton to face his workers.",
          choice:out ? "You took her advice. The crowd grew quieter when you opened the door." :
            "You stayed inside. The workers forced the door open before the cavalry arrived."},
        {quote:"Never, for your bidding!",speaker:"Thornton",chapter:"XXII",
          context:"Thornton refuses to send the Irish workers away. A stone hits Margaret.",
          choice: [
            hired ? "You refused the same demand. A stone struck Margaret as she shielded you." :
              "You refused a pay rise. A stone struck Margaret as she shielded you.",
            hired ? "You gave no answer about the Irish workers. A stone hit Margaret before help arrived." :
              "You gave no answer about wages. A stone hit Margaret before help arrived.",
            "You threatened to dismiss the strikers. Margaret stepped in and nobody was hurt."
          ][stance]}
      ],
      question:[
        hired ? "What could you offer the strikers without taking work away from the Irish families?" :
          "How much longer could your workers wait for a wage they could live on?",
        "What might you have said while everyone waited for the cavalry?",
        "When the gates open tomorrow, who will you ask to run the machines?"
      ][stance]
    };
  }

  window.GATES_READING_ROLES = {margaret,thornton};
})();

;
/* reading-report.js */
// The illustrations use a shared view of Milton, with a different figure at the gates.
(() => {
  "use strict";

  function profile(run) {
    if (!Array.isArray(run.trail)) return null;
    const read = run.role === "boucher" ? window.GATES_BOUCHER_READING : window.GATES_READING_ROLES[run.role];
    return read?.(run);
  }

  const engravings = `  <svg width="0" height="0" style="position:absolute" aria-hidden="true">
    <defs>
      <filter id="mtcomp-wash" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".015 .021" numOctaves="4" seed="11"/><feColorMatrix type="saturate" values="0"/></filter>
      <filter id="mtcomp-paper" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" seed="28"/><feColorMatrix type="saturate" values="0"/></filter>
      <g id="mtcomp-fleur" fill="none" stroke="currentColor" stroke-width="1.1">
        <path d="M2 42V2h40M5 24Q4 6 22 5M5 37Q9 9 37 5M3 3l23 23M8 4q-7 12 2 12 5 0 4-5-3-4-4 0M4 8q12-7 12 2"/>
        <path d="M17 18q-4-8 6-7-1 6-6 7zm0 0q-8-3-6 6 5-2 6-6zm6 5q11-3 9 9-12 1-9-9z"/>
        <circle cx="4" cy="4" r="1.6" fill="currentColor"/><circle cx="37" cy="9" r="1.3"/><circle cx="9" cy="37" r="1.3"/>
      </g>
      <g id="mtcomp-gate" fill="none" stroke="currentColor" stroke-width="1.38" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 87h144M12 90h132M24 82V27h9v55M21 28h15v-4H21zM22 82h13v5H22zM123 82V27h9v55m-12-54h15v-4h-15zm1 54h13v5h-13z"/>
        <circle cx="28.5" cy="19" r="4.6"/><circle cx="127.5" cy="19" r="4.6"/>
        <path d="M34 36q23-2 43-18v66H34m88-48q-23-2-43-18v66h43M34 41q23-2 43-17m45 17q-23-2-43-17M34 74h43m2 0h43M39 31v53m6-54v54m6-56v56m6-58v58m6-61v61m6-65v65m6-70v70m6-70v70m6-65v65m6-61v61m6-58v58m6-56v56m6-54v54m6-53v53"/>
        <path d="M5 48h19M132 48h19M4 70h20m108 0h20M9 42v44m6-44v44m6-44v44m114-44v44m6-44v44m6-44v44M78 22l-4-10 4-7 4 7zM25 31v47m100-47v47"/>
        <path d="M35 48q2-10 9-4t-3 9m16-10q3-10 11-8t2 10m51 3q-2-10-9-4t3 9m-16-10q-3-10-11-8t-2 10M34 67q7 13 14 0t14 0 14 0m4 0q7 13 14 0t14 0 14 0" stroke-width="1"/>
        <path d="M65 96h26m-43 0h10m39 0h10M63 9 46 18M93 9l17 9M78 0v3"/>
      </g>
      <pattern id="mtcomp-hatch" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M-1 1 1-1M0 4 4 0m-1 5 2-2" stroke="currentColor" stroke-width=".63" opacity=".62"/></pattern>
      <pattern id="mtcomp-sash" width="12" height="19" patternUnits="userSpaceOnUse"><path d="M2 16V5q3-3 6 0v11z" stroke="currentColor" stroke-width=".85" fill="url(#mtcomp-hatch)"/><path d="M5 4v12M2 9h6M1 17h9" stroke="currentColor" stroke-width=".7"/></pattern>
      <g id="mtcomp-yard" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="1.02" fill="none">
        <path d="M3 14h274v165H3zM7 18h266v157H7z" stroke-width=".75"/>
        <path d="M9 90q38-32 71-15t65-5 58-3 68-5M8 93q41-30 75-13t87-12 99 0M85 92q35-12 48-4t51-6m-81 14h25" stroke-width=".72"/>
        <path d="M93 83l2-44h6l4 44m-11-44v-4h9v4zM154 100l2-38h4l3 38" fill="url(#mtcomp-hatch)"/>
        <path d="M95 32q12-12 27-8t24-2m-47 10q8-7 19-4t35-3m4 34q8-12 24-9t20-8m-41 17q13-8 22-6t23-9m-185-1h22m-11 3h50m-63 4h42m155-21h48m-31 4h29m-50 4h31M105 54h28m-14 3h21" stroke-width=".8"/>
        <path d="M9 94l10-9 10 8v27H9zm19 0 10-9 10 8v26H28zm73-2 11-8 10 8v26h-21zm22 5 7-8 9 8v19h-16zm14-2 12-11 11 10v27h-23zm23-2 9-7 9 6v25h-18zm17 0 10-6 11 9v26h-21z" fill="url(#mtcomp-hatch)"/>
        <path d="M8 64 22 53l73 18 11 10v43L8 139z" fill="var(--leaf)"/>
        <path d="M8 67 22 56l73 17 11 10M8 70l87 12 11 4M95 73v51M8 114l86-2M8 95l86 4"/>
        <path d="M10 74 92 85v39l-82 11z" fill="url(#mtcomp-sash)" stroke="none"/>
        <path d="M95 76l11 8v40l-11 2zM199 117l2-77h11l3 72" fill="url(#mtcomp-hatch)"/>
        <path d="M200 44h14m-15-3v-4h16v4zM203 34q22-16 31-11t26-1m-52 12q16-10 25-8t31-1"/>
        <path d="M184 126V82l78-24 10 5v78z" fill="var(--leaf)"/>
        <path d="M184 86l78-24 9 4M184 91l87-20M184 108l87-6M184 119l87 6m-88-6 87 10"/>
        <path d="M188 93l80-18v59l-80-13z" fill="url(#mtcomp-sash)" stroke="none"/>
        <path d="M9 147l111-25m42 0 109 28M10 155l112-32m36 0 113 36m-201 15 58-52m18 0 38 52m-59-39h17m-46 14h36m10 9h35m-93-4h18m22 13h32m68-10h35m-68-9h26m-197 14h43m-27 4h38m127 2h50m-153-4h24m-6-23h18m20 2h24" stroke-width=".9"/>
        <path d="M58 134V95h7v40M62 95v-7M60 92h4m107 38V94h8v38m-4-38v-8m-3 5h6M66 102h32v27m-31-18h31m46-9h26m-24 9h24M73 99v32m7-32v32m7-32v30m7-30v29m55-29v26m7-26v29m7-29v29" stroke-width="1.45"/>
      </g>
      <g id="mtcomp-mill" stroke="currentColor" fill="none">
        <use href="#mtcomp-yard"/>
        <path d="M106 117q-3-9 4-10l6 2-1 8 7 6-3 18-3 2 2 15-5 1-3-14-3 16-6-1 4-19-5-4 1-15z" fill="currentColor"/>
        <path d="M120 134q6 0 6 4-3-10 3-10t3 10l3 11-3 2-1 9h-3l-1-10-3-7-5-4z" fill="currentColor"/>
        <path d="M98 161h38m-40 2h33m-23-56h11m-11 9 8 2" stroke-width="1.4"/>
      </g>
      <g id="mtcomp-bread" stroke="currentColor" stroke-width="1.35" fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="M36 48Q28 31 44 20 64 7 97 13q28 5 26 29-1 13-31 14-49 2-56-8zM35 43q30 15 85 1"/>
        <path d="M45 39q1-16 18-22-14 9-13 22m12-2q1-17 16-22-9 8-11 22m14 0q2-17 13-21-9 10-8 21m12 1q1-11 7-17-4 9-2 17M41 41l3 2m11-5 7 4m-9-1 4 3m19-5 4 4m-8-2 6 4m14-5 3 3m10-3 3 3m1-16 6 6m-8-3 9 9M20 56h117m-94 3h66m-51 3h40M31 52h7m80 0h5"/>
      </g>
      <g id="mtcomp-margaret" stroke="currentColor" stroke-linejoin="round">
        <use href="#mtcomp-yard"/>
        <path fill="currentColor" d="M128 108q-3-9 4-10 9 0 6 9l-2 3 4 3 15 4 15-5 2 3-17 7-17-4-1 10q10 14 13 31-16 5-35 0 6-22 14-31l-1-10-16 4-16-7 2-3 14 5 14-4 4-3z"/>
        <path stroke="var(--leaf)" fill="none" stroke-width=".85" d="M128 114l6 11 5-11m-11 14h10m-6 4-9 26m12-26 6 26m-8-18-1 18m-4-54h10"/>
        <path fill="currentColor" d="M56 170v-14l9-6q-5-12 4-12 9 1 4 12l9 6v14m7-1v-10l7-6q-4-10 3-10t3 10l7 5v11m49-1v-12l9-6q-4-11 4-11t4 11l9 6v13m5 0v-16l10-6q-4-13 5-13t5 13l10 6v16"/>
      </g>
      <g id="mtcomp-thornton" stroke="currentColor" stroke-linejoin="round">
        <use href="#mtcomp-yard"/>
        <path d="M90 171h104m-98-5h91m-85-5h78m-70-6h63m-53-5h44" fill="none"/>
        <path d="M135 97q-4-12 5-13 10 1 5 13l-2 2 12 6 2 23-5 1-3-16 4 26-7 1 1 12h-6l-2-21-2 21h-7l2-12-6-1 4-26-3 16-5-1 3-23 12-6z" fill="currentColor"/>
        <path stroke="var(--leaf)" fill="none" stroke-width="1" d="M134 101l6 11 6-11m-14 3 8 12 8-12m-8 13v13m-5-40h10"/>
      </g>
      <g id="mtcomp-letter" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">
        <path d="M6 84h144m-116 5h81m-98-9V21h119v59zm0-59 59 40 60-40M18 79l43-30m75 30-43-30m-73 25 38-26m75 26L96 48M19 27l51 35m62-35L83 62"/>
        <circle cx="76" cy="59" r="11" fill="var(--leaf)"/><circle cx="76" cy="59" r="8" fill="url(#mtcomp-hatch)"/>
      </g>
      <g id="mtcomp-bottle" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round">
        <path d="M18 87h124M33 92h79M58 82V42q0-8 12-13V17h-3v-5h22v5h-3v12q12 5 12 13v40q-15 4-40 0zM67 17h22M70 12V5h16v7M59 46h39M59 72h39"/>
        <path d="M59 72v9q19 4 38 0v-9zM71 6h14v5H71zM59 46h38V36q-21 5-38 0z" fill="url(#mtcomp-hatch)"/>
        <path d="M61 43q0-6 10-11m-5 21h23m-20 4h18m-21 5h23m-19 4h16M46 83q-1-19-18-29 1 14 18 19M35 83q-2-10-16-9 8 9 16 9M107 83q3-20 22-27-2 14-20 17m8 10q3-10 18-9-8 9-18 9"/>
      </g>
    </defs>
  </svg>
`;
  const parchment = `    <div class="scroll">
      <div class="roll upper" aria-hidden="true"></div>
      <article class="paper" lang="en" aria-labelledby="mtcomp-who mtcomp-report">
        <svg class="fibres" aria-hidden="true" width="100%" height="100%">
          <rect width="100%" height="100%" filter="url(#mtcomp-paper)"/>
          <rect class="stains" width="100%" height="100%" filter="url(#mtcomp-wash)"/>
        </svg>
        <svg class="corner left upper-corner" viewBox="0 0 43 43" aria-hidden="true"><use href="#mtcomp-fleur"/></svg>
        <svg class="corner right upper-corner" viewBox="0 0 43 43" aria-hidden="true"><use href="#mtcomp-fleur"/></svg>
        <svg class="corner left lower-corner" viewBox="0 0 43 43" aria-hidden="true"><use href="#mtcomp-fleur"/></svg>
        <svg class="corner right lower-corner" viewBox="0 0 43 43" aria-hidden="true"><use href="#mtcomp-fleur"/></svg>
        <header class="mast">
          <span lang="en">When the Gates Break</span>
          <svg viewBox="0 0 156 100" aria-hidden="true"><use href="#mtcomp-gate"/></svg>
          <span id="mtcomp-report">Overall Assessment</span>
        </header>
`;

  const art = {
    boucher: ["mill", "A father and his child outside the mills", "bread"],
    margaret: ["margaret", "Margaret between the crowd and the mill gates", "bottle"],
    thornton: ["thornton", "Thornton standing alone on the mill steps", "letter"]
  };
  const percent = level => level * 25 + "%";

  function radar(axes, escape) {
    const point = (i, level) => {
      const angle = i * Math.PI * 2 / 5;
      return [(143 + Math.sin(angle)*level*15.5).toFixed(1), (108 - Math.cos(angle)*level*15.5).toFixed(1)];
    };
    const labels = [[143,15],[242,73],[199,179],[87,179],[44,73]];
    const dots = axes.map(([,level],i) => point(i,level));
    const desc = axes.map(([label,level]) => escape(label) + " " + percent(level)).join(", ");
    return `<svg class="chart" viewBox="0 0 286 208" role="img" aria-label="${desc}">
      <g class="web">
        ${[4,3,2,1].map(n => `<polygon points="${axes.map((_,i) => point(i,n)).join(" ")}"/>`).join("")}
        ${axes.map((_,i) => `<path d="M143 108L${point(i,4)}"/>`).join("")}
      </g>
      <polygon class="radar-fill" points="${dots.join(" ")}"/>
      <g class="point">${dots.map(([x,y]) => `<circle r="3.5" cx="${x}" cy="${y}"/>`).join("")}</g>
      <g text-anchor="middle">${axes.map(([label,level],i) => {
        const [x,y] = labels[i];
        const fit = (i===1 || i===4) && label.length > 10 ? ' textLength="82" lengthAdjust="spacingAndGlyphs"' : "";
        return `<text x="${x}" y="${y}"${fit}>${escape(label)}</text><text x="${x}" y="${y+18}" class="value">${percent(level)}</text>`;
      }).join("")}</g>
    </svg>`;
  }

  function comparison(note, illustration, second, escape) {
    const image = `<svg class="etch" viewBox="0 0 156 ${illustration === "bread" ? 70 : 100}" aria-hidden="true">
      <use href="#mtcomp-${illustration}"/></svg>`;
    return `<div class="note">
      ${second ? "" : image}
      <div>
        <div class="voice"><strong>In North and South</strong><span>${escape(note.speaker)} · Ch. ${escape(note.chapter)}</span></div>
        <blockquote cite="https://www.gutenberg.org/files/4276/4276-h/4276-h.htm">“${escape(note.quote)}”</blockquote>
        ${note.context ? `<p class="context">${escape(note.context)}</p>` : ""}
        <span class="choice-label">Your choice</span>
        <p class="reply">${escape(note.choice)}</p>
      </div>
      ${second ? image : ""}
    </div>`;
  }

  function render(profile, {name, role, escape, reviewItems, bedside, replay, resume, ending, reading}) {
    const {title, intro, axes, priorities, conflict, notes, question} = profile;
    const [plate, caption, object] = art[role];
    const tied = priorities[0][1] === priorities[1][1];
    return `<div id="milton-reading">
      ${engravings}
      <div class="stage">
        <nav class="report-nav" aria-label="Reading controls">
          <a href="#perspectives">← Characters</a>
          <button type="button" data-site-sound>Sound off</button>
          <a href="#history" class="report-history">My history</a>
        </nav>
        ${reading?.total > 1 ? `<nav class="report-series" aria-label="Other readings as ${escape(name)}">
          ${reading.previous ? `<a rel="prev" href="#review/${escape(reading.previous)}">← Previous</a>` : ""}
          <span>Reading ${reading.number} of ${reading.total}</span>
          ${reading.next ? `<a rel="next" href="#review/${escape(reading.next)}">Next →</a>` : ""}
        </nav>` : ""}
        ${parchment}
          <section class="opening">
            <svg class="plate" viewBox="0 7 280 179" role="img" aria-label="${caption}"><use href="#mtcomp-${plate}"/></svg>
            <div>
              <p class="kicker" id="mtcomp-who">${escape(name)}</p>
              <h1 class="heading" tabindex="-1">${escape(title)}</h1>
              <p>${escape(intro)}</p>
            </div>
          </section>
          <section class="scales" aria-label="Choices under pressure">
            <div class="profile">
              <h2>Under pressure</h2>
              ${radar(axes,escape)}
              <button class="evidence" type="button" aria-expanded="false" aria-controls="mtcomp-basis">+ Why these levels?</button>
            </div>
            <div class="basis" id="mtcomp-basis" hidden>
              <p>Each level shows how strongly a priority shaped this reading. The percentages are separate, so they can add up to more than 100%.</p>
              <p>25% gave way · 50% mixed · 75% accepted a cost · 100% held firm under renewed pressure</p>
              <dl>${axes.map(([label,level,reason]) => `<dt>${escape(label)} ${percent(level)}</dt><dd>${escape(reason)}</dd>`).join("")}</dl>
            </div>
            <div class="weights">
              <h2>${tied ? "What mattered equally?" : "What came first?"}</h2>
              <ol>${priorities.map(([label,level],i) => `<li>
                <div class="line"><span class="order" aria-hidden="true">${tied ? "=" : "0" + (i+1)}</span><span>${escape(label)}</span><b>${percent(level)}</b></div>
                <span class="bar" aria-hidden="true"><i style="width:${percent(level)}"></i></span>
              </li>`).join("")}</ol>
              <p class="conflict">${escape(conflict)}</p>
            </div>
          </section>
          <section class="novel" aria-labelledby="mtcomp-novel">
            <h2 class="book-title" id="mtcomp-novel"><span>The novel and your choices</span></h2>
            ${comparison(notes[0],object,false,escape)}
            ${comparison(notes[1],"gate",true,escape)}
          </section>
          <footer class="coda">
            <div class="ornament" aria-hidden="true">✧</div>
            <p class="question">${escape(question)}</p>
            <p class="last">You can disagree with ${role === "margaret" ? "her" : "his"} choice and still see yourself making it.</p>
          </footer>
          <details class="rec-decisions">
            <summary>Review each choice</summary>
            ${bedside ? `<p>At your mother’s bedside · ${escape(bedside)}</p>` : ""}
            <ol>${reviewItems}</ol>
          </details>
        </article>
        <div class="roll lower" aria-hidden="true"></div>
      </div>
      <nav class="report-nav bottom" aria-label="More readings">
        ${ending ? `<a href="${escape(ending)}">Replay ending</a>` : ""}
        <a href="${escape(replay)}">${resume ? "Continue" : "Play again"} as ${escape(name)}</a>
        <a href="#perspectives">Choose another character →</a>
      </nav>
    </div></div>`;
  }

  window.GATES_READING = {profile, render};
})();

;
/* app.js */
(() => {
  "use strict";

  const copy = window.GATES_CONTENT;
  const external = '<span aria-hidden="true">↗</span>';
  const roles = window.GATES_ROLES;
  const state = window.GATES_STATE;
  const explore = window.GATES_EXPLORE;
  const roleOrder = ["thornton", "boucher", "margaret"];
  const main = document.querySelector("main");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium" });
  const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const paragraphs = (lines) => lines.map((line) => `<p>${escape(line)}</p>`).join("");
  const arrow = '<span class="arrow" aria-hidden="true">→</span>';
  const back = '<span class="arrow" aria-hidden="true">←</span>';
  let page;
  let character;
  let closeInspection;
  const novel = window.GATES_NOVEL;

  function button(label, href, style = "primary", icon = arrow) {
    return `<a class="button ${style}" href="${escape(href)}">${escape(label)} ${icon}</a>`;
  }

  function storyLink(role) {
    const draft = state.getDraft(role);
    return draft && draft.selected !== null ? `#feedback/${role}` : `#story/${role}`;
  }

  function sceneImageKey(key, fallback) {
    const requested = Object.hasOwn(copy.images, key) ? key : fallback;
    return Object.hasOwn(copy.images, requested) ? requested : "street";
  }

  function atmosphere(art) {
    const scene = copy.cinema.effects[art];
    if (!scene) return "";
    return `
      <div class="film-atmosphere" aria-hidden="true" style="--scene-image:url('assets/${art}.webp');--scene-ratio:${scene.ratio ?? 1.77778}">
        ${scene.moves.map((move) => move === "pedestrian"
          ? '<span class="film-effect film-effect--pedestrian"><img src="assets/street-extra.webp" alt=""></span>'
          : `<span class="film-effect film-effect--${move}"></span>`).join("")}
      </div>
    `;
  }

  function film({image, fallback, motion = "settle", phase = "passage", kind = "", nav = "", content}) {
    const art = sceneImageKey(image, fallback);
    return `
      <section class="film ${kind}" data-art="${art}" data-motion="${escape(motion)}" data-phase="${phase}"
        aria-labelledby="film-title">
        <figure class="film-frame">
          <div class="film-picture-space">
            <img class="film-photo" src="assets/${art}.webp" alt="${escape(copy.images[art])}" fetchpriority="high">
            ${atmosphere(art)}
          </div>
          <span class="film-edge" aria-hidden="true" style="--scene-image: url('assets/${art}.webp')"></span>
        </figure>
        ${nav ? `<nav class="film-nav" aria-label="Scene navigation">${nav}</nav>` : ""}
        <div class="film-layer">
          <article class="film-card">
            
            
            <div class="film-copy">${content}</div>
          </article>
        </div>
        <div class="film-transition" aria-hidden="true"></div>
      </section>
    `;
  }

  function homepage() {
    const home = copy.home;
    return `
      ${film({
        image: "street",
        kind: "film-home",
        motion: "right",
        content: `
            <p class="film-location">${escape(home.setting)}</p>
            <h1 id="film-title" tabindex="-1">${escape(home.heading[0])}<br><em>${escape(home.heading[1])}</em></h1>
            <p class="film-text">${escape(home.lead)}</p>
            <div class="actions">
              ${button(home.begin, "#prologue")}
              <a class="text-action" href="#guide">${escape(home.guide)} ${arrow}</a>
            </div><button type="button" class="lo-open">Look around</button>`
      })}
      <section class="overview layout" id="overview">
        <h2 tabindex="-1">${escape(home.overviewTitle)}</h2>
        <div class="body-copy">${paragraphs(home.overview)}</div>
      </section>
    `;
  }

  function prologue(key) {
    const stages = copy.prologue.stages;
    const index = Math.min(stages.length - 1, Math.max(0, (Number.parseInt(key, 10) || 1) - 1));
    const stage = stages[index];
    const final = index === stages.length - 1;
    return film({
      image: stage.image,
      motion: stage.motion,
      nav: `<div><a href="#home">${back} <span>Home</span></a></div><a href="#people">${escape(copy.ui.skip)} ${arrow}</a>`,
      content: `
        <p class="film-location">Prologue · ${index + 1} / ${stages.length}</p>
        <h1 id="film-title" tabindex="-1">${escape(index === 0 ? copy.prologue.heading : stage.name)}</h1>
        <div class="film-text">${paragraphs(stage.text)}</div>
        ${stage.closing ? `<div class="film-text">${paragraphs(stage.closing)}</div>` : ""}
        <div class="actions">
          <a class="button primary" data-prologue-cut="${escape(stage.cut)}" href="${final ? "#people" : `#prologue/${index + 2}`}">
            ${escape(final ? "Meet the people of Milton" : copy.ui.continue)} ${arrow}
          </a>
        </div>
      `
    });
  }

  function roleCard(key) {
    const role = roles[key];
    return `
      <a class="role-card" data-warm="${key}" href="${storyLink(key)}">
        <div class="card-image portrait portrait-${key}" aria-hidden="true"></div>
        <div class="card-text">
          <p class="eyebrow">${escape(role.role)}</p>
          <h2>${escape(role.name)}</h2>
          <p class="card-summary">${escape(role.card)}</p>
          <span class="card-arrow" aria-hidden="true">→</span>
        </div>
      </a>
    `;
  }

  function selection() {
    return `
      <section class="layout selection">
        <div class="selection-head">
          <h1 tabindex="-1">${escape(copy.selection.heading)}</h1>
          <p>${escape(copy.selection.description)}</p>
          <div class="selection-guide">${button("The People of Milton", "#people", "secondary")}${button(copy.ui.guide, "#guide", "secondary")}</div>
        </div>
        <div class="role-grid">${roleOrder.map(roleCard).join("")}</div>
      </section>
    `;
  }

  function guide() {
    const info = copy.guide;
    return `
      <article class="layout guide">
        <h1 tabindex="-1">${escape(info.heading)}</h1>
        <p class="body-copy">${escape(info.intro)}</p>
        <div class="guide-grid">${info.cards.map((card) => `
          <section class="guide-card">
            <h2>${escape(card.title)}</h2>
            <p>${escape(card.text)}</p>
          </section>`).join("")}
        </div>
        <section class="guide-how">
          <h2>${escape(info.howTitle)}</h2>
          <p class="body-copy">${escape(info.how)}</p>
          <div class="actions">${button("The People of Milton", "#people")}</div>
        </section>
        <details class="source-details">
          <summary>${escape(info.sourceTitle)}</summary>
          <ul class="source-list">
            ${info.sources.map((source) => `<li><a href="${escape(source.href)}" target="_blank" rel="noopener">${escape(source.label)} ${external}</a></li>`).join("")}
          </ul>
        </details>
      </article>
    `;
  }

  function reviewChoice(role, item, index) {
    const current = role.scenes?.[item.scene]?.options?.[item.index];
    const sameChoice = current?.label === item.label && current.theme === item.theme;
    const insight = sameChoice && !/^[BMJ]D/.test(item.scene) ? current.insight : item.insight;
    return `
      <li class="rec-choice-item">
        <details>
          <summary>
            <span class="rec-decision-number">Decision ${index + 1}</span>
            <span class="rec-choice-label">${escape(item.label)}</span>
          </summary>
          <p class="rec-choice-assessment">${escape(insight || item.insight || item.result)}</p>
          ${item.followup?`<p class="rec-choice-assessment">When the strike resumed, you chose “${escape(item.followup)}”.</p>`:""}
          ${role===window.GATES_ROLES.boucher && role.scenes[item.scene]?`<button type="button" class="rec-look" data-inspect-scene="${escape(item.scene)}">Look around</button>`:""}
        </details>
      </li>
    `;
  }

  const sides = {workers:"The workers", owner:"Thornton", unsure:"I’m not sure"};

  // The two judgments belong to Margaret’s reading, whichever story ends last.
  // Never substitute a replay for one of the readings pinned in a saved letter.
  function manuscriptFor(run) {
    if(!state.eligible(run))return {};
    const saved=state.records().find(m=>m.id===run.id || m.peers?.[run.role]===run.id);
    const anchor=run.role==="margaret" ? run : saved ||
      state.runs().find(r=>r.role==="margaret" && state.eligible(r) && !r.second);
    if(!anchor)return {};
    const runs=state.pairedStories(anchor);
    if(runs[run.role]?.id!==run.id)return {};
    const latest=Math.max(...Object.values(runs).map(r=>r?.completedAt||0));
    const final=run.completedAt===latest || !anchor.second;
    const model=final && runs.boucher && runs.thornton ? window.GATES_ASSESSMENT.build(runs) : null;
    return {anchor,runs,model:model?.ready ? model : null,saved};
  }

  function readingNav(run,{anchor,model,saved}) {
    if(model?.complete)return "";
    if(saved)return `<a href="#record/${saved.id}/read">Open your record</a>`;
    if(anchor && (!anchor.first || model)) {
      const first=!anchor.first;
      const question=first ? "Who do you support after reading Margaret’s story?" :
        "Who do you support now that you’ve read all three stories?";
      return `<fieldset class="rec-ballot" id="first-view" data-reading="${anchor.id}">
        <legend>${question}</legend>
        ${Object.entries(sides).map(([key,name])=>`<button type="button" data-judge="${key}">${name}</button>`).join("")}
      </fieldset>`;
    }
    const done=new Set(state.runs().filter(state.eligible).map(r=>r.role));
    const remaining=roleOrder.filter(role=>role!==run.role && !done.has(role));
    if(!remaining.length)return '<a href="#perspectives">Choose another character</a>';
    return remaining.map(role=>`<a href="${storyLink(role)}">Read as ${roles[role].name}</a>`).join("");
  }

  // Saved runs are newest first. Keep display numbers local to each character
  // and out of the assessment so a replay can't change the original portrait.
  function readingIndex(runs) {
    const byRole = new Map();
    for (const run of runs) {
      if (!byRole.has(run.role)) byRole.set(run.role, []);
      byRole.get(run.role).push(run.id);
    }
    const index = new Map();
    for (const ids of byRole.values()) {
      ids.reverse().forEach((id,i) => index.set(id, {
        number: i + 1, total: ids.length, previous: ids[i-1], next: ids[i+1]
      }));
    }
    return index;
  }

  function review(run) {
    // A report belongs to exactly one run, even when a third story is completed.
    const profile = window.GATES_READING.profile(run);
    if (profile) {
      const role = roles[run.role];
      const bedside = run.role === "margaret" && role.prelude?.options[run.preludeChoice];
      const reviewItems = run.trail.map((item,index) => reviewChoice(role,item,index)).join("");
      const body = window.GATES_READING.render(profile, {
        name: role.name, role: run.role, escape, reviewItems,
        reading: readingIndex(state.runs()).get(run.id),
        bedside: bedside?.label, replay: storyLink(run.role), resume: !!state.getDraft(run.role),
        ending: run.ending && "#ending/" + run.id
      });
      return {personal:true, title:"Overall Assessment · " + role.name, body};
    }
    // Preserve the old reader for editions with different scenes and decisions.
    const manuscript=manuscriptFor(run);
    const {anchor,model}=manuscript;
    const result=state.assessment(run), role=roles[run.role];
    const bedside=run.role==="margaret" && Number.isInteger(run.preludeChoice) && role.prelude?.options[run.preludeChoice];
    const count=decisionCount(run.trail.length+Number(!!bedside)+Number(!!run.q1_replay_choice));
    const title=model?"Overall Assessment":role.name;
    const ending=run.closure || run.ending?.text || (state.edition(run)==="v3" ?
      role.endingText || role.coda.map(l=>l.text).join(" ") : run.handoff?.result || run.trail.at(-1)?.result || copy.endings[run.role]);
    const life=state.edition(run)==="letters" ?
      (model || window.GATES_ASSESSMENT.build({thornton:run})).lives.find(l=>l.role==="thornton") : null;
    const chapters=window.GATES_CHAPTERS;
    const names={margaret:"Margaret",thornton:"Thornton",boucher:"Boucher"};
    const witnesses=model?.lives.map(life=>
      `As ${names[life.role]}, you ${chapters.representative(life).deed}.`).join(" ");
    const note=model ? `
      <h2>${escape(model.portrait.name)}</h2>
      <p>${escape(chapters.motto(model))}</p>
      <p>${escape(witnesses)}</p>
      <p>${escape(chapters.feature(model)?.summary || model.portrait.summary)}</p>
      ${anchor.first?`<p class="rec-vote">Your first judgment · ${sides[anchor.first]}${anchor.second?" &nbsp; / &nbsp; Your final judgment · "+sides[anchor.second]:""}</p>`:""}
      <div class="rec-filigree" aria-hidden="true">❧</div>
      <h2 class="rec-life">Your reading as ${escape(role.name)} · ${count}</h2>` : "";
    const summary=life ? `<p>${escape(life.text)}</p><p>“${escape(result.focus)}”</p><p>${escape(result.detail)}</p>` :
      `<p class="rec-focus">${escape(result.focus)}</p><p>${escape(result.detail)}</p>`;
    const body=`<article class="rec-reading">
      <header><p>${model?"Three lives in Milton":"Your reading · "+count}</p>
        <h1>${escape(title)}</h1></header>
      <div class="rec-prose">
        <p class="rec-salute">Dear Traveller,</p>
        ${note}${summary}
        ${[[copy.ui.assessmentEvidence,result.evidence],[copy.ui.assessmentTradeoff,result.tradeoff],
            [copy.ui.assessmentReplay,result.reflection]].map(([label,text])=>
          `<section><h3>${escape(label)}</h3><p>${escape(text)}</p></section>`).join("")}
        <details class="rec-decisions">
          <summary>${escape(copy.ui.choices)}</summary>
          ${bedside?`<p>At your mother’s bedside · ${escape(bedside.label)}</p>`:""}
          <ol>${run.trail.map((item,index)=>reviewChoice(role,item,index)).join("")}</ol>
        </details>
        <section><h3>${escape(run.closure?"On the steps":run.ending?.title || copy.ui.ending)}</h3>
          <p>${escape(ending)}</p></section>
        ${!model && run.first?`<p class="rec-vote">Your first judgment · ${sides[run.first]}</p>`:""}
      </div>
      <nav class="rec-links" aria-label="More readings">
        ${run.ending?`<a href="#ending/${run.id}">Replay ending</a>`:""}
        <a href="#perspectives">${escape(copy.ui.another)}</a>
        <a href="${storyLink(run.role)}">${state.getDraft(run.role)?"Continue as "+escape(role.name):escape(copy.ui.replay)}</a>
      </nav>
    </article>`;
    return {body,title,model,runs:manuscript.runs,nav:readingNav(run,manuscript)};
  }

  function decisionCount(count) {
    return `${count} ${count === 1 ? "decision" : "decisions"}`;
  }

  const historyDate = new Intl.DateTimeFormat("en-GB", {dateStyle:"medium", timeStyle:"short"});

  function historyRow(item, isDraft, reading) {
    const role = roles[item.role];
    const original = state.edition(item) !== state.currentEdition(item.role);
    const play = isDraft ? "Continue" : "View results";
    const date = historyDate.format(new Date(isDraft ? item.updatedAt : item.completedAt));
    const title = !isDraft && window.GATES_READING.profile(item)?.title;
    const url = isDraft
      ? (original ? "#story/"+item.role+"/"+state.edition(item) : storyLink(item.role))
      : `#review/${item.id}`;
    const label = `${play} for ${role.name}${reading ? ", reading " + reading.number : ""}`;
    const count = item.trail.length + Number(Number.isInteger(item.preludeChoice)) + Number(!!item.q1_replay_choice) + (isDraft && item.selected !== null ? 1 : 0);
    return `
      <li class="history-row${reading ? " history-reading" : ""}">
        <div class="history-row-content">
          <div class="history-portrait portrait portrait-${item.role}" aria-hidden="true"></div>
          <div>
            <p class="history-name">${escape(role.name)}${original ? " · Earlier version" : ""}
              ${reading ? `<span class="reading-number">Reading ${reading.number}</span>` : ""}
            </p>
            ${title ? `<p class="reading-title">${escape(title)}</p>` : ""}
            <p>${decisionCount(count)} · ${escape(date)}</p>
          </div>
        </div>
        <div class="history-actions">
          <a class="button secondary" href="${escape(url)}" aria-label="${escape(label)}">${play} ${arrow}</a>
        </div>
      </li>
    `;
  }

  function historySection(title, items, isDraft) {
    const index = isDraft ? null : readingIndex(items);
    return items.length ? `<section class="history-section">
      <h2>${escape(title)}</h2>
      <ul class="history-list">${items.map((item) => historyRow(item, isDraft, index?.get(item.id))).join("")}</ul>
    </section>` : "";
  }

  function historyPage() {
    const drafts = state.drafts();
    const runs = state.runs();
    const records = state.records();
    const older = roleOrder.filter((key) => state.wasRead(key) && !runs.some((run) => run.role === key));
    const exploration = explore?.historyLinks() ?? "";
    return `
      <section class="layout history">
        <header class="history-head">
          <div>
            <h1 tabindex="-1">${escape(copy.ui.history)}</h1>
            <p>${state.canSave() ? "This browser saves a separate report each time you finish a story." : "This browser can keep progress while this page stays open."}</p>
          </div>
          ${button(copy.ui.choosePerspective, "#perspectives", "secondary")}
        </header>
        ${historySection("In progress", drafts, true)}
        ${historySection("Your assessments", runs, false)}
        ${records.length?`<section class="history-section"><h2>Earlier combined records</h2>
          <ul class="history-list">${records.map(m=>`<li class="history-row">
          <div><p class="history-name">A Record of Your Choices</p><p>${escape(dateFormat.format(new Date(m.secondAt||m.completedAt)))} · ${escape(sides[m.first])} → ${escape(sides[m.second])}</p></div>
          <div class="history-actions">${button("Open record","#record/"+m.id+"/read","secondary")}</div></li>`).join("")}</ul></section>`:""}
        ${exploration}
        ${older.length ? `<section class="history-section">
          <h2>Earlier finished stories</h2>
          <p>${older.map((key) => escape(roles[key].name)).join(", ")}.</p>
        </section>` : ""}
        ${!drafts.length && !runs.length && !older.length && !exploration ? `<div class="history-empty"><p>Your choices will appear here once you start a story.</p></div>` : ""}
      </section>
    `;
  }



  // Wait for the current illustration before borrowing bandwidth for the next cut.
  // On a slow connection leave optional downloads to the reader's next action.
  function warmNext(view,key) {
    const network=window.navigator?.connection;
    if(network?.saveData || ["slow-2g","2g"].includes(network?.effectiveType))return;
    const img=main.querySelector(".film-photo, .mp-picture img");
    if(!img)return;
    const warm=src=>window.GATES_OBJECTS.picture(src,"low");
    function loaded() {
      if(!img.isConnected || !img.naturalWidth)return;
      if(view==="people"){
        if(!key) for(const role of roleOrder)warm("assets/"+role+".webp");
        return;
      }
      const next=view==="prologue" ? Math.max(1,parseInt(key,10)||1) : 0;
      const image=copy.prologue.stages[next]?.image;
      if(image)warm("assets/"+image+".webp");
      else {
        warm(window.GATES_MAP.sheet);
        warm("assets/manuscript/parchment.webp");
      }
    }
    if(img.complete)loaded();
    else img.addEventListener("load",loaded,{once:true});
  }
  let closeScene;
  state.records();
  function renderRoute(focus, resumePaper=false) {
    document.body.removeAttribute("data-record-cut");
    closeScene?.();
    closeScene=null;
    closeInspection?.();
    closeInspection=null;
    novel.destroy();
    explore?.destroy();
    const [request, key, destination] = location.hash.slice(1).split("/");
    const pages = { home: homepage, overview: homepage, prologue, perspectives: selection, guide, history: historyPage };
    page = request === "notes" ? "guide" : request;
    character = roleOrder.includes(key) ? key : null;
    let reading, record, letters, sheet;
    let html;

    const openingExplorer = page === "explore" && character === "margaret" && explore?.available;
    if (openingExplorer) {
      html = destination === "ending" ? explore.ending() : explore.render();
    } else if (page === "story" && character) {
      reading = state.getDraft(character, destination) || state.start(character);
      letters = state.edition(reading)==="letters";
      html = letters ? '<div class="letter-stage"></div>' : novel.shell(reading);
    } else if (page === "feedback" && character) {
      const draft = state.getDraft(character);
      if (!draft || draft.selected === null) {
        const lastRun = !draft && state.runs().find((run) => run.role === character);
        location.replace(lastRun ? `#review/${lastRun.id}` : `#story/${character}`);
        return;
      }
      reading = draft;
      html = novel.shell(reading);
    } else if(page==="people"){
      html="";
    } else if(page==="record"){
      const anchor=state.records().find(r=>r.id===key);
      if(!anchor){location.replace("#history");return}
      record=state.pairedStories(anchor);
      html="";
    } else if (page === "review" || page === "ending") {
      const run = state.getRun(key);
      if (!run) {
        location.replace("#history");
        return;
      }
      if (page === "ending") reading = run;
      if(!reading)sheet=review(run);
      html = reading ? novel.shell(reading) : sheet.personal ? sheet.body : "";
    } else {
      if (!Object.hasOwn(pages, page)) page = "home";
      html = pages[page](key);
    }
    main.innerHTML = html;
    main.dataset.page = page;
    document.body.toggleAttribute("data-cinema", ["prologue", "story", "feedback", "ending", "explore", "people"].includes(page));
    document.body.toggleAttribute("data-film-home", ["home", "overview"].includes(page));
    if(page==="people"){
      const source=location.hash.slice("#people/".length);
      const story=source==="explore/margaret" || /^(?:story|feedback)\/(?:margaret|thornton|boucher)(?:\/(?:v3|original|deluxe|study|letters))?$/.test(source)
        || /^ending\/[a-zA-Z0-9-]+$/.test(source);
      const from=story?"#"+source:null;
      closeScene=window.GATES_MAP.mount(main,{back:from||"#prologue/"+copy.prologue.stages.length,
        continueTo:from||"#perspectives",skipIntro:!!from||reducedMotion.matches});
    } else if(letters){
      closeScene=window.GATES_THORNTON2.mount(main.firstElementChild,reading,{
        onSave:patch=>state.saveLetter(reading.id,patch),
        onFinish:patch=>{
          const run=state.saveLetter(reading.id,patch,true);
          if(run?.completedAt)location.hash="review/"+run.id;
        }
      });
    } else if(sheet && !sheet.personal) {
      closeScene=window.GATES_RECORD.mount(main,sheet.runs,resumePaper,sheet);
    } else if(record) {
      closeScene=window.GATES_RECORD.mount(main,record,destination==="read");
    } else if (reading) novel.mount(main, reading, () => renderRoute(true));
    if(["home","overview","prologue","people"].includes(page))warmNext(page,key);
    if(page==="perspectives"){
      // A reader can start from the cards, by keyboard, or by touch.
      for(const card of main.querySelectorAll(".role-card[data-warm]")){
        const warm=()=>{
          if(card.dataset.warm==="thornton")window.GATES_OBJECTS.picture("assets/novel/night-v6.webp","low");
          else novel.preload(card.dataset.warm);
        };
        for(const event of ["pointerenter","focus","pointerdown"])card.addEventListener(event,warm,{once:true});
        if(!navigator.connection?.saveData)warm();
      }
    }
    const home=main.querySelector(".film-home");
    if(home) {
      const header=document.querySelector(".site-header");
      home.append(home.querySelector(".lo-open"));
      const size=new ResizeObserver(()=>home.style.setProperty("--header-h",header.offsetHeight+"px"));
      size.observe(header);
      const exit=window.GATES_OBJECTS.home(home);
      closeInspection=()=>{exit();size.disconnect()};
    }
    if (openingExplorer && destination !== "ending") explore.mount(main);

    window.GATES_EXPLORE_AUDIO?.route?.(page,key,reading);
    const navPage = ({ story: "perspectives", explore: "perspectives", feedback: "perspectives", record:"history", review: "history", overview: "home" })[page] ?? page;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === navPage) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const heading = main.querySelector(page === "overview" ? "#overview h2" : "h1");
    document.title = navPage === "home" ? copy.title : `${letters?"John Thornton":sheet?.title || (record?"Overall Assessment":heading?.textContent||copy.title)} | ${copy.title}`;
    if (page === "overview") {
      main.querySelector("#overview").scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (focus && !record && (!sheet || sheet.personal)) heading?.focus({ preventScroll: true });
  }



  const cutTimes = { dissolve: 305, focus: 270, track: 350, page: 380, threads: 350, gates: 385, dots: 475 };

  function turnScreen(stage, effect, after, trigger) {
    if (stage.classList.contains("is-turning")) return;
    if (reducedMotion.matches) {
      after();
      return;
    }
    const bounds = trigger?.getBoundingClientRect();
    if (bounds) {
      stage.style.setProperty("--ripple-x", `${100 * (bounds.left + bounds.width / 2) / window.innerWidth}%`);
      stage.style.setProperty("--ripple-y", `${100 * (bounds.top + bounds.height / 2) / window.innerHeight}%`);
    }
    const duration = cutTimes[effect];
    stage.style.setProperty("--cut-time", `${duration}ms`);
    stage.dataset.cut = effect;
    stage.classList.add("is-turning");
    if (trigger?.hasAttribute("data-option")) trigger.classList.add("is-chosen");
    stage.querySelectorAll("[data-option], [data-film-next]").forEach((button) => { button.disabled = true; });
    window.setTimeout(() => {
      if (main.contains(stage)) after();
    }, duration);
  }

  main.addEventListener("click", (event) => {
    const evidence=event.target.closest("#milton-reading .evidence");
    if (evidence) {
      const basis=main.querySelector("#mtcomp-basis");
      basis.hidden=!basis.hidden;
      evidence.setAttribute("aria-expanded", String(!basis.hidden));
      evidence.textContent=basis.hidden ? "+ Why these levels?" : "− Hide explanation";
      return;
    }
    const inspect=event.target.closest("[data-inspect-scene]");
    if(inspect && page==="review" && !closeInspection){
      const views=window.GATES_OBJECTS.boucherViews(inspect.dataset.inspectScene);
      closeInspection=window.GATES_OBJECTS.open(main,{views,onClose:()=>{closeInspection=null}});
      main.querySelector(".lo-back").textContent="Back to results";
      return;
    }
    const atlas=event.target.closest(".story-map-link");
    if(atlas && ["story","ending","feedback","explore"].includes(page))atlas.hash="#people/"+location.hash.slice(1);
    const choice=event.target.closest("[data-judge]");
    if(choice && page==="review") {
      const id=choice.closest("[data-reading]").dataset.reading;
      state.judge(id,choice.dataset.judge);
      // Keep the letter open. A second answer unlocks all six chapters in place.
      renderRoute(false,true);
      main.querySelector("[data-judge],.rec-controls:not([hidden]) [data-page],.rec-forward a")?.focus({preventScroll:true});
      return;
    }
    const stage = event.target.closest(".film");
    const prologueLink = event.target.closest("[data-prologue-cut]");
    if (prologueLink && event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
      event.preventDefault();
      turnScreen(stage, prologueLink.dataset.prologueCut, () => {
        location.hash = prologueLink.hash;
      }, prologueLink);
      return;
    }
  });

  document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    main.focus();
  });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("hashchange", async () => {
    const target=location.hash;
    if(target.startsWith("#review/") && ["ending","story","feedback"].includes(page)){
      await window.GATES_RECORD.farewell(main);
      if(location.hash!==target)return;
    }
    renderRoute(true);
  });
  renderRoute(false);
})();
