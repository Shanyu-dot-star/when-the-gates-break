/* The six manuscript leaves read the assessment in its original units. They
   do not score a choice, alter a run, or reconstruct a missing judgment. */
(() => {
  "use strict";
  const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
  const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join("");
  const roman=["","I","II","III","IV","V","VI"];
  const titles=["","Your Moral Portrait","What You Chose to Protect","How You Make Decisions",
    "Three Lives, One Conscience","The Contradiction Within You","A Question to Take with You"];
  const message="The freedom to choose is unequally distributed, and so is the burden of the consequences.";
  const paragraph=(text,kind="")=>text?`<p class="${kind}">${esc(text)}</p>`:"";
  const speakers={margaret:"Margaret",thornton:"Thornton",boucher:"Boucher"};
  const rhythm=(r)=>r.comparisons.length>0 &&
    r.comparisons.every(c=>c.kind==="Consistency"||c.kind==="Contextual Shift") &&
    r.comparisons.filter(c=>c.kind==="Consistency").length>r.comparisons.length/2;
  function title(n,r){
    return n===5&&rhythm(r)?"The Convictions You Carried":titles[n];
  }
  function feature(r){
    return rhythm(r)?r.comparisons.find(c=>c.kind==="Consistency"):r.comparisons[0];
  }

  // Keep the actions selected by portraitOf at the head of the letter.
  // The rest addresses the habit it suggests. Chapter III keeps the three
  // independent examples in the model's own words.
  const emblems={
    "The Listening Advocate":[
      "bell","A hearing means most to those least sure of it.",
      "I wonder if you remember how far a voice must carry from the yard to the counting house. You have an ear for the quieter party in a dispute. There is a kindness in that. But a man may go home hungry even after he has been heard with the greatest courtesy."
    ],
    "The Careful Mediator":[
      "hands","You seek understanding where others see division.",
      "You make room for an answer even in the few seconds before a crowd moves. A good deal of harm can be spared in those seconds. There is one difficulty I would leave with you. How long can the person with the least to eat afford to keep the conversation going?"
    ],
    "The Keeper of Promises":[
      "lamp","A promise gives the uncertain morning a little light.",
      "A person who takes you at your word can make some provision for tomorrow. That is a considerable gift in a town where so little is certain. Yet a promise made in one room may have to be kept in another, by someone who had no share in the making of it."
    ],
    "The Collective Advocate":[
      "rope","You know what many hands can hold together.",
      "One man asking for better terms can be turned away. A whole street may get an answer. You recognise the difference and give your neighbours something to count on. I hope you will spare a thought for the household at the end of the street that cannot last another day."
    ],
    "The Reluctant Custodian":[
      "lock","You feel the weight of the key in your hand.",
      "You know the fear of having other people’s safety in your keeping. Your first thought is to put some limit on what can happen to them. A bolt drawn in good faith may do that very well. It is harder, afterwards, to hear the person knocking on the other side."
    ],
    "The Keeper of Order":[
      "ledger","You bring a steady hand to a disputed account.",
      "There are moments when everyone in a room is waiting for somebody to give a plain answer. You can bear the responsibility of giving it. There is another responsibility that follows close behind. Who will tell you what your answer costs once the people most affected have left the room?"
    ],
    "The Cautious Observer":[
      "glass","You allow a moment for the danger to declare itself.",
      "In the time it takes to draw breath you may see a danger that escaped the first person to act. There is real care in that pause. The clock in the yard, however, keeps a different hour for a father who must find food before his children wake again."
    ],
    "The Willing Witness":[
      "lantern","You let others see where you stand.",
      "It is a comfort to look up in a frightening moment and see that somebody else is prepared to be seen there too. You can offer that comfort. When you step forward, take a moment to look behind you. Someone who trusts your judgment may be following very close."
    ],
    "The Practical Guardian":[
      "key","The need before you has a name and a face.",
      "An empty plate and a threatened injury both set a very short term for deliberation. You understand the relief of having somebody attend to the trouble at hand. It takes a second kind of care to come back the following morning and ask why the same trouble has returned."
    ],
    "The Independent Voice":[
      "quill","You can hear a single voice in a crowded street.",
      "You are willing to give one person’s circumstances a hearing even when the neighbourhood has made up its mind. Many a private grief would go unmentioned without such attention. I wonder what you might discover if you asked how many families along the same street were keeping that grief to themselves."
    ],
    "The Patient Reformer":[
      "tree","You look for what might take root tomorrow.",
      "It takes imagination to see next winter’s wage in a dispute that may be settled tonight. You give the future a place at the table. I should like to know who can afford to sit there with you, and who must leave early to look for the price of a loaf."
    ],
    "The Attentive Witness":[
      "eye","A little more light can alter a judgment.",
      "You are prepared to look again when a familiar question comes to you in an unfamiliar room. That habit can save a stranger from a great injustice. There is a quiet hazard in it, too. The person whose circumstances you know best may always seem to have the better claim."
    ],
    "A Divided Counsel":[
      "scales","You have kept more than one claim in view.",
      "I could make a neat account of your decisions only by leaving some of them out. You have kept an ear open for obligations that pull in different directions. That may be a kindness to both parties. It can be hard on the person who depends on knowing what you will do."
    ],
    "An Unwritten Page":["book","The first leaf is still waiting.",""]
  };
  const emblem=r=>emblems[r.portrait.name]||emblems["An Unwritten Page"];
  const motto=r=>emblem(r)[1];
  function letter(r){
    const body=emblem(r)[2];
    if(!body)return r.portrait.summary;
    const p=r.portrait;
    const examples=[p.summary,p.protection,p.strength,p.blindSpot].filter(Boolean).map(s=>s.split(". ")[0]);
    const first=examples[0],other=examples.find(s=>s.split(",")[0]!==first.split(",")[0]);
    return first+". "+(other?other+". ":"")+body;
  }

  // Small copperplates, shared by the manuscript and the offline PDF. Each
  // is a complete SVG. The white reserves take the colour of the paper.
  const ink="#30251d";
  const stroke=(d,w=1,fill="none")=>`<path d="${d}" stroke-width="${w}" fill="${fill}"/>`;
  const dark=d=>stroke(d,.6,ink);
  const white=(d,w=1.45)=>stroke(d,w,"#fff");
  const circle=(x,y,r,w=1,fill="none")=>`<circle cx="${x}" cy="${y}" r="${r}" stroke-width="${w}" fill="${fill}"/>`;
  const group=(t,s)=>`<g transform="${t}">${s}</g>`;
  const mirror=(x,s)=>s+group(`translate(${2*x} 0) scale(-1 1)`,s);
  const round=n=>+n.toFixed(2);
  const svg=(w,h,content,alt)=>`<svg xmlns="http://www.w3.org/2000/svg" width="${3*w}" height="${3*h}" viewBox="0 0 ${w} ${h}" fill="none" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round" role="img" aria-label="${esc(alt)}">${content}</svg>`;
  const rays=(n,r1,r2)=>repeat(n,i=>{
    const inner=r1+(i%3)*2,outer=r2-(i*7%13)-2*(i%5);
    return group(`rotate(${round(360*i/n)})`,stroke(`M0 -${inner}V-${outer}`,i%3?.48:.94));
  });
  const leaf=white("M0 0Q-8-9 0-24Q8-10 0 0Z",1)+
    dark("M0 0Q-7-8 0-23L-1-13Z")+stroke("M0-1V-16M0-6L3-10M0-10L3-14M0-13L2-17",.55);
  const olive=stroke("M-6 62Q-112 54-101-29M-18 62Q-84 55-99 8",1)+
    repeat(9,i=>{
      const a=i*.179,x=-101*Math.cos(a+.035),y=59*Math.sin(a+.035)-3;
      return group(`translate(${round(x)} ${round(y)}) rotate(${round(-i*10-20)})`,
        group("rotate(-24) scale(.9 1.08)",leaf)+group("rotate(42) scale(.74 .81)",leaf)+
        (i%3===0?circle(-1,-9,2.6,1,"#fff")+circle(-.15,-8.45,1,.5,ink):""));
    })+group("translate(-101 -23) rotate(22)",leaf);
  function book(){
    const half=dark("M0 48Q-31 34-66 43L-52 13Q-23 6 0 24Z")+
      white("M0 46Q-24 33-64 42L-64 36L-51 9Q-24 4 0 21Z")+
      white("M0 41Q-27 28-64 36L-51 6Q-20 0 0 19Z")+
      stroke("M-62 38Q-27 31-3 42M-63 40Q-34 34-3 44M-47 8L-58 34M-8 17L-6 34",.69)+
      repeat(7,i=>stroke(`M${-44-i*1.34} ${10+i*3.04} Q-24 ${7+i*2.67} -11 ${17+i*3}`,.62));
    return mirror(0,half)+dark("M-6 45Q0 47 6 45Q5 55 0 52Q-5 54-6 45Z");
  }
  function balances(){
    const pan=stroke("M0 0L-22 34H22L0 0V34",1.1)+
      dark("M-23 34Q0 60 23 34L17 33Q4 42-23 34Z")+
      stroke("M-19 34Q0 45 19 34M-8 43Q0 48 8 43",.7)+circle(0,-1,2.2,1.2,"#fff");
    return dark("M-17 33Q-12 29-5 28L-2 18L-2-34L0-51L3-34V22L6 28L17 33V36H-17Z")+
      white("M-4 16L-3-22H2L4 16Z")+stroke("M1-20V16M-4-17H3M-4 12H4M-8 29H8",1.25)+
      group("rotate(-7)",mirror(0,dark("M0-33C-8-43-27-24-45-31C-55-34-50-44-44-39C-50-40-48-30-37-34Q-6-44 0-38Z")+circle(-46,-31,1.9)))+
      group("translate(-45 -25.7)",pan)+group("translate(45 -36.9)",pan)+
      circle(0,-35,5,1.4,"#fff")+circle(0,-35,2,.9,ink)+circle(0,-50,2.4);
  }
  function flame(){
    return dark("M0 0C-17-5 0-18-4-28C10-17 13-4 0 0Z")+
      white("M-1-2Q-6-7 0-14Q5-4-1-2Z",.52);
  }
  function lamp(){
    const body=white("M-34 3Q-26-2-14 0H14Q38 7 50-7L53-4Q41 4 37 15Q35 23 11 26H-13Q-40 18-34 3Z")+
      dark("M-33 7Q-24 24 25 21Q13 28-10 25Q-29 22-33 7Z")+
      stroke("M-34 6Q23 13 42 3M-33 8Q12 15 40 6M-29 1Q-9 7 21 4",1.1)+
      repeat(14,i=>stroke(`M${-28+i*4.5} 10l${i<7?5:2} ${i<7?5+i:11-(i-7)}`,.74))+
      mirror(0,white("M0 26H-12Q-8 37-23 41L-25 45H0",1.5)+stroke("M0 30H-9M0 33H-9M0 41H-23M-7 34L-13 40",1))+
      white("M-20 0Q-18-4-9-4L-7-10H7L10-4Q18-4 22 0Q4 4-20 0Z")+
      stroke("M-8-4H9M-7-8H6M0-18V-10",1.5)+group("translate(0 -14)",flame());
    return stroke("M-27 15C-56 16-67-18-47-21C-29-23-38 6-51-6Q-56-13-47-14Q-41-14-45-10",3.2)+
      stroke("M-36 11C-53 9-61-21-44-17",1)+body;
  }
  function shield(lock){
    const half=white("M0-46Q-25-28-46-30C-45 9-29 33 0 49",2.3)+
      stroke("M0-40Q-20-27-41-26Q-40 14 0 43M0-34Q-14-24-36-22Q-35 12 0 37",.85)+
      dark("M-36-22Q-27 10 0 36Q-33 15-36-22Z")+
      repeat(8,i=>circle(-37+i*i*.54,-19+i*7,1.05,.25,ink));
    const key=group("rotate(39) translate(8 6)",circle(0,-30,11,3,"#fff")+circle(0,-30,7,1.35)+
      white("M-3-19H3V16H15V21H11V26H15V31H2V35H-3Z",2.3)+
      stroke("M1-16V32M-6-13H6M-6-10H6M-5 13H5M4 20V28",1.75));
    return mirror(0,half)+(lock?
      stroke("M-11 1V-9C-11-27 11-27 11-9V1",4.5)+dark("M-16-5H16V15Q0 24-16 15Z")+
      white("M-2 6A4 4 0 1 1 2 6L4 13H-4Z",.5):key);
  }
  function quill(){
    return white("M-9 32C-3 22-16 9 12-20L8-11L21-29Q36-43 61-50Q58-28 49-23L41-20L48-19Q35 1 16 7L21 3Q2 12-9 32Z")+
      dark("M-17 45Q3-1 60-49Q4 6-14 45Z")+
      repeat(15,i=>stroke(`M${-4+i*3.61} ${round(13-4.9*i+.07*i*i)} l${3+i*.135} -${i<3?10+i:17-i*.55}`,.85))+
      repeat(14,i=>stroke(`M${-3+i*3.7} ${round(20-4.9*i+.067*i*i)}l${9+i*.3} -${6+i*.38}`,.79));
  }
  function hourglass(){
    const dome=white("M-30-37C-29-11-10-11-3 0H3C10-11 29-11 30-37Z")+
      stroke("M-26-31Q-23-17-11-11M26-32Q25-17 10-10M22-28Q21-18 14-15",.85);
    const rim=dark("M-40-38L-43-44Q-42-49 0-49Q42-49 43-44L40-38Z")+
      stroke("M-41-35H41M-36-34V-2M-33-32V0M33-32V0M36-34V-2",1.85)+
      white("M-40-43Q0-40 40-43Q0-46-40-43Z",.25);
    const half=rim+dome+mirror(0,circle(-35,-31,3.4,1.1,"#fff")+circle(-35,0,3.1,1.3,"#fff"));
    return half+group("scale(1 -1)",half)+dark("M-21-19H21Q3-6 0 0Q-3-6-21-19M-27 36Q0 10 27 36Z")+
      repeat(7,i=>circle(i%2*.8,i*3,.5,.25,ink))+stroke("M-18-22H16M-19 30Q0 14 19 30",.7);
  }
  function lantern(){
    return circle(0,-42,10,2)+dark("M-29-19L-15-28L-12-35H12L16-28L29-19Z M-21 30H21L28 41L23 45H-23L-28 41Z")+
      white("M-24-18H24L20 29H-20Z",2.2)+stroke("M-20-16L-16 26M20-16L16 26M-29-15H29M-24 26H24",1.4)+
      repeat(12,i=>stroke(`M${i-16} -13l-1 9M${i+7} -13l-1 6M${i+9} 20l-3 3M${i-20} 20l3 3`,.6))+
      group("translate(0 14) scale(.8 .9)",flame())+
      dark("M-8 25Q-5 12 0 15Q5 12 8 25Z")+stroke("M-20 47H20",1.3);
  }
  function tree(){
    const limb=dark("M0 27Q-12-9-41-15Q-17-14-8-1L-9-12Q2 7 3 24Z")+
      group("translate(-29 -11) rotate(-73)",leaf)+group("translate(-23 -10) rotate(-15)",leaf)+
      group("translate(-11 5) rotate(-74)",leaf);
    return dark("M0 24Q3 7-2-33Q4-18 4 0L13-8Q4 12 6 25Z")+limb+group("scale(-.93 .98) translate(1 -9)",limb)+
      group("translate(-1 -24)",leaf)+
      stroke("M-59 30L-10 28L55 30M-43 33L45 34M-31 36L17 36",1.06)+
      mirror(0,stroke("M1 24Q-14 16-37 27M-15 23Q-29 21-50 29M-4 24Q-23 22-37 28",1.2)+
        repeat(7,i=>stroke(`M${-4-i*3} ${23+i*.25}l-4 4`,.77)));
  }
  function eye(){
    return white("M-63 0Q0-61 63 0Q0 57-63 0Z",2.75)+
      stroke("M-54-12Q-2-64 49-15M-41 21Q3 49 49 14",1)+
      circle(0,0,28,1.8)+rays(52,11,29)+circle(0,0,24,1)+circle(0,0,15,1,ink)+circle(-6,-7,4.1,.8,"#fff")+
      mirror(0,repeat(10,i=>stroke(`M${-52+i*2.4} ${-3-i*1.68}l-1 ${5+i*.2} M${-51+i*2.4} ${-13-i*1.87}l-5 -6`,.8)));
  }
  function bell(){
    return group("rotate(15)",circle(0,-40,7,3)+circle(0,32,9,1,ink)+
      white("M-42 25C-20 6-37-30-5-33L-3-37H3L6-32C39-29 20 8 42 25Q0 41-42 25Z",2.3)+
      dark("M-40 26Q-1 12 40 26Q-1 37-40 26Z")+
      stroke("M-24-19Q0-30 24-19M-26-15Q0-26 26-15M-35 16Q0 6 35 16M-37 19Q0 8 37 19",1.2)+
      repeat(9,i=>stroke(`M${-24+i*1.63} ${-12-i*.38}q-2 21 -6 24M${24-i*1.45} ${-11-i*.39}q2 17 5 23`,i%3===0?1.5:.8)))+
      mirror(0,stroke("M-43-11Q-55 0-47 17M-47-18Q-64-1-53 18",1.45));
  }
  function hands(rope){
    const cord=white("M-95-2C-25-2 17-14 95-6L95 6C17-1-25 10-95 10Z",2)+
      repeat(36,i=>stroke(`M${-94+5.2*i} ${round(-2-5*Math.sin(i*.068))}l5.1 10`,i%2?.65:1.6));
    const grip=white("M-88 21L-62 9Q-58 2-53-6L-39-17Q-34-20-33-16Q-28-22-25-16Q-19-18-17-12Q-13-14-12-8L-15 7Q-20 18-40 19L-79 45Z")+
      stroke("M-33-16L-40-3Q-41 4-36 3M-25-16L-32-1Q-33 6-28 5M-17-12L-24 0Q-26 9-21 7M-43-11Q-50-4-51 0M-44 16Q-28 15-23 9",1.2)+
      white("M-57 0Q-53-11-39-13Q-31-13-31-10Q-33-5-42-5L-47 5",1.4)+stroke("M-50 8Q-42 3-41-5M-46-9L-38-10",1)+
      repeat(8,i=>stroke(`M${-56+i*3} ${12-i*.66}l-3 5`,.69));
    const offered=white("M-70-10L-54-13Q-36-23-20-13L-4-8Q-1-3-6-2L-21-5L-9-1L-1 1Q2 4-4 6L-8 6Q-7 10-15 11Q-13 15-23 17Q-24 22-35 22L-56 14L-72 13Z")+
      stroke("M-8 6L-25-1M-14 11L-29 5M-23 17L-34 11M-47-5L-34-10M-53 5Q-45 10-35 11M-55 0L-46 1",1.08)+
      repeat(8,i=>stroke(`M${-51+i*3.1} ${11+i*1.16}l2 -4`,.66));
    const cuff=white("M-75-16L-58-15V17L-75 19Z",1.5)+dark("M-91-20L-68-18L-67 21L-91 25Z")+
      stroke("M-64-15L-63 15M-66 9H-59",1.2)+circle(-63,-9,2,1,ink)+
      repeat(6,i=>white(`M-87 ${-15+i*6.2}l15 -1l-15 2`,.2));
    return rope?cord+group("translate(-6 -1)",grip+group("translate(-6 65) rotate(25)",cuff))+
      group("scale(-1 -1) translate(-6 6)",grip+group("translate(-6 65) rotate(25)",cuff)):
      mirror(0,group("translate(-2 1) rotate(6)",offered+cuff))+
      group("translate(0 -14) scale(.82)",mirror(0,stroke("M0 0Q-18-6-28-29",1.4)+
        group("translate(-8 -5) rotate(-12)",leaf)+group("translate(-12 -8) rotate(-66)",leaf)));
  }
  const plates={
    bell:["A bell sounding over the yard",bell],
    hands:["Two outstretched hands and an olive sprig",()=>hands(false)],
    lamp:["An oil lamp alight",lamp],
    rope:["Hands holding a common rope",()=>hands(true)],
    lock:["A locked shield",()=>shield(true)],
    ledger:["A balance over an open ledger",()=>group("translate(0 15) scale(.95 .8)",book())+group("translate(0 -10) scale(.79)",balances())],
    glass:["An hourglass",hourglass],
    lantern:["A lit lantern",lantern],
    key:["A shield and a key",()=>shield(false)],
    quill:["A quill poised above a book",()=>book()+quill()],
    tree:["A sapling",tree],
    eye:["An open eye",eye],
    scales:["A pair of scales",balances],
    book:["An open book",book]
  };
  function portraitPlate(r){
    const [alt,carving]=plates[emblem(r)[0]];
    const halo=group("scale(1.35 1)",rays(118,39,70))+
      circle(0,0,57,.52)+circle(0,0,55,.46);
    return svg(300,160,group("translate(150 79)",halo+mirror(0,olive)+carving()+
      dark("M0 58L5 64L0 70L-5 64Z")+mirror(0,stroke("M-7 63Q-26 71-43 61M-10 65Q-21 69-32 65",.9))),alt);
  }

  // A single drawing of the mill, seen first with both leaves shut and then
  // with the left leaf turning back into the yard.
  function millPlate(open){
    const chimney=dark("M-6 0L-4-99H4L6 0Z M-5-102H5V-100H-5Z")+
      repeat(25,i=>white(`M-3 ${-97+i*3.7}h3l-3 1`,.15));
    const smoke=stroke("M0-102Q-4-111-17-108Q-24-115-35-111Q-44-117-52-114Q-62-121-74-117M-5-104Q-14-105-20-104Q-29-110-38-107Q-56-113-66-111",.6)+
      repeat(17,i=>stroke(`M${-4-i*3.2} ${-106-i*.58}q-3 -2 -6 3`,.5));
    const factory=group("translate(-118 -16)",chimney+smoke)+
      group("translate(-66 -22) scale(.76 .84)",chimney+smoke)+
      group("translate(34 -21) scale(.74)",chimney+smoke)+
      white("M-171-4V-53L-156-72H-77L-63-62H-30L-18-49H42L59-57L78-40V-4Z",.82)+
      dark("M-171-52L-156-72H-77L-63-54L-75-63H-127L-139-52ZM-52-61H-30L-18-50H-44ZM-38-48H42V-44H-38Z")+
      stroke("M-171-50H-63M-127-62H-70M-138-53H-61M-137-53V-12M-64-52V-11M-139-49H-62M-43-46V-12M-169-39H-64M-163-26H-56M-62-32H48M-37-42H53",.74)+
      repeat(3,j=>repeat(11,i=>group(`translate(${-161+i*10} ${-45+j*13})`,
        dark("M0 0Q2-2 4 0V6H0Z")+white("M1 1H1.7V4H1Z",.1))))+
      repeat(2,j=>repeat(11,i=>group(`translate(${-54+i*10} ${-38+j*13})`,
        dark("M0 0Q2-2 4 0V6H0Z")+white("M1 1H1.7V4H1Z",.1))))+
      repeat(14,i=>stroke(`M${-169+i*5} -50l6 -10`,.52));
    const yard=repeat(80,i=>{
      const x=i*41%405-205,y=round(2.5+(i*19%24)-Math.abs(x)*.034);
      return stroke(`M${x} ${y}l${7+i*3%27} ${round(Math.sin(i)*1.34)}`,i%4?.56:1.23);
    })+mirror(0,repeat(7,i=>stroke(`M${-75+i*10} -1l${-38+i*6} ${17+i*.7}`,.66)));
    const stone=white("M-96 0V-90H-76V0Z",1.6)+
      dark("M-80-91H-76V0H-80Z M-99-92H-73V-88H-99Z M-101-96H-71V-94H-101Z M-98-7H-74V0H-98Z")+
      white("M-98-97L-90-102H-82L-74-97Z")+
      circle(-86,-107,6,1.1,"white")+dark("M-88-102Q-82-109-86-113Q-76-106-88-102Z")+
      repeat(8,i=>stroke(`M-96 ${-85+10*i}l20 -.5M-96 ${-84+10*i}l16 .25 M-94 ${-82+10*i}v6 M-92 ${-82+10*i}v4`,.7))+
      repeat(41,i=>stroke(`M-80 ${-87+2*i}l${-3-i%5} 2`,.55));
    const side=white("M-173-1V-18L-96-47V0Z",1)+dark("M-173-20L-96-50V-46L-173-17Z")+
      repeat(12,i=>stroke(`M${-171+6*i} ${-18-i*2.42}v${12+i*2.45}`,1.07))+
      stroke("M-167-10L-96-36M-169-6H-96",1.26);
    const iron=repeat(10,i=>{
      const y=-71-Math.sin(Math.PI*i/18)*15;
      return group(`translate(${-72+i*7.48} 0)`,
        stroke(`M0 -3V${round(y)}`,1.65)+group(`translate(0 ${round(y)})`,
          dark("M-2 0L0-7L2 0L0 2Z")+stroke("M-2 3H2",1.1))+
        circle(0,-14,1.75,.5,ink));
    })+
      stroke("M-75-64Q-29-80 0-79M-75-55Q-30-69 0-68M-75-5H0V-88M-75-16H0M-75-24H0",2.05)+
      stroke("M-75-61Q-34-77 0-76M-75-8H0M-75-21H0",.6)+
      repeat(5,i=>group(`translate(${-66+i*14.65} -32)`,
        stroke("M0 9C-11-7-2-16 0-10C2-16 10-5 0 9M0-11V-21",1.23)))+
      group("translate(-35 -52)",circle(0,0,11,2,"#fff")+circle(0,0,9,.7)+
        repeat(8,i=>group(`rotate(${45*i})`,dark("M0-9L2-3L0 0L-2-3Z")))+circle(0,0,3,1,"#fff"));
    const gate=mirror(0,side+stone)+group("scale(-1 1)",iron)+
      (open?group("matrix(.56 -.24 0 1 -33 -18)",iron):iron)+
      dark("M-2-88Q0-98 2-88L0-81Z M0-43H8V-34H0Z");
    const birds=stroke("M60-107Q65-111 68-106Q72-113 80-112M17-124Q21-127 23-123Q27-128 32-127M-25-99Q-20-102-18-98Q-16-101-10-102M105-92Q109-98 113-91Q116-94 119-95",.87);
    const man=white("M-13 31L-11 11L-4 6V-3L5-5L7 3L5 7L12 12L16 31Z",.8)+
      dark("M-15 31Q-17 8-5 7L2 13L6 8L11 12L14 30Z M-8-6Q-8-10-3-9L4-9Q8-9 7-4H11V-2H-9Z M-8-3H-2L0 2L-4 9Z")+
      stroke("M5-1L7 3H5L4 6H2M-5 5L4 11",1)+
      repeat(5,i=>white(`M${-12+i*4} 28l3 -14l-2 14Z`,.2));
    const cap=man.replace("M-8-6Q-8-10-3-9L4-9Q8-9 7-4H11V-2H-9Z","M-9-4Q-6-14 7-8L11-3L-9-2Z");
    const crowd=repeat(15,i=>{
      const x=57+i*9.3,y=-37-((i*7)%13)*1.1+Math.abs(i-6)*2;
      return group(`translate(${x} ${y}) scale(${i%3===1?.79:-.76} .92)`,i%3===0?man:cap);
    })+repeat(8,i=>group(`translate(${52+i*19} ${-29+(i*17%12)}) scale(${i%3===1?-1:1.05} 1.09)`,i%3===0?cap:man));
    const bowl=white("M-34 0Q-31 21-11 24V27H11V24Q31 21 34 0Z",1.53)+
      dark("M-28 12Q-7 24 30 9Q24 21 8 24H-9Q-25 20-28 12Z")+
      repeat(18,i=>stroke(`M${-31+i*3.55} 5l${i<10?6:2} 10`,.66))+
      white("M-34 0C-34-11 34-11 34 0C34 10-34 10-34 0Z",1.6)+
      stroke("M-30 1Q0-12 30 1M-29 3Q-3-6 24 2M-23 3Q-4-2 19 3",.92);
    const foreground=group("translate(-122 -32) rotate(-7) scale(.94 1.1)",book()+mirror(0,stroke("M-33 8L-39 30M-28 9L-34 31M-15 13L-18 33",.7)+
      repeat(6,i=>stroke(`M${-23-i*.51} ${15+i*2.8}l-.5 1.4m2.4-1l1 1M${-41-i*1.07} ${10+i*2.9}l-2 1.2l2 -.4`,.5))))+
      group("translate(126 -9) rotate(5)",bowl);
    const drawing=yard+factory+birds+gate+(open?crowd+foreground:"");
    return svg(460,176,group("translate(230 141)",drawing),
      open?"An iron gate ajar, with a mill, an open ledger, a crowd and an empty bowl":"The iron gates of Marlborough Mills");
  }
  function illustration(n,r){
    if(n===1)return portraitPlate(r);
    if(n===4||n===5)return millPlate(n===5);
    return "";
  }

  function heading(n,r){
    return `<header class="mc-head"><div class="mc-chapter">Chapter ${roman[n]}</div><h2>${esc(title(n,r))}</h2></header>`;
  }
  const divider=`<svg class="mc-divider" viewBox="0 0 250 30" aria-hidden="true">${mirror(125,
    stroke("M0 15Q48 16 94 14C103 13 105 9 102 8S95 10 101 14Q114 22 125 15M48 18Q86 13 96 19T110 20M109 5Q116 4 125 15M106 12Q117 17 123 16",1)+
    stroke("M112 17Q116 26 125 22Q117 22 112 17M106 11Q110 5 117 12Q113 9 106 11",.6,"currentColor"))}
    <path fill="currentColor" d="M125 6l4 9-4 8-4-8Z"/></svg>`;
  function portrait(r){
    return `<figure class="mc-carving">${illustration(1,r)}</figure>
      <h3 class="mc-name">${esc(r.portrait.name)}</h3>
      <blockquote class="mc-motto">“${esc(motto(r))}”</blockquote>
      <div class="mc-letter"><p class="mc-greeting">Dear Reader,</p>${paragraph(letter(r))}</div>${divider}`;
  }

  // The chart follows manuscript order even though values are ranked in
  // the report. The radial scale has no floor. A real zero is at the pole,
  // and a missing observation leaves an explicit break in the line.
  const bearings=["care","justice","survival","duty","solidarity","dignity"];
  const icons=[
    "M0 9C-17-1-6-13 0-6C6-13 17-1 0 9ZM-6-3Q-6-6-3-5",
    "M0-10V8M-5 9H5M-9-5H9M-6-5L-10 2H-2L-6-5M6-5L2 2H10L6-5M-10 2Q-6 7-2 2M2 2Q6 7 10 2",
    "M0-10Q4-7 9-7Q9 4 0 10Q-9 4-9-7Q-4-7 0-10ZM0-6L5-4Q5 2 0 6Z",
    "M-8 5Q0 3 8 5V8H-8ZM0-9Q7-4 0 1Q-7-2 0-9ZM-5 4Q-4 1 0 1Q4 1 5 4",
    "M0 8V0Q-9 2-9-8Q0-7 0 0Q0-7 9-8Q8 2 0 0M0 5Q-4 1-10 2Q-8 7 0 7Q8 7 10 2Q4 1 0 5",
    "M-8 10L6-7M-4 5Q-3-9 9-10Q7 3-4 5ZM1 0V-4M2 1L5-1"
  ];
  const point=(i,r)=>[round(r*Math.sin(i*Math.PI/3)),round(-r*Math.cos(i*Math.PI/3))];
  const ring=r=>repeat(6,i=>(i?"L":"M")+point(i,r).join(" "))+"Z";
  const spoke=(v,i,selected)=>{
    const [x,y]=point(i,135);
    return `<g class="mc-spoke" data-dimension="${v.id}" data-selected="${selected}" aria-hidden="true">
      <path d="M0 0L${x} ${y}" class="mc-meridian"/>
      <path d="M0 0L${x} ${y}" stroke="transparent" stroke-width="16"/>
      <g transform="translate(${x},${y})">
        <circle r="16" class="mc-rose"/>
        <circle r="13.4" stroke-width=".6"/>
        <path d="${icons[i]}" stroke-width="1.4"/>
      </g></g>`;
  };
  function compass(r){
    const entries=bearings.map(id=>r.values.find(v=>v.id===id));
    const points=entries.map((v,i)=>v.score==null?null:point(i,111*v.score/100));
    const broken=points.includes(null);
    const path=broken?points.map((p,i)=>{
      const q=points[(i+1)%6];
      return p&&q?"M"+p.join(" ")+"L"+q.join(" "):"";
    }).join(""):"M"+points.map(p=>p.join(" ")).join("L")+"Z";
    const most=r.values[0];
    return `<figure class="mc-chart">
      <svg class="mc-dial" viewBox="-156 -156 312 312" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <g class="mc-graticule">
          ${circle(0,0,111,.75)}${circle(0,0,115,.46)}
          ${repeat(120,i=>group(`rotate(${i*3})`,stroke(`M0 -115V-${i%5===0?106:111}`,i%5===0?.85:.45)))}
          ${repeat(6,i=>group(`rotate(${i*60+30})`,stroke("M0-96L4-104L0-109L-4-104ZM0-117V-96",.79)))}
          ${stroke(ring(111),1.15)}
          <g stroke-dasharray="2 3">${repeat(4,i=>stroke(ring(111*(i+1)/5),.8))}</g>
          ${repeat(6,i=>group(`rotate(${i*60})`,stroke("M0 0L-3-18L0-36L3-18Z",.8)+stroke("M0-33V-1L3-18Z",.3,ink)))}
        </g>
        ${entries.map((v,i)=>spoke(v,i,v===most)).join("")}
        ${path?`<path class="mc-trace" d="${path}" pathLength="1" fill="${broken?"none":"currentColor"}"/>`:""}
        ${points.map((p,i)=>p?`<g class="mc-knot" data-dimension="${entries[i].id}" data-selected="${entries[i]===most}" transform="translate(${p.join(" ")})">
          <circle r="10" fill="transparent" stroke="none"/><circle r="4.1" class="mc-point"/></g>`:"").join("")}
      </svg>
      ${entries.map((v,i)=>{
        const [first,second]=v.label.split(" & ");
        return `<button type="button" class="mc-bearing mc-bearing-${i}" data-dimension="${v.id}"
          aria-pressed="${v===most}" aria-label="${esc(v.label)}${v.score==null?", insufficient evidence":""}">
          ${esc(first)} <span>&amp; ${esc(second)}</span></button>`;
      }).join("")}
    </figure>`;
  }
  const meaning={
    care:"You made another person’s distress a reason to act.",
    justice:"You asked what one person could fairly expect of another.",
    survival:"You tried to secure the means of getting through the day.",
    duty:"You gave weight to the promises a position carries with it.",
    solidarity:"You considered what people could hold on to together.",
    dignity:"You allowed another person a voice in deciding their own future."
  };
  function valueDetail(v,r){
    let text=v.detail;
    if(v.score!=null&&!v.evidence){
      const competing=r.lives.flatMap(l=>l.choices).find(c=>c.competing.includes(v.id));
      if(competing)text+=` As ${speakers[competing.role]}, you ${competing.deed}. ${competing.constraint}`;
    }
    return `<h4>${esc(v.label)}</h4>${paragraph(text)}`;
  }
  function values(r){
    const missing=r.values.filter(v=>v.score==null);
    const main=r.values.filter(v=>v.top);
    return `<h3 class="mc-subheading">The Compass of Your Values</h3>
      ${compass(r)}
      ${missing.map(v=>paragraph(v.label+" — Insufficient evidence.","mc-note")).join("")}
      <p class="mc-note">Choose a point on the compass to read the evidence.</p>
      <div class="mc-evidence" role="status" aria-live="polite" aria-atomic="true">${valueDetail(r.values[0],r)}</div>
      ${main.length?divider+`<h3>What Mattered Most</h3>
        <div class="mc-priorities">${main.map(v=>`<p><em>${esc(v.label)}</em> ${esc(meaning[v.id])}</p>`).join("")}</div>`:""}
      <div class="mc-reading">${r.portrait.protection?paragraph(r.portrait.protection):""}
      <h4>${esc(r.tension.label)}</h4>${paragraph(r.tension.text)}
      <details><summary>How to read the compass</summary>
        <p>Each spoke runs from the centre to the strongest evidence your route made possible. Each life in which you could express a value carries equal weight. A blank means there was no such opportunity. The six readings stand on their own.</p>
      </details></div>`;
  }
  const ends={
    grounds:["Principle","Context"],scope:["Individual","Collective"],
    horizon:["Immediate Needs","Long-term Consequences"],
    risk:["Caution","Risk-taking"],means:["Dialogue","Authority"]
  };
  function axis(a,i){
    const [left,right]=ends[a.id];
    const x=a.score==null?null:50+25*a.score;
    const reading=x==null?"Insufficient evidence":x===50?"Even balance":"Closer to "+(x<50?left:right);
    return `<details class="mc-axis" style="--mc-lag:${i*180}ms" data-axis="${a.id}">
      <summary>
        <span class="mc-poles"><span>${left}</span><span>${right}</span></span>
        <span class="mc-track">
          <svg viewBox="0 0 480 20" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 10Q155 9.3 236 10T480 10" stroke-width="1.55"/>
            ${repeat(21,j=>stroke(`M${j*24} ${j%10===0?1:j%5===0?5:7}V${j%10===0?19:j%5===0?15:13}`,j%10===0?1.5:.75))}
          </svg>
          ${x===null?"":`<i class="mc-inkdot" style="left:${x}%"></i>`}
        </span><span class="${x==null?"mc-note":"mc-quiet"}">${reading}</span>
      </summary>
      ${paragraph(a.detail)}
    </details>`;
  }
  function tendencies(r){
    const text=r.portrait;
    return `<p class="mc-note">Choose an ink line to trace the decisions behind it.</p>
      <div class="mc-axes">${r.axes.map(axis).join("")}</div>${divider}
      <div class="mc-reading mc-analysis">
       ${[["Your Instinct",text.summary],["Your Strength",text.strength],["Your Blind Spot",text.blindSpot]].map(([h,p])=>
         p?`<h3>${h}</h3>${paragraph(p)}`:"").join("")}
      </div>`;
  }

  // These are the three moments at the threshold. Use their stable action
  // names so the earlier Thornton route and the current one share the art.
  const scenes={margaret:["MD02"],thornton:["TQ3","JD03"],boucher:["BD01"]};
  const reflections={
    wait:["Thornton’s safety as he prepared to face the crowd alone.",
      "The workers might think Thornton refused to listen.",
      "Thornton’s family may see the soldiers as a source of protection. The workers may see them as a threat."],
    speak:["The workers’ chance to talk to the man who set their pay.",
      "Thornton had to go outside without knowing how the crowd would react.",
      "Asking someone else to face a crowd is easier than facing it yourself."],
    protect_recruits:["The Irish workers inside the mill.",
      "The strikers might think the new workers would take their jobs for good.",
      "Both groups needed work. Thornton decided who got the jobs."],
    stay_indoor:["Your mother and sister upstairs.",
      "The workers could only guess what you were deciding behind the door.",
      "Your family could call for help. A father at the gate could ask for a meeting, but you could refuse."],
    go_out_with_margaret:["A worker’s chance to speak directly to the man who could change his pay.",
      "You and anyone who followed you could get hurt.",
      "You chose to go outside. Margaret chose to follow you."],
    stay:["The workers’ chance to win better pay together.",
      "Jack needed food before the strike could end.",
      "You could stay on strike only as long as other families could share their bread."],
    return:["The next meal for the people who depended on your wage.",
      "Going back to work for the old wages could make it harder for the strikers to win better pay.",
      "You might still need help from the neighbours who felt you had let them down."],
    higgins:["Your family’s chance to get help from a neighbour.",
      "You had to tell Higgins how little food you had left. His family might be hungry too.",
      "Higgins could share his bread, but he could not set your wages."]
  };
  const representative=l=>l.choices.find(c=>scenes[l.role].includes(c.scene))||l.choices[0];
  const copper=`<svg class="mc-copper" viewBox="-54 -54 108 108" stroke="currentColor" fill="none" aria-hidden="true">
      ${circle(0,0,51.5,.8)}${circle(0,0,49.5,1.45)}${circle(0,0,46,.7)}
      ${repeat(60,i=>group(`rotate(${6*i})`,stroke("M0-51L1-49",.64)))}
    </svg>`;
  function face(l){
    const chosen=representative(l);
    return `<button type="button" data-life="${l.role}" aria-expanded="false" class="mc-face">
      <span class="mc-medallion">${copper}<img src="assets/cast/${l.role}.webp" alt="" width="156" height="156"></span>
      <span class="mc-sitter">${esc(l.name)}</span>
      <span class="mc-deed">${chosen?"You "+esc(chosen.deed)+".":"No choice recorded."}</span>
    </button>`;
  }
  function reflection(l){
    const chosen=representative(l);
    const lines=chosen&&reflections[chosen.action]||[];
    return `<h3>${esc(l.name)}</h3>${paragraph(l.text)}
      ${lines.map((line,i)=>`<h4>${["What you protected","What you risked","What you overlooked"][i]}</h4>${paragraph(line)}`).join("")}
      ${l.choices.length?`<details><summary>Trace the choices</summary><ol>
        ${l.choices.map(c=>`<li><em>${esc(c.label)}</em>${paragraph(c.insight||c.result)}</li>`).join("")}
      </ol></details>`:""}`;
  }
  function lives(r){
    const main=feature(r);
    const other=r.comparisons.filter(c=>c!==main);
    return `<p class="mc-note">Choose a portrait to read that life again.</p>
      <div class="mc-faces">${r.lives.map(face).join("")}</div>
      <div class="mc-reflection mc-reading" aria-live="polite" hidden></div>
      <svg class="mc-confluence" viewBox="0 0 600 66" preserveAspectRatio="none" aria-hidden="true">
        <path pathLength="1" d="M100 0C100 40 270 13 300 62M300 0V62M500 0C500 40 330 13 300 62"/>
        <path d="M296 56L300 64L304 56L300 52Z" fill="currentColor"/>
      </svg>
      <figure class="mc-factory">${illustration(4,r)}</figure>
      <div class="mc-reading mc-common">
        <h3>On Either Side of the Gate</h3>
        ${paragraph(main?.summary||r.portrait.contradiction)}
        ${main?.summary!==r.portrait.contradiction?paragraph(r.portrait.contradiction):""}
        ${other.map(c=>`<details><summary>${esc(c.title)}</summary>
          <h4>${esc(c.kind)}</h4>${paragraph(c.text)}</details>`).join("")}
      </div>`;
  }
  function contradiction(r){
    const main=feature(r),j=r.judgment;
    const passage=main?.text||r.portrait.contradiction;
    const body=main?.question&&passage.endsWith(main.question)?passage.slice(0,-main.question.length).trim():passage;
    const paragraphs=body.split(/ (?=As (?:Margaret|Thornton|Boucher), )/);
    return `<figure class="mc-factory">${illustration(5,r)}</figure>
      <div class="mc-reading mc-threshold">
        ${paragraphs.map(p=>paragraph(p)).join("")}
        ${paragraph(main?.question,"mc-question")}
      </div>
      <blockquote class="mc-door">“The door had not changed.<br>Your position had.”</blockquote>
      <div class="mc-judgments">
        <div class="mc-slip"><h4>Your First Judgment</h4><p>${esc(j.first||"Unrecorded")}</p></div>
        <svg viewBox="0 0 132 38" preserveAspectRatio="none" aria-hidden="true"><path d="M1 19C57 49 64-3 51 8S76 46 82 18S67 17 87 23Q101 31 131 16"/></svg>
        <div class="mc-slip"><h4>Your Final Judgment</h4><p>${esc(j.second||"Unrecorded")}</p></div>
      </div>
      <div class="mc-reading">${paragraph(j.text)}</div>`;
  }
  function last(r){
    return `<h2 class="mc-quiet">${title(6,r)}</h2>${divider}
      <p class="mc-closing-question">${esc(r.question)}</p>
      <blockquote class="mc-message">“${message}”</blockquote>
      <div class="mc-sign"><span>Milton, England</span>
        <img class="mc-wax" src="assets/manuscript/seal.webp" alt="N &amp; S" width="92" height="92">
      </div>`;
  }
  const sections=[null,portrait,values,tendencies,lives,contradiction,last];
  function html(n,r){
    return `<article class="mc-page mc-${n}" data-chapter="${n}" aria-label="${esc(title(n,r))}">
        ${n===6?"":heading(n,r)}${sections[n](r)}</article>`;
  }

  // All listeners live on the current leaf. Turning the page removes them
  // with their elements, including any temporarily opened evidence.
  function bind(el,n,r){
    const root=el.matches(".mc-page")?el:el.querySelector(".mc-page");
    if(!root)return;
    if(n===2){
      const chart=root.querySelector(".mc-chart"),evidence=root.querySelector(".mc-evidence");
      const controls=chart.querySelectorAll("[data-dimension]");
      let id=r.values[0].id;
      const choose=event=>{
        const next=event.target.closest("[data-dimension]")?.dataset.dimension;
        if(!next||next===id)return;
        id=next;
        controls.forEach(c=>{
          const active=c.dataset.dimension===id;
          if(c.tagName==="BUTTON")c.setAttribute("aria-pressed",String(active));
          else c.dataset.selected=String(active);
        });
        evidence.innerHTML=valueDetail(r.values.find(v=>v.id===id),r);
      };
      chart.addEventListener("click",event=>{
        if(!event.target.closest("[data-dimension]"))return;
        choose(event);
        evidence.scrollIntoView({block:"nearest"});
      });
      chart.addEventListener("focusin",choose);
      chart.addEventListener("pointerover",e=>{
        if(e.pointerType==="mouse"||e.pointerType==="pen")choose(e);
      });
    }
    if(n===4){
      const faces=root.querySelectorAll("[data-life]");
      const review=root.querySelector(".mc-reflection");
      faces.forEach(button=>button.addEventListener("click",()=>{
        const expand=button.getAttribute("aria-expanded")!=="true";
        faces.forEach(b=>b.setAttribute("aria-expanded",String(b===button&&expand)));
        review.hidden=!expand;
        review.innerHTML=expand?reflection(r.lives.find(l=>l.role===button.dataset.life)):"";
        if(expand)review.scrollIntoView({block:"nearest"});
      }));
    }
  }
  window.GATES_CHAPTERS=Object.freeze({html,bind,title,illustration,letter,motto,feature,message,representative,reflections});
})();
