(() => {
  "use strict";

  const roles = window.GATES_ROLES;
  const prefix = "gates-reader-v1:";
  const draftPrefix = prefix + "draft:";
  const runPrefix = prefix + "run:";
  const letterKey = "ns_save_thornton";
  const storyEdition = 2;
  const memory = new Map();
  const themes = {
    care: {
      topic: "helping someone right away",
      focus: "You focused on who needed help now",
      action: "paid attention to what someone needed right away, such as food, rest, or safety"
    },
    duty: {
      topic: "keeping a promise or doing your part",
      focus: "You paid attention to people’s responsibilities",
      action: "considered a promise or a responsibility to a family, a workplace, or a group"
    },
    listen: {
      topic: "hearing what other people thought",
      focus: "You often listened before you acted",
      action: "asked questions, listened, or watched to learn more"
    }
  };
  const roleReflections = {
    thornton: {
      care: "Helping people who are in danger can keep the yard safer. The strikers still need an answer about pay, and the people you hired still need work.",
      duty: "Keeping the mill open helps Thornton meet his orders. Bringing in new workers can make it harder for the strikers to win better pay.",
      listen: "Hearing why the workers came can change how you speak to them. You still have to decide how to keep people safe while the yard fills.",
      mixed: "Thornton faces pressure to keep orders moving, protect the people he hired, and answer the workers outside. Attending to one of those needs can leave someone else waiting.",
      question: "Whose needs would you put first while the mill is under pressure?"
    },
    boucher: {
      care: "Getting a meal today can help Jack through the night. A short-term answer can leave your family facing the same choice tomorrow.",
      duty: "Staying together gives workers a stronger case for better pay. Boucher’s family has to find food every day the strike lasts.",
      listen: "Hearing why other workers want to wait can help you decide whether to stay with them. Jack still needs food while you look for a workable plan.",
      mixed: "Boucher needs to feed Jack now and wants a better wage later. Some ways of getting food today can make it harder for the workers to stay together.",
      question: "What would change for Jack today, and what would change for the other workers?"
    },
    margaret: {
      care: "Giving someone help can meet a need that cannot wait. The person you help first may be only one of several people in trouble.",
      duty: "Nicholas wants workers to stay together. Thornton has orders to fill. Margaret can take both responsibilities seriously and still ask who might go hungry while the two sides wait.",
      listen: "Listening can show you why the same strike feels different in a worker’s home and at the mill. When the crowd reaches the yard, you have to use what you heard to decide whom to help first.",
      mixed: "Margaret can learn why people disagree and help them in small ways. At the gates she has to act before she has heard everything she wants to know.",
      question: "Whose side of the conflict would you understand sooner, and who might have to wait for help?"
    }
  };
  let storage;
  let legacyRead = [];

  function parse(value) {
    try {
      return JSON.parse(value);
    } catch {
      return null;
    }
  }

  function sync() {
    if (!storage) return;
    try {
      const latest = new Map();
      for (let index = 0; index < storage.length; index += 1) {
        const key = storage.key(index);
        if (key===letterKey || key?.startsWith(prefix)) latest.set(key, parse(storage.getItem(key)));
      }
      const flags = parse(storage.getItem("gates-read"));
      if (Array.isArray(flags)) legacyRead = flags;
      memory.clear();
      for (const [key, item] of latest) memory.set(key, item);
    } catch {
      storage = null;
    }
  }

  function persist(key, value) {
    if (value === null) memory.delete(key);
    else memory.set(key, value);
    if (!storage) return;
    try {
      if (value === null) storage.removeItem(key);
      else storage.setItem(key, JSON.stringify(value));
    } catch {
      storage = null;
    }
  }

  try {
    storage = window.localStorage;
    sync();
  } catch {
    storage = null;
  }

  const hasRole = (role) => typeof role === "string" && Object.hasOwn(roles, role);
  const hasText = (value) => typeof value === "string";
  const isDate = (value) => typeof value === "number" && Number.isFinite(new Date(value).getTime());
  const hasId = (value) => typeof value === "string" && /^[a-z0-9-]{1,80}$/i.test(value);

  function findScene(role, scene, trail = [], seen = [], preludeChoice = null) {
    if (!hasRole(role) || typeof scene !== "string" || !Object.hasOwn(roles[role].scenes, scene)) return null;
    return roles[role].resolve?.(scene, trail, seen, preludeChoice) ?? roles[role].scenes[scene];
  }

  function currentSceneId(role, id) {
    const redirects = roles[role].resumeScenes ?? {};
    return Object.hasOwn(redirects, id) ? redirects[id] : id;
  }

  function validTrail(trail) {
    return Array.isArray(trail) && trail.every((item) =>
      item && hasText(item.scene) && hasText(item.title) && hasText(item.label) &&
      hasText(item.result) && Number.isInteger(item.index)
    );
  }

  function validRun(run) {
    return run && hasId(run.id) && hasRole(run.role) && isDate(run.completedAt) &&
      validTrail(run.trail) && run.trail.length > 0;
  }

  function savedRun(id) {
    if (!hasId(id)) return null;
    const run = memory.get(runPrefix + id);
    return validRun(run) && run.id === id ? run : null;
  }

  // Each script keeps its own draft. A new card never silently resumes an older script.
  function edition(item) {
    const id = item.scene || item.trail?.[0]?.scene;
    if (/^TQ[1-4]$/.test(id)) return "letters";
    if (/^[BMJ]D0[1-4]R?$/.test(id)) return "deluxe";
    if (/^[MBJ]0[1-5]$/.test(id)) return "v3";
    if (item.role === "thornton" && /^T0[1-4]$/.test(id)) return "study";
    return "original";
  }

  function draftSlot(role, version) {
    if(role==="thornton" && version==="letters")return letterKey;
    return draftPrefix + role + (version === "original" ? "" : ":" + version);
  }

  function currentEdition(role) {
    return role==="thornton" && window.GATES_THORNTON2?.nodes ? "letters" : roles[role]?.version || "v3";
  }

  function savedDraft(role, version = currentEdition(role)) {
    if (!hasRole(role) || !["letters","deluxe","v3","study","original"].includes(version)) return null;
    const draft = memory.get(draftSlot(role, version));
    if (!draft || draft.role !== role || !hasId(draft.id) || savedRun(draft.id)) return null;
    const earlierEdition = draft.edition !== storyEdition;
    const currentId = earlierEdition ? currentSceneId(role, draft.scene) : draft.scene;
    if (!validTrail(draft.trail) || !isDate(draft.updatedAt)) return null;
    if (version==="letters") return role==="thornton" && draft.scene==="TQ1" && window.GATES_THORNTON2 ? draft : null;
    const scene = findScene(role, currentId, draft.trail, draft.seen, draft.preludeChoice);
    if (!scene) return null;
    let savedIndex = currentId === draft.scene ? draft.selected : null;
    const mapped = earlierEdition ? roles[role].resumeOptions?.[draft.scene] : null;
    if (mapped && Number.isInteger(savedIndex)) {
      if (Array.isArray(mapped)) savedIndex = mapped[savedIndex] ?? null;
      else if (Object.hasOwn(mapped, savedIndex)) savedIndex = mapped[savedIndex];
    }
    const selected = Number.isInteger(savedIndex) && scene.options[savedIndex] ? savedIndex : null;
    return { ...draft, scene: currentId, edition: storyEdition, selected };
  }

  function setDraft(draft, changes) {
    const next = { ...draft, ...changes, updatedAt: Date.now() };
    persist(draftSlot(next.role, edition(next)), next);
    return next;
  }

  function sameStep(draft, latest) {
    return latest && draft.id === latest.id && draft.scene === latest.scene &&
      draft.trail.length === latest.trail.length;
  }

  function getDraft(role, version) {
    sync();
    return savedDraft(role,version);
  }

  function start(role) {
    if (!hasRole(role)) return null;
    sync();
    const existing = savedDraft(role);
    if (existing) return existing;
    const id = window.crypto?.randomUUID?.() ??
      `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    const scene = currentEdition(role)==="letters" ? "TQ1" : roles[role].start;
    return setDraft({ id, role, scene, edition: storyEdition, trail: [], seen: [], selected: null });
  }

  // Save a first-person script cursor separately from earlier versions. Rebuild
  // the choice log from the current branch, never from the number of clicks.
  function saveLetter(id, patch, finish=false) {
    const latest=memory.get(letterKey);
    if(!latest || latest.id!==id || savedRun(id))return savedRun(id);
    const next={...latest,...patch,id,scene:"TQ1",role:"thornton",selected:null,updatedAt:Date.now()};
    const answers=next.answers || {};
    const keys=answers.TQ1==="raise_wage"?["TQ1","TQ2","TQ3","TQ4"]:["TQ1","TQ3","TQ4"];
    next.trail=[];
    for(const key of keys) {
      const node=window.GATES_THORNTON2.nodes[key];
      const index=node.options.findIndex(o=>o.id===answers[key]);
      if(index<0)break;
      const option=node.options[index];
      const followup=key==="TQ2" && window.GATES_THORNTON2.nodes.TQ1.options.slice(0,2).find(o=>o.id===next.q1_replay_choice);
      next.trail.push({scene:key,...(followup ? {followup:followup.label} : {}),optionId:key+"."+option.id,index,title:node.title,question:window.GATES_THORNTON2.questionFor(key,next),
        label:option.label,insight:option.insight,result:option.result});
    }
    if(finish && next.trail.length===keys.length){
      next.completedAt=next.updatedAt;
      next.choicesMade=keys.length;
      persist(runPrefix+id,next);
    }
    persist(letterKey,next);
    return next;
  }

  // The bedside exchange is remembered separately from the four scored decisions.
  function choosePrelude(draft, index) {
    sync();
    const latest=savedDraft(draft.role,edition(draft));
    if(!sameStep(draft,latest) || latest.role!=="margaret" || latest.scene!=="MD01" ||
       latest.selected!==null || (index!==null && (!Number.isInteger(index) || !roles.margaret.prelude?.options[index]))) return latest || draft;
    return setDraft(latest,{preludeChoice:index});
  }

  function inspect(draft, id) {
    sync();
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft,latest) || latest.selected !== null) return latest || draft;
    const scene = findScene(latest.role,latest.scene,latest.trail,latest.seen,latest.preludeChoice);
    if(!scene?.lines.some(line=>line.inspect===id) || latest.seen?.includes(id)) return latest;
    return setDraft(latest,{seen:[...(latest.seen || []),id]});
  }

  function judge(runId, answer) {
    sync();
    const run=savedRun(runId);
    if(run?.trail[0]?.scene!=="MD01" || !["workers","owner","unsure"].includes(answer)) return;
    if(run.second || (run.first && !otherStoriesRead())) return;
    const peers=pairedStories(run);
    persist(runPrefix+run.id,run.first?
      {...run,second:answer,secondAt:Date.now(),peers:{thornton:peers.thornton.id,boucher:peers.boucher.id}}:
      {...run,first:answer,firstAt:Date.now()});
  }
  const eligible=run=>["deluxe","letters"].includes(edition(run));
  function pairedStories(margaret) {
    const runs=storedRuns();
    const group={margaret};
    for(const role of ["thornton","boucher"]){
      const linked=margaret?.peers?.[role];
      group[role]=runs.find(r=>r.role===role && eligible(r) && (!linked || r.id===linked));
    }
    return group;
  }
  // Pin the three readings together. A replay must not rewrite an older letter.
  function records() {
    sync();
    const result=[];
    for(let m of storedRuns().filter(r=>r.role==="margaret" && eligible(r) && r.first && r.second)){
      const pair=pairedStories(m);
      if(!pair.thornton || !pair.boucher)continue;
      if(!m.peers){
        m={...m,peers:{thornton:pair.thornton.id,boucher:pair.boucher.id}};
        persist(runPrefix+m.id,m);
      }
      result.push(m);
    }
    return result.sort((a,b)=>(b.secondAt||b.completedAt)-(a.secondAt||a.completedAt));
  }
  function otherStoriesRead(){
    return ["thornton","boucher"].every(role=>storedRuns().some(r=>r.role===role && eligible(r)));
  }

  function select(draft, optionIndex) {
    const scene = findScene(draft.role, draft.scene, draft.trail, draft.seen, draft.preludeChoice);
    if (!scene || !Number.isInteger(optionIndex) || !scene.options[optionIndex]) return draft;
    sync();
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft, latest)) return latest ?? draft;
    return setDraft(latest, { selected: optionIndex });
  }

  function undo(draft) {
    sync();
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft, latest) || draft.selected !== latest.selected) return latest ?? draft;
    if (latest.selected !== null) return setDraft(latest, { selected: null });
    const previous = latest.trail.at(-1);
    if (!previous) return draft;
    const scene = currentSceneId(draft.role, previous.scene);
    if (!findScene(draft.role, scene, latest.trail.slice(0, -1))) return draft;
    return setDraft(latest, {
      scene,
      trail: latest.trail.slice(0, -1),
      selected: null
    });
  }

  function advance(draft) {
    sync();
    const existing = savedRun(draft.id);
    if (existing) return { draft: null, completed: existing };
    const latest = savedDraft(draft.role,edition(draft));
    if (!sameStep(draft, latest) || draft.selected !== latest.selected) {
      return { draft: latest ?? draft, completed: null };
    }
    const scene = findScene(latest.role, latest.scene, latest.trail, latest.seen, latest.preludeChoice);
    const option = scene?.options[draft.selected];
    if (!option) return { draft, completed: null };

    const trail = scene.handoff ? latest.trail : [...latest.trail, {
      scene: draft.scene,
      optionId: window.GATES_ASSESSMENT_MAP?.options[draft.scene]?.[draft.selected]?.id || draft.scene+"."+draft.selected,
      title: scene.title,
      index: draft.selected,
      label: option.label,
      question: scene.question,
      result: option.result,
      insight: option.insight,
      theme: option.theme,
      art: option.art
    }];

    if (option.next !== "end") {
      const next = setDraft(latest, { scene: option.next, selected: null, trail });
      return { draft: next, completed: null };
    }

    const run = { id: draft.id, role: draft.role, completedAt: Date.now(), trail, seen:latest.seen || [] };
    if (run.role==="margaret" && Number.isInteger(latest.preludeChoice)) run.preludeChoice=latest.preludeChoice;
    if (option.ending) run.ending = option.ending;
    if (scene.handoff) run.handoff = { result: option.result, art: option.art };
    persist(runPrefix + run.id, run);
    sync();
    const slot = draftSlot(run.role,edition(draft));
    if (memory.get(slot)?.id === run.id) persist(slot, null);
    return { draft: null, completed: run };
  }

  function drafts() {
    sync();
    return Object.keys(roles).flatMap(role =>
      ["letters","deluxe","v3","study","original"].map(version => savedDraft(role,version)))
      .filter(Boolean).sort((a, b) => b.updatedAt - a.updatedAt);
  }

  function storedRuns() {
    return [...memory.entries()]
      .filter(([key, run]) => key.startsWith(runPrefix) && validRun(run) && key === runPrefix + run.id)
      .map(([, run]) => run)
      .sort((a, b) => b.completedAt - a.completedAt);
  }

  function runs() {
    sync();
    return storedRuns();
  }

  function getRun(id) {
    sync();
    return savedRun(id);
  }

  function wasRead(role) {
    sync();
    return legacyRead.includes(role) || storedRuns().some((run) => run.role === role);
  }

  function assessment(run) {
    if(edition(run)==="letters"){
      const last=run.trail.at(-1);
      return {focus:run.trail[0].label,detail:run.trail[0].result,
        evidence:run.trail.map(t=>t.followup?t.label+" → "+t.followup:t.label).join(" → "),tradeoff:last.insight,
        reflection:run.t04_finale_done ? window.GATES_THORNTON2.finalQuestion : "Who could afford to wait for help at the gates?"};
    }
    if (["deluxe","v3"].includes(edition(run))) return roles[run.role].assess(run);
    if (run.role === "thornton" && run.trail.some(item => item.scene === "T01")) {
      return roles.thornton.assess(run);
    }
    const counts = { care: 0, duty: 0, listen: 0 };
    const choices = run.trail.map((item) => {
      const options = findScene(run.role, item.scene)?.options ?? [];
      const current = options.find((option) => option.label === item.label);
      const theme = Object.hasOwn(themes, item.theme) ? item.theme : current?.theme;
      if (Object.hasOwn(counts, theme)) counts[theme] += 1;
      return { ...item, theme, options };
    });
    const total = choices.length;
    const classified = Object.values(counts).reduce((sum, count) => sum + count, 0);
    const highest = Math.max(...Object.values(counts));
    const leading = Object.keys(themes).filter((theme) => highest > 0 && counts[theme] === highest);
    const main = leading[0];
    const examples = leading.length ? choices.filter((choice) => leading.includes(choice.theme)) : choices;
    const first = examples[0];
    const last = examples.findLast((choice) => choice.theme !== first?.theme) ?? examples.at(-1);
    const list = new Intl.ListFormat("en");
    const evidence = first
      ? "You chose " + list.format(
        [...new Set([first, last])].map((item) => `“${item.label}” in “${item.title}”`)
      ) + "."
      : "No choices from this playthrough are available.";

    let focus = "Look back at your decisions";
    let detail = "This record does not have enough detail to identify a main approach.";
    if (leading.length === 1) {
      focus = themes[main].focus;
      detail = `In ${highest} of ${classified} ${classified === 1 ? "choice" : "choices"}, you ${themes[main].action}.`;
    } else if (leading.length > 1) {
      focus = "You gave equal attention to several needs";
      const topics = list.format(leading.map((theme) => themes[theme].topic));
      detail = `You made ${highest} ${highest === 1 ? "choice" : "choices"} each about ${topics}.`;
    }
    if (classified > 0 && classified < total) {
      detail += ` Enough detail was saved to review ${classified} of your ${total} choices this way.`;
    }

    const context = roleReflections[run.role];
    const tradeoff = context?.[leading.length === 1 ? main : "mixed"] ??
      "Helping with an immediate need can give someone time, while the concerns that brought the crowd together can still go unanswered.";
    const otherChoices = choices.slice().reverse().flatMap((choice) =>
      choice.options.filter((option) => option.label !== choice.label).map((option) => ({ choice, option }))
    );
    const replay = otherChoices.find(({ option }) => Object.hasOwn(themes, option.theme) &&
      !leading.includes(option.theme)) ?? otherChoices[0];
    const question = context?.question ?? "Who would benefit from a different choice?";
    const reflection = replay
      ? `On a replay, try “${replay.option.label}” in “${replay.choice.title}”. ${question}`
      : `Replay the story and change one decision. ${question}`;
    return { focus, detail, evidence, tradeoff, reflection };
  }

  window.GATES_STATE = {
    getDraft, start, select, undo, advance, drafts, runs, getRun, wasRead, assessment, edition,
    currentEdition, findScene, choosePrelude, inspect, judge, otherStoriesRead, saveLetter, pairedStories, records, eligible, canSave: () => Boolean(storage)
  };
})();
