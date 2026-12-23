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
