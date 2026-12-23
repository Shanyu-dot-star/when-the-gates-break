(() => {
  "use strict";

  const copy = window.GATES_CONTENT;
  const external = '<span aria-hidden="true">↗</span>';
  const roles = window.GATES_ROLES;
  const state = window.GATES_STATE;
  const explore = window.GATES_EXPLORE;
  const roleOrder = ["thornton", "boucher", "margaret"];
  const main = document.querySelector("main");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const dateFormat = new Intl.DateTimeFormat("en", { dateStyle: "medium" });
  const escape = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
  const paragraphs = (lines) => lines.map((line) => `<p>${escape(line)}</p>`).join("");
  const arrow = '<span class="arrow" aria-hidden="true">→</span>';
  const back = '<span class="arrow" aria-hidden="true">←</span>';
  let page;
  let character;
  let closeInspection;
  const novel = window.GATES_NOVEL;

  function button(label, href, style = "primary", icon = arrow) {
    return `<a class="button ${style}" href="${escape(href)}">${escape(label)} ${icon}</a>`;
  }

  function storyLink(role) {
    const draft = state.getDraft(role);
    return draft && draft.selected !== null ? `#feedback/${role}` : `#story/${role}`;
  }

  function sceneImageKey(key, fallback) {
    const requested = Object.hasOwn(copy.images, key) ? key : fallback;
    return Object.hasOwn(copy.images, requested) ? requested : "street";
  }

  function atmosphere(art) {
    const scene = copy.cinema.effects[art];
    if (!scene) return "";
    return `
      <div class="film-atmosphere" aria-hidden="true" style="--scene-image:url('assets/${art}.webp');--scene-ratio:${scene.ratio ?? 1.77778}">
        ${scene.moves.map((move) => move === "pedestrian"
          ? '<span class="film-effect film-effect--pedestrian"><img src="assets/street-extra.webp" alt=""></span>'
          : `<span class="film-effect film-effect--${move}"></span>`).join("")}
      </div>
    `;
  }

  function film({image, fallback, motion = "settle", phase = "passage", kind = "", nav = "", content}) {
    const art = sceneImageKey(image, fallback);
    return `
      <section class="film ${kind}" data-art="${art}" data-motion="${escape(motion)}" data-phase="${phase}"
        aria-labelledby="film-title">
        <figure class="film-frame">
          <div class="film-picture-space">
            <img class="film-photo" src="assets/${art}.webp" alt="${escape(copy.images[art])}" fetchpriority="high">
            ${atmosphere(art)}
          </div>
          <span class="film-edge" aria-hidden="true" style="--scene-image: url('assets/${art}.webp')"></span>
        </figure>
        ${nav ? `<nav class="film-nav" aria-label="Scene navigation">${nav}</nav>` : ""}
        <div class="film-layer">
          <article class="film-card">
            
            
            <div class="film-copy">${content}</div>
          </article>
        </div>
        <div class="film-transition" aria-hidden="true"></div>
      </section>
    `;
  }

  function homepage() {
    const home = copy.home;
    return `
      ${film({
        image: "street",
        kind: "film-home",
        motion: "right",
        content: `
            <p class="film-location">${escape(home.setting)}</p>
            <h1 id="film-title" tabindex="-1">${escape(home.heading[0])}<br><em>${escape(home.heading[1])}</em></h1>
            <p class="film-text">${escape(home.lead)}</p>
            <div class="actions">
              ${button(home.begin, "#prologue")}
              <a class="text-action" href="#guide">${escape(home.guide)} ${arrow}</a>
            </div><button type="button" class="lo-open">Look around</button>`
      })}
      <section class="overview layout" id="overview">
        <h2 tabindex="-1">${escape(home.overviewTitle)}</h2>
        <div class="body-copy">${paragraphs(home.overview)}</div>
      </section>
    `;
  }

  function prologue(key) {
    const stages = copy.prologue.stages;
    const index = Math.min(stages.length - 1, Math.max(0, (Number.parseInt(key, 10) || 1) - 1));
    const stage = stages[index];
    const final = index === stages.length - 1;
    return film({
      image: stage.image,
      motion: stage.motion,
      nav: `<div><a href="#home">${back} <span>Home</span></a></div><a href="#people">${escape(copy.ui.skip)} ${arrow}</a>`,
      content: `
        <p class="film-location">Prologue · ${index + 1} / ${stages.length}</p>
        <h1 id="film-title" tabindex="-1">${escape(index === 0 ? copy.prologue.heading : stage.name)}</h1>
        <div class="film-text">${paragraphs(stage.text)}</div>
        ${stage.closing ? `<div class="film-text">${paragraphs(stage.closing)}</div>` : ""}
        <div class="actions">
          <a class="button primary" data-prologue-cut="${escape(stage.cut)}" href="${final ? "#people" : `#prologue/${index + 2}`}">
            ${escape(final ? "Meet the people of Milton" : copy.ui.continue)} ${arrow}
          </a>
        </div>
      `
    });
  }

  function roleCard(key) {
    const role = roles[key];
    return `
      <a class="role-card" data-warm="${key}" href="${storyLink(key)}">
        <div class="card-image portrait portrait-${key}" aria-hidden="true"></div>
        <div class="card-text">
          <p class="eyebrow">${escape(role.role)}</p>
          <h2>${escape(role.name)}</h2>
          <p class="card-summary">${escape(role.card)}</p>
          <span class="card-arrow" aria-hidden="true">→</span>
        </div>
      </a>
    `;
  }

  function selection() {
    return `
      <section class="layout selection">
        <div class="selection-head">
          <h1 tabindex="-1">${escape(copy.selection.heading)}</h1>
          <p>${escape(copy.selection.description)}</p>
          <div class="selection-guide">${button("The People of Milton", "#people", "secondary")}${button(copy.ui.guide, "#guide", "secondary")}</div>
        </div>
        <div class="role-grid">${roleOrder.map(roleCard).join("")}</div>
      </section>
    `;
  }

  function guide() {
    const info = copy.guide;
    return `
      <article class="layout guide">
        <h1 tabindex="-1">${escape(info.heading)}</h1>
        <p class="body-copy">${escape(info.intro)}</p>
        <div class="guide-grid">${info.cards.map((card) => `
          <section class="guide-card">
            <h2>${escape(card.title)}</h2>
            <p>${escape(card.text)}</p>
          </section>`).join("")}
        </div>
        <section class="guide-how">
          <h2>${escape(info.howTitle)}</h2>
          <p class="body-copy">${escape(info.how)}</p>
          <div class="actions">${button("The People of Milton", "#people")}</div>
        </section>
        <details class="source-details">
          <summary>${escape(info.sourceTitle)}</summary>
          <ul class="source-list">
            ${info.sources.map((source) => `<li><a href="${escape(source.href)}" target="_blank" rel="noopener">${escape(source.label)} ${external}</a></li>`).join("")}
          </ul>
        </details>
      </article>
    `;
  }

  function reviewChoice(role, item, index) {
    const current = role.scenes[item.scene]?.options[item.index];
    const sameChoice = current?.label === item.label && current.theme === item.theme;
    const insight = sameChoice && !/^[BMJ]D/.test(item.scene) ? current.insight : item.insight;
    return `
      <li class="rec-choice-item">
        <details>
          <summary>
            <span class="rec-decision-number">Decision ${index + 1}</span>
            <span class="rec-choice-label">${escape(item.label)}</span>
          </summary>
          <p class="rec-choice-assessment">${escape(insight || item.insight || item.result)}</p>
          ${item.followup?`<p class="rec-choice-assessment">When the strike resumed, you chose “${escape(item.followup)}”.</p>`:""}
          ${role===window.GATES_ROLES.boucher && role.scenes[item.scene]?`<button type="button" class="rec-look" data-inspect-scene="${escape(item.scene)}">Look around</button>`:""}
        </details>
      </li>
    `;
  }

  const sides = {workers:"The workers", owner:"Thornton", unsure:"I’m not sure"};

  // The two judgments belong to Margaret’s reading, whichever story ends last.
  // Never substitute a replay for one of the readings pinned in a saved letter.
  function manuscriptFor(run) {
    if(!state.eligible(run))return {};
    const saved=state.records().find(m=>m.id===run.id || m.peers?.[run.role]===run.id);
    const anchor=run.role==="margaret" ? run : saved ||
      state.runs().find(r=>r.role==="margaret" && state.eligible(r) && !r.second);
    if(!anchor)return {};
    const runs=state.pairedStories(anchor);
    if(runs[run.role]?.id!==run.id)return {};
    const latest=Math.max(...Object.values(runs).map(r=>r?.completedAt||0));
    const final=run.completedAt===latest || !anchor.second;
    const model=final && runs.boucher && runs.thornton ? window.GATES_ASSESSMENT.build(runs) : null;
    return {anchor,runs,model:model?.ready ? model : null,saved};
  }

  function readingNav(run,{anchor,model,saved}) {
    if(model?.complete)return "";
    if(saved)return `<a href="#record/${saved.id}/read">Open your record</a>`;
    if(anchor && (!anchor.first || model)) {
      const first=!anchor.first;
      const question=first ? "Who do you support after reading Margaret’s story?" :
        "Who do you support now that you’ve read all three stories?";
      return `<fieldset class="rec-ballot" id="first-view" data-reading="${anchor.id}">
        <legend>${question}</legend>
        ${Object.entries(sides).map(([key,name])=>`<button type="button" data-judge="${key}">${name}</button>`).join("")}
      </fieldset>`;
    }
    const done=new Set(state.runs().filter(state.eligible).map(r=>r.role));
    const remaining=roleOrder.filter(role=>role!==run.role && !done.has(role));
    if(!remaining.length)return '<a href="#perspectives">Choose another character</a>';
    return remaining.map(role=>`<a href="${storyLink(role)}">Read as ${roles[role].name}</a>`).join("");
  }

  function review(run) {
    const manuscript=manuscriptFor(run);
    const {anchor,model}=manuscript;
    const result=state.assessment(run), role=roles[run.role];
    const bedside=run.role==="margaret" && Number.isInteger(run.preludeChoice) && role.prelude?.options[run.preludeChoice];
    const count=decisionCount(run.trail.length+Number(!!bedside)+Number(!!run.q1_replay_choice));
    const title=model?"Overall Assessment":role.name;
    const ending=run.closure || run.ending?.text || (state.edition(run)==="v3" ?
      role.endingText || role.coda.map(l=>l.text).join(" ") : run.handoff?.result || run.trail.at(-1)?.result || copy.endings[run.role]);
    const life=state.edition(run)==="letters" ?
      (model || window.GATES_ASSESSMENT.build({thornton:run})).lives.find(l=>l.role==="thornton") : null;
    const chapters=window.GATES_CHAPTERS;
    const names={margaret:"Margaret",thornton:"Thornton",boucher:"Boucher"};
    const witnesses=model?.lives.map(life=>
      `As ${names[life.role]}, you ${chapters.representative(life).deed}.`).join(" ");
    const note=model ? `
      <h2>${escape(model.portrait.name)}</h2>
      <p>${escape(chapters.motto(model))}</p>
      <p>${escape(witnesses)}</p>
      <p>${escape(chapters.feature(model)?.summary || model.portrait.summary)}</p>
      ${anchor.first?`<p class="rec-vote">Your first judgment · ${sides[anchor.first]}${anchor.second?" &nbsp; / &nbsp; Your final judgment · "+sides[anchor.second]:""}</p>`:""}
      <div class="rec-filigree" aria-hidden="true">❧</div>
      <h2 class="rec-life">Your reading as ${escape(role.name)} · ${count}</h2>` : "";
    const summary=life ? `<p>${escape(life.text)}</p><p>“${escape(result.focus)}”</p><p>${escape(result.detail)}</p>` :
      `<p class="rec-focus">${escape(result.focus)}</p><p>${escape(result.detail)}</p>`;
    const body=`<article class="rec-reading">
      <header><p>${model?"Three lives in Milton":"Your reading · "+count}</p>
        <h1>${escape(title)}</h1></header>
      <div class="rec-prose">
        <p class="rec-salute">Dear Traveller,</p>
        ${note}${summary}
        ${[[copy.ui.assessmentEvidence,result.evidence],[copy.ui.assessmentTradeoff,result.tradeoff],
            [copy.ui.assessmentReplay,result.reflection]].map(([label,text])=>
          `<section><h3>${escape(label)}</h3><p>${escape(text)}</p></section>`).join("")}
        <details class="rec-decisions">
          <summary>${escape(copy.ui.choices)}</summary>
          ${bedside?`<p>At your mother’s bedside · ${escape(bedside.label)}</p>`:""}
          <ol>${run.trail.map((item,index)=>reviewChoice(role,item,index)).join("")}</ol>
        </details>
        <section><h3>${escape(run.closure?"On the steps":run.ending?.title || copy.ui.ending)}</h3>
          <p>${escape(ending)}</p></section>
        ${!model && run.first?`<p class="rec-vote">Your first judgment · ${sides[run.first]}</p>`:""}
      </div>
      <nav class="rec-links" aria-label="More readings">
        ${run.ending?`<a href="#ending/${run.id}">Replay ending</a>`:""}
        <a href="#perspectives">${escape(copy.ui.another)}</a>
        <a href="${storyLink(run.role)}">${state.getDraft(run.role)?"Continue as "+escape(role.name):escape(copy.ui.replay)}</a>
      </nav>
    </article>`;
    return {body,title,model,runs:manuscript.runs,nav:readingNav(run,manuscript)};
  }

  function decisionCount(count) {
    return `${count} ${count === 1 ? "decision" : "decisions"}`;
  }

  function historyRow(item, isDraft) {
    const role = roles[item.role];
    const original = state.edition(item) !== state.currentEdition(item.role);
    const resumeLink = original ? "#story/"+item.role+"/"+state.edition(item) : storyLink(item.role);
    const play = isDraft ? "Continue" : "View results";
    const date = dateFormat.format(new Date(isDraft ? item.updatedAt : item.completedAt));
    const count = item.trail.length + Number(Number.isInteger(item.preludeChoice)) + Number(!!item.q1_replay_choice) + (isDraft && item.selected !== null ? 1 : 0);
    return `
      <li class="history-row">
        <div class="history-row-content">
          <div class="history-portrait portrait portrait-${item.role}" aria-hidden="true"></div>
          <div>
            <p class="history-name">${escape(role.name)}${original ? " · Earlier version" : ""}</p>
            <p>${decisionCount(count)} · ${escape(date)}</p>
          </div>
        </div>
        <div class="history-actions">
          ${button(play, isDraft ? resumeLink : `#review/${item.id}`, "secondary")}
        </div>
      </li>
    `;
  }

  function historySection(title, items, isDraft) {
    return items.length ? `<section class="history-section">
      <h2>${escape(title)}</h2>
      <ul class="history-list">${items.map((item) => historyRow(item, isDraft)).join("")}</ul>
    </section>` : "";
  }

  function historyPage() {
    const drafts = state.drafts();
    const runs = state.runs();
    const older = roleOrder.filter((key) => state.wasRead(key) && !runs.some((run) => run.role === key));
    const exploration = explore?.historyLinks() ?? "";
    return `
      <section class="layout history">
        <header class="history-head">
          <div>
            <h1 tabindex="-1">${escape(copy.ui.history)}</h1>
            <p>${state.canSave() ? "Your progress and results are saved in this browser." : "This browser can keep progress while this page stays open."}</p>
          </div>
          ${button(copy.ui.choosePerspective, "#perspectives", "secondary")}
        </header>
        ${state.records().length?`<section class="history-section"><h2>Your records</h2>
          <ul class="history-list">${state.records().map(m=>`<li class="history-row">
          <div><p class="history-name">A Record of Your Choices</p><p>${escape(dateFormat.format(new Date(m.secondAt||m.completedAt)))} · ${escape(sides[m.first])} → ${escape(sides[m.second])}</p></div>
          <div class="history-actions">${button("Open record","#record/"+m.id+"/read","secondary")}</div></li>`).join("")}</ul></section>`:""}
        ${exploration}
        ${historySection("In progress", drafts, true)}
        ${historySection("Finished stories", runs, false)}
        ${older.length ? `<section class="history-section">
          <h2>Earlier finished stories</h2>
          <p>${older.map((key) => escape(roles[key].name)).join(", ")}.</p>
        </section>` : ""}
        ${!drafts.length && !runs.length && !older.length && !exploration ? `<div class="history-empty"><p>Your choices will appear here once you start a story.</p></div>` : ""}
      </section>
    `;
  }



  let closeScene;
  state.records();
  function renderRoute(focus, resumePaper=false) {
    document.body.removeAttribute("data-record-cut");
    closeScene?.();
    closeScene=null;
    closeInspection?.();
    closeInspection=null;
    novel.destroy();
    explore?.destroy();
    const [request, key, destination] = location.hash.slice(1).split("/");
    const pages = { home: homepage, overview: homepage, prologue, perspectives: selection, guide, history: historyPage };
    page = request === "notes" ? "guide" : request;
    character = roleOrder.includes(key) ? key : null;
    let reading, record, letters, sheet;
    let html;

    const openingExplorer = page === "explore" && character === "margaret" && explore?.available;
    if (openingExplorer) {
      html = destination === "ending" ? explore.ending() : explore.render();
    } else if (page === "story" && character) {
      reading = state.getDraft(character, destination) || state.start(character);
      letters = state.edition(reading)==="letters";
      html = letters ? '<div class="letter-stage"></div>' : novel.shell(reading);
    } else if (page === "feedback" && character) {
      const draft = state.getDraft(character);
      if (!draft || draft.selected === null) {
        const lastRun = !draft && state.runs().find((run) => run.role === character);
        location.replace(lastRun ? `#review/${lastRun.id}` : `#story/${character}`);
        return;
      }
      reading = draft;
      html = novel.shell(reading);
    } else if(page==="people"){
      html="";
    } else if(page==="record"){
      const anchor=state.records().find(r=>r.id===key);
      if(!anchor){location.replace("#history");return}
      record=state.pairedStories(anchor);
      html="";
    } else if (page === "review" || page === "ending") {
      const run = state.getRun(key);
      if (!run) {
        location.replace("#history");
        return;
      }
      if (page === "ending") reading = run;
      if(!reading)sheet=review(run);
      html = reading ? novel.shell(reading) : "";
    } else {
      if (!Object.hasOwn(pages, page)) page = "home";
      html = pages[page](key);
    }
    main.innerHTML = html;
    main.dataset.page = page;
    document.body.toggleAttribute("data-cinema", ["prologue", "story", "feedback", "ending", "explore", "people"].includes(page));
    document.body.toggleAttribute("data-film-home", ["home", "overview"].includes(page));
    if(page==="people"){
      const source=location.hash.slice("#people/".length);
      const story=source==="explore/margaret" || /^(?:story|feedback)\/(?:margaret|thornton|boucher)(?:\/(?:v3|original|deluxe|study|letters))?$/.test(source)
        || /^ending\/[a-zA-Z0-9-]+$/.test(source);
      const from=story?"#"+source:null;
      closeScene=window.GATES_MAP.mount(main,{back:from||"#prologue/"+copy.prologue.stages.length,
        continueTo:from||"#perspectives",skipIntro:!!from||reducedMotion.matches});
    } else if(letters){
      closeScene=window.GATES_THORNTON2.mount(main.firstElementChild,reading,{
        onSave:patch=>state.saveLetter(reading.id,patch),
        onFinish:patch=>{
          const run=state.saveLetter(reading.id,patch,true);
          if(run?.completedAt)location.hash="review/"+run.id;
        }
      });
    } else if(sheet) {
      closeScene=window.GATES_RECORD.mount(main,sheet.runs,resumePaper,sheet);
    } else if(record) {
      closeScene=window.GATES_RECORD.mount(main,record,destination==="read");
    } else if (reading) novel.mount(main, reading, () => renderRoute(true));
    if(page==="perspectives"){
      // A reader can start from the cards, by keyboard, or by touch.
      for(const card of main.querySelectorAll(".role-card[data-warm]")){
        const warm=()=>{
          if(card.dataset.warm==="thornton")window.GATES_OBJECTS.picture("assets/novel/night-v6.webp","low");
          else novel.preload(card.dataset.warm);
        };
        for(const event of ["pointerenter","focus","pointerdown"])card.addEventListener(event,warm,{once:true});
        if(!navigator.connection?.saveData)warm();
      }
    }
    const home=main.querySelector(".film-home");
    if(home) {
      const header=document.querySelector(".site-header");
      home.append(home.querySelector(".lo-open"));
      const size=new ResizeObserver(()=>home.style.setProperty("--header-h",header.offsetHeight+"px"));
      size.observe(header);
      const exit=window.GATES_OBJECTS.home(home);
      closeInspection=()=>{exit();size.disconnect()};
    }
    if (openingExplorer && destination !== "ending") explore.mount(main);

    if(page==="ending")window.GATES_RECORD.prime();
    const navPage = ({ story: "perspectives", explore: "perspectives", feedback: "perspectives", record:"history", review: "history", overview: "home" })[page] ?? page;
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === navPage) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    const heading = main.querySelector(page === "overview" ? "#overview h2" : "h1");
    document.title = navPage === "home" ? copy.title : `${letters?"John Thornton":sheet?.title || (record?"Overall Assessment":heading?.textContent||copy.title)} | ${copy.title}`;
    if (page === "overview") {
      main.querySelector("#overview").scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    if (focus && !record && !sheet) heading?.focus({ preventScroll: true });
  }



  const cutTimes = { dissolve: 305, focus: 270, track: 350, page: 380, threads: 350, gates: 385, dots: 475 };

  function turnScreen(stage, effect, after, trigger) {
    if (stage.classList.contains("is-turning")) return;
    if (reducedMotion.matches) {
      after();
      return;
    }
    const bounds = trigger?.getBoundingClientRect();
    if (bounds) {
      stage.style.setProperty("--ripple-x", `${100 * (bounds.left + bounds.width / 2) / window.innerWidth}%`);
      stage.style.setProperty("--ripple-y", `${100 * (bounds.top + bounds.height / 2) / window.innerHeight}%`);
    }
    const duration = cutTimes[effect];
    stage.style.setProperty("--cut-time", `${duration}ms`);
    stage.dataset.cut = effect;
    stage.classList.add("is-turning");
    if (trigger?.hasAttribute("data-option")) trigger.classList.add("is-chosen");
    stage.querySelectorAll("[data-option], [data-film-next]").forEach((button) => { button.disabled = true; });
    window.setTimeout(() => {
      if (main.contains(stage)) after();
    }, duration);
  }

  main.addEventListener("click", (event) => {
    const inspect=event.target.closest("[data-inspect-scene]");
    if(inspect && page==="review" && !closeInspection){
      const views=window.GATES_OBJECTS.boucherViews(inspect.dataset.inspectScene);
      closeInspection=window.GATES_OBJECTS.open(main,{views,onClose:()=>{closeInspection=null}});
      main.querySelector(".lo-back").textContent="Back to letter";
      return;
    }
    const atlas=event.target.closest(".story-map-link");
    if(atlas && ["story","ending","feedback","explore"].includes(page))atlas.hash="#people/"+location.hash.slice(1);
    const choice=event.target.closest("[data-judge]");
    if(choice && page==="review") {
      const id=choice.closest("[data-reading]").dataset.reading;
      state.judge(id,choice.dataset.judge);
      // Keep the letter open. A second answer unlocks all six chapters in place.
      renderRoute(false,true);
      main.querySelector("[data-judge],.rec-controls:not([hidden]) [data-page],.rec-forward a")?.focus({preventScroll:true});
      return;
    }
    const stage = event.target.closest(".film");
    const prologueLink = event.target.closest("[data-prologue-cut]");
    if (prologueLink && event.button === 0 && !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) {
      event.preventDefault();
      turnScreen(stage, prologueLink.dataset.prologueCut, () => {
        location.hash = prologueLink.hash;
      }, prologueLink);
      return;
    }
  });

  document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    main.focus();
  });
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  window.addEventListener("hashchange", async () => {
    const target=location.hash;
    if(target.startsWith("#review/") && ["ending","story","feedback"].includes(page)){
      await window.GATES_RECORD.farewell(main);
      if(location.hash!==target)return;
    }
    renderRoute(true);
  });
  renderRoute(false);
})();
