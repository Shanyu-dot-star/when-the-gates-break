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
