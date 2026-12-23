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
