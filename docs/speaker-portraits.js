// A saved actor can describe a person in the room, irrespective of who is
// speaking. Use the actual voice for dialogue, including older saved readings.
(() => {
  "use strict";
  const names=Object.freeze({
    narrator:"Narrator", "mrs-hale":"Mrs. Hale", gatekeeper:"Gatekeeper",
    margaret:"Margaret Hale", boucher:"John Boucher", thornton:"John Thornton",
    hale:"Mr. Hale", mother:"Mrs. Thornton", "mrs-thornton":"Mrs. Thornton", fanny:"Fanny Thornton",
    bessy:"Bessy Higgins", higgins:"Nicholas Higgins", crowd:"A voice in the crowd",
    worker:"A workers’ representative", outside:"A worker outside",
    dixon:"Dixon", donaldson:"Dr. Donaldson", evening:"Margaret Hale",
    urgent:"Margaret Hale", faint:"Margaret Hale"
  });
  const aliases=Object.freeze({
    "mrs-thornton":"mother", worker:"crowd", outside:"crowd"
  });
  const byName = new Map(Object.entries(names).map(([id,name])=>[name.toLowerCase(),id]));
  byName.set("margaret hale","margaret");
  const voiceFor=line=>{
    if(line.retrospective)return "inner";
    const key=String(line.speaker||"").trim().toLowerCase();
    if(key==="inner" || key==="question" || Object.hasOwn(names,key))return key;
    return byName.get(key) || "narrator";
  };
  function actorFor(line,sceneId="",role="") {
    let voice=voiceFor(line);
    if(voice==="inner") {
      if(!["thornton","boucher","margaret"].includes(role))return "none";
      voice=role;
    }
    if(voice==="narrator"||voice==="question")return "none";
    if(voice==="margaret"){
      if(["urgent","faint","evening"].includes(line.actor))return line.actor;
      if(["M01","M02","MD01"].includes(sceneId))return "evening";
      if(["M05","M08","M09","B04","J04","MD02","MD03","MD04","BD04","window","T02","T03","T04"].includes(sceneId))return "urgent";
    }
    return aliases[voice] || voice;
  }
  // These original illustrations include people or hands. Keep them for
  // inspection. Read the same lines over empty views of the corresponding place.
  const empty=Object.freeze({
    m00:"quiet-bedroom", dawn:"sickroom", wife:"quiet-home", jack:"quiet-home",
    "bread-gift":"coins", visit:"hearth", porter:"quiet-gate", gates:"quiet-gate",
    "open-window":"window-v6", "md-2":"quiet-gate", "md-3":"jt-views-2",
    steps:"quiet-yard", "jt-house-3":"quiet-yard", "jt-views-3":"quiet-yard",
    "master-steps":"quiet-yard", raised:"quiet-yard", shield:"quiet-yard",
    stone:"jt-views-2", aftermath:"quiet-yard", "yard-v6":"quiet-yard",
    wall:"quiet-gate", "wall-v6":"quiet-gate", street:"quiet-gate",
    alley:"twilight", lane:"garden", carriage:"quiet-gate", rail:"balustrade-v6"
  });
  const quietPlate=key=>Object.hasOwn(empty,key)?empty[key]:key;
  const source=actor=>"assets/cast/"+actor+".webp";
  // A stage painting can be reparented when a new shot starts. The small
  // likeness must have its own element, using the very same decoded resource.
  const badges=new WeakMap(), hands=new WeakMap();
  function avatar(container,actor){
    if(!container)return;
    const prev=badges.get(container);
    const present=actor&&actor!=="none"&&actor!=="narrator";
    if(present&&prev?.dataset.cast===actor&&prev.parentNode===container)return prev;
    prev?.remove();
    badges.delete(container);
    container.classList.toggle("has-gates-avatar",Boolean(present));
    if(!present)return;
    const img=document.createElement("img");
    img.className="gates-avatar";
    img.alt="";
    img.draggable=false;
    img.dataset.cast=actor;
    img.src=source(actor);
    container.append(img);
    badges.set(container,img);
    return img;
  }
  // Position inside the same coordinate system as the painted object. Use
  // a stationary hit box, even while the hand and the outer ring are moving.
  function hint(container,callback,label,x,y){
    if(!container)return;
    let button=hands.get(container);
    if(!callback){
      button?.remove();hands.delete(container);
      return;
    }
    if(!button||button.parentNode!==container){
      button=document.createElement("button");
      button.type="button";
      button.className="gates-hint";
      button.innerHTML=`<svg viewBox="0 0 40 44" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round">
        <path fill="#ffebbf" stroke="#432f18" stroke-width="1.6" d="M15 37c-4-4-7-10-10-14-3-4 1-7 4-5l5 4V7a3.3 3.3 0 0 1 6.6 0v9a3.15 3.15 0 0 1 6.3 0v2a3.05 3.05 0 0 1 6.1.5v2.3c2-2.2 5-1.2 5 2.2 0 6.7-1.8 11.3-5.2 15l-.4 3H16z"/>
        <path stroke="#78502c" stroke-width="1.6" d="M20.6 15v6m6.3-4v5m6.1-2v4M16 37h16M7 6l2 1M11 1l1 2M25 2l-1 2"/>
      </svg>`;
      container.append(button);
      hands.set(container,button);
    }
    button.style.left=Number(x)+"%";
    button.style.top=Number(y)+"%";
    button.setAttribute("aria-label",label);
    button.title=label;
    button.onclick=event=>{
      event.preventDefault();event.stopPropagation();
      callback(event);
    };
    return button;
  }
  window.GATES_PORTRAITS=Object.freeze({names,voiceFor,actorFor,quietPlate,source,avatar,hint});
})();
