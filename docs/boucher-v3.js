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
