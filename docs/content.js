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
    how: "Tap to finish a line, then tap again to continue. In Thornton’s story, turn with the arrows and touch the objects in the room. In Look around, use Show objects for a hint. Start with Margaret to give a first judgment. Finish all three stories and answer again to open your record. My history keeps it in this browser.",
    sourceTitle: "Read the book",
    sources: [
      { label: "The strike and Boucher’s family · Chapter 19", href: "https://pressbooks.library.torontomu.ca/northandsouth/chapter/19/" },
      { label: "What happens at the gates · Chapter 22", href: "https://pressbooks.library.torontomu.ca/northandsouth/chapter/22/" },
      { label: "North and South · Full book", href: "https://www.gutenberg.org/ebooks/4276" }
    ]
  }
};
