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
      n("The workers still struggle to feed their families. They protest and go on strike again.")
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
        n("You look at the faces below you. The young and old look equally angry."),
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
