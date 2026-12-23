// Coordinates follow the artwork, not the viewport. All shapes share the art's transform.
(() => {
  "use strict";
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const audio=window.GATES_EXPLORE_AUDIO;
  const dirs=["forward","right","back","left"];
  // Share decoded pictures between the stage and Look around. The browser may
  // paint the top rows of a WebP long before the rest arrives on a slow link.
  const pictures=new Map();
  function picture(src,priority="high"){
    let item=pictures.get(src);
    if(item){
      if(priority==="high")item.img.fetchPriority=priority;
      pictures.delete(src);
      pictures.set(src,item);
      return item;
    }
    const img=new Image();
    item={img,decoded:false};
    img.fetchPriority=priority;
    img.decoding="async";
    img.src=src;
    const ready=img.decode ? img.decode() : new Promise((resolve,reject)=>{
      img.onload=resolve;
      img.onerror=reject;
    });
    item.ready=ready.then(()=>{
      item.decoded=true;
      return img;
    },()=>{
      if(pictures.get(src)===item)pictures.delete(src);
      return null;
    });
    pictures.set(src,item);
    if(pictures.size>7)pictures.delete(pictures.keys().next().value);
    return item;
  }
  const imageFor=map=>map.src || "assets/novel/"+(map.tile!=null ? "md-"+map.tile : map.bg)+".webp";
  const icon='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" aria-hidden="true"><path d="M2 12q10-16 20 0-10 16-20 0Z"/><circle cx="12" cy="12" r="3"/></svg>';
  const homeMap={
    src:"assets/street.webp",ratio:2,items:[
      {label:"The mill gates",text:"Behind these gates stand the cotton mill and John Thornton’s house. The workers will gather in the yard between them.",
       points:"45.9,45.7 47.2,42 48.5,40.7 50,39 52,38.6 54,37 56,36.3 58,36 59.2,34.6 60,36.4 63,38.4 65,40.4 67,43.8 69.8,47.6 70.5,50.5 70.5,81 46,83"},
      {label:"The gas lamp",text:"The gate is shut. Beyond it, rows of windows still glow. Thornton has brought in workers from Ireland to keep the mill running.",
       points:"41.5,18.2 42,18.3 42,20.2 43.45,23.9 43,24.5 42.5,29.4 42,30.7 42.1,32 41.1,32 41.2,30.4 40.7,29.1 40.2,24.6 39.7,24.3 41.3,20"},
      {label:"Marlborough Mills",text:"For Thornton, each idle day costs money. For a family like Boucher’s, a day without wages can mean a day without bread.",
       points:"45.9,0 56.5,0 62.5,1.8 66.4,4.8 70.8,14.1 71,38.6 68.2,41.1 63,34.3 59.4,32 51.8,36.2 46,39.7"},
      {label:"The chimneys",text:"Milton is a northern mill town. Margaret came here from the countryside. Even through an open window she smells coal smoke.",
       points:"77.6,48.6 78.7,12.8 78.2,10.9 78.4,8.8 79.7,8.3 80.9,9.3 80.5,12.8 81.1,46 82.5,47.5 83,31.7 82.9,30.1 84.1,29.5 84.6,31.2 84.5,48 77.8,49"}
    ]
  };
  const details={
    medicine:["The medicine bottle",0,"46.7,13.6 48,12.8 51,12.5 53,12.9 54.4,13.6 53.8,19.8 55.5,21 55.6,23.1 54.5,24.1 54.5,31.4 55.4,33 57.4,34.6 59,37.3 60.4,41.7 60.9,45.4 60.6,86 60,88.3 57.5,90.3 53.7,91.5 48,91.5 44,90.3 41.3,88.5 40.4,85.9 40.4,43 41.5,39 43.2,36 45.7,33.8 46.6,32 46.6,24 45.3,23 45.4,20.4 47.1,19.9"],
    bread:["Bread for the walk",1,"25.1,66.4 25.8,61.1 28.4,55 30.7,50.6 35.3,45.9 38,44.6 39.8,43.5 42,43.4 44,42 49,42.8 53.4,44.3 52.8,46.1 53.7,48.1 53,51.4 54.8,55 57.1,56.5 58,60.6 57.2,63.4 57.9,67.6 54,70.5 51.5,69.7 50.3,72.6 46,72 43.8,74.2 40,76.4 33.7,74 27.4,71 25.4,69.4"],
    gate:["The iron bolt",2,"32,44 33,41.5 42,41 42,33 47.9,33 48,47 56,47 56,33 61,33 61.7,47.2 80.9,47.4 82.4,45.3 84,44.4 86.6,45.4 87.5,49.2 87.2,53.8 85,56.7 82.6,56.4 81.5,54 61.6,54.1 61,71.2 56,71 56,54 48,54 48,71.1 42,71.2 42,60 33.6,60 32,57"],
    window:["The open window",null,"26,0 78,0 79,82 22,81 23,65 31,44 38,18 40,0"],
    stone:["The stone",3,"42.3,53.8 42.4,50 44,47.1 45.6,43.4 47,40.7 48.6,40.3 52.5,42.8 54.1,45 54.7,47.7 54.2,51.5 52,56 50.6,57.8 47.5,58.5 44.6,58.3 42.9,56.4"]
  };
  function memoryMap(line) {
    const [label,tile,points]=details[line.inspect];
    const stone=line.inspect==="stone";
    return {bg:line.bg,tile,inspect:line.inspect,items:[{label,points,id:line.inspect,
      memory:stone?null:line.memory,text:stone?"A small stone rests in an open hand. You can’t see the man’s face.":line.memory[0].text}]};
  }
  // Optional observations follow Margaret's current location. The four
  // bedside memories and the iron bolt are still separate script stops.
  const rooms={
    m00:{bg:"quiet-bedroom",items:[
      {label:"The candle",points:"62,28 70,28 70,45 62,45",text:"The candle is close enough to light the bed without lighting the whole room."},
      {label:"The window",points:"1,1 19,1 19,55 1,58",text:"A little blue light still comes through the curtains."}
    ]},
    porter:{bg:"quiet-gate",items:[
      {label:"The gates",points:"19,0 34,0 34,82 19,88",text:"The iron gates open towards the mill."},
      {label:"The mill",points:"35,0 48,0 69,30 69,60 35,66",text:"Rows of identical windows run the length of the yard."}
    ]},
    "jt-details-3":{bg:"jt-details-3",items:[
      {label:"The window",points:"6,0 42,0 42,58 6,58",text:"The drawing room looks out over the yard."},
      {label:"The table",points:"35,54 74,54 74,92 35,92",text:"The table stands a few steps from the window."}
    ]},
    "jt-house-2":{bg:"jt-house-2",items:[
      {label:"The sofa",points:"3,46 12,43 43,43 53,51 50,86 7,86",text:"The high back of the sofa faces away from the window."},
      {label:"The fireplace",points:"62,29 93,29 93,84 62,84",text:"The hearth is dark."}
    ]},
    "jt-house-0":{bg:"jt-house-0",items:[
      {label:"The door",points:"33,7 43,1 79,1 83,10 83,89 33,89",text:"The heavy door opens onto the steps."}
    ]},
    lock:{bg:"lock",items:[
      {label:"The bolt",points:"60,39 73,39 73,54 60,54",text:"The bolt can only be drawn from this side."}
    ]},
    "jt-house-3":{bg:"jt-house-3",items:[
      {label:"The crowd",points:"34,57 65,57 65,94 34,94",text:"The men at the front barely have room to step back."}
    ]}
  };
  function contextMap(sceneId,bg){
    if(!/^MD0[1-4]$/.test(sceneId))return null;
    if(bg==="raised")return window.GATES_OBJECT_MAPS?.BD04.variants.raised;
    return rooms[bg];
  }
  // Keep each painted detail tied to its location. The close-ups are
  // voluntary inspection views, separate from the narrator's empty stage.
  function boucherViews(sceneId,bg,embedded=false){
    const {BD01:room,BD02:visit,BD03:street,BD04:steps,JD01R:gates}=window.GATES_OBJECT_MAPS;
    const old=window.GATES_ROLES.boucher.scenes[sceneId]?.explore;
    const item=(label,points,text)=>({label,points,text});
    const restore=(entry,i)=>old?.[i]?{...entry,...old[i]}:entry;
    const view=(bg,...items)=>({bg,items});
    const bowl=item("The empty bowl","17,71 29,70 27,81 20,83",visit.items[1].text);
    const bed=room.items[1];
    const coins=item("The coins","24,84 35,80 37,86 31,90 24,89","A few coins lie beside the lamp. Every penny has to stretch to another meal.");
    const mill=window.GATES_ROLES.boucher.scenes.BD02.explore[1];
    const gate=item("The gates",gates.items[0].points,"Beyond the iron bars, Thornton’s mill can still run without the strikers.");
    const crowd={...street.items[0],points:gates.items[1].points};
    const places={
      home:room,"boucher-family":room.family,visit,street,shield:steps,...steps.variants,
      cupboard:view("cupboard",item("The shelves","28,10 76,9 77,90 27,91","Three bare shelves. Everything the family could pawn has already gone.")),
      "bread-gift":view("bread-gift",item("The bread","46,31 57,29 65,38 69,55 60,56 46,43","Higgins and the Hales have shared what they can. Boucher divides the loaf among his family.")),
      coins:view("coins",coins,{...mill,points:"40,1 63,1 62,52 40,53"}),
      hearth:view("hearth",item("The teapot","63,58 68,54 74,57 72,68 65,68","The teapot stands beside the lamp on Higgins’s kitchen table."),{...mill,points:"66,16 84,13 84,51 66,52"}),
      alley:view("alley",item("The workers","30,48 39,36 58,46 58,63 43,93 32,94","The men walk in single file between the mill walls."),{...mill,points:"42,22 53,12 65,36 59,44 43,36"}),
      twilight:view("twilight",item("The street lamp","77,11 81,2 86,11 83,82 79,82","The lamp casts a narrow pool of light on the wet cobbles."),item("The window","22,17 31,23 31,59 22,58","A light still burns behind the curtain.")),
      mill:view("mill",item("The loom","51,37 88,14 89,79 80,92 52,74","The cotton threads run side by side through the loom.")),
      gates:view("gates",gate,crowd),
      aftermath:view("aftermath",item("The doorway","62,42 85,36 94,51 77,56 72,79 55,79","Thornton steadies Margaret as she leans against the doorway.")),
      "jt-views-3":view("jt-views-3",item("The open gates","40,23 69,23 69,54 39,56","The workers are leaving through the open gates."),item("The steps","25,90 73,90 77,99 23,99","From the steps, there is a clear view across the yard again.")),
      yard:view("yard",item("The bent gate",window.GATES_VIEW_SHAPES.t04_bent_gate,"The iron bars have bent under the pressure of the crowd."),item("The clog",window.GATES_VIEW_SHAPES.t04_stones,"A wooden clog lies on the cobbles."))
    };
    const select=(...keys)=>[...new Set([bg,...keys])].filter(key=>keys.includes(key)).map(key=>places[key]);
    // On the story path show only the scene just described, without later shots.
    if(embedded && sceneId!=="BD01")return [places[bg]];
    switch(sceneId){
      case "BD01":{
        const extra=["mill","twilight","alley","coins","bread-gift"].includes(bg)?[bg]:[];
        return select("boucher-family","cupboard",...extra);
      }
      case "BD02":return select("visit",["alley","twilight","hearth"].includes(bg)?bg:"coins");
      case "BD03":return bg==="gates"?select("street","gates"):[street];
      case "BD04":
        // Only show the event the reader has reached on this branch.
        if(bg==="jt-views-3")return [places[bg]];
        if(bg==="aftermath")return [places.aftermath];
        if(bg==="master-steps")return [places[bg]];
        if(bg==="raised")return select("master-steps","raised");
        return select("shield","master-steps","raised");
      // Previous editions have their own observation text and decision IDs.
      case "home":return [view("home",restore(bowl,0),restore(bed,1)),places.cupboard];
      case "neighbors":return [visit,room];
      case "work":return [places.mill,places.alley];
      case "higgins":return [view("hearth",restore(places.hearth.items[0],0)),view("lock",restore(rooms.lock.items[0],1))];
      case "news":return select("street","gates");
      case "yard":return [steps,places["master-steps"]];
      case "B01":
        places.coins=view("coins",restore(coins,0));
        places.home=view("home",restore(bed,1));
        return select("coins","home");
      case "B02":return [view("twilight",...places.twilight.items.map(restore))];
      case "B03":return [view("gates",restore(gate,0)),view("street",restore(street.items[1],1))];
      case "B04":return [view("shield",restore(steps.items[1],0)),view("lock",restore(rooms.lock.items[0],1))];
      case "B05":return bg==="yard" || bg==="twilight"?[places[bg]]:[places.aftermath];
      default:return [places[bg] || room];
    }
  }
  function viewsFor(draft, target, trigger) {
    const data=window.VN_OBSERVE.encounter(draft.scene,target,trigger);
    return data.views.map((bg,i)=>({bg,cast:bg==="doorway"?[{actor:"mother",x:75,height:87}]:[],
      items:data.items.filter(it=>it.direction===dirs[i]).map(it=>({...it,points:window.GATES_VIEW_SHAPES[it.id]}))
    }));
  }
  function attach(plate,items,select) {
    const ns="http://www.w3.org/2000/svg";
    const svg=document.createElementNS(ns,"svg");
    svg.setAttribute("viewBox","0 0 100 100");
    svg.setAttribute("preserveAspectRatio","none");
    svg.classList.add("lo-paths");
    items.forEach((item,i)=>{
      const poly=document.createElementNS(ns,"polygon");
      poly.setAttribute("role","button");
      poly.setAttribute("tabindex","0");
      poly.setAttribute("points",item.points);
      poly.setAttribute("aria-label",item.label);
      poly.setAttribute("aria-pressed","false");
      poly.dataset.object=item.id||String(i);
      if(item.key) poly.dataset.vn="interact";
      svg.append(poly);
      poly.addEventListener("click",e=>{e.stopPropagation();select(item,poly,i)});
      poly.addEventListener("keydown",e=>{
        if(e.key==="Enter" || e.key===" "){e.preventDefault();e.stopPropagation();select(item,poly,i)}
      });
    });
    plate.append(svg);
  }

  function open(parent,config) {
    const {views,home,script,marker,embedded}=config;
    const canContinue=marker || embedded;
    const host=document.createElement("section");
    host.className="lo-view"+(script?" vn-observation":"");
    host.setAttribute("role","dialog");
    host.setAttribute("aria-modal","true");
    host.setAttribute("aria-label","Look around");
    host.tabIndex=-1;
    const prev=document.activeElement;
    const behind=[...parent.children].filter(e=>!e.inert);
    behind.forEach(e=>e.inert=true);
    parent.append(host);
    const abort=new AbortController(), {signal}=abort;
    const sound = !home && audio;
    const q=sel=>host.querySelector(sel);
    let face=0, page=0, active=null, reading=null, busy=false, show=false, hintTimer, hideTimer, pan;
    const cache=new Set(),visited=new Set(),ready=new WeakMap();
    const multiple=views.length>1;
    const nav=multiple?'<button class="vo-arrow lo-turn" data-direction="left" aria-label="Turn left">‹<i></i></button><button class="vo-arrow lo-turn" data-direction="right" aria-label="Turn right">›<i></i></button>':'';
    host.innerHTML='<div class="lo-rail"></div><div class="lo-tools"><button class="lo-back"></button><button class="lo-reveal">'+icon+'<span>Show objects</span></button></div>'+nav+
      '<div class="lo-cue"><button class="lo-action" type="button"></button>'+(canContinue?'<button class="lo-proceed">Continue</button>':'')+'</div>'+
      '<aside class="lo-card" hidden aria-live="polite"><b></b><button class="lo-close" aria-label="Close description">×</button><p></p><button class="lo-read"></button></aside>';
    const card=q(".lo-card"), rail=q(".lo-rail");
    q(".lo-back").textContent=home?"Back to home":canContinue||script?"Previous line":"Back to story";
    host.toggleAttribute("data-embedded",!!embedded);
    host.toggleAttribute('data-home',!!home);
    const gallery=multiple && !script;
    if(gallery){
      host.setAttribute("data-gallery","");
      const status=document.createElement("span");
      status.className="lo-counter";
      status.setAttribute("role","status");
      q(".lo-tools").append(status);
    }
    host.dataset.inspect=marker?.inspect||"";
    const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
    function place(){
      if(!active || !active.isConnected || card.hidden)return;
      const box=host.getBoundingClientRect(), b=active.getBoundingClientRect();
      const r={left:b.left-box.left,right:b.right-box.left,top:b.top-box.top,bottom:b.bottom-box.top};
      const w=card.offsetWidth,h=card.offsetHeight,W=box.width,H=box.height;
      const mx=(r.left+r.right)/2,my=(r.top+r.bottom)/2;
      const top=q(".lo-tools").getBoundingClientRect().bottom-box.top+10, bottom=H-12;
      const side=multiple?67:14;
      const choices=[
        [r.right+18,my-h/2,W-r.right-18-w-side],
        [r.left-18-w,my-h/2,r.left-w-18-side],
        [mx-w/2,r.top-h-18,r.top-h-18-top],
        [mx-w/2,r.bottom+18,bottom-r.bottom-18-h]
      ];
      // Keep nearby objects visible when the phone is held upright.
      if(W/H<.8 && !marker && !home && my>H/2)choices.unshift(choices.pop());
      const [x,y]=choices.find(c=>c[2]>=0) || choices.sort((a,b)=>b[2]-a[2])[0];
      const edge=W-2*side<w?12:side;
      card.style.left=clamp(x,edge,W-w-edge)+"px";
      card.style.top=clamp(y,top,bottom-h)+"px";
      card.style.transformOrigin=clamp(mx-parseFloat(card.style.left),0,w)+"px "+clamp(my-parseFloat(card.style.top),0,h)+"px";
    }
    function hide(instant=false){
      const previous=active;
      if(active) active.setAttribute("aria-pressed","false");
      if(active && card.contains(document.activeElement))active.focus({preventScroll:true});
      active=null;reading=null;
      host.removeAttribute("data-card");
      clearTimeout(hideTimer);
      card.classList.remove("lo-in");
      card.inert=true;
      if(previous && !instant){fit("restore");guide();}
      if(instant || reduced.matches)card.hidden=true;
      else hideTimer=setTimeout(()=>{card.hidden=true},190);
    }
    function display(){
      const line=reading.memory?.[page];
      if(line?.sfx) sound?.cue(line.sfx);
      if(line?.speaker==="inner")sound?.inner();
      q(".lo-card b").textContent=reading.label;
      q(".lo-card p").textContent=line?.text || reading.text;
      const next=q(".lo-read");
      next.hidden=!canContinue;
      next.textContent=embedded && (multiple || views[face].items.length>1)?"Keep looking":
        page+1<(reading.memory?.length || 0)?"Read on":"Continue";
      card.hidden=false;
      card.inert=false;
      place();
      card.classList.add("lo-in");
      if(page && !reduced.matches)q(".lo-card p").animate([{opacity:0},{opacity:1}],{duration:230});
    }
    function select(item,el){
      if(busy)return;
      if(item.key){finish("activate");return}
      if(el===active){hide();return}
      if(marker){
        config.onInspect?.(item.id);
        if(marker.memory?.length && config.readOnStage)return finish("read");
      }
      visited.add(item);
      hide(true);
      active=el;
      active.setAttribute("aria-pressed","true");
      reading=cache.has(item.id)&&item.repeat ? {...item,text:item.repeat} : item;
      if(item.id)cache.add(item.id);
      host.setAttribute("data-card","");
      page=0;
      fit("select");
      display();
      zoom();
      // The activated hand or cue is hidden while reading. Keep keyboard
      // events inside this dialog so Escape can still dismiss the card.
      q(canContinue?".lo-read":".lo-close").focus({preventScroll:true});
    }
    function next(){
      if(reading && page+1<(reading.memory?.length||0)){page++;display();}
      else if(marker || (embedded && (!reading || (!multiple && views[face].items.length===1)))) finish("next");
      else hide();
    }
    function plateFor(n){
      const map=views[n],plate=document.createElement("div");
      plate.className="lo-plate vo-scene";
      plate.dataset.art=map.bg||"street";
      const src=imageFor(map);
      plate.style.setProperty("--pos","50% 50%");
      plate.style.setProperty("--sizing","100% 100%");
      const pic=document.createElement("div");
      pic.className="lo-image";
      plate.append(pic);
      const images=[picture(src),...(map.cast||[]).map(c=>picture("assets/cast/"+c.actor+".webp"))];
      const reveal=()=>{
        if(signal.aborted || !images[0].decoded)return;
        plate.style.setProperty("--art",'url("'+src+'")');
        for(const [i,c] of (map.cast||[]).entries()){
          if(!images[i+1].decoded)continue;
          // An in-scene interaction must not inherit a speaking portrait's
          // classes or transforms from the shared image cache.
          const img=new Image();
          img.src=images[i+1].img.src;
          img.alt="";
          img.style.cssText="left:"+c.x+"%;height:"+c.height+"%";
          pic.insertBefore(img,pic.querySelector("svg"));
        }
        plate.style.visibility="";
      };
      if(images.every(item=>item.decoded))reveal();
      else {
        plate.style.visibility="hidden";
        ready.set(plate,Promise.all(images.map(item=>item.ready)).then(reveal));
      }
      attach(pic,map.items,select);
      map.decorate?.(pic);
      return plate;
    }
    let zoomFrom;
    function zoom(){
      if(!zoomFrom)return;
      const {pic,dx,dy,scale}=zoomFrom;
      zoomFrom=null;
      if(!reduced.matches && Math.abs(scale-1)>.01)pic.animate([
        {transformOrigin:"0 0",transform:"translate("+dx+"px,"+dy+"px) scale("+scale+")"},
        {transformOrigin:"0 0",transform:"none"}
      ],{duration:260,easing:"ease-out"});
    }
    function fit(mode){
      const w=host.clientWidth,h=host.clientHeight;
      for(const plate of rail.children) {
        const pic=plate.querySelector(".lo-image");
        const ratio=views.find(view=>view.bg===plate.dataset.art)?.ratio || 16/9;
        // Keep every interactive contour reachable even at extreme aspect ratios.
        let width=Math.max(w,h*ratio);
        const closeUp=!home && !marker && w/h<.8;
        const focus=closeUp && active && pic.contains(active);
        const poly=(focus?active:pic.querySelector("svg")).getBBox();
        const margin=multiple?Math.min(w*.17,64):10;
        const left=Math.max(0,poly.x)/100, right=Math.min(100,poly.x+poly.width)/100;
        const top=Math.max(0,poly.y)/100,bottom=Math.min(100,poly.y+poly.height)/100;
        const minWidth=Math.min(w,h*ratio);
        width=Math.max(minWidth,Math.min(width,(w-2*margin)/(right-left), (h-32)*ratio/(bottom-top),w*2.25));
        if(!focus && !marker && w/h<1.2 && !home)width=w;
        const height=width/ratio;
        const x=width<=w?(w-width)/2:clamp((w-width)/2,Math.min(0,margin-left*width),Math.max(w-width,w-margin-right*width));
        const familyFocus=focus && plate.dataset.art==="boucher-family";
        // On a phone, leave space above the family for the description.
        // Looking out of the window needs that space below instead.
        const align=familyFocus ? (top+bottom>1 ? .96 : .12) : .5;
        const y=height<=h?(h-height)*align:clamp((h-height)/2,Math.min(0,10-top*height),Math.max(h-height,h-10-bottom*height));
        if(closeUp && pic.offsetWidth && (mode==="select" || mode==="restore")){
          for(const a of pic.getAnimations())a.cancel();
          zoomFrom={pic,dx:pic.offsetLeft-x,dy:pic.offsetTop-y,scale:pic.offsetWidth/width};
        }
        plate.toggleAttribute("data-edge", width<w || height<h);
        Object.assign(pic.style,{width:width+"px",height:height+"px",left:x+"px",top:y+"px"});
      }
      place();
      if(mode==="restore")zoom();
    }
    function pulse(){
      clearTimeout(hintTimer);
      host.classList.add("lo-hint");
      hintTimer=setTimeout(()=>host.classList.remove("lo-hint"),1800);
    }
    function guide(){
      const pic=rail.querySelector(".lo-image"), items=views[face].items;
      // Lead with Margaret without moving her outstretched hand behind Thornton's hit area.
      const order=embedded && views[face].bg==="shield" ? [...items].reverse() : items;
      const target=items.find(item=>item.key) || order.find(item=>!visited.has(item));
      const action=q(".lo-action");
      if(script && face!==0){
        action.textContent=views[0].items.find(item=>item.key)?.label || "Return to the front";
        action.onclick=()=>{
          if(!busy)turn(face===1?-1:4-face);
        };
      } else {
        const current=target || items[0];
        action.hidden=!current;
        if(current){
          action.textContent=current.key?current.label:"Inspect "+current.label.replace(/^The /,"the ");
          action.onclick=()=>select(current,pic.querySelectorAll("polygon")[items.indexOf(current)]);
        }
      }
      if(!target)return window.GATES_PORTRAITS.hint(pic,null);
      const poly=pic.querySelectorAll("polygon")[items.indexOf(target)];
      const box=poly.getBBox();
      window.GATES_PORTRAITS.hint(pic,()=>select(target,poly),target.label,
        clamp(box.x+box.width/2,7,93),clamp(box.y+box.height/2,11,89));
    }
    function announce(){
      host.dataset.view=gallery ? views[face].bg || "forward" : dirs[face];
      if(gallery)q(".lo-counter").textContent="View "+(face+1)+" of "+views.length;
      host.querySelectorAll(".lo-turn").forEach(el=>{
        const next=(face+(el.dataset.direction==="right"?1:-1)+views.length)%views.length;
        el.classList.toggle("has-unread",script?next===0:views[next].items.some(item=>!visited.has(item)));
      });
      fit();guide();pulse();
    }
    async function turn(dir){
      if(busy || !multiple)return;
      hide(true);busy=true;
      const n=(face+dir+views.length)%views.length,step=Math.sign(dir);
      const old=rail.firstElementChild,into=plateFor(n);
      into.style.transform="translateX("+step*100+"%)";
      rail.append(into);fit();
      // Keep the existing frame visible until the new photograph is decoded.
      await ready.get(into);
      if(signal.aborted)return;
      if(into.style.visibility==="hidden"){into.remove();busy=false;return}
      sound?.turn();
      if(!reduced.matches){
        pan=rail.animate([{transform:"none"},{transform:"translateX("+(-step*100)+"%)"}],
          {duration:320,easing:"ease-in-out",fill:"forwards"});
        await pan.finished.catch(()=>{});
        if(signal.aborted)return;
        pan.cancel();
      }
      if(old.contains(document.activeElement))host.focus({preventScroll:true});
      old.remove();into.style.transform="none";
      face=n;busy=false;announce();
    }
    function destroy(){
      if(signal.aborted)return;
      abort.abort();watch.disconnect();
      clearTimeout(hintTimer);clearTimeout(hideTimer);pan?.cancel();
      host.remove();behind.forEach(el=>el.inert=false);
      if(home)document.body.removeAttribute("data-looking");
    }
    function finish(action){
      if(signal.aborted||(busy && action!=="back"))return;
      destroy();
      if(prev?.isConnected)prev.focus({preventScroll:true});
      config.onClose?.(action);
    }
    host.addEventListener("click",event=>{
      event.stopPropagation();
      const b=event.target.closest("button");
      if(b?.matches(".lo-back"))return finish("back");
      if(busy || b?.matches(".lo-action"))return;
      if(b?.matches(".lo-turn"))return turn(b.dataset.direction==="right"?1:-1);
      if(b?.matches(".lo-read,.lo-proceed"))return next();
      if(b?.matches(".lo-reveal")){
        if(active)hide();
        show=!show; host.classList.toggle("lo-all",show);
        host.classList.remove("lo-hint");
        b.setAttribute("aria-pressed",String(show));
        q(".lo-reveal span").textContent=show?"Hide outlines":"Show objects";
        return;
      }
      if(b?.matches(".lo-close") || !event.target.closest(".lo-card"))hide();
    },{signal});
    host.addEventListener("keydown",e=>{
      if(e.key==="Tab"){
        const nodes=[...host.querySelectorAll('button,[role="button"]')].filter(n=>n.getClientRects().length && !n.closest("[inert]") && getComputedStyle(n).visibility!=="hidden");
        const i=nodes.indexOf(document.activeElement);
        e.preventDefault();
        nodes[(i+(e.shiftKey?(i<0?0:-1):1)+nodes.length)%nodes.length]?.focus();
      }
      if(e.key==="Escape"){e.preventDefault(); if(active)hide();else finish("back")}
      if(multiple && ["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();turn(e.key==="ArrowLeft"?-1:1)}
      if(canContinue && ["Enter"," "].includes(e.key) && e.target===host){e.preventDefault();next()}
      if(embedded && !multiple && !active && ["ArrowLeft","ArrowRight"].includes(e.key)){
        e.preventDefault();finish(e.key==="ArrowLeft"?"back":"next");
      }
    },{signal});
    if(home)document.body.setAttribute("data-looking","");
    rail.append(plateFor(0));
    for(const view of views.slice(1))picture(imageFor(view),"low");
    const watch=new ResizeObserver(fit);watch.observe(host);
    announce();
    host.focus({preventScroll:true});
    if(config.initial!=null)select(views[0].items[config.initial],rail.querySelectorAll("polygon")[config.initial]);
    return destroy;
  }
  function home(hero){
    let close;
    const enter=initial=>{
      if(close)return;
      close=open(document.body,{home:true,views:[homeMap],initial,onClose:()=>{close=null}});
    };
    const button=hero.querySelector(".lo-open");
    button.innerHTML=icon+"Look around";
    button.onclick=()=>enter();
    const art=hero.querySelector(".film-atmosphere");
    if(art)attach(art,homeMap.items,(_,__,i)=>enter(i));
    return ()=>close?.();
  }
  window.GATES_OBJECTS={home, open, memoryMap, contextMap, boucherViews, viewsFor, picture, imageFor};
})();
