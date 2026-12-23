(() => {
  "use strict";

  const data = window.GATES_MARGARET;
  const audio = window.GATES_EXPLORE_AUDIO;
  const directions = ["forward", "right", "back", "left"];
  const storageKey = "gates-explore-margaret-v2";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const portraits=window.GATES_PORTRAITS;
  const names={...portraits.names,narrator:"Narration",inner:"Margaret’s thoughts"};
  const interiors={
    M01:"garden",M02:"quiet-gate",M03:"sitting",M04:"hearth",M05:"dinner",
    M06:"quiet-gate",M07:"parlour",M08:"window-v6",M09:"quiet-yard"
  };
  let mapReading;
  const escape = (value) => String(value ?? "").replace(/[&<>"']/g,
    (char) => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const scenes = data?.scenes ?? [];
  const byId = Object.fromEntries(scenes.map((scene) => [scene.id, scene]));
  const validSpeeds = [20, 33, 50];
  const sentenceSplit = typeof Intl.Segmenter === "function" ? new Intl.Segmenter("en", { granularity: "sentence" }) : null;
  let stored = readStore();
  let current;

  function readStore() {
    let saved;
    try {
      saved = JSON.parse(window.localStorage.getItem(storageKey));
    } catch {
      // The route can still be played when the browser blocks storage.
    }
    const savedJourney = saved?.journey;
    const journey = savedJourney && byId[savedJourney.scene] && Array.isArray(savedJourney.exploredItems)
      ? savedJourney : null;
    if (journey?.pending) {
      journey.exploredItems = journey.exploredItems.filter((id) => id !== journey.pending);
      delete journey.pending;
    }
    return {
      journey,
      speed: validSpeeds.includes(saved?.speed) ? saved.speed : 33,
      sound: saved?.sound !== false,
      runs: Array.isArray(saved?.runs) ? saved.runs.filter((run) => Number.isFinite(run?.finishedAt)) : []
    };
  }

  function persist() {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(stored));
    } catch {
      // In-memory progress remains available.
    }
  }

  function newJourney() {
    stored.journey = { scene: scenes[0].id, exploredItems: [], ready: false, updatedAt: Date.now() };
    persist();
  }

  function render() {
    return `
      <section class="explore-shell" aria-label="Margaret Hale, first-person story">
        <div class="explore-world"></div>
        <div class="explore-dark" aria-hidden="true"></div>
        <nav class="explore-controls" aria-label="Story navigation">
          <a class="explore-control" href="#perspectives">← Characters</a>
          <div class="explore-scene-name">
            <p>Margaret Hale</p>
            <h1 id="explore-title" tabindex="-1">Margaret Hale</h1>
          </div>
          <a class="story-map-link explore-control" href="#people/explore/margaret" aria-label="The People of Milton">People</a>
          <details class="explore-settings">
            <summary class="explore-control">Settings</summary>
            <div class="explore-settings-panel">
              <label>Text speed
                <select name="explore-speed">
                  <option value="20">Fast</option>
                  <option value="33">Normal</option>
                  <option value="50">Slow</option>
                </select>
              </label>
              <label><input type="checkbox" name="explore-sound"> Sound effects</label>
              <a href="#history">My history</a>
              <a data-explore-source target="_blank" rel="noopener" hidden>Read the chapter ↗</a>
            </div>
          </details>
        </nav>
        <button class="explore-arrow turn-arrow" data-direction="left" type="button" aria-label="Turn left">‹<span class="explore-unread" aria-hidden="true"></span></button>
        <button class="explore-arrow turn-arrow" data-direction="right" type="button" aria-label="Turn right">›<span class="explore-unread" aria-hidden="true"></span></button>
        <section class="explore-dialogue" aria-label="Dialogue">
          <div class="explore-dialogue-copy">
            <div class="explore-dialogue-meta">
              <span class="explore-speaker"></span><span class="explore-line-kind" hidden>Original words</span>
            </div>
            <p class="explore-dialogue-text" aria-hidden="true"></p>
            <p class="explore-live" aria-live="polite" aria-atomic="true"></p>
            <div class="explore-dialogue-actions">
              <span class="explore-instructions"></span>
              <button class="explore-control" type="button" data-explore-action="seek" hidden></button>
              <button class="explore-control" type="button" data-explore-action="skip" hidden>Show line</button>
              <button class="explore-control explore-primary" type="button" data-explore-action="next" hidden></button>
            </div>
          </div>
        </section>
      </section>`;
  }

  function destroy() {
    if (!current) return;
    if (!mapReading && stored.journey?.pending) {
      const pending = stored.journey.pending;
      stored.journey.exploredItems = stored.journey.exploredItems.filter((item) => item !== pending);
      delete stored.journey.pending;
      persist();
    }
    clearTimeout(current.timer);
    clearTimeout(current.holdTimer);
    current.events.abort();
    current = null;
  }

  const displayObjectId = (context, object) => `${context.scene.id}/${object.id}`;
  const activeDirection = (context) => directions[context.viewIndex];
  const routeArt = (view) => `assets/explore/${view.art}.webp`;

  function wasRead(context, object) {
    return stored.journey.exploredItems.includes(displayObjectId(context, object));
  }

  function stillNeeds(context, direction) {
    return context.scene.views[direction].hotspots.some((object) => object.isKeyObject && !wasRead(context, object));
  }

  function readyToLeave(context) {
    return stored.journey.ready && !directions.some((direction) => stillNeeds(context, direction));
  }

  function legalHotspot(context, object) {
    return !object.requireDirection || object.requireDirection === activeDirection(context);
  }

  function updateControls(context) {
    const { root } = context;
    const locked = context.mode !== "idle";
    root.toggleAttribute("data-turning", context.mode === "turning");
    root.toggleAttribute("data-typing", context.mode === "dialogue");
    if(context.mode!=="dialogue") {
      portraits.avatar(root.querySelector(".explore-dialogue-copy"),"none");
      root.querySelector(".explore-portrait")?.remove();
      root.querySelector(".explore-dialogue-text").textContent="";
      delete root.querySelector(".explore-dialogue-text").dataset.line;
      root.querySelector(".explore-speaker").textContent="";
      root.querySelector(".explore-line-kind").hidden=true;
      root.dataset.voice="";
      root.dataset.actor="none";
    }
    for (const arrow of root.querySelectorAll(".explore-arrow")) {
      arrow.disabled = locked;
      const delta = arrow.dataset.direction === "left" ? -1 : 1;
      const index = (context.viewIndex + delta + 4) % 4;
      const unread = stillNeeds(context, directions[index]);
      arrow.toggleAttribute("data-unread", unread);
      arrow.classList.toggle("has-unread", unread);
    }
    for (const element of root.querySelectorAll(".explore-hotspot")) {
      element.disabled = locked;
    }
    const next = root.querySelector("[data-explore-action='next']");
    next.hidden = locked || !readyToLeave(context);
    next.textContent = context.scene.nextLabel || "Continue";
    const skip = root.querySelector("[data-explore-action='skip']");
    skip.hidden = context.mode !== "dialogue";
    const finalLine=context.lineIndex+1===context.lines?.length;
    skip.textContent = context.waiting ? (finalLine?"Look around":"Next line") : "Show line";
    const seek=root.querySelector("[data-explore-action='seek']");
    const view=root.querySelector(".explore-view");
    portraits.hint(view,null);
    seek.hidden=true;
    const cue=root.querySelector(".explore-instructions");
    cue.textContent=locked && !context.waiting && context.mode==="dialogue"?"Tap to finish the line":"";
    if(locked || !next.hidden)return;
    // Keep the labelled shortcut available when a small picture or the
    // dialogue panel makes the illustrated target hard to tap.
    for(const delta of [0,1,-1,2]){
      const direction=directions[(context.viewIndex+delta+4)%4];
      const object=context.scene.views[direction].hotspots.find(h=>h.isKeyObject&&!wasRead(context,h));
      if(context.awaitingView?direction!==context.lines[context.lineIndex]?.requireDirection:!object)continue;
      seek.hidden=false;
      seek.dataset.delta=String(delta);
      seek.dataset.target=object?.id || "";
      if(delta){
        seek.textContent=delta===2?"Turn around":delta>0?"Look right":"Look left";
        cue.textContent=object?.label || "";
      }else if(object){
        const [x,y,w,h]=object.rect;
        seek.textContent=object.label;
        portraits.hint(view,()=>{audio?.unlock();inspect(context,object.id)},object.label,
          Math.max(7,Math.min(93,(x+w/2)*100)),Math.max(12,Math.min(88,(y+h/2)*100)));
      }
      break;
    }
  }

  function placeView(context) {
    const direction = activeDirection(context);
    const view = context.scene.views[direction];
    const image = routeArt(view);
    const hot = view.hotspots.filter((object) => legalHotspot(context, object)).map((object) => {
      const [x, y, width, height] = object.rect.map((value) => `${value * 100}%`);
      return `<button type="button" class="explore-hotspot hotspot" aria-label="${escape(object.label)}"
        data-object="${escape(object.id)}"
        style="--hotspot-x:${x};--hotspot-y:${y};--hotspot-w:${width};--hotspot-h:${height}"></button>`;
    }).join("");
    context.root.querySelector(".explore-world").innerHTML = `
      <div class="explore-backdrop" style="--view-image:url('${image}')" aria-hidden="true"></div>
      <div class="explore-view" data-view="${direction}">
        <img class="explore-photo" src="${image}" alt="${escape(view.alt)}" draggable="false" fetchpriority="high">
        ${hot}
      </div>`;
    context.root.dataset.viewHeight = context.scene.viewHeight;
    updateControls(context);
  }

  function preload(scene) {
    for (const direction of directions) {
      window.GATES_OBJECTS.picture(routeArt(scene.views[direction]),"low");
    }
  }

  function startTurn(context, delta, resumeDialogue = false) {
    if (context !== current || context.mode === "turning" || (context.mode === "dialogue" && !resumeDialogue)) return;
    const focusedArrow = document.activeElement?.classList.contains("explore-arrow") ? document.activeElement : null;
    context.mode = "turning";
    updateControls(context);
    const next=(context.viewIndex + delta + 4)%4;
    const image=window.GATES_OBJECTS.picture(routeArt(context.scene.views[directions[next]]));
    const finish = () => {
      if (context !== current) return;
      audio?.turn();
      context.viewIndex=next;
      const willSpeak = resumeDialogue || (context.awaitingView &&
        context.lines[context.lineIndex]?.requireDirection === activeDirection(context));
      context.mode = willSpeak ? "dialogue" : "idle";
      placeView(context);
      if (willSpeak) return startLine(context);
      if (!reduceMotion.matches)context.root.querySelector(".explore-view").animate(
        [{opacity:.8,translate:(8*Math.sign(delta))+"px 0"},{opacity:1,translate:"0 0"}],
        {duration:180,easing:"ease-out"});
      if (focusedArrow) focusedArrow.focus({ preventScroll: true });
    };
    if(image.decoded)finish();
    else image.ready.then(finish);
  }

  function punctuationDelay(character) {
    if (character === "\n") return 0;
    if (/[,，、]/u.test(character)) return 60;
    if (/[.!?。！？]/u.test(character)) return 160;
    if (/[—…]/u.test(character)) return 220;
    return stored.speed;
  }

  function finishConversation(context) {
    const object = context.object;
    if (object && stored.journey.pending === displayObjectId(context, object)) {
      delete stored.journey.pending;
    }
    if (object?.isKeyObject && !directions.some((direction) => stillNeeds(context, direction))) {
      stored.journey.ready = true;
    }
    stored.journey.updatedAt = Date.now();
    persist();
    context.mode = "idle";
    context.waiting = false;
    context.object = null;
    updateControls(context);
  }

  function playLine(context) {
    const dialogue = context.root.querySelector(".explore-dialogue-text span");
    if (context.at >= context.glyphs.length) {
      completeLine(context);
      return;
    }
    if (context.beats.has(context.at)) audio?.inner();
    const glyph = context.glyphs[context.at++];
    dialogue.textContent += glyph;
    const line = context.lines[context.lineIndex];
    audio?.letter(line.speaker, glyph, line.delivery);
    context.timer = setTimeout(() => playLine(context), punctuationDelay(glyph));
  }

  function autoTurnDirection(context, line) {
    if (context.autoTurns >= 2 || !line?.autoTurn) return 0;
    const go = line.autoTurn;
    if (go === "right") return 1;
    if (go === "left") return -1;
    return 0;
  }

  function nextLine(context) {
    clearTimeout(context.timer);
    const delta = autoTurnDirection(context, context.lines[context.lineIndex]);
    context.lineIndex++;
    context.waiting = false;
    if (delta) {
      context.autoTurns++;
      startTurn(context, delta, true);
    } else startLine(context);
  }

  function completeLine(context) {
    clearTimeout(context.timer);
    const line = context.lines[context.lineIndex];
    context.root.querySelector(".explore-dialogue-text span").textContent = line.text;
    context.root.querySelector(".explore-live").textContent = `${names[line.speaker] ?? line.speaker}: ${line.text}`;
    context.waiting = true;
    updateControls(context);
  }

  function startLine(context) {
    const line = context.lines[context.lineIndex];
    if (!line) {
      finishConversation(context);
      return;
    }
    if (line.requireDirection && line.requireDirection !== activeDirection(context)) {
      context.mode = "idle";
      context.awaitingView = true;
      updateControls(context);
      return;
    }
    context.awaitingView = false;
    context.mode = "dialogue";
    context.glyphs = Array.from(line.text);
    context.beats = new Set();
    if (line.speaker === "inner") {
      const starts = sentenceSplit ? Array.from(sentenceSplit.segment(line.text), (item) => item.index) : [0];
      for (const start of starts) context.beats.add(Array.from(line.text.slice(0, start)).length);
    }
    context.at = 0;
    context.waiting = false;
    const name = names[line.speaker] ?? line.speaker;
    context.root.querySelector(".explore-speaker").textContent = name;
    context.root.querySelector(".explore-line-kind").hidden = !line.quote;
    context.root.querySelector(".explore-dialogue").scrollTop=0;
    const text=context.root.querySelector(".explore-dialogue-text");
    text.replaceChildren(document.createElement("span"));
    text.dataset.line=line.text;
    const actor=portraits.actorFor(line,context.scene.id,"margaret");
    const delivery=context.root.querySelector(".explore-dialogue-copy");
    if(context.root.dataset.actor!==actor){
      context.root.querySelector(".explore-portrait")?.remove();
      portraits.avatar(delivery,"none");
    }
    context.root.dataset.voice=line.speaker;
    context.root.dataset.actor=actor;
    updateControls(context);
    const picture=actor==="none"?null:window.GATES_OBJECTS.picture(portraits.source(actor));
    const reveal=img=>{
      if (current!==context || context.lines[context.lineIndex]!==line || context.mode!=="dialogue") return;
      context.loading=false;
      if(img){
        img.className="explore-portrait";
        img.alt=name;
        if(img.parentNode!==context.root)context.root.append(img);
        portraits.avatar(delivery,actor);
      }
      const following=context.lines[context.lineIndex+1];
      if(following){
        const who=portraits.actorFor(following,context.scene.id,"margaret");
        if(who!=="none")window.GATES_OBJECTS.picture(portraits.source(who),"low");
      }
      if(reduceMotion.matches)completeLine(context);
      else playLine(context);
    };
    if(picture && !picture.decoded){context.loading=true;picture.ready.then(reveal)}
    else reveal(picture?.img);
  }

  function speak(context, lines, object = null) {
    clearTimeout(context.timer);
    context.object = object;
    context.lines = lines;
    context.lineIndex = 0;
    context.awaitingView = false;
    startLine(context);
  }

  function inspect(context, id) {
    if (context.mode !== "idle" || context.awaitingView) return;
    const here = context.scene.views[activeDirection(context)];
    const item = here.hotspots.find((hotspot) => hotspot.id === id && legalHotspot(context, hotspot));
    if (!item) return;
    if (wasRead(context, item)) {
      speak(context, item.repeatClickText, item);
      return;
    }
    const itemId = displayObjectId(context, item);
    stored.journey.exploredItems.push(itemId);
    stored.journey.pending = itemId;
    stored.journey.updatedAt = Date.now();
    persist();
    speak(context, item.firstClickText, item);
  }

  function showScene(context) {
    context.scene = byId[stored.journey.scene];
    context.root.style.setProperty("--reading-view",'url("assets/novel/'+interiors[context.scene.id]+'.webp")');
    context.viewIndex = 0;
    context.mode = "idle";
    context.autoTurns = 0;
    context.awaitingView = false;
    const title = context.root.querySelector("h1");
    title.textContent = context.scene.title;
    const source = context.root.querySelector("[data-explore-source]");
    source.textContent = [context.scene.chapter, context.scene.pages].filter(Boolean).join(" · ") + " ↗";
    source.href = context.scene.source;
    source.hidden = !context.scene.source;
    preload(context.scene);
    window.GATES_OBJECTS.picture("assets/novel/"+interiors[context.scene.id]+".webp");
    const reading=mapReading;
    mapReading=null;
    if(reading?.scene===context.scene.id) {
      context.viewIndex=reading.viewIndex;
      placeView(context);
      if(reading.active){
        Object.assign(context,{object:reading.object,lines:reading.lines,lineIndex:reading.lineIndex});
        startLine(context);
      }
      return;
    }
    placeView(context);
    speak(context, context.scene.intro ?? []);
  }

  function finishRoute(context) {
    stored.runs.push({ finishedAt: Date.now(), explored: stored.journey.exploredItems.length });
    stored.journey = null;
    persist();
    context.root.dataset.transition = "dark";
    location.hash = "#explore/margaret/ending";
  }

  function nextScene(context) {
    if (context.mode !== "idle" || !readyToLeave(context)) return;
    const index = scenes.indexOf(context.scene);
    if (index === scenes.length - 1) {
      finishRoute(context);
      return;
    }
    stored.journey.scene = scenes[index + 1].id;
    stored.journey.ready = false;
    stored.journey.updatedAt = Date.now();
    persist();
    showScene(context);
    context.root.querySelector("h1").focus({ preventScroll: true });
  }

  function skipDialogue(context) {
    if (context.mode !== "dialogue" || context.loading) return;
    if (context.waiting) nextLine(context);
    else completeLine(context);
  }

  function activate(context, event) {
    if (context.mode === "turning") {
      event.preventDefault();
      return;
    }
    audio?.unlock();
    const control = event.target.closest("button");
    if (event.target.closest("a,select,input,summary,label")) return;
    if (context.mode === "dialogue") {
      event.preventDefault();
      skipDialogue(context);
      return;
    }
    if (control?.dataset.direction) {
      startTurn(context, control.dataset.direction === "left" ? -1 : 1);
      return;
    }
    if (control?.dataset.object) {
      if (!context.longPress) inspect(context, control.dataset.object);
      context.longPress = false;
      return;
    }
    if (control?.dataset.exploreAction === "seek") {
      const delta=Number(control.dataset.delta);
      if(delta)startTurn(context,delta);
      else inspect(context,control.dataset.target);
      return;
    }
    if (control?.dataset.exploreAction === "next") {
      nextScene(context);
      return;
    }
    if (context.wasTouch && !control && event.target.closest(".explore-world")) {
      if (event.clientX <= 44) startTurn(context, -1);
      else if (event.clientX >= window.innerWidth - 44) startTurn(context, 1);
    }
  }

  function bind(context) {
    const { root } = context;
    const options = { signal: context.events.signal };
    root.addEventListener("click", (event) => activate(context, event), options);
    root.addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", " ", "Enter"].includes(event.key)) return;
      const arrowKey = event.key === "ArrowLeft" || event.key === "ArrowRight";
      if (event.target.closest(arrowKey ? "select,input" : "select,input,summary,a,button")) return;
      event.preventDefault();
      audio?.unlock();
      if (arrowKey) {
        startTurn(context, event.key === "ArrowLeft" ? -1 : 1);
      } else if (context.mode === "dialogue") skipDialogue(context);
    }, options);
    root.addEventListener("change", (event) => {
      if (event.target.name === "explore-speed" && validSpeeds.includes(Number(event.target.value))) {
        stored.speed = Number(event.target.value);
      } else if (event.target.name === "explore-sound") {
        stored.sound = event.target.checked;
        audio?.setEnabled(stored.sound);
        if (stored.sound) audio?.unlock();
      }
      persist();
    }, options);
    root.addEventListener("pointerdown", (event) => {
      context.wasTouch = event.pointerType === "touch";
      context.longPress = false;
      const hotspot = event.target.closest(".explore-hotspot");
      if (!context.wasTouch || !hotspot || context.mode !== "idle") return;
      context.holdTimer = setTimeout(() => {
        context.longPress = true;
        hotspot.classList.add("is-peek");
      }, 360);
    }, options);
    for (const type of ["pointerup", "pointercancel"]) {
      root.addEventListener(type, () => {
        clearTimeout(context.holdTimer);
        root.querySelectorAll(".is-peek").forEach((item) => item.classList.remove("is-peek"));
      }, options);
    }
    root.addEventListener("contextmenu", (event) => {
      if (context.wasTouch && event.target.closest(".explore-hotspot")) event.preventDefault();
    }, options);
  }

  function mount(container) {
    if (!scenes.length) return;
    if (!stored.journey) newJourney();
    const root = container.querySelector(".explore-shell");
    const context = { root, events: new AbortController(), mode: "idle", viewIndex: 0 };
    current = context;
    root.querySelector("[name='explore-speed']").value = stored.speed;
    root.querySelector("[name='explore-sound']").checked = stored.sound;
    audio?.setEnabled(stored.sound);
    root.querySelector(".story-map-link").addEventListener("click",()=>{
      mapReading={scene:context.scene.id,viewIndex:context.viewIndex,active:context.mode==="dialogue",
        object:context.object,lines:context.lines,lineIndex:context.lineIndex};
    },{signal:context.events.signal});
    bind(context);
    showScene(context);
  }

  function historyLinks() {
    if (!stored.journey && !stored.runs.length) return "";
    const latest = stored.runs.at(-1);
    const scene = byId[stored.journey?.scene];
    return `
      <section class="history-section">
        <h2>Margaret’s first-person story</h2>
        <div class="history-list">
          ${scene ? `<article class="history-row"><div><h3>${escape(scene.title)}</h3><p>Continue your exploration</p></div>
            <a class="button secondary" href="#explore/margaret">Resume →</a></article>` : ""}
          ${latest ? `<article class="history-row"><div><h3>The gates are breaking</h3><p>${stored.runs.length} ${stored.runs.length === 1 ? "reading" : "readings"} completed</p></div>
            <a class="button secondary" href="#explore/margaret/ending">Open ending →</a></article>` : ""}
        </div>
      </section>`;
  }

  function ending() {
    const last = scenes.at(-1);
    const version = stored.runs.at(-1);
    if (!version || !last) return `<section class="layout guide"><h1 tabindex="-1">Margaret Hale</h1>
      <a href="#explore/margaret" class="button primary">Start the first-person story →</a></section>`;
    const totalDetails = scenes.reduce((sum, scene) => sum + directions.reduce(
      (count, direction) => count + scene.views[direction].hotspots.length, 0), 0);
    return `
      <section class="explore-shell explore-ending" aria-labelledby="explore-ending-title">
        <div class="explore-world">
          <div class="explore-backdrop" style="--view-image:url('assets/novel/quiet-yard.webp')" aria-hidden="true"></div>
          <div class="explore-view"><img class="explore-photo" src="assets/novel/quiet-yard.webp" alt=""></div>
        </div>
        <nav class="explore-controls" aria-label="Ending navigation">
          <a class="explore-control" href="#perspectives">← Characters</a>
          <a class="story-map-link explore-control" href="#people/explore/margaret/ending" aria-label="The People of Milton">People</a>
          <a class="explore-control" href="#history">My history</a>
        </nav>
        <div class="explore-dialogue">
          <div class="explore-dialogue-copy">
            <p class="explore-speaker">Narration</p>
            <h1 id="explore-ending-title" tabindex="-1">THE GATES ARE BREAKING.<br>WHOSE SIDE ARE YOU ON?</h1>
            <p class="explore-dialogue-text">A pebble grazes Margaret as she shields Thornton. The crowd draws back before the soldiers arrive. When she faints, Thornton catches her and carries her to the dining room.</p>
            <p class="explore-instructions">You examined ${escape(version.explored)} of ${totalDetails} details.</p>
            <div class="explore-dialogue-actions">
              <a class="explore-control explore-primary" href="#perspectives">Choose a perspective →</a>
              <a class="explore-control" href="#explore/margaret">${stored.journey ? "Resume Margaret" : "Read again"}</a>
              <a class="explore-control" href="${escape(last.source)}" target="_blank" rel="noopener">Read ${escape(last.chapter)} ↗</a>
            </div>
          </div>
        </div>
      </section>`;
  }

  window.GATES_EXPLORE = { render, mount, destroy, historyLinks, ending, available: scenes.length > 0 };
})();
