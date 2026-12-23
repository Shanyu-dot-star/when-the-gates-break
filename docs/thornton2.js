// First-person Thornton route. State is saved at the start of a beat, never on a timer tick.
(() => {
  "use strict";
  const api=window.GATES_THORNTON2;
  const {nodes,scenes,voices}=api;
  const directions=scenes.T01.availableDirections;
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const atlas={exterior:["details",0],desk:["details",1],letter:["details",2],window:["details",3],
    door:["house",0],stairs:["house",1],sofa:["house",2],yard:["house",3],
    daylight:["views",0],curtains:["views",1],railing:["views",2],retreat:["views",3]};
  const custom={exterior:"night-v6",openDoor:"damaged-v6",yardWall:"wall-v6",railing:"balustrade-v6",desk:"study-v6",letter:"letter-v6",shelf:"shelf-v6",studyDoor:"study-door-v6",yard:"yard-v6",door:"door-v6",sofa:"sofa-v6",stairs:"stairs-v6",window:"window-v6"};
  const originals={dayWindow:"m07-forward",streetEnd:"m06-back"};
  // Vertex coordinates are percentages of the uncropped artwork. The same transform
  // is applied to the art and SVG paths at every aspect ratio.
  const shapes={
    lamp:"12,12 18,12 18,25 21,38 18,50 22,72 8,72 12,50 9,38 12,25",
    ledger:"31,61 54,58 76,60 88,86 22,86",bill:"55,57 67,59 77,78 54,79",
    ink:"91,11 96,11 96,17 98,19 97,30 88,29 89,19 91,17",
    red:"50,20 83,20 94,79 51,83",orders:"11,37 35,28 36,74 11,78",
    curtain:"10,0 82,0 82,84 27,84 28,100 8,100 11,61",dayCurtain:"26,0 84,0 90,100 18,100",
    quill:"72,58 78,36 80,25 85,10 93,0 97,0 95,15 90,31 82,42 76,60",
    envelope:"31,50 67,50 67,86 31,86",
    window:"9,0 42,0 42,67 9,67",stone:"32,81 34,77 39,78 40,82 36,85 32,84",
    door:"54,7 62,4 77,4 85,8 85,87 54,87",stairs:"8,98 14,75 26,60 40,52 54,36 82,0 99,0 94,21 45,85 44,98",
    steps:"26,84 63,84 77,100 19,100",crowd:"0,38 48,36 100,38 100,92 78,80 57,81 50,72 30,93 0,94",
    frame:"0,0 9,0 17,100 0,100",outsideFrame:"82,0 100,0 100,99 82,99",outsideDoor:"32,9 41,1 59,1 71,9 71,87 32,87"
  };
  const portraits=window.GATES_PORTRAITS;
  const fxFlags=["mother_left","lamp_extinguished","glass_broken","fanny_fainted","margaret_shields","window_dialogue_done","t04_finale_done","prelude_played","desk_shot_done","mother_talk_done","ledger_read","writing_started","writing_finished","letter_read","window_hit","margaret_spawn","margaret_intro_played","second_window_trigger","family_fade","door_damaged","margaret_hurt","crowd_withdrawn","cavalry_heard"];
  const brokenPane=`<svg class="jt-crack" viewBox="0 0 200 130" preserveAspectRatio="none" aria-hidden="true">
      <path fill="none" stroke="#fffff0" stroke-width=".9" d="M0 18L12 18 35 44 39 44 86 81 64 26 65 12 54 4M108 0L101 40 95 45 86 81 130 47 135 33 180 2M200 72L169 81 141 72 86 81 41 77 28 72 2 78 M58 130L70 120 86 81 151 109 173 110 190 119M79 130L86 81 103 106 98 110 119 130M86 81L144 16 M86 81L48 112 19 126 M58 57L111 62 124 85 96 97 74 103 58 57"/>
      <path fill="#282723" d="M86 89L75 78 83 71 93 74 91 85Z"/></svg>
      <i class="jt-pebble"></i>`;
  const glassMarkup=brokenPane+'<i class="jt-light"></i>'+
      Array.from({length:13},(_,k)=>'<i class="jt-shard" style="--i:'+k+';--x:'+Math.round(Math.cos(k*2.4)*12*k)+'px;--y:'+Math.round(Math.sin(k*2.4)*12*k)+'px"></i>').join("");

  // Margaret enters the same rooms as Thornton. Keep one set of illustrations,
  // camera limits, clockwise directions, glass and interaction polygons.
  const parlourBounds={window:[7,80,1,89],door:[33,95,1,98],stairs:[10,77,9,93],sofa:[4,74,14,99]};
  const parlour=scenes.T02.availableDirections.map(dir=>scenes.T02.art[dir]);
  const isMargaret=sceneId=>/^MD0[1-4]$/.test(sceneId);
  function addGlass(pic){
    const layer=document.createElement("div");
    layer.className="jt-broken-pane";
    layer.innerHTML=brokenPane;
    pic.append(layer);
  }
  api.dressWindow=(pic,sceneId,line,bg)=>{
    const art=isMargaret(sceneId) && parlour.find(key=>custom[key]===bg);
    if(!art && !pic.dataset.house)return;
    const cracked=art==="window" && !line.intact;
    if(pic.dataset.house!==art){
      if(art){
        const [x1,x2,y1,y2]=parlourBounds[art];
        pic.dataset.house=art;
        pic.parentElement.style.setProperty("--room-image","url(assets/novel/"+bg+".webp)");
        pic.style.setProperty("--room-width",10000/(x2-x1)+"vw");
        pic.style.setProperty("--room-height",10000/(y2-y1)+"dvh");
        pic.style.setProperty("--room-x",(x1+x2)/200);
        pic.style.setProperty("--room-y",(y1+y2)/200);
      }else delete pic.dataset.house;
    }
    const glass=pic.querySelector(".jt-broken-pane");
    if(cracked && !glass)addGlass(pic);
    if(!cracked && glass)glass.remove();
  };
  api.houseMap=(sceneId,line,bg)=>{
    if(!isMargaret(sceneId))return null;
    const here=line?.bg || bg;
    if(here===custom.yard)return {views:[{bg:here,items:[
      {label:"The crowd",points:shapes.crowd,text:"The men at the front barely have room to step back."}
    ]}]};
    const start=parlour.findIndex(key=>custom[key]===here);
    if(start<0)return null;
    const broken=!line?.intact;
    const family=sceneId==="MD01" || line?.familyHere;
    const item=(label,points,text)=>({label,points,text});
    const room={
      window:{items:[item("The window",shapes.window,broken?
        "A web of cracks spreads across the pane. The crowd is still pressing towards the house.":
        "The blind is halfway down. You can see the mill buildings across the yard.")]},
      sofa:{items:[
        item("The sofa","5,52 15,48 50,48 65,58 64,90 6,90","The high back of the red velvet sofa offers some shelter from the glass."),
        item("The fireplace","64,25 98,25 98,88 67,88","A brass clock ticks above the dark marble fireplace. Outside, the shouting grows louder.")
      ]},
      door:{items:[item("The oak door",shapes.door,sceneId==="MD03"?
        "You can reach the iron bolt from this side. Mr. Thornton is on the other side of the door.":
        "The oak door shakes as the workers pound on it.")]},
      stairs:{items:[item("The stairs",shapes.stairs,"A polished handrail follows the stairs up to the quieter rooms above.")]}
    };
    if(broken){
      room.window.decorate=addGlass;
      room.window.items.push(item("The stone",shapes.stone,"A rough stone lies among the splinters of glass at your feet."));
    }
    if(family){
      const figure=id=>{
        const {character,x,height}=scenes.T02.sceneInteractiveObjects.find(obj=>obj.objectId===id);
        return {actor:"pose-"+character,x,height};
      };
      room.window.cast=[figure("t02_mrs_t")];
      room.window.items.push(item("Mrs. Thornton","62,17 67,17 71,29 72,91 55,91 57,28","Mrs. Thornton stands very still. The colour has gone from her face."));
      room.sofa.cast=[broken?{actor:"pose-cower",x:32,height:47}:figure("t02_fanny")];
      // Point at Fanny herself first and use only the exposed cushion as a second target.
      room.sofa.items[0].points=broken?"48,55 58,52 65,58 64,89 48,89":"6,56 16,49 40,49 40,90 6,90";
      room.sofa.items.unshift(item("Fanny",broken?"28,28 35,28 42,45 45,74 19,74 22,45":"50,30 54,30 61,90 43,90",
        broken?"Fanny huddles against the cushions, as far from the glass as she can get.":"Fanny keeps glancing from the sofa to the window."));
    }
    return {views:[...parlour.slice(start),...parlour.slice(0,start)].map(key=>({bg:custom[key],...room[key]}))};
  };
  function sceneArt(art) {
    if(originals[art])return '--image:url(assets/explore/'+originals[art]+'.webp);--size:100% 100%;--xy:50% 50%';
    const tile=atlas[art],path=custom[art]||(tile?"jt-"+tile.join("-"):art);
    return '--image:url(assets/novel/'+path+'.webp);--size:100% 100%;--xy:50% 50%';
  }
  function mount(root,draft,{onSave,onFinish}){
    const ac=new AbortController(), {signal}=ac;
    const el=document.createElement("section");
    el.className="jt2";el.tabIndex=-1;
    el.setAttribute("aria-label","John Thornton’s story");
    el.innerHTML=`
      <div class="jt-rail"></div><div class="jt-shade"></div>
      <div class="jt-flash"></div>
      <div class="jt-top">
        <a href="#perspectives" aria-label="Back to characters">← <span>Characters</span></a>
        <button data-action="sound"></button><button data-action="speed"></button>
        <a href="#people/story/thornton" class="story-map-link" aria-label="The People of Milton">People</a>
        <a href="#history" aria-label="My history">My history</a>
      </div>
      <button class="jt-arrow" data-action="left" aria-label="Turn left">‹</button>
      <button class="jt-arrow" data-action="right" aria-label="Turn right">›</button>
      <button class="jt-sleep" type="button" data-action="bed" hidden>Time for bed.</button>
      <button class="jt-pressure" type="button" data-action="hold" hidden aria-label="Hold to put out the lamp"></button>
      <span class="jt-instruction" hidden>Press and hold the flame</span>
      <button class="jt-open-study" data-action="study" hidden>Enter the study →</button>
      <div class="jt-choices" hidden><h2></h2><div></div></div>
      <p class="jt-caption" hidden></p>
      <div class="jt-speech" hidden>
        <span class="jt-name"></span><p></p><button class="jt-next" data-action="next" aria-label="Continue">▼</button>
      </div>
      <div class="jt-strip" hidden></div>
      <div class="jt-tools"><button data-action="peek" aria-pressed="false">Look around</button><button data-action="previous">Previous line</button><button data-action="skip"></button></div>
      <div class="jt-goal" hidden><button type="button" data-action="aim"></button><button data-action="hint" aria-pressed="false">Show objects</button></div>
      <span class="jt-live" aria-live="polite"></span>`;
    const q=sel=>el.querySelector(sel),all=sel=>Array.from(el.querySelectorAll(sel)),control=id=>q('[data-action="'+id+'"]');
    const rail=q(".jt-rail"), speech=q(".jt-speech"), caption=q(".jt-caption"), strip=q(".jt-strip"), goal=q(".jt-goal"),
      panel=q(".jt-choices"), tools=q(".jt-tools"), text=q(".jt-speech p"), live=q(".jt-live");
    let speaker, voiceToken=0, portraitPending=false;
    root.replaceChildren(el);
    const prefsKey="gates-vn-prefs";
    let prefs={};
    try{prefs=JSON.parse(localStorage.getItem(prefsKey))||{}}catch{}
    let sound=prefs.sound!==false,speed=[20,33,50].includes(prefs.speed)?prefs.speed:33;
    const audio=window.GATES_EXPLORE_AUDIO;
    const s={
      ...Object.fromEntries(fxFlags.map(k=>[k,false])),
      storyline:"thornton",sceneId:"T00P_HouseExteriorNight",phase:"prelude",stageId:"T00P",scriptIndex:0,direction:"forward",
      characterRelations:{margaret:0,mother:0,fanny:0,workers:0},answers:{},exploredItems:[],...draft
    };
    // Preserve completed choices and fall back to the corresponding interaction in older drafts.
    if(s.scriptEdition!==6){
      if(s.sceneId===scenes.T00.sceneId && s.phase==="look" && s.mother_talk_done)
        Object.assign(s,{stageId:"T00_S2",scriptIndex:0,phase:"script",direction:"back",introText:null});
      if(s.sceneId===scenes.T00S.sceneId && (s.phase==="look" || s.phase==="script"&&s.stageId==="T00S_S1"))
        Object.assign(s,{stageId:"T00S_S0",scriptIndex:0,phase:"script",introText:null});
      if(s.stageId==="T00_S2"&&s.phase==="script")Object.assign(s,{introText:null,scriptIndex:0,direction:"back"});
      if(s.stageId==="T01_WRITE"){s.introText=null;s.scriptIndex=0}
      if(s.window_hit){
        s.glass_broken=true;s.margaret_spawn=true;
        if(s.stageId==="T02_S2"){s.scriptIndex=0;s.introText=null;s.margaret_intro_played=false;s.direction="back"}
        if(s.margaret_intro_played&&!s.second_window_trigger)s.margaret_intro_played=false;
      }
      s.scriptEdition=6;
    }
    let code=Object.keys(scenes).find(k=>scenes[k].sceneId===s.sceneId),peeking=false;
    let scene=scenes[code],stage,lines=[],turning=false,locked=false,observing=false,typing=false,help=false;
    let typeToken=0,frame,fxTimer,animation,grace=0,storyDirection;
    let holding=0,holdFrame=0;
    const flame=q(".jt-pressure"),note=q(".jt-instruction"),sleep=q(".jt-sleep"),study=control("study");
    const director=window.GATES_CINEMA;
    function film(done){return {el,s,signal,sound:()=>sound,speed:()=>speed,reduced:reduced.matches,context:air.context(),persist,done,setVoice,prepareVoice}}
    const timers=new Set(),clips=new Map();
    function later(fn,ms){
      const t=setTimeout(()=>{timers.delete(t);if(!signal.aborted)fn()},ms);
      timers.add(t);return t;
    }
    function persist(){onSave({...s,direction:peeking?storyDirection:s.direction});}
    // Warm only the small set of plates used by the current room and its cutaways.
    function preload(src) {
      if(clips.has(src))return;
      const image=new Image();image.fetchPriority="low";image.decoding="async";
      image.src=src;image.decode?.().catch(()=>{});
      clips.set(src,image);
      if(clips.size>10)clips.delete(clips.keys().next().value);
    }
    function prepareRoom(){
      if(!scene)return;
      for(const d of scene.availableDirections){
        const art=artFor(d),match=sceneArt(art).match(/url\(([^)]+)\)/);
        if(match)preload(match[1]);
      }
      if(code==="T00"||code==="T00S")preload("assets/novel/factory-v6.webp");
      if(code==="T01")preload("assets/cast/pose-mother.webp");
      if(code==="T02")for(const name of ["mother","margaret","fanny","cower","collapse"])preload("assets/cast/pose-"+name+".webp");
      if(code==="T03"||code==="T04"){
        preload("assets/novel/quiet-yard.webp");
        preload("assets/novel/yard-v6.webp");
        for(const name of ["shield","injured"])preload("assets/cast/pose-"+name+".webp");
      }
    }
    function prefsUI(){
      audio?.setEnabled(sound);
      control("sound").textContent=sound?"Sound on":"Sound off";
      control("sound").setAttribute("aria-pressed",String(sound));
      control("speed").textContent=({20:"Fast",33:"Normal",50:"Slow"})[speed];
      control("speed").title="Text speed · "+speed+" ms";
    }
    function unlock(){if(sound)void audio?.unlock()}
    function ambience(){
      if(!sound||signal.aborted)return;
      if(s.phase==="prelude")air.start("night");
      else if(code==="T02" || code==="T03" || code==="T04")air.start("crowd");
      else air.start("study");
    }
    const air=makeAmbience();
    function cue(name){
      if(!sound)return;
      if(name==="knock"||name==="seal")audio?.knock();
      if(name==="paper"||name==="rush"||name==="extinguish")audio?.turn();
      if(name==="gate")audio?.cue("bolt");
      if(name==="pebble"||name==="impact")audio?.cue("pebble");
      air.play(name,s.direction==="back"&&code==="T02"?2:1);
    }
    const hotspots={
      t00_bill:[63,66],t00_ledger:[45,71],t00_lamp:[15,41],t00s_ledger:[68,46],t00s_curtain:[40,55],
      t00s_shelf:[25,54],t00s_ink:[92,24],t01_letter:[48,62],t01_quill:[82,32],t01_mrs_t:[52,42],
      t01_curtain:[41,41],t02_window:[23,37],t02_stone:[36,79],t02_margaret:[72,44],t02_mrs_t:[64,45],
      t02_fanny:[50,52],t02_door:[73,52],t02_stairs:[43,64],t03_crowd:[44,57],t03_door:[50,43]
    };
    function canExplore(){
      return scene && !scene.lockLookAround && s.stageId!=="T00_S2"&&s.stageId!=="T01_WRITE" &&
        (code!=="T00"||s.stageId==="T00_S0")&&!atBolt();
    }
    function canTurn(){
      return canExplore() && code!=="T00" && !observing && (s.phase==="look"||peeking);
    }
    function goalInfo(){
      if(code==="T01")return s.writing_finished?["t01_mrs_t","Speak to Mother"]:["t01_quill","Pick up the quill"];
      if(code==="T02"){
        if(s.window_dialogue_done)return [null,"Answer Miss Hale","TQ3"];
        if(!s.window_hit)return ["t02_window","Look through the window"];
        if(!s.margaret_intro_played)return ["t02_margaret","Speak to Miss Hale"];
        return ["t02_window","Return to the broken window"];
      }
      if(code==="T03")return [null,"Answer the workers","TQ4"];
      return [null,"Continue"];
    }
    function followGoal(){
      if(s.phase!=="look"||observing||typedOrBusy())return;
      const [id,,question]=goalInfo();
      if(question)return choice(question);
      const target=scene.sceneInteractiveObjects.find(o=>o.objectId===id);
      if(!target)return startScene(code);
      // Older saves might have been written as the family left the room.
      if(id==="t02_window"&&s.margaret_intro_played)s.second_window_trigger=true;
      if(id==="t02_margaret")s.margaret_spawn=true;
      const step=directions.indexOf(target.direction)-directions.indexOf(s.direction);
      const arrive=()=>{chrome();inspect(id)};
      if(!step)return arrive();
      turn(step===3?-1:step===-3?1:step,arrive);
    }
    function guide(waiting){
      const inner=rail.firstElementChild?.firstElementChild;
      if(!inner)return;
      if(!waiting||turning||locked)return portraits.hint(inner);
      const objects=available(s.direction).filter(o=>hotspots[o.objectId]&&!o.visualOnly);
      const current=peeking?null:goalInfo()[0];
      const target=objects.find(o=>o.objectId===current)||
        objects.find(o=>!s.exploredItems.includes(o.objectId))||objects[0];
      if(!target)return portraits.hint(inner);
      const id=target.objectId;
      const point=id==="t02_fanny"&&s.glass_broken?[35,48]:hotspots[id];
      portraits.hint(inner,()=>{if(!signal.aborted)inspect(id)},"Inspect "+target.name,...point);
    }
    function chrome(){
      const waiting=(s.phase==="look"||peeking)&&!observing;
      const hasLine=s.phase==="script"||observing, hasChoice=s.phase==="choice";
      const opened=s.phase!=="prelude";
      el.dataset.phase=s.phase;el.dataset.direction=s.direction;el.dataset.choice=s.choiceId||"";
      el.dataset.stage=s.stageId||"";el.dataset.scene=code||"T00P";
      q(".jt-top").hidden=!opened;
      el.toggleAttribute("data-observing",observing);
      el.toggleAttribute("data-hints",help&&waiting);
      for(const b of all(".jt-arrow")){
        b.hidden=!canTurn();b.disabled=typing||turning||locked||portraitPending;
        const d=directions[(directions.indexOf(s.direction)+(b===control("right")?1:3))%4];
        b.classList.toggle("unread",waiting&&!peeking&&available(d).some(o=>trigger(o)));
      }
      goal.hidden=!waiting;
      if(waiting){
        const aim=control("aim");
        aim.textContent=peeking?"Return to story":goalInfo()[1];
        aim.disabled=turning||locked;
        control("hint").hidden=code==="T04"||!available(s.direction).some(o=>!o.visualOnly);
        control("hint").textContent=help?"Hide outlines":"Show objects";
        control("hint").setAttribute("aria-pressed",String(help));
      }
      panel.hidden=!hasChoice||observing;
      tools.hidden=observing||!hasLine||s.stageId==="T00_S2"||s.stageId==="T01_WRITE"||locked||peeking;
      const look=control("peek");
      look.hidden=s.phase!=="script"||(!canExplore()&&code!=="T04");
      look.textContent=code==="T04"?"Hide text":"Look around";
      look.setAttribute("aria-pressed",String(peeking));
      el.toggleAttribute("data-peek",peeking&&!observing);
      control("previous").hidden=s.phase!=="script"||s.scriptIndex===0||s.stageId==="T01_WRITE";
      control("skip").textContent="Skip ahead";
      const room=waiting||(!observing&&s.phase==="script"&&(s.stageId==="T00_S0"||code==="T00S"));
      rail.inert=!room||typing||turning||locked;
      el.toggleAttribute("data-room",waiting);
      el.toggleAttribute("data-typing",typing);
      el.toggleAttribute("data-busy",locked||turning);
      guide(waiting);
    }
    function atBolt(){
      return code==="T03"&&(s.phase==="script"||s.phase==="silent")&&
        (s.stageId==="T03_A"&&s.scriptIndex<=6||s.stageId==="T03_B"&&s.scriptIndex<=1);
    }
    function artFor(direction){
      if(s.phase==="prelude")return "exterior";
      if(atBolt()&&direction==="forward")return "door";
      if(direction==="back"&&["T00","T00S","T01"].includes(code))return "studyDoor";
      return scene.art[direction] || scene.art.forward;
    }
    function available(dir){
      return scene?.sceneInteractiveObjects.filter(o=>o.direction===dir&&(!o.spawnGate||o.spawnGate(s))&&!o.despawnGate?.(s))||[];
    }
    function trigger(o){return scene.stages.find(st=>st.trigger===o.objectId&&st.gate(s));}
    function figure(o){
      // At the steps she is beside the player, not standing on top of the crowd.
      if(o.objectId==="t03_margaret")return '<button type="button" data-object="t03_margaret" class="jt-aside"><img alt="" src="assets/cast/urgent.webp"><span>Speak to Margaret</span></button>';
      const pose=o.poseFor?.(s)||o.scenePose;
      const image=({pose_cower_sofa_hysterical:"cower",pose_collapse_sofa_fainted:"collapse"})[pose?.poseSpriteId]||o.character;
      const clickable=!o.visualOnly&&(!pose||pose.interactive)&&!(o.objectId==="t02_margaret"&&s.margaret_intro_played);
      const tag=clickable?"button":"div";
      const attrs=clickable?' data-object="'+o.objectId+'" aria-label="'+o.name+'"':' aria-hidden="true"';
      return '<'+tag+attrs+' class="jt-person" data-pose="'+image+'" style="left:'+o.x+'%;height:'+o.height+'%"><img alt="" src="assets/cast/pose-'+image+'.webp"></'+tag+'>';
    }
    function shot(direction){
      const plate=document.createElement("div");plate.className="jt-plate";
      const opener=s.phase==="prelude",art=artFor(direction),style=sceneArt(art);
      plate.dataset.art=art;
      plate.style.cssText=style;
      const inner=document.createElement("div");inner.className="jt-inner";plate.append(inner);
      const artLayer=document.createElement("div");artLayer.className="jt-art";inner.append(artLayer);
      let effects="",polygons="";
      if(opener)effects='<i class="jt-moon"></i><i class="jt-clouds"></i><i class="jt-fog"></i><i class="jt-glow"></i>';
      if(art==="desk")effects='<div class="jt-bill"><i><svg viewBox="0 0 210 126" aria-hidden="true"><g fill="none" stroke="#5b4433"><rect x="6" y="6" width="198" height="114"/><rect x="9" y="9" width="192" height="108"/><path d="M14 40H196 M14 51H196 M14 62H196 M14 73H196 M14 84H196 M14 95H196 M27 38V94 M151 38V94 M168 38V94 M190 38V94" stroke-width=".6"/><circle cx="28" cy="25" r="10"/><circle cx="28" cy="25" r="8"/><path d="M107 113q25-20 9-12t9 2 4 1q25-3 10 4t7 0 13 2t-21 2q39-7 54-5M16 110h74" stroke-linecap="round"/></g><text x="112" y="30" text-anchor="middle" fill="#493729" font-family="Georgia, serif" font-size="14">Bill of Exchange</text></svg></i></div><i class="jt-flame"></i>';
      if(art==="window"&&(s.window_hit||s.glass_broken||el.dataset.action==="glass")){
        effects=glassMarkup;
      }
      if(art==="door"&&s.door_damaged)effects+='<i class="jt-damage"></i>';
      if(art==="letter"&&s.writing_finished)effects+='<div class="jt-envelope"><i></i></div>';
      if(s.margaret_hurt&&(art==="yard"||art==="retreat"))effects+='<i class="jt-drops"></i>';
      if(code==="T04" && ["shield","collapse"].includes(el.dataset.action)){
        const down=el.dataset.action==="collapse";
        effects+='<img class="jt-protect" data-down="'+down+'" src="assets/cast/pose-'+(down?"injured":"shield")+'.webp" alt="">';
      }
      if(!opener)for(const o of available(direction)){
        if(o.character){
          if(((s.phase==="look"||peeking) && !observing) || (el.dataset.action==="faint" && o.character==="fanny"))effects+=figure(o);
          continue;
        }
        if(o.visualOnly)continue;
        const label=' data-object="'+o.objectId+'" aria-label="'+o.name+'"';
        if(o.shape&&!(code==="T00"&&s.mother_talk_done&&o.objectId!=="t00_lamp")){
          const key=art==="openDoor"&&o.shape==="door"?"outsideDoor":art==="dayWindow"?"dayCurtain":o.shape;
          const points=shapes[key];if(!points)continue;
          polygons+='<polygon role="button" tabindex="0" points="'+points+'"'+label+'/>';
        }
      }
      inner.insertAdjacentHTML("beforeend",effects+'<svg class="jt-hits" role="group" aria-label="Scene objects" viewBox="0 0 100 100" preserveAspectRatio="none">'+polygons+'</svg>');
      if(art==="sofa"&&s.fanny_fainted&&!s.family_fade)inner.insertAdjacentHTML("beforeend",'<i class="jt-sofa-arm"></i>');
      return plate;
    }
    // Keep wide views cinematic while protecting the reachable area of every object on phones.
    function layout(){
      const w=el.clientWidth,h=el.clientHeight;
      for(const plate of rail.children){
        const art=plate.dataset.art;
        const [x1,x2,y1,y2]=({
          studyDoor:[34,70,0,100],desk:[4,79,12,86],letter:s.writing_finished?[25,74,25,92]:[25,99,1,94],
          ...parlourBounds,
          daylight:[20,100,8,90],exterior:[10,74,7,93],yard:code==="T04"?[26,81,10,100]:[26,99,10,100],shelf:[5,49,21,97],curtains:[5,90,2,94],
          retreat:[5,91,10,100],openDoor:[29,73,3,93],streetEnd:[24,73,8,90],dayWindow:[14,78,4,94]
        })[art]||[19,80,18,86];
        const size=Math.min(Math.max(w,h*16/9),w*100/(x2-x1),h*16/9*100/(y2-y1));
        const ih=size*9/16;
        const x=Math.min(0,Math.max(w-size,w/2-size*(x1+x2)/200));
        const y=ih<h?(h-ih)*.43:Math.min(0,Math.max(h-ih,h/2-ih*(y1+y2)/200));
        const pic=plate.firstElementChild;
        pic.style.cssText="width:"+size+"px;height:"+ih+"px;left:"+(size<=w?(w-size)/2:x)+"px;top:"+y+"px";
        plate.toggleAttribute("data-matte",size<w-.5||ih<h-.5);
      }
      if(el.dataset.action==="lamp")centerLamp();
    }
    function paint(){
      rail.replaceChildren(shot(s.direction));layout();
    }
    function turn(step,then){
      if(turning||locked||typing||!scene||(!then&&!canTurn()))return;
      const to=directions[(directions.indexOf(s.direction)+step+4)%4];
      if(to===s.direction){then?.();return}
      if(observing)closeObservation();
      turning=true;chrome();
      if(sound)audio?.turn();
      const old=rail.firstElementChild,added=shot(to),dir=step>0?1:-1;
      added.style.transform="translateX("+dir*100+"%)";
      rail.append(added);layout();
      const finish=()=>{
        old.remove();added.style.transform="";animation?.cancel();animation=null;
        turning=false;s.direction=to;
        if(then)return then();
        persist();chrome();
      };
      if(reduced.matches)return finish();
      animation=rail.animate([{transform:"translateX(0)"},{transform:"translateX("+(-100*dir)+"%)"}],{duration:260,easing:"cubic-bezier(.24,.68,.25,1)",fill:"both"});
      animation.onfinish=()=>{if(!signal.aborted)finish()};
    }
    function releaseType(){
      typeToken++;typing=false;
      cancelAnimationFrame(frame);
    }
    let finishText;
    function type(target,line,done){
      releaseType();
      const token=typeToken,words=line.text;
      const ink=document.createTextNode("");
      target.replaceChildren(ink);
      let cursor=0,due=performance.now();
      typing=true;
      live.textContent=words;
      if(line.speaker==="inner"&&sound)audio?.inner();
      finishText=()=>{
        if(token!==typeToken||!typing)return;
        cancelAnimationFrame(frame);typing=false;
        ink.data=words;

        chrome();done?.();
      };
      function tick(t){
        if(token!==typeToken||!typing)return;
        if(t>=due&&!document.hidden){
          let last="";
          while(cursor<words.length&&t>=due){
            const c=words[cursor++];last=c;
            due+=/[—…]/.test(c)?220:/[.!?]/.test(c)?160:c===","?60:c==="\n"?0:speed;
          }
          if(sound&&line.speaker!=="inner"&&line.speaker!=="narrator")audio?.letter(line.speaker==="worker"?"boucher":line.speaker,last);
          if(cursor===words.length)return finishText();
          ink.data=words.slice(0,cursor);

        }
        frame=requestAnimationFrame(tick);
      }
      if(reduced.matches)return finishText();
      chrome();frame=requestAnimationFrame(tick);
    }

    // Never change the URL on a visible image. Show the decoded portrait and
    // the words together, even if a click, a return or a scene cut intervenes.
    function actorFor(voice){
      return portraits.actorFor({speaker:voice,actor:voice==="margaret"?"urgent":undefined},code,"thornton");
    }
    function prepareVoice(voice){
      const actor=actorFor(voice);
      return actor==="none"?null:window.GATES_OBJECTS.picture(portraits.source(actor));
    }
    let badge;
    function setVoice(voice,ready,host,avatarHost=speech){
      const token=++voiceToken;
      // Consecutive lines from one speaker keep both images mounted.
      if(speaker && speaker.parentNode===el && !host && badge===speech &&
         avatarHost===speech && voice===el.dataset.voice && speaker.dataset.cast===actorFor(voice)){
        ready?.();
        return;
      }
      if(badge)portraits.avatar(badge,"none");
      badge=avatarHost;
      speaker?.remove();speaker=null;portraitPending=false;
      // A new scripted beat can reuse the same view as the previous inspection.
      // Rebuild the clickable cast on returning to the room, never under a line.
      if(voice)for(const figure of all(".jt-person,.jt-protect,.jt-aside"))figure.remove();
      el.dataset.voice=voice||"";
      el.dataset.actor="none";
      const cast=prepareVoice(voice);
      if(!cast){ready?.();return}
      const actor=actorFor(voice);
      const show=img=>{
        if(signal.aborted || token!==voiceToken)return;
        portraitPending=false;
        if(img){
          speaker=img;
          speaker.className="jt-speaker";
          speaker.dataset.cast=speaker.dataset.actor=actor;
          speaker.alt=voices[voice] || portraits.names[voice] || "";
          el.dataset.actor=actor;
          portraits.avatar(badge,actor);
          if(host)host.append(speaker);
          else el.insertBefore(speaker,panel);
        }
        ready?.();
      };
      if(cast.decoded)show(cast.img);
      else{
        portraitPending=true;
        chrome();
        cast.ready.then(img=>{
          if(signal.aborted||token!==voiceToken)return;
          if(img)return show(img);
          // The shared decoder evicts failed loads, so one retry is safe.
          prepareVoice(voice).ready.then(show);
        });
      }
    }
    function say(line,onDone){
      caption.hidden=true;strip.hidden=true;speech.hidden=true;
      speech.dataset.speaker=line.speaker;
      q(".jt-name").textContent=voices[line.speaker];
      setVoice(line.speaker,()=>{
        speech.hidden=false;
        type(text,line,onDone);
      });
    }
    function clear(keepSpeaker=false){
      releaseType();peeking=false;
      if(!keepSpeaker)setVoice("");
      speech.hidden=caption.hidden=strip.hidden=sleep.hidden=flame.hidden=note.hidden=true;
      cancelHold();
      delete el.dataset.action;
    }
    function restoreStage(){
      stage=scene.stages.find(t=>t.stageId===s.stageId);
      if(!stage)return false;
      lines=stage.beats(s);
      for(const voice of new Set(lines.map(l=>l.speaker))) {
        const actor=actorFor(voice);
        if(actor!=="none")window.GATES_OBJECTS.picture(portraits.source(actor),"low");
      }
      if(s.introText)lines=[s.introText,...lines];
      s.scriptIndex=Math.min(Math.max(0,s.scriptIndex||0),lines.length-1);
      return true;
    }
    function begin(st,intro=null){
      clear();
      s.stageId=st.stageId;s.introText=intro;s.scriptIndex=0;s.phase="script";
      if(st.stageId==="T01_WRITE")s.writing_started=true;
      restoreStage();
      if(scene.entryMode==="silent"){
        s.phase="silent";persist();if(rail.firstElementChild?.dataset.art!==artFor(s.direction))paint();chrome();locked=true;
        fxTimer=later(()=>{locked=false;s.phase="script";play()},reduced.matches?70:400);
      }else play();
    }
    function play(){
      const line=lines[s.scriptIndex];
      clear(!line.action && !line.finale && speaker && line.speaker===el.dataset.voice);
      s.phase="script";help=false;
      if(line.finale){
        locked=true;air.stop();chrome();persist();
        return director.ending({...film(()=>{locked=false;completeStage()}),lines});
      }
      if(line.setFlag)s[line.setFlag]=true;
      if(line.action==="glass"||line.action==="lamp"||line.action==="steps")s.direction="forward";
      if(line.action==="faint")s.direction="right";
      persist();
      el.dataset.action=line.action||"";
      if(line.sfx)cue(line.sfx);
      if(line.action==="write"){
        locked=true;chrome();
        return director.writing(film(()=>{locked=false;completeStage()}));
      }
      // Leave the same painted plate mounted between adjacent lines. Only rebuild
      // it for a change of view, objects, or a brief, silent action shot.
      if(line.setFlag||line.action==="collapse"||rail.firstElementChild?.dataset.art!==artFor(s.direction))paint();
      // Silent action cuts finish before the narrator resumes.
      if(["faint","shield","collapse"].includes(line.action)){
        locked=true;chrome();
        fxTimer=later(()=>{
          locked=false;delete el.dataset.action;say(line);
        },line.action==="collapse"?1250:reduced.matches?450:820);
        return;
      }
      if(line.action==="sleep"){
        sleep.textContent=line.text;sleep.hidden=false;chrome();sleep.focus({preventScroll:true});return;
      }
      if(line.action==="lamp")return approachLamp(line);
      if(line.action==="glass"){
        locked=true;chrome();cue("glass");
        fxTimer=later(()=>{
          locked=false;delete el.dataset.action;cue("pebble");say(line);
        },reduced.matches?40:1200);
        return;
      }
      if(line.action==="steps")for(let i=0;i<(s.stageId==="T03_A"?3:5);i++)later(()=>cue("step"),i*185);
      say(line);
    }
    function centerLamp(){
        const picture=rail.querySelector(".jt-inner");
        const flameX=.153,flameY=.42;
        const aim=el.clientHeight<500?.35:.39;
        const scale=Math.max(1.6,Math.min(3.7,el.clientHeight*.89/picture.offsetHeight*1.6));
        const dx=el.clientWidth/2-picture.offsetLeft-flameX*picture.offsetWidth;
        const dy=el.clientHeight*aim-picture.offsetTop-flameY*picture.offsetHeight;
        picture.style.setProperty("--center","translate("+dx+"px,"+dy+"px) scale("+scale+")");
        flame.style.top=aim*100+"%";
    }
    function approachLamp(line){
      centerLamp();locked=true;chrome();
      fxTimer=later(()=>{
        locked=false;
        say(line,()=>{
          flame.hidden=note.hidden=false;
          flame.focus({preventScroll:true});persist();
        });
      },reduced.matches?0:1400);
    }
    function cancelHold(){
      cancelAnimationFrame(holdFrame);holding=0;
      el.style.removeProperty("--pressure");
      flame.classList.remove("pressing");
    }
    function press(event){
      if(flame.hidden||holding||locked)return;
      event.preventDefault();unlock();
      if(event.pointerId!==undefined)flame.setPointerCapture(event.pointerId);
      holding=performance.now();flame.classList.add("pressing");
      function advanceHold(t){
        if(!holding||signal.aborted)return;
        const progress=Math.min(1,Math.max(0,(t-holding)/600));
        el.style.setProperty("--pressure",String(Math.pow(progress,1.35)));
        if(progress<1){holdFrame=requestAnimationFrame(advanceHold);return}
        s.exploredItems=[...new Set([...s.exploredItems,"t00_lamp"])];
        cue("extinguish");locked=true;note.hidden=true;flame.hidden=true;chrome();
        later(()=>{locked=false;completeStage()},reduced.matches?0:270);
      }
      holdFrame=requestAnimationFrame(advanceHold);
    }
    flame.addEventListener("pointerdown",press,{signal});
    flame.addEventListener("keydown",e=>{if(!e.repeat&&[" ","Enter"].includes(e.key))press(e)},{signal});
    for(const name of ["pointerup","pointercancel","keyup","blur"])flame.addEventListener(name,()=>{if(!locked)cancelHold()},{signal});
    function startScene(to){
      clear();code=to;scene=scenes[code];s.sceneId=scene.sceneId;s.direction="forward";
      s.choiceId=null;s.stageId="";s.introText=null;s.scriptIndex=0;s.phase="look";
      paint();ambience();prepareRoom();
      const first=scene.stages.find(st=>st.trigger==="auto"&&st.gate(s));
      if(first)begin(first);else wait();
    }
    function wait(){
      clear();help=false;s.phase="look";s.stageId="";s.scriptIndex=0;s.introText=null;
      el.removeAttribute("data-action");paint();persist();chrome();
      el.focus({preventScroll:true});
      if(!reduced.matches){
        el.classList.add("jt-peek");
        later(()=>el.classList.remove("jt-peek"),1350);
      }
    }
    function choice(id){
      clear();observing=false;
      if(id==="TQ4")s.direction="forward";
      s.phase="choice";s.choiceId=id;
      const node=nodes[id],buttons=q(".jt-choices > div");
      q(".jt-choices h2").textContent=api.questionFor(id,s);
      buttons.replaceChildren();
      if(s.revisiting&&id==="TQ1")q(".jt-choices h2").textContent="The workers are on strike again. What will you do now?";
      for(const option of node.options){
        if(s.revisiting&&option.id==="raise_wage")continue;
        const b=document.createElement("button");
        b.dataset.answer=option.id;
        const label=document.createElement("strong"),desc=document.createElement("span");
        label.textContent=option.label;desc.textContent=option.desc;
        b.append(label,desc);buttons.append(b);
      }
      paint();persist();chrome();el.focus({preventScroll:true});
    }
    function branchFilm(){
      clear();locked=true;chrome();air.stop();
      director.factory({...film(()=>{
        const next=s.nextScene;
        s.nextScene=null;s.branchChoice=null;s.branchIndex=0;locked=false;
        if(next==="repeat"){
          s.revisiting=true;
          choice("TQ1");
        }else startScene(next);
      }),choice:s.branchChoice});
    }
    function answer(id){
      const key=s.choiceId,node=nodes[key];
      const option=node?.options.find(o=>o.id===id);
      if(!option||s.phase!=="choice"||(s.revisiting&&id==="raise_wage"))return;
      if(s.revisiting&&key==="TQ1"){
        s.q1_replay_choice=id;s.revisiting=false;
      }else{
        s.answers={...s.answers,[key]:id};s[node.flag]=id;
      }
      s.choicesMade=Object.keys(s.answers).length;
      s.nextScene=key==="TQ2"?"repeat":option.next;
      if(key==="TQ1"||key==="TQ2"){
        s.phase="branch";s.branchChoice=id;s.branchIndex=0;
        persist();return branchFilm();
      }
      s.phase="between";locked=true;
      persist();chrome();
      const done=()=>{locked=false;const next=s.nextScene;s.nextScene=null;startScene(next)};
      if(reduced.matches)return done();
      el.classList.add("jt-out");
      fxTimer=later(()=>{done();el.classList.remove("jt-out")},320);
    }
    function completeStage(){
      clear();
      for(const line of lines)if(line.setFlag)s[line.setFlag]=true;
      const end=stage.onEnd;
      for(const flag of end.setFlags||[])s[flag]=true;
      if(end.finish){
        s.phase="complete";s.closure=api.closure(s).join(" ");
        locked=true;
        onFinish({...s});
        return;
      }
      if(end.nextScene){
        if(reduced.matches)return startScene(end.nextScene);
        locked=true;chrome();el.classList.add("jt-out");
        return later(()=>{locked=false;el.classList.remove("jt-out");startScene(end.nextScene)},320);
      }
      if(end.allowLookAround){s.direction="forward";return wait()}
      if(end.openChoice){
        if(end.openChoice==="TQ3")s.direction="forward";
        return choice(end.openChoice);
      }
      const proceed=()=>end.nextStage?begin(scene.stages.find(st=>st.stageId===end.nextStage)):wait();
      if(end.autoTurnTo){
        locked=true;chrome();cue("knock");
        later(()=>cue("knock"),400);
        later(()=>{locked=false;turn(2,proceed)},reduced.matches?0:650);
      }else proceed();
    }
    function next(){
      if(s.phase!=="script"||observing||typing||locked||turning||peeking||portraitPending)return;
      if(s.stageId==="T00_S2"){
        if(s.scriptIndex!==0)return;
        s.scriptIndex=1;s.direction="forward";persist();
        sleep.hidden=true;locked=true;chrome();el.classList.add("jt-returning");
        later(()=>{locked=false;el.classList.remove("jt-returning");play()},reduced.matches?0:700);
        return;
      }
      if(s.scriptIndex>=lines.length-1)return completeStage();
      s.scriptIndex++;play();
    }
    function inspect(id){
      if(typedOrBusy()||observing||rail.inert)return;
      const o=available(s.direction).find(x=>x.objectId===id&&!x.visualOnly);
      if(!o||(id==="t02_margaret"&&s.margaret_intro_played))return;
      const active=s.phase==="look"?trigger(o):null;
      const seen=s.exploredItems.includes(id);
      if(!seen)s.exploredItems=[...s.exploredItems,id];
      let message=o.textAfter?.find(rule=>s[rule.flag])?.text||(seen?o.repeatClickText:o.firstClickText)||o.firstClickText;
      if(!seen&&o.character){
        const who=o.character==="mother"?"mother":o.character;
        s.characterRelations={...s.characterRelations,[who]:s.characterRelations[who]+1};
      }
      let voice=(seen&&o.repeatSpeaker)||o.speaker||"narrator";
      if(o.clickSequence){
        const count=s[o.inspectCountKey]||0;s[o.inspectCountKey]=count+1;
        const item=o.clickSequence[Math.min(count,o.clickSequence.length-1)];
        voice=item.speaker;message=item.text;
        if(id==="t03_door"&&s.door_damaged)message+=" "+o.textAfter[0].text;
      }
      if(id==="t01_letter")s.letter_read=true;
      if(active)return begin(active,o.skipIntro?null:{speaker:voice,text:message});
      persist();
      observing=true;grace=0;
      if(o.clickOutput==="dialog"||voice!=="narrator")say({speaker:voice,text:message});
      else{
        strip.hidden=false;strip.textContent=message;speech.hidden=true;setVoice(voice);
        live.textContent=message;
      }
      chrome();
    }
    function restoreLine(){
      const current=lines[s.scriptIndex];
      speech.dataset.speaker=current.speaker;
      q(".jt-name").textContent=voices[current.speaker];
      setVoice(current.speaker,()=>{
        text.textContent=live.textContent=current.text;speech.hidden=false;chrome();
      });
    }
    function closeObservation(){
      observing=false;strip.hidden=true;speech.hidden=true;setVoice("");
      if(s.phase==="script"&&!peeking)return restoreLine();
      paint();chrome();
    }
    function peek(){
      if(peeking){
        peeking=false;help=false;s.direction=storyDirection;
        paint();restoreLine();
      }else{
        if(!canExplore()&&code!=="T04")return;
        peeking=true;storyDirection=s.direction;
        speech.hidden=true;setVoice("");paint();chrome();
      }
      el.focus({preventScroll:true});
    }
    async function opener(){
      s.phase="prelude";setVoice("narrator");locked=true;chrome();
      const opening=window.GATES_OBJECTS.picture("assets/novel/night-v6.webp");
      if(!opening.decoded)await opening.ready;
      if(signal.aborted)return;
      paint();caption.hidden=false;caption.textContent="";persist();ambience();
      study.hidden=false;
      if(reduced.matches){caption.textContent=api.prelude;return}
      let elapsed=0,previous=performance.now(),shot=0;
      const marks=[[2100,"dog"],[5000,"watch"],[7300,"dog"]];
      const update=now=>{
        if(signal.aborted)return;
        if(!document.hidden)elapsed+=Math.max(0,Math.min(now-previous,140));
        previous=now;
        if(shot<marks.length&&elapsed>=marks[shot][0])cue(marks[shot++][1]);
        const count=Math.max(0,Math.floor((elapsed-500)/33));
        if(caption.textContent.length!==Math.min(count,api.prelude.length))caption.textContent=api.prelude.slice(0,count);
        if(elapsed<9000)frame=requestAnimationFrame(update);
        else caption.textContent=api.prelude;
      };
      frame=requestAnimationFrame(update);
    }
    function exitOpener(){
      cancelAnimationFrame(frame);study.hidden=true;
      s.prelude_played=true;locked=false;
      startScene("T00");
    }
    function typedOrBusy(){return typing||turning||locked;}
    function handle(action,objectId,answerId){
      if(signal.aborted)return;
      if(action==="speed"||action==="sound"){
        if(action==="sound")sound=!sound;
        else speed=({20:50,33:20,50:33})[speed];
        try{localStorage.setItem(prefsKey,JSON.stringify({sound,speed}))}catch{}
        prefsUI();if(sound){unlock();ambience()}else air.stop();
        return;
      }
      if(s.phase==="prelude"){
        if(action==="study"&&!study.hidden)exitOpener();
        return;
      }
      if(locked||turning||portraitPending)return;
      if(action==="left"||action==="right")return turn(action==="left"?-1:1);
      if(action==="aim"&&!observing)return peeking?peek():followGoal();
      if(action==="skip"&&s.phase==="script"&&!observing&&s.stageId!=="T00_S2"){
        if(s.stageId==="T02_S1"&&!s.glass_broken){
          s.scriptIndex=lines.findIndex(l=>l.action==="glass");return play();
        }
        if(code==="T04"){
          const start=lines.findIndex(l=>l.finale);
          for(let k=0;k<start;k++)if(lines[k].setFlag)s[lines[k].setFlag]=true;
          s.scriptIndex=start;paint();return play();
        }
        return completeStage();
      }
      if(action==="previous"){
        if(observing||peeking||s.phase!=="script"||s.scriptIndex<=0||s.stageId==="T00_S2")return;
        const flag=lines[s.scriptIndex].setFlag;
        if(flag)s[flag]=false;
        s.scriptIndex--;if(flag)paint();
        return play();
      }
      if(typing){finishText();grace=performance.now()+100;if(action!=="peek")return}
      if(observing)return closeObservation();
      if(action==="peek"&&s.phase==="script")return peek();
      if(action==="hint"){
        help=!help;
        el.classList.remove("jt-peek");return chrome();
      }
      if(action==="bed")return next();
      if(answerId)return answer(answerId);
      if(objectId)return inspect(objectId);
      if(s.stageId==="T00_S2"&&action!=="bed")return;
      if(action==="next"||performance.now()>=grace){
        grace=performance.now()+100;next();
      }
    }
    el.addEventListener("pointerdown",()=>{unlock();air.resume()},{signal,passive:true});
    el.addEventListener("click",e=>{
      const target=e.target.closest("[data-action],[data-object],[data-answer],a");
      if(target?.matches("a"))return;
      const d=target&&target!==el?target.dataset:{};
      handle(d.action,d.object,d.answer);
    },{signal});
    el.addEventListener("keydown",e=>{
      if(e.repeat||e.altKey||e.metaKey||e.ctrlKey||el.dataset.cinema)return;
      if(e.key==="ArrowRight"||e.key==="ArrowLeft"){
        e.preventDefault();
        if(canTurn())handle(e.key==="ArrowRight"?"right":"left");
        else if(observing){releaseType();closeObservation()}
        else if(s.phase==="script")handle(e.key==="ArrowRight"?"next":"previous");
      }else if(e.key===" "||e.key==="Enter"){
        if(e.target.closest("a,button"))return;
        e.preventDefault();unlock();air.resume();
        const id=e.target.dataset.object;
        handle(id?"":s.phase==="prelude"?"study":s.phase==="look"||peeking?"aim":"next",id);
      }else if(e.key==="Escape"){
        if(observing){releaseType();closeObservation()}
        else if(peeking&&!turning&&!portraitPending)peek();
      }
    },{signal});
    let swipe;
    el.addEventListener("touchstart",e=>{swipe=e.touches[0]},{signal,passive:true});
    el.addEventListener("touchend",e=>{
      if(!swipe||!canTurn())return;
      const end=e.changedTouches[0],dx=end.clientX-swipe.clientX,dy=end.clientY-swipe.clientY;
      swipe=null;if(Math.abs(dx)>58&&Math.abs(dx)>Math.abs(dy)*1.5){e.preventDefault();handle(dx<0?"right":"left")}
    },{signal,passive:false});
    const ro=new ResizeObserver(layout);ro.observe(el);
    document.addEventListener("visibilitychange",()=>{
      if(document.hidden)air.pause();else air.resume();
    },{signal});
    prefsUI();el.focus({preventScroll:true});unlock();
    if(s.phase==="prelude")preload("assets/novel/study-v6.webp");
    else prepareRoom();
    if(s.phase==="branch"&&s.branchChoice)branchFilm();
    else if(s.phase==="between"&&scenes[s.nextScene])startScene(s.nextScene);
    else if(!scene||s.phase==="prelude"){if(s.prelude_played)exitOpener();else opener()}
    else{
      paint();ambience();
      if(s.phase==="choice"&&nodes[s.choiceId])choice(s.choiceId);
      else if(s.phase==="look"){
        wait();
      }
      else if(restoreStage())play();
      else startScene(code);
    }
    return ()=>{
      ac.abort();releaseType();cancelHold();ro.disconnect();animation?.cancel();air.destroy();clips.clear();
      for(const t of timers)clearTimeout(t);
      el.remove();
    };
  }

  // A single, reusable buffer and quiet envelopes. No new audio graph per animation frame.
  function makeAmbience(){
    let ctx,buf,bus,bed,mode;
    function stop(){
      if(bed){bed.stop();bed=null}
      if(bus)bus.gain.value=0;
      mode=null;
    }
    function init(){
      if(ctx)return true;
      try{
        ctx=new (window.AudioContext||window.webkitAudioContext)();
        bus=ctx.createGain();bus.connect(ctx.destination);
        buf=ctx.createBuffer(1,Math.floor(ctx.sampleRate*2.4),ctx.sampleRate);
        const data=buf.getChannelData(0);
        for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1;
        return true;
      }catch{return false}
    }
    function tone(freq,end,span,amp,dt=0,kind="sine"){
      const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+dt;
      o.type=kind;
      o.frequency.setValueAtTime(freq,t);o.frequency.exponentialRampToValueAtTime(end,t+span);
      g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(amp,t+Math.min(.02,span/3));g.gain.exponentialRampToValueAtTime(.0001,t+span);
      o.connect(g);g.connect(bus);o.start(t);o.stop(t+span+.01);
    }
    function noise(freq,amp,span,dt=0){
      const o=ctx.createBufferSource(),g=ctx.createGain(),filter=ctx.createBiquadFilter(),t=ctx.currentTime+dt;
      o.buffer=buf;filter.type="lowpass";filter.frequency.value=freq;
      if(!span){o.loop=true;g.gain.value=amp}
      else{
        g.gain.setValueAtTime(.0001,t);
        g.gain.linearRampToValueAtTime(amp,t+span*.1);
        g.gain.exponentialRampToValueAtTime(.0001,t+span);
      }
      o.connect(filter);filter.connect(g);g.connect(bus);o.start(t);
      if(span)o.stop(t+span+.01);
      return o;
    }
    return {
      context(){return ctx},
      start(next){
        if(mode===next||!init())return;
        stop();mode=next;bus.gain.value=1;
        bed=noise(next==="night"?285:next==="study"?125:405,next==="crowd"?.13:.07);
      },
      play(name,boost){
        if(!ctx||ctx.state!=="running")return;
        switch(name){
          case "dog":tone(255,105,.2,.018,0,"triangle");tone(220,110,.22,.012,.19,"triangle");break;
          case "watch":tone(900,710,.17,.021);noise(2200,.013,.1);break;
          case "knock":noise(260,.5*boost,.45);tone(90,48,.4,.13*boost);break;
          case "seal":noise(370,.26,.12);break;
          case "paper":noise(3300,.04,.4);noise(2000,.07,.43,.17);break;
          case "roar":noise(710,.25,1.6);noise(450,.19,1.8,.21);break;
          case "gate":noise(720,.4,.63);tone(133,38,.64,.21,.06);noise(230,.44,.51,.2);break;
          case "step":tone(104,49,.14,.09);noise(480,.05,.11);break;
          case "wood":tone(135,90,.4,.06,0,"triangle");noise(470,.16,.46);break;
          case "glass":noise(7100,.17,.21);for(let k=0;k<10;k++)tone(1780+210*k,1740+210*k,.29,.022,k*.068);break;
          case "impact":tone(138,49,.16,.13);tone(2170,2050,.78,.012,.02);break;
          case "horses":for(let k=0;k<11;k++){const t=k*.15+(k%2)*.052;tone(220,84,.11,.05+k*.005,t);noise(1100,.06+k*.008,.088,t)}break;
        }
      },
      stop,pause(){ctx?.suspend().catch(()=>{})},
      resume(){if(ctx?.state==="suspended")ctx.resume().catch(()=>{})},
      destroy(){stop();ctx?.close().catch(()=>{})}
    };
  }
  api.mount=mount;
})();
