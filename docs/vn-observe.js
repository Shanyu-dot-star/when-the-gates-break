// First-person views. Scripted stops resume dialogue, never choose a story answer.
(() => {
  "use strict";
  const compass = ["forward", "right", "back", "left"];
  const viewNames = ["Front", "Right", "Behind", "Left"];
  const plates = {
    T01: ["bills", "shelf", "doorway", "rooftops"],
    T02: ["stairs", "blinds", "lock", "sofa"],
    T03: ["steps", "rail", "barred", "wall"],
    T04: ["yard", "alley", "entrance", "stairs"]
  };
  // Actor centre and height, then hotspot bounds, all in percentages of the original artwork.
  const actors = {
    doorway: [["mother", 75, 87]],
    sofa: [["fanny", 28, 69], ["mother", 51, 92], ["margaret", 78, 83]],
    barred: [["urgent", 78, 89]],
    entrance: [["faint", 36, 81]],
    stairs: [["mother", 58, 85]]
  };
  const bounds = {
    t01_bills: [59, 47, 37, 29],
    t01_ledger: [1, 42, 55, 37],
    t01_window: [28, 5, 65, 74],
    t01_mother_door: [62, 15, 25, 62],
    t01_seating_card: [71, 53, 26, 24],
    t01_ledger_shelf: [11, 14, 58, 62],
    t02_margaret_standing: [66, 19, 25, 55],
    t02_mirror: [5, 10, 12, 60],
    t02_mrs_thornton: [39, 10, 25, 64],
    t02_fanny: [18, 33, 20, 41],
    t02_front_door: [12, 14, 25, 63],
    t02_blinds: [43, 13, 52, 61],
    t03_crowd_front: [51, 46, 43, 30],
    t03_wooden_clogs: [30, 44, 20, 17],
    t03_behind_door: [38, 18, 25, 58],
    t03_margaret_out: [65, 14, 26, 62],
    t03_railing: [23, 53, 62, 25],
    t04_bent_gate: [19, 9, 15, 58],
    t04_stones: [26, 77, 34, 16],
    t04_margaret_doorstep: [24, 22, 24, 52],
    t04_mother_on_stairs: [45, 17, 25, 58],
    t04_alley: [31, 34, 31, 43]
  };
  const asset = key => `assets/novel/${key}.webp`;
  const memory = new Map();

  // Each visit has separate observations, so a reader cannot see the riot before it begins.
  function encounter(scene, target, trigger) {
    const study = target === "mother", letter = scene === "JD03", late = trigger === 3;
    const detail = (id,direction,label,text,repeat)=>({id,direction,label,text,repeat});
    const main = {id:study?"t01_mother_door":"t02_blinds",direction:"forward",key:true,
      label:study?"Talk to Mrs. Thornton":late?"Look out again":"Look out of the window"};
    if(study) return {
      views:["doorway","rooftops","bills","shelf"],
      items:[main,
        detail("t01_window","right","The street",letter?"It’s eleven. Why are there still so many people in the street?":"I hear footsteps in the lane. More than one person, walking slowly.","I can still hear people outside."),
        detail("t01_bills","back",letter?"The letter":"The bill",letter?"I’ve asked for the cavalry to reach Marlborough Street before two tomorrow.":"Fourteen days before this bill falls due.","I know the date by heart."),
        detail("t01_ledger","back","The ledger","One idle day costs me a quarter of three months’ profit.","Another day, another loss."),
        detail("t01_ledger_shelf","left","Accounts","The strike has lasted six weeks. How much longer can we hold out?","Six weeks already.")]
    };
    return {
      views:["blinds","lock","sofa","stairs"],
      items:[main,
        detail("t02_front_door","right","The door",late?"The mill gates have fallen. The crowd is right outside the house.":"The shouts draw nearer. I can hear my own name.","I can hear them outside."),
        detail("t02_mirror","back","The room",late?"Mother has taken Fanny upstairs. Miss Hale is still here.":"I can hear the shouting even in here.",late?"Miss Hale stayed.":"The voices are louder."),
        detail("staircase","left","The stairs",late?"Mother and Fanny are upstairs now.":"The sound of footsteps comes up from the street.",late?"They’re upstairs.":"Footsteps, closer now.")]
    };
  }

  function open(host, draft, { onClose, audio, speed = 33, target, trigger }) {
    const scripted = target && encounter(draft.scene,target,trigger);
    // Do not let an old study observation replace the current Thornton story.
    const saveKey = scripted ? "ns_save_thornton:deluxe" : draft.version==="v3" ? "ns_save_thornton:v3" : "ns_save_thornton:study";
    const scene = scripted ? draft.scene+"-"+trigger : draft.scene;
    const items = scripted?.items || window.GATES_OBSERVATIONS?.[scene];
    const views = scripted?.views || plates[scene];
    if (!items || !views) {
      onClose();
      return () => {};
    }
    const events = new AbortController();
    const { signal } = events;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const portraits=window.GATES_PORTRAITS;
    const previousFocus = document.activeElement;
    const underlay = [...host.parentElement.children].filter(node => node !== host && !node.inert);
    underlay.forEach(node => { node.inert = true; });
    const get = name => host.querySelector(".vo-" + name);
    let face = 0, mode = "idle", timer, holdTimer, held, line, unlockAt = 0;
    const keyItems = items.filter(item => item.key);
    const direction = () => compass[face];
    const here = () => items.filter(item => item.direction === direction());
    const saved = readSave();
    const record = saved.scenes[scene] ?? {};
    const read = new Set(items.filter(item => record.exploredItems?.includes?.(item.id)).map(item => item.id));
    const visits = new Set(compass.filter(dir => record.visitedDirections?.includes?.(dir)));
    let turns = Number.isSafeInteger(record.turnCount) ? record.turnCount : 0;

    function readSave() {
      try {
        const keys=saveKey.endsWith(":study") ? [saveKey,"ns_save_thornton"] : [saveKey];
        for(const key of keys){
          const data=JSON.parse(localStorage.getItem(key));
          if(data?.id===draft.id && data?.scenes && typeof data.scenes==="object")return data;
        }
      } catch { /* Continue in memory when local storage is unavailable. */ }
      return memory.get(draft.id) ?? { id: draft.id, storyline: "thornton", scenes: {} };
    }
    function persist() {
      visits.add(direction());
      const data = {
        currentDirection: direction(), visitedDirections: [...visits], turnCount: turns,
        exploredItems: [...read], keyObjectsFound: keyItems.filter(item => read.has(item.id)).length,
        keyObjectsTotal: keyItems.length
      };
      saved.scenes[scene] = data;
      Object.assign(saved, data, {
        sceneId: scene, choices: (draft.trail ?? []).map(entry => entry.index),
        exploredItems: Object.values(saved.scenes).flatMap(entry => entry?.exploredItems ?? [])
      });
      memory.set(draft.id, saved);
      try { localStorage.setItem(saveKey, JSON.stringify(saved)); } catch { /* Memory remains available. */ }
    }
    function cleanup() {
      if (signal.aborted) return;
      events.abort();
      clearTimeout(timer);
      clearTimeout(holdTimer);
      host.replaceChildren();
      underlay.forEach(node => { node.inert = false; });
    }
    function close(activated=false) {
      cleanup();
      onClose(saved.scenes[scene],activated);
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
    }

    function arrow(side, path) {
      return `<button type="button" class="vo-arrow" data-direction="${side}" aria-label="Turn ${side}">
        <svg width="20" height="32" viewBox="0 0 20 32" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="2" fill="none"/></svg>
        <i aria-hidden="true"></i></button>`;
    }
    host.setAttribute("role", "dialog");
    host.setAttribute("aria-modal", "true");
    host.setAttribute("aria-label", "Look around");
    if(scripted) host.dataset.target=target;
    host.tabIndex = -1;
    host.innerHTML = `
      <div class="vo-strip"></div>
      <img class="vo-reader" alt="John Thornton" src="assets/cast/thornton.webp">
      <button class="vo-return" type="button"><span aria-hidden="true">←</span> ${scripted?"Previous line":"Return to story"}</button>
      <div class="vo-status" aria-live="polite"></div>
      ${arrow("left", "M16 2L3 16l13 14")}${arrow("right", "M4 2l13 14L4 30")}
      <section class="vo-dialogue" aria-label="Observation">
        <div class="vn-name vo-name"><span>John Thornton</span></div>
        <div class="vo-message"><p class="vo-line" aria-hidden="true"></p></div>
        <p class="vo-live" role="status" aria-atomic="true"></p>
        <div class="vo-actions"></div>
        <button type="button" class="vo-skip" hidden>Show line <span aria-hidden="true">▾</span></button>
      </section>`;
    const gem = host.parentElement.querySelector(".vn-panel .vn-gem");
    if (gem) {
      get("name").prepend(gem.cloneNode(true));
      get("name").append(gem.cloneNode(true));
    }

    function view(index) {
      const art = views[index];
      const cast = (art === "stairs" && scene !== "T04") || (scripted && art==="sofa") ? [] : actors[art] ?? [];
      return `<div class="vo-scene" data-art="${art}" style="--vo-image:url('${asset(art)}')">
        <div class="vo-plate">
          <img class="vo-art" alt="" draggable="false" src="${asset(art)}">
          ${cast.map(([key, centre, height]) => `<img class="vo-cast" alt="" draggable="false"
            style="left:${centre}%;height:${height}%" src="assets/cast/${key}.webp">`).join("")}
        </div>
      </div>`;
    }
    const rectFor=item=>item.id==="staircase"?[13,20,55,53]:bounds[item.id];
    function itemButton(item, hotspot) {
      const el = document.createElement("button");
      el.type = "button";
      el.dataset.object = item.id;
      if(scripted && item.key) el.dataset.vn="interact";
      el.setAttribute("aria-label", item.label);
      if (hotspot) {
        const [left, top, width, height] = rectFor(item);
        el.className = "vo-hotspot";
        el.style.cssText = `left:${left}%;top:${top}%;width:${width}%;height:${height}%`;
      } else {
        el.className = "vo-shortcut";
        el.textContent = item.label;
      }
      return el;
    }
    function update() {
      const locked = mode !== "idle";
      host.dataset.mode = mode;
      host.querySelectorAll(".vo-arrow, [data-object]").forEach(button => { button.disabled = locked; });
      host.querySelectorAll(".vo-arrow").forEach(button => {
        const side = compass[(face + (button.dataset.direction === "left" ? 3 : 1)) % 4];
        button.classList.toggle("has-unread", keyItems.some(item => item.direction === side && !read.has(item.id)));
      });
      get("status").textContent = scripted ? viewNames[face]+" · "+(face+1)+" / 4" : `${viewNames[face]} · ${read.size} / ${items.length} found`;
      get("skip").hidden = !host.hasAttribute("data-reflection");
      get("skip").textContent=mode==="typing"?"Show line":"Look around";
      get("actions").hidden = mode === "typing";
    }
    function clearReflection(){
      host.removeAttribute("data-reflection");
      portraits.avatar(get("message"),"none");
    }
    function show() {
      clearReflection();
      host.dataset.view = direction();
      const visible = here();
      const plate=get("plate");
      plate.querySelectorAll(".vo-hotspot").forEach(el=>el.remove());
      plate.append(...visible.map(item => itemButton(item, true)));
      const goal=visible.find(item=>item.key&&!read.has(item.id)) || visible.find(item=>!read.has(item.id));
      if(goal){
        const [x,y,w,h]=rectFor(goal);
        portraits.hint(plate,()=>{
          if(mode!=="idle")return;
          audio?.unlock();
          inspect(goal);
        },goal.label,x+w/2,y+h/2);
      }else portraits.hint(plate,null);
      get("actions").replaceChildren(...visible.map(item => itemButton(item, false)));
      get("line").textContent = scripted ? (face===0?"Use the arrows to look around.":(target==="mother"?"Mrs. Thornton is at the front.":"The window is at the front.")) : visible.length
        ? "Select a detail in the scene or below. Use the arrows to turn."
        : "Nothing to inspect here. Use the arrows to turn.";
      get("live").textContent = get("line").textContent;
      mode = "idle";
      persist();
      update();
    }
    async function turn(delta) {
      mode = "turning";
      const strip = get("strip");
      const next = (face + delta + 4) % 4;
      const focus = document.activeElement;
      clearReflection();
      get("line").textContent="";
      portraits.hint(get("plate"),null);
      update();
      const art=window.GATES_OBJECTS.picture(asset(views[next]));
      if(!art.decoded)await art.ready;
      if(signal.aborted)return;
      audio?.turn();
      strip.insertAdjacentHTML("beforeend", view(next));
      strip.style.setProperty("--vo-shift", delta * 100 + "%");
      if(!reduce.matches){
        const pan=strip.animate([{transform:"none"},{transform:"translateX("+(-delta*100)+"%)"}],
          {duration:300,easing:"ease-in-out",fill:"forwards"});
        await pan.finished.catch(()=>{});
        if(signal.aborted)return;
        pan.cancel();
      }
      face = next;
      turns++;
      strip.firstElementChild.remove();
      show();
      if (focus?.matches(".vo-arrow")) focus.focus({ preventScroll: true });
    }
    function complete() {
      clearTimeout(timer);
      get("line").textContent = line;
      get("live").textContent = line;
      mode = "idle";
      update();
    }
    function inspect(item) {
      if(scripted && item.key) {
        read.add(item.id);
        persist();
        close(true);
        return;
      }
      host.setAttribute("data-reflection","");
      portraits.avatar(get("message"),"thornton");
      portraits.hint(get("plate"),null);
      get("message").scrollTop=0;
      line = read.has(item.id) && item.repeat ? item.repeat : item.text;
      read.add(item.id);
      persist();
      if (reduce.matches) return complete();
      mode = "typing";
      update();
      const text = get("line");
      text.textContent = "";
      let at = 0;
      function type() {
        if (at === line.length) return complete();
        if (!at || /[.?!] $/.test(text.textContent)) audio?.inner();
        const glyph = line[at++];
        text.textContent += glyph;
        const delay = /[.!?]/.test(glyph) ? 160 + 120 : glyph === "," ? 60 : /[—…]/.test(glyph) ? 220 : speed;
        timer = setTimeout(type, delay);
      }
      type();
    }
    function activate(event) {
      event.stopPropagation();
      const button = event.target.closest("button");
      if (button?.matches(".vo-return")) return close();
      if(mode==="turning")return;
      if (held) { held = false; return; }
      audio?.unlock();
      if (mode === "typing") {
        complete();
        unlockAt = performance.now() + 180;
        return;
      }
      if (performance.now() < unlockAt) return;
      if(button?.matches(".vo-skip"))return show();
      if (button?.dataset.direction) return turn(button.dataset.direction === "left" ? -1 : 1);
      const item = here().find(candidate => candidate.id === button?.dataset.object);
      if (item) inspect(item);
    }
    function keyboard(event) {
      event.stopPropagation();
      if (event.key === "Tab") {
        const tabs = [...host.querySelectorAll("button:enabled")].filter(el => el.getClientRects().length);
        const index = tabs.indexOf(document.activeElement);
        event.preventDefault();
        const offset = event.shiftKey ? (index === -1 ? 0 : index) - 1 : index + 1;
        tabs[(offset + tabs.length) % tabs.length]?.focus({ preventScroll: true });
        return;
      }
      if (event.key === "Escape") { event.preventDefault(); close(); }
      else if (event.repeat || mode === "turning") return;
      else if (mode === "typing" && ["Enter", " "].includes(event.key)) {
        event.preventDefault();
        complete();
      } else if (mode === "idle" && ["ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault();
        audio?.unlock();
        turn(event.key === "ArrowLeft" ? -1 : 1);
      }
    }
    function resetHold() {
      clearTimeout(holdTimer);
      host.querySelector(".vo-peek")?.classList.remove("vo-peek");
    }
    host.addEventListener("pointerdown", event => {
      event.stopPropagation();
      resetHold();
      held = false;
      const spot = event.target.closest(".vo-hotspot");
      if (event.pointerType !== "touch" || !spot || mode !== "idle") return;
      holdTimer = setTimeout(() => {
        held = true;
        spot.classList.add("vo-peek");
      }, 360);
    }, { signal });
    for (const name of ["pointerup", "pointercancel"]) host.addEventListener(name, event => {
      event.stopPropagation();
      resetHold();
    }, { signal });
    host.addEventListener("contextmenu", event => event.preventDefault(), { signal });
    host.addEventListener("click", activate, { signal });
    window.addEventListener("keydown", keyboard, { capture: true, signal });
    get("strip").innerHTML = view(face);
    show();
    host.focus({ preventScroll: true });
    for (const art of views) {
      window.GATES_OBJECTS.picture(asset(art),"low");
    }
    return cleanup;
  }
  window.VN_OBSERVE = { open, encounter };
})();
