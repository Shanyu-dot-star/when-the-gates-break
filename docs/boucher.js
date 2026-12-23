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
