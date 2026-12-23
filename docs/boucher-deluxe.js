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
            tell("alley", "boucher", "Boucher joins the other men outside the mill. They wait to hear if the owners will talk to them."),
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
      tell("street", "crowd", "The strikers fear they may never get their jobs back. One of Boucher’s old workmates calls out to him."),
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
        {...tell("master-steps", "none", arrival + " Thornton stands alone at the top of the steps. He looks straight at the workers and refuses to move."), exploreAfter:"master-steps"},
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
              tell("raised", "none", "The man hesitates. He holds the stone in his hand for a moment."),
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
