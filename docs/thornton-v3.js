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
