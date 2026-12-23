(()=> {
  "use strict";
  const roles = window.GATES_ROLES;
  const state = window.GATES_STATE;
  const audio = window.GATES_EXPLORE_AUDIO;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const art = name => `assets/novel/${name}.webp`;
  const portraits=window.GATES_PORTRAITS;
  const {names,voiceFor,source:portrait,quietPlate}=portraits;
  const $text = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" })[c]);

  const {picture,imageFor}=window.GATES_OBJECTS;
  const stills=new Set(["wife","jack","cupboard","stone","shield","dawn","lunch","porter","open-window","bread-gift","visit","master-steps","raised","m00"]);
  // Only prepare the first shot of the character the reader points to.
  function preload(role) {
    if(!["margaret","boucher"].includes(role))return;
    const scene=state.findScene(role,roles[role].start);
    const bg=scene?.lines?.[0]?.bg || scene?.bg;
    if(bg)picture(art(quietPlate(bg)),"low");
  }

  // Scene locations for older saved stories.
  const staging = {
    margaret: {
      M01: ["hall","evening"], M02: ["sickroom","evening"], M03: ["sitting","margaret"],
      M04: ["street","margaret"], M05: ["parlour","urgent"],
      helstone: ["parsonage","margaret"], garden: ["garden","margaret"], milton: ["carriage","margaret"],
      classics: ["sitting","hale"], invitation: ["sitting","mother"], "mill-tour": ["mill","margaret"],
      meeting: ["entrance","thornton"], "meeting-bessy": ["lane","bessy"], higgins: ["hearth","higgins"],
      "boucher-visit": ["hearth","boucher"], dinner: ["dinner","thornton"], errand: ["street","margaret"],
      window: ["blinds","urgent"]
    },
    boucher: {
      B01: ["coins","boucher"], B02: ["twilight","boucher"], B03: ["gates","boucher"],
      B04: ["steps","boucher"], B05: ["wall","boucher"],
      home: ["home","boucher"], neighbors: ["home","higgins"], work: ["mill","higgins"],
      higgins: ["hearth","higgins"], news: ["street","boucher"], yard: ["steps","urgent"]
    },
    thornton: {
      J01: ["study","thornton"], J02: ["doorway","thornton"], J03: ["parlour","thornton"],
      J04: ["blinds","thornton"], J05: ["steps","thornton"],
      T01: ["study","mother"], T02: ["parlour","margaret"], T03: ["steps","urgent"], T04: ["yard","faint"],
      preparations: ["study","mother"], mother: ["doorway","mother"], gates: ["blinds","margaret"],
      confrontation: ["steps","urgent"], doorstep: ["entrance","faint"]
    }
  };
  const icons = {
    left:"M14.5 5 7.5 12 14.5 19",
    back:"M9 5 3 11l6 6M3 11h11q7 0 7 8",
    forward:"M4 5 12 12 4 19M12 5l8 7-8 7",
    eye:"M2 12q10-16 20 0-10 16-20 0ZM15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0Z",
    book:"M12 6q-4-3-10-2v15q6-1 10 2 4-3 10-2V4q-6-1-10 2Zm0 0v15",
    sound:"M3 9h4l5-5v16l-5-5H3ZM16 8a6 6 0 0 1 0 8M19 5a10 10 0 0 1 0 14",
    mute:"M3 9h4l5-5v16l-5-5H3Zm13 0 6 6m-6 0 6-6",
    pace:"M3 6h18M3 12h12M3 18h7m8-9 4 3-4 3",
    chat:"M3 4h18v13H10l-6 4v-4H3ZM7 9h10M7 12h7",
    arrow:"M3 12h18m-6-6 6 6-6 6"
  };
  const icon = key => `<svg width="20" height="20" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[key]}"/></svg>`;
  const gem = `<svg class="vn-gem" width="34" height="18" viewBox="0 0 34 18" fill="none" aria-hidden="true"><path d="M1 9h14m-9.5 0 3-2 3 2-3 2zM14 9c5 0 9-4 10-8 1 4 4 8 9 8-5 0-8 4-9 8-1-4-5-8-10-8Z" stroke="currentColor"/><path fill="currentColor" d="m24 5 2.8 4-2.8 4-2.8-4z"/></svg>`;
  const control = (key, label, glyph, style="") => `<button type="button" class="vn-control ${style}" data-vn="${key}" aria-label="${$text(label)}">${glyph?icon(glyph):""}<span>${$text(label)}</span></button>`;
  const triangle = `<svg class="vn-triangle" aria-hidden="true" viewBox="0 0 20 15" width="18" height="14"><path d="M1 1h18l-9 9z" fill="currentColor"/><path d="m4 8 6 6 6-6" fill="none" stroke="currentColor"/></svg>`;

  function read(key, fallback=null) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
  }
  function save(key, value) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, JSON.stringify(value));
    } catch { /* The choices also have an in-memory fallback in state.js. */ }
  }
  const prefsKey = "gates-vn-prefs";
  const prefs = read(prefsKey,{});
  let sound = prefs.sound !== false;
  let speed = [20,33,50].includes(prefs.speed) ? prefs.speed : 33;
  let dispose, mapReading;
  function destroy() { dispose?.(); dispose=null; }

  function shell(record) {
    const person = roles[record.role];
    const title = record.completedAt ? (record.ending?.title || "At the Gates") : person.scenes[record.scene].title;
    return `<section class="vn-stage" data-role="${record.role}" aria-labelledby="vn-title" tabindex="-1">
      <div class="vn-painting" aria-hidden="true"><i class="vn-light"></i></div>
      <div class="vn-shade" aria-hidden="true"></div>
      <nav class="vn-nav" aria-label="Story controls">
        <a class="vn-home" href="#perspectives">${icon("left")}<span>Characters</span></a>
        <div class="vn-slate"><span>${$text(person.name)}</span><h1 tabindex="-1" id="vn-title">${$text(title)}</h1></div>
        ${record.role==="boucher"?`<button class="vn-look" type="button" data-vn="look" aria-haspopup="dialog">${icon("eye")}<span>Look around</span></button>`:""}
        <div class="vn-utilities">
          <button type="button" data-vn="sound"></button>
          <button type="button" data-vn="speed"></button>
          <a href="#people/story/${record.role}" class="story-map-link" aria-label="The People of Milton">People</a>
          <a href="#history" aria-label="My history" title="My history">${icon("book")}<span>My history</span></a>
        </div>
      </nav>
      <div class="vn-panel">
        <div class="vn-name">${gem}<span></span>${gem}</div>
        <div class="vn-delivery"><div class="vn-copy"></div></div>
        <div class="vn-bar"></div>
      </div>
    </section>`;
  }

  // Keep the last clause together on a small screen, even for the old longer responses.
  function paginate(line) {
    if (line.text.length <= 164) return [line];
    const parts = line.text.split(/(?<=[.!?])\s+(?=[A-Z“])/u);
    let text = "";
    const pages = [];
    for (const part of parts) {
      if (text && text.length + part.length > 163) { pages.push({...line,text}); text=""; }
      text += (text ? " " : "") + part;
    }
    return [...pages, {...line,text}];
  }

  function mount(main, record, refresh) {
    const stage=main.querySelector(".vn-stage");
    const $=sel=>stage.querySelector(sel);
    const painting=$(".vn-painting"), body=$(".vn-copy"), bar=$(".vn-bar");
    const delivery=$(".vn-delivery");
    const figure=document.createElement("div");
    figure.className="vn-figure";
    const role=record.role, person=roles[role], ending=!!record.completedAt;
    const sceneId=ending ? (record.handoff ? (role==="margaret"?"window":record.trail[0].scene==="T01"?"T04":"doorstep") : record.trail.at(-1).scene) : record.scene;
    let scene=state.findScene(role,sceneId,ending ? record.trail.slice(0,-1) : record.trail,record.seen,record.preludeChoice) || {};
    const objects=window.GATES_OBJECTS;
    const map=window.GATES_OBJECT_MAPS?.[sceneId];
    const place=staging[role][sceneId]?.[0] || scene.bg || "yard";
    const balanced=state.edition(record)==="v3";
    const deluxe=state.edition(record)==="deluxe";
    const direct=balanced || deluxe;
    const bookmark="gates-vn-cursor:"+role+(deluxe ? ":deluxe" : balanced ? ":v3" : role==="thornton" && state.edition(record)==="original" ? ":original":"");
    const last=read(bookmark);
    const samePage=last?.id===record.id && last?.scene===sceneId && !ending;
    const isNewJohn=role==="thornton" && /^T0/.test(sceneId);
    const observationId = ending && balanced && role==="thornton" ? "T04" : scene.observationId || (isNewJohn ? sceneId : null);
    let draft=record;
    const loadLines = () => (scene.lines || window.GATES_READING_LINES[role]?.[sceneId] ||
      [{speaker:"narrator",text:scene.caption || scene.text?.join(" ") || person.bioLine}])
      // All four bedside markers share one visit. Each remains addressable by state.inspect.
      .filter((line,i,items)=>!line.bedroom || !items[i-1]?.bedroom)
      .map(line=>({...line, text:line.byAnswer?.[record.trail.at(-1)?.index] ?? line.text ?? ""}))
      .flatMap(line=>{
        const pages=paginate(line);
        // A long line can span two screens. Explore only after its last page.
        if(line.exploreAfter)pages.push({observation:line.exploreAfter});
        return pages;
      });
    let lines=loadLines();
    const lookMap=()=>map || window.GATES_THORNTON2?.houseMap?.(sceneId,current()[index],scene.bg) ||
      objects.contextMap?.(sceneId,lines[index]?.bg || scene.bg);
    let inspectionLocation=place;
    const checkpoint=l=>l?.interact || l?.inspect || l?.prelude || l?.observation;
    const stop = new AbortController();
    const {signal}=stop;
    let clock, pause, lastTap=0, typing=false, onFinish, aside=null, closeView, ambient, transition;
    let bgTransition, actorTransition, copyTransition, shot=0;
    let phase = ending ? "ending" : record.selected!==null ? "feedback" :
      samePage && ["question","choices"].includes(last.phase) ? last.phase : "narration";
    let index = samePage && last.phase===phase ? last.index : 0;
    const embeddedStory=role==="boucher" && deluxe;
    if(embeddedStory && samePage && phase==="narration" && !last.embedded){
      // Before V10 the wife and Jack occupied their own two pages. Other
      // chapters gained visits, but their old spoken page numbers stay valid.
      if(sceneId==="BD01")index=index>1 ? index-1 : index;
      else index=lines.flatMap((line,i)=>line.observation?[]:[i])[index] ?? 0;
    } else if(samePage && sceneId==="BD04" && phase==="narration" && last.embedded && !last.shieldStop){
      // V10 bookmarks include the stone, but not the new stop after Margaret runs out.
      const shield=lines.findIndex(line=>line.observation==="shield");
      if(shield>=0 && index>=shield)index++;
    }
    // Legacy MD01 narration cursors used different scene cuts. Existing conflict
    // choices and feedback stay valid, but don't let a stale offset skip the prelude.
    if (sceneId==="MD01" && phase==="narration" && !Number.isInteger(draft.preludeChoice)
      && index>lines.findIndex(l=>l.prelude)) index=lines.findIndex(l=>l.prelude);
    if (samePage && phase==="narration" && last.memory && lines[index]?.inspect) {
      const memory = scene.lines.find(l=>l.inspect===last.memory && (l.bedroom || lines[index].inspect===last.memory));
      if (memory && draft.seen?.includes(memory.inspect)) {
        aside={ origin:index, memoryOf:memory.inspect, lines:memory.memory.flatMap(paginate) };
        index=last.page;
      }
    }
    // A visit to People is temporary. Never rewrite an old completed story
    // or its draft cursor just to remember a quotation or an ending page.
    if(mapReading?.id===record.id && mapReading.sceneId===sceneId && mapReading.ending===ending) {
      ({phase,index,aside}=mapReading);
    }
    mapReading=null;
    $(".story-map-link").addEventListener("click",()=>{
      mapReading={id:record.id,sceneId,ending,phase,index,aside};
    },{signal});
    const atPrelude = () => !aside && phase==="narration" && !!lines[index]?.prelude;
    let locked=false;
    function cancelText() {
      cancelAnimationFrame(clock);
      clearTimeout(pause);
      if(typing)window.CSS?.highlights?.delete("vn-unread");
      typing=false;
      onFinish=null;
      stage.removeAttribute("data-typing");
    }
    function stopSound() { ambient?.pause(); ambient=null; }
    dispose=()=>{
      stop.abort();
      closeView?.();
      clearPortrait();
      bgTransition?.cancel();
      copyTransition?.cancel();
      clearTimeout(transition);
      stopSound();
      cancelText();
    };
    function settings() {
      audio.setEnabled(sound);
      const button=$('[data-vn="sound"]');
      button.innerHTML=icon(sound?"sound":"mute");
      button.setAttribute("aria-pressed",String(sound));
      button.title=sound?"Mute sound":"Turn sound on";
      button.setAttribute("aria-label",button.title);
      const pace=$('[data-vn="speed"]');
      const label=({20:"Fast",33:"Normal",50:"Slow"})[speed];
      pace.innerHTML=`${icon("pace")}<span>${label}</span>`;
      pace.title=`Text speed · ${label} (${speed} ms)`;
      pace.setAttribute("aria-label",pace.title);
    }
    function playAmbient(key,loop=false) {
      const info=window.GATES_CONTENT.sounds[key];
      if (!info || !sound) return;
      stopSound();
      ambient=new Audio("assets/"+info.file);
      ambient.loop=loop;
      ambient.volume=loop ? .14 : .23;
      ambient.play().catch(()=>{});
    }
    const endingLines = () => {
      if (record.ending?.lines?.length) return record.ending.lines.flatMap(paginate);
      if (balanced) {
        const endingShots = {
          margaret:[["steps","urgent"],["yard","faint"]],
          boucher:[["yard","boucher"],["twilight","boucher"]],
          thornton:[["yard","margaret"],["stairs","mother"]]
        };
        return [{speaker:"inner",text:record.trail.at(-1).result},
          ...person.coda.map((line,i)=>({bg:endingShots[role][i]?.[0], actor:endingShots[role][i]?.[1], ...line}))];
      }
      if (role==="margaret" && record.handoff) {
        return window.GATES_READING_ENDINGS.margaret.map((line,i)=>({...line,
          bg:i===0?"stairs":i===1?"blinds":i<8?"steps":i===8?"alley":"yard",
          actor:i===3?"thornton":i<7?"urgent":i===7?"faint":i===8?"thornton":"margaret"}));
      }
      return paginate({speaker:"narrator", text:record.handoff?.result || record.trail.at(-1).result,
        actor:role==="boucher"?"boucher":"margaret", bg:"yard"});
    };
    function feedbackLines() {
      const chosen=scene.options[draft.selected];
      if (chosen.after?.length) return chosen.after.flatMap(paginate);
      if(balanced) return [{speaker:"inner",text:chosen.result}];
      const reaction = {
        helstone:["hale","margaret","margaret"], dinner:["thornton"], invitation:["mother","margaret"],
        home:["boucher","boucher","higgins"], work:["higgins"], higgins:["higgins","bessy"]
      }[sceneId]?.[draft.selected];
      return [{speaker:isNewJohn?"inner":"narrator", text:chosen.result, actor:isNewJohn ? undefined : reaction,
        bg:sceneId==="home" ? ["home","mill","hearth"][draft.selected] : undefined},...(scene.afterLines || [])].flatMap(paginate);
    }
    function current() {
      if(aside) return aside.lines;
      switch(phase) {
        case "narration": return lines;
        case "feedback": return feedbackLines();
        case "ending": return endingLines();
        default: return [{speaker:"question",text:scene.question || "What will you do?"}];
      }
    }
    const actorFor=line=>portraits.actorFor(line,sceneId,role);
    function primeNext(sequence) {
      const upcoming=sequence.slice(index+1,index+4);
      if((phase==="choices" || atPrelude()) && !aside)for(const option of (atPrelude()?person.prelude:scene).options){
        const first=option.after?.[0] || option.ending?.lines?.[0];
        if(first)upcoming.push(first);
      }
      // Do not compete with the current scene on a cold connection.
      let backdrop, speaker;
      for(const line of upcoming) {
        if(line.observation)backdrop??=art(line.observation);
        else if(line.bedroom){speaker??=portrait("dixon-v6");backdrop??=art("m00");}
        else if(line.inspect)backdrop??=imageFor(objects.memoryMap(line));
        else if(line.bg && line.bg!==stage.dataset.bg)backdrop??=art(quietPlate(line.bg));
        if(checkpoint(line))break;
        const who=actorFor(line);
        if(who!=="none" && who!==stage.dataset.actor)speaker??=portrait(who);
      }
      if(backdrop)picture(backdrop,"low");
      if(speaker)picture(speaker,"low");
    }
    function clearPortrait() {
      actorTransition?.cancel();
      actorTransition=null;
      figure.replaceChildren();
      figure.remove();
      portraits.avatar(delivery,"none");
      stage.dataset.actor="none";
    }
    function visual(line,sequence,onReady) {
      const id=++shot,character=actorFor(line);
      if(character!==stage.dataset.actor)clearPortrait();
      let location=line.bg ?? place;
      if(!aside && phase==="narration"){
        if(sceneId==="news" && index>0) location="gates";
        if(sceneId==="window" && index>0) location="parlour";
        if(sceneId==="yard" && index===0) location="entrance";
        if(sceneId==="J03" && index===2) location="blinds";
        if(sceneId==="J04" && index===2) location="stairs";
        if(sceneId==="M03" && index===0) location="sickroom";
        if(sceneId==="M05" && index===0) location="blinds";
        if(sceneId==="B01" && index===2) location="home";
        if(sceneId==="B05" && index===2) location="steps";
        if(sceneId==="T01" && index>=1 && index<=3) location="bills";
        if(sceneId==="T01" && index>=4) location="doorway";
        if(sceneId==="T02" && index===0) location="lock";
        if(sceneId==="T02" && index===1) location="sofa";
        if(sceneId==="T04" && index===0) location="alley";
      }
      if(!aside && ["question","choices","feedback"].includes(phase)){
        if(sceneId==="T02" && !line.bg) location="stairs";
        if(sceneId==="T03" && !line.bg) location="wall";
        if(sceneId==="news") location="gates";
      }
      inspectionLocation=location;
      const frozen=stills.has(location) || !!line.freeze;
      const detail=stage.dataset.detail;
      const closeup=detail==="medicine"?"md-0":detail==="bread"?"md-1":null;
      const background=picture(art(closeup || quietPlate(location)));
      const cast=character!=="none" ? picture(portrait(character)) : null;
      const currentShot=()=>!signal.aborted && id===shot;
      function showActor(img) {
        if(!img || !currentShot() || stage.dataset.actor===character)return;
        img.className="vn-actor";
        img.alt=names[line.speaker] || names[character] || "";
        img.dataset.actor=character;
        figure.replaceChildren(img);
        stage.dataset.actor=character;
        painting.after(figure);
        portraits.avatar(delivery,character);
        if(!reduced.matches && !frozen)actorTransition=img.animate([{opacity:.65,translate:"7px 0"},{opacity:1,translate:"0 0"}],{duration:175,easing:"ease-out"});
      }
      function reveal(img,portraitImage) {
        if(!currentShot())return;
        stage.removeAttribute("data-waiting");
        stage.dataset.bg=location;
        if(role==="margaret")window.GATES_THORNTON2?.dressWindow?.(painting,sceneId,line,location);
        stage.toggleAttribute("data-still",frozen);
        if(img && img.parentNode!==painting){
          // Retain the complete previous scene until the new image is decoded.
          bgTransition?.cancel();
          img.className="vn-bg";
          img.alt="";
          painting.querySelector(".vn-bg")?.remove();
          painting.prepend(img);
          if(!reduced.matches && !frozen)bgTransition=img.animate([{opacity:.85},{opacity:1}],{duration:240,easing:"ease-out"});
        }
        if(cast)showActor(portraitImage);
        primeNext(sequence);
        onReady();
      }
      if(background.decoded && (!cast || cast.decoded))reveal(background.img,cast?.img);
      else {
        // Match both dialogue and sound to the decoded shot, even on a slow
        // network. The previous photograph stays until the next one is ready.
        stage.setAttribute("data-waiting","");
        Promise.all([background.ready,cast?.ready]).then(([bg,img])=>reveal(bg,img));
      }
    }
    function type(line) {
      const element=$(".vn-text");
      if(!element) return;
      element.setAttribute("aria-label",line.text);
      const span=document.createElement("span");
      span.setAttribute("aria-hidden","true");
      element.append(span);
      if(reduced.matches) { span.textContent=line.text; return; }
      // Lay out the whole sentence once. Revealing the ink with a live Range
      // avoids reflow on every letter and words jumping between lines.
      const highlight=window.CSS?.highlights && window.Highlight && CSS.supports("selector(::highlight(vn-unread))");
      const node=document.createTextNode(highlight ? line.text : "");
      span.append(node);
      let hidden;
      if(highlight){
        hidden=new Range();
        hidden.selectNodeContents(node);
        CSS.highlights.set("vn-unread",new Highlight(hidden));
      } else element.dataset.line=line.text;
      let pos=0, due=performance.now()+(line.pause||0);
      const spoken=!["narrator","inner","question"].includes(line.speaker);
      typing=true;
      stage.dataset.typing="";
      function finish() {
        cancelText();
        if(!hidden)node.data=line.text;
      }
      onFinish=finish;
      function letter(now) {
        if(now>=due) {
          if(pos>=line.text.length || reduced.matches)return finish();
          const ch=String.fromCodePoint(line.text.codePointAt(pos));
          if(line.speaker==="inner" && (!pos || /[.!?]\s$/u.test(line.text.slice(pos-2,pos))))audio.inner();
          else if(spoken)audio.letter(line.speaker,ch);
          pos+=ch.length;
          if(hidden)hidden.setStart(node,pos);
          else node.appendData(ch);
          const delay=/[—…]/.test(ch)?220:/[。！？.!?]/.test(ch)?160:/[，,]/.test(ch)?60:ch==="\n"?0:speed;
          // Track the clock, but never dump a backlog of blips after tab suspension.
          due=Math.max(now-speed,due)+(pos===line.text.length?120:delay);
        }
        if(due-now>45)pause=setTimeout(()=>{clock=requestAnimationFrame(letter)},due-now-16);
        else clock=requestAnimationFrame(letter);
      }
      letter(performance.now());
    }
  
    function observations() {
      return observationId ? window.GATES_OBSERVATIONS[observationId] : scene.explore;
    }
    function nextLabel(atEnd) {
      if (aside) return atEnd?(aside.memoryOf==="gate"?"Continue":"Return"):"Next";
      if (phase==="ending") return atEnd?"See my results":"Next";
      if (phase==="question") return scene.handoff ? "Continue" : "Show choices";
      if (phase==="feedback") return atEnd?"Continue":"Next";
      if (phase==="narration" && lines[index+1]?.prelude) return "Answer Mother";
      if (phase==="narration" && lines[index+1]?.observation) return "Next";
      if (phase==="narration" && checkpoint(lines[index+1])) return "Look around";
      return atEnd ? (direct?"Show choices":scene.handoff?"Continue":"See question") : "Next";
    }
    function tools(atEnd) {
      stage.toggleAttribute("data-final-detail", !!aside && atEnd);
      const previous = aside ? !aside.objects :
        index>0 || phase==="question" || phase==="choices" || phase==="feedback" || (!ending && draft.trail.length);
      let actions="";
      if(previous) {
        const name=aside?"Back to story":phase==="feedback" && !index?"Change choice":
          phase==="narration" && !index?"Previous choice":"Back";
        actions+=control("back",name,"back","vn-previous");
      }
      if (!aside && phase==="narration" && !atPrelude()){
        if(role!=="boucher" && (lookMap() || observations()?.length) && !checkpoint(lines[index+1])) actions+=control("look","Look around","eye");
        if(scene.quote && !lines[index].title) actions+=control("quote","Original line","book");
        if(!atEnd) {
          const pending=lines.slice(index+1).findIndex(checkpoint);
          if(pending!==0) actions+=control("skip",pending>0?"Skip ahead":direct?"To choices":scene.handoff?"Skip ahead":"To question","forward");
        }
      }
      if(!aside && (current()[index]?.more || (phase==="narration" && scene.extraLines))) actions+=control("full","Full dialogue","chat");
      if(!aside && deluxe && phase==="feedback" && !atEnd) actions+=control("skip","Skip ahead","forward");
      if (!aside && phase==="ending" && index>0 && observationId==="T04") actions+=control("look","Look around","eye");
      if (!aside && phase==="ending" && !atEnd) actions+=`<a class="vn-control" href="#review/${draft.id}">${icon("forward")}Results</a>`;
      if (aside?.source?.href) actions+=`<a class="vn-control" href="${$text(aside.source.href)}" rel="noopener" target="_blank">${icon("book")}${$text(aside.source.chapter)} ↗</a>`;
      const next=((phase==="choices" && !aside) || atPrelude()) ? "" : phase==="ending" && atEnd ?
        `<a class="vn-next" href="#review/${draft.id}">See my results ${icon("arrow")}</a>`:
        `<button type="button" class="vn-next" data-vn="next"><span>${nextLabel(atEnd)}</span>${triangle}</button>`;
      bar.innerHTML=`<div class="vn-actions">${actions}</div>${next}`;
    }

    function paint(complete=false) {
      cancelText();
      body.scrollTop=0;
      const sequence=current();
      if(!Number.isInteger(index) || !sequence[index]) index=0;
      const line={...sequence[index],speaker:voiceFor(sequence[index])};
      if(!ending && (!aside || aside.memoryOf)) save(bookmark,{id:draft.id,scene:sceneId,phase,
        ...(embeddedStory?{embedded:true}:{}),
        ...(sceneId==="BD04"?{shieldStop:true}:{}),
        index:aside?.origin ?? index,...(aside?.memoryOf ? { memory:aside.memoryOf,page:index } : {})});
      stage.dataset.phase=aside?"details":atPrelude()?"choices":phase;
      stage.dataset.scene=sceneId;
      stage.dataset.voice=line.speaker;
      stage.dataset.detail=aside?.memoryOf && index===0 ? aside.memoryOf : "";
      stage.toggleAttribute("data-prelude",atPrelude());
      stage.toggleAttribute("data-impact",!!line.impact && !complete);
      stage.toggleAttribute("data-next-day",!!line.nextDay && !complete);
      stage.toggleAttribute("data-breeze",line.sfx==="leaves" && !!aside?.memoryOf && !complete);
      if(!aside) $("#vn-title").textContent=line.title || (ending?record.ending?.title || "At the Gates":scene.title);
      stage.toggleAttribute("data-memory",!!line.retrospective);
      if(line.bedroom && !aside) {
        openBedside();
        return;
      }
      if(checkpoint(line) && !aside && !line.prelude) {
        openObjects(line);
        primeNext(sequence);
        return;
      }
      const tag = atPrelude() ? "Prologue" : aside?.name || (line.speaker==="question" ?
        (scene.handoff?"Continue":"Decision "+(draft.trail.length+1)+(balanced?" of 5":"")):
        line.speaker==="inner"?person.name : names[line.speaker] || person.name);
      $(".vn-name span").textContent=tag;
      tools(index===sequence.length-1);
      if((phase==="choices" || atPrelude()) && !aside) {
        const options=atPrelude()?person.prelude.options:scene.options;
        body.innerHTML=`<p class="vn-prompt" id="vn-q">${$text(line.text)}</p>
          <div class="vn-options" role="group" aria-labelledby="vn-q">
          ${options.map((option,i)=>`
            <button type="button" data-option="${i}"${atPrelude() && draft.preludeChoice===i?' aria-pressed="true"':""}>${options.length>1?`<b aria-hidden="true">${"ABCD"[i]||i+1}</b>`:""}<span>${$text(option.label)}</span></button>`).join("")}
          </div>`;
      } else if(aside?.objects){
        body.innerHTML=`<div class="vn-options vn-details">${observations().map((obj,i)=>`<button type="button" data-detail="${i}">${$text(obj.label)}</button>`).join("")}</div>`;
      } else {
        body.innerHTML=`<p class="vn-text" role="status"></p>`;
        if(complete) $(".vn-text").textContent=line.text;
      }
      copyTransition?.cancel();
      visual(line,sequence,()=>{
        if(line.sfx==="silence")stopSound();
        else if(line.sfx && !complete)audio.cue(line.sfx==="leaves" && aside?.memoryOf ? "wheels" : line.sfx);
        if(ending && deluxe && role==="margaret" && !complete && (index===0 || (line.impact && !ambient))){
          playAmbient("gates-approach",true);
        }
        if(!complete && body.querySelector(".vn-text"))type(line);
        if(!reduced.matches && !complete)copyTransition=body.animate([{opacity:.5},{opacity:1}],{duration:160});
      });
      if(document.activeElement===document.body || !document.activeElement?.isConnected) stage.focus({preventScroll:true});
    }

    function jump(where,number=0,complete=false) {
      aside=null;
      phase=where;
      index=number;
      paint(complete);
    }
    function closeDetails() {
      if(!aside) return;
      jump(phase,aside.origin,true);
    }
    function showDetails(extra){
      aside={origin:aside?.origin??index,...extra};
      index=0;
      paint();
    }
    function enterObservation() {
      cancelText();
      ++shot;
      stage.removeAttribute("data-waiting");
      clearPortrait();
      stage.dataset.voice="observation";
    }
    function updateScript(update){
      if(!update || update.id!==draft.id || update.scene!==sceneId || update.selected!==null){
        refresh();
        return false;
      }
      draft=update;
      scene=state.findScene(role,sceneId,draft.trail,draft.seen,draft.preludeChoice);
      lines=loadLines();
      return true;
    }
    function openBedside(){
      enterObservation();
      const items=scene.lines.filter(line=>line.bedroom);
      closeView=window.GATES_BEDSIDE.open(stage,items,draft.seen || [],action=>{
        closeView=null;
        lastTap=performance.now();
        stage.focus({preventScroll:true});
        const memory=items.find(item=>item.inspect===action);
        if(memory){
          if(!updateScript(state.inspect(draft,action)))return;
          return showDetails({memoryOf:action,lines:memory.memory.flatMap(paginate)});
        }
        index+=action==="back"?-1:1;
        paint(action==="back");
      });
    }
    function openObjects(line={}) {
      enterObservation();
      const scripted=!!line.interact;
      const marker=line.inspect?line:null;
      const embedded=!!line.observation;
      const inStory=scripted || marker || embedded;
      const localMap=lookMap();
      const trigger=lines.slice(0,index+1).filter(l=>l.interact).length;
      const views=embedded ? objects.boucherViews(sceneId,line.observation,true) :
        scripted?objects.viewsFor(draft,line.interact,trigger):
        (!marker && localMap?.views) ||
        [marker?objects.memoryMap(marker):localMap.variants?.[stage.dataset.bg]||localMap.variants?.[scene.bg]||localMap];
      function remember(id) {
        updateScript(state.inspect(draft,id));
      }
      closeView=objects.open(stage,{
        views,script:scripted,goal:line.interact,marker,embedded,onInspect:remember,readOnStage:true,
        onClose(action){
          closeView=null;
          lastTap=performance.now();
          stage.focus({preventScroll:true});
          if(marker && action==="read")return showDetails({memoryOf:marker.inspect,lines:marker.memory.flatMap(paginate)});
          if(inStory)index+=action==="back"?-1:1;
          paint(action==="back" || !inStory);
        }
      });
    }
    function lookAround(target) {
      // Boucher can pause from a line, a decision, feedback or the ending.
      // Keep the exact phase, answer, line and optional quotation in memory.
      if(role==="boucher"){
        // Using the optional button just before a visit opens that same visit once.
        if(!aside && phase==="narration" && lines[index+1]?.observation){
          index++;
          return paint();
        }
        const views=objects.boucherViews(sceneId,inspectionLocation);
        enterObservation();
        closeView=objects.open(stage,{views,onClose(){
          closeView=null;
          lastTap=performance.now();
          paint(true);
          stage.focus({preventScroll:true});
        }});
        return;
      }
      if(lookMap())return openObjects();
      if((target || observationId) && window.VN_OBSERVE) {
        enterObservation();
        const host=document.createElement("div");
        host.className="vn-observation";
        stage.append(host);
        const behind=Array.from(stage.children).filter(el=>el!==host);
        behind.forEach(el=>el.inert=true);
        const trigger=target ? lines.slice(0,index+1).filter(l=>l.interact).length : 0;
        closeView=window.VN_OBSERVE.open(host,{...draft,scene:observationId || sceneId,version:state.edition(draft)},{speed,audio,target,trigger,onClose(_,activated){
          closeView=null;
          host.remove();
          behind.forEach(el=>el.inert=false);
          lastTap=performance.now();
          stage.focus({preventScroll:true});
          if(target) index+=activated ? 1 : -1;
          paint(!activated);
        }});
      } else {
        showDetails({objects:true,name:"Look around",lines:[{speaker:"narrator",text:""}]});
      }
    }
    function back() {
      if(aside) return closeDetails();
      if(index>0) { index--; paint(true);return; }
      if(phase==="choices") return direct ? jump("narration",lines.length-1,true) : jump("question",0,true);
      if(phase==="question") return jump("narration",lines.length-1,true);
      if(ending) return;
      const undone=state.undo(draft);
      if(!undone || undone.id!==draft.id) return refresh();
      save(bookmark,{id:draft.id,scene:undone.scene,phase:"choices",index:0});
      if(location.hash.startsWith("#feedback/")) location.replace("#story/"+role);
      else refresh();
    }
    function finishScene() {
      const result=state.advance(draft);
      save(bookmark,null);
      if(result.completed) location.replace("#ending/"+result.completed.id);
      else if(location.hash.startsWith("#feedback/")) location.replace("#story/"+role);
      else refresh();
    }
    function choose(i) {
      if(atPrelude()){
        if(!person.prelude.options[i] || !updateScript(state.choosePrelude(draft,i)))return;
        index++;
        lastTap=performance.now();
        paint();
        return;
      }
      if(aside || phase!=="choices" || !scene.options[i]) return;
      const update=state.select(draft,i);
      if(!update || update.id!==draft.id || update.scene!==sceneId || update.selected!==i) return refresh();
      draft=update;
      const last=scene.options[i].next==="end";
      const after=()=>{
        locked=false;
        if(last) finishScene();
        else jump("feedback");
      };
      if(reduced.matches) return after();
      locked=true;
      const item=$(`[data-option="${i}"]`);
      item?.classList.add("vn-chosen");
      $(".vn-copy").animate([{opacity:1},{opacity:0,translate:"0 5px"}],{delay:100,duration:150});
      transition=setTimeout(after,250);
    }
    function advance() {
      if(atPrelude())return;
      if(typing){ onFinish();return; }
      if(aside?.objects) return closeDetails();
      if(index+1<current().length) { index++;paint();return; }
      if(aside?.memoryOf==="gate")return jump(phase,aside.origin+1);
      if(aside) return closeDetails();
      if(phase==="narration") jump(direct?"choices":"question");
      else if(phase==="question") jump("choices");
      else if(phase==="feedback") finishScene();
      else if(phase==="ending") location.hash="#review/"+draft.id;
    }
    function go() {
      const now=performance.now();
      if (lastTap && now-lastTap<90) return;
      lastTap=now;
      advance();
    }
    function act(key) {
      if(key==="sound" || key==="speed"){
        if (key==="sound"){
          sound=!sound;
          if(!sound) stopSound();
        } else speed=({20:50,33:20,50:33})[speed];
        save(prefsKey,{sound,speed});
        settings();
        if(sound) void audio.unlock();
        return;
      }
      switch(key) {
        case "back": back();break;
        case "look": lookAround();break;
        case "skip": {
          if(phase==="feedback") return finishScene();
          const stop=lines.findIndex((line,i)=>i>index && checkpoint(line));
          if(stop>=0) jump("narration",stop);
          else jump(direct?"choices":"question");
          break;
        }
        case "quote": showDetails({name:scene.quote.by,source:scene.quote,lines:[{speaker:voiceFor({speaker:scene.quote.by}),actor:scene.quote.by==="Margaret Hale"?"urgent":undefined,text:`“${scene.quote.text}”`} ]});break;
        case "full": showDetails({lines:(current()[index].more || scene.extraLines).flatMap(paginate)});break;
        case "next":
          if(!aside && phase==="narration" && checkpoint(lines[index+1])){
            if(typing)onFinish();
            advance();
          } else go();
          break;
      }
    }
    stage.addEventListener("click",event=>{
      if(locked || closeView || event.target.closest(".vn-observation,.lo-view")) return;
      if(event.target.closest("a")){
        if(event.target.closest(".vn-next") && typing){event.preventDefault();go();}
        return;
      }
      if(sound) void audio.unlock();
      const button=event.target.closest("button");
      if(button?.hasAttribute("data-option")) return choose(Number(button.dataset.option));
      if(button?.hasAttribute("data-detail")) {
        const item=observations()[Number(button.dataset.detail)];
        const text=item.byTheme?.[draft.trail.at(-1)?.theme]||item.text;
        return showDetails({lines:[{speaker:"inner",text}]});
      }
      if(button) return act(button.dataset.vn);
      if(!stage.hasAttribute("data-waiting") && !event.target.closest(".vn-nav") && !aside?.objects && !getSelection()?.toString()) go();
    },{signal});

    document.addEventListener("keydown",e=>{
      if(e.defaultPrevented||e.altKey||e.metaKey||e.ctrlKey||e.repeat||locked||closeView) return;
      if(e.key==="Escape" && aside){e.preventDefault();closeDetails();return;}
      if(e.key==="ArrowLeft"){e.preventDefault();back();return;}
      if(stage.hasAttribute("data-waiting"))return;
      if((phase==="choices" || atPrelude()) && /^[1-4]$/.test(e.key)){choose(Number(e.key)-1);return;}
      if(![" ","Enter","ArrowRight"].includes(e.key)) return;
      if(e.key!=="ArrowRight" && e.target.closest("button,a,summary,select")) return;
      e.preventDefault();
      if(sound) void audio.unlock();
      go();
    },{signal});
    settings();
    if(sound) void audio.unlock();
    paint();
    if(scene.sound && !ending && phase==="narration" && index===0) playAmbient(scene.sound);
  }
  window.GATES_NOVEL={shell,mount,destroy,preload};
})();

