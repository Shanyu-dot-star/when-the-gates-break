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
