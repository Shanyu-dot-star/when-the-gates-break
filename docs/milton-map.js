(() => {
  "use strict";

  // Coordinates are the centres of the portraits in the engraved plate.
  // Each crop specifies [asset, width, horizontal focal point, top offset] in percent.
  const characters = {
    margaret: {
      name: "Margaret Hale", role: "Minister’s daughter", pronoun: "she", lead: true,
      at: [857, 373], crop: ["cast/margaret", 112, 48, 4],
      position: "A newcomer with friends on both sides of the mill gates.",
      background: "Margaret has left the quiet of rural southern England for Milton with her parents. Her visits to working families introduce her to the hardships of mill life. At home, among her father’s pupils, she meets a man who owns a mill.",
      matters: "Caring for her family, speaking honestly and treating people of every rank with dignity.",
      stakes: "The trust of her friends and the freedom to act on her own conscience."
    },
    thornton: {
      name: "John Thornton", role: "Mill owner", pronoun: "he", lead: true,
      at: [440, 517], crop: ["cast/thornton", 122, 50, 4],
      position: "The master of Marlborough Mills and the head of his household.",
      background: "Thornton began earning his living young. Years of hard work and careful accounting have made him a manufacturer. Each day the machinery stands idle, he still has bills to pay and orders to fill.",
      matters: "Independence, his duty to his family and the future of the business.",
      stakes: "His mill, his standing in Milton and the security his family took years to recover."
    },
    boucher: {
      name: "John Boucher", role: "Worker on strike", pronoun: "he", lead: true,
      at: [1314, 532], crop: ["cast/boucher", 119, 48, 4],
      position: "A striking mill worker and a father with a family to feed.",
      background: "Boucher has joined his fellow workers in their struggle for better wages. After weeks without a regular income, his family is running out of food. His wife is ill, and even the youngest children have begun to go hungry.",
      matters: "His family’s survival, a fair wage and the dignity of standing alongside his neighbours.",
      stakes: "His family’s health, his livelihood and the support of his fellow workers."
    },
    hale: {
      name: "Richard Hale", role: "Margaret’s father", pronoun: "he",
      at: [575, 106], crop: ["cast/hale", 132, 46.5, 4],
      position: "A former clergyman making a living as a private tutor.",
      background: "A crisis of conscience led Mr. Hale to give up his parish in the South. In Milton he teaches the classics to men who had little time for books in their youth. John Thornton is among his pupils.",
      matters: "Intellectual freedom, a clear conscience and his responsibility to his family.",
      stakes: "His family’s security and their faith in his judgement."
    },
    mrsHale: {
      name: "Mrs. Hale", role: "Margaret’s mother", pronoun: "she",
      at: [1142, 106], crop: ["cast/mrs-hale", 130, 46, 5],
      position: "A clergyman’s wife far from her familiar southern home.",
      background: "Mrs. Hale misses the open country and old neighbours of the South. As her health declines, she comes to rely on her daughter and her devoted servant, Dixon, for the ordinary comforts of the day.",
      matters: "The familiar ways of home and the comfort of having her family close.",
      stakes: "Her health, her independence and her sense of belonging."
    },
    dixon: {
      name: "Dixon", role: "Mrs. Hale’s maid", pronoun: "she",
      at: [1398, 106], crop: ["cast/dixon", 125, 47, 5],
      position: "Mrs. Hale’s long-serving personal maid and confidante.",
      background: "Dixon knew her mistress long before the move to Milton. She notices every sign of fatigue and speaks her mind when she thinks the household is asking too much of Mrs. Hale.",
      matters: "Loyalty, practical care and the dignity of the woman she serves.",
      stakes: "A cherished companion and the home in which she has spent much of her life."
    },
    doctor: {
      name: "Dr. Donaldson", role: "Family doctor", pronoun: "he",
      at: [1639, 106], crop: ["cast/donaldson", 127, 51, 4],
      position: "A Milton physician who attends Mrs. Hale.",
      background: "Dr. Donaldson brings medical knowledge into a household troubled by illness. His advice helps those who nurse Mrs. Hale understand what she needs and how much strain she can bear.",
      matters: "His patient’s comfort and the duty to speak plainly with her family.",
      stakes: "The family’s confidence and a chance to ease his patient’s suffering."
    },
    mother: {
      name: "Mrs. Thornton", role: "Thornton’s mother", pronoun: "she",
      at: [159, 246], crop: ["cast/mother", 122, 56, 0],
      position: "The matriarch of a prosperous manufacturing family.",
      background: "Mrs. Thornton remembers when every penny her son earned had to stretch to feed them all. She takes fierce pride in the position he has won and keeps a close watch over the household beside the mill.",
      matters: "Family loyalty, self-reliance and respect for her son’s work.",
      stakes: "Her children’s safety and the hard-won security of their home."
    },
    fanny: {
      name: "Fanny Thornton", role: "Thornton’s sister", pronoun: "she",
      at: [159, 472], crop: ["cast/fanny", 119, 56, 0],
      position: "John’s younger sister, raised in the comforts his success affords.",
      background: "Fanny enjoys music, society and the pleasures of a well-appointed home. The house stands so close to the mill yard that the sounds of the dispute reach even her drawing room.",
      matters: "Personal safety, companionship and the comforts of home.",
      stakes: "The shelter of a household she has always taken for granted."
    },
    porter: {
      name: "Mill Porter", role: "Gatekeeper", pronoun: "he",
      at: [178, 737], crop: ["cast/gatekeeper", 131, 47, 5],
      position: "An employee entrusted with the entrance to Marlborough Mills.",
      background: "The porter knows the daily traffic of carts, hands and visitors. In the uneasy days of a strike, guarding the entrance places him face to face with men who ordinarily pass through it to work.",
      matters: "Doing his duty and keeping people on either side of the gates safe.",
      stakes: "His safety, his wages and the confidence of his employer."
    },
    bessy: {
      name: "Bessy Higgins", role: "Mill worker", pronoun: "she",
      at: [1163, 313], crop: ["cast/bessy", 122, 49, 2],
      position: "A mill worker, Nicholas Higgins’s daughter and Margaret’s friend.",
      background: "Years of breathing cotton dust in the mill have damaged Bessy’s lungs. She has little strength for work now. During Margaret’s visits, the two young women talk about their families, their fears and the country beyond Milton.",
      matters: "Her father’s welfare, honest friendship and the comfort of being heard.",
      stakes: "Her remaining health and the companionship that lightens long days at home."
    },
    higgins: {
      name: "Nicholas Higgins", role: "Trade unionist", pronoun: "he",
      at: [1528, 348], crop: ["cast/higgins", 131, 50, 2],
      position: "A mill worker, father and committed trade unionist.",
      background: "Higgins believes a master will listen to many workers speaking together where he might dismiss one man alone. At home, his daughter’s illness reminds him how dearly a working family can pay for a living.",
      matters: "Solidarity, fair pay and his duty to his daughters.",
      stakes: "The workers’ bargaining power, his neighbours’ trust and his family’s livelihood."
    },
    wife: {
      name: "Mrs. Boucher", role: "Boucher’s wife", pronoun: "she",
      at: [1624, 568], crop: ["novel/wife", 204, 70, 0],
      position: "An ailing mother in a household dependent on mill wages.",
      background: "Mrs. Boucher is too ill to rise from bed. With no regular wages coming in, the family has less and less to put on the table. Every day of the strike is measured out in smaller portions.",
      matters: "Food for the children and the care she needs to recover.",
      stakes: "Her health and her children’s well-being."
    },
    children: {
      name: "Boucher Children", role: "Jack & siblings", pronoun: "they", group: true,
      at: [1526, 766], crop: ["novel/jack", 202, 75, 0],
      position: "Little Jack and his siblings depend on their father’s wages.",
      background: "Little Jack is one of the youngest in the Boucher household. The children know little of the arguments over pay. They know the sound of an empty cupboard and how long the wait can be between meals.",
      matters: "Enough to eat, a warm bed and the reassurance of a parent nearby.",
      stakes: "Their strength, their health and their sense of safety at home."
    },
    irish: {
      name: "Irish Workers", role: "New mill hands", pronoun: "they", group: true,
      at: [596, 766], crop: ["novel/factory-v6", 600, 42, -200],
      position: "Labourers recruited from Ireland to work during the strike.",
      background: "The promise of wages has brought these workers to Milton. Some know little of the dispute that has stopped the mill. The very work that might feed their families threatens the bargaining power of the strikers.",
      matters: "A reliable wage, safe working conditions and fair treatment in an unfamiliar town.",
      stakes: "Their employment, their safety and the money spent on the journey."
    },
    strikers: {
      name: "Striking Workers", role: "Seeking fair pay", pronoun: "they", group: true,
      at: [1052, 768], crop: ["novel/jt-house-3", 235, 48, -13],
      position: "Mill hands who have stopped work together to press for better pay.",
      background: "By withholding their labour the workers hope to bring the owners to terms. A shared cause brings them together, yet the same week without wages can mean a little less comfort in one house and hunger in the next.",
      matters: "Fair wages, a voice in their working lives and loyalty to one another.",
      stakes: "Their livelihoods, their unity and the welfare of the families who depend on them."
    }
  };

  const ties = {
    family: "Family",
    friend: "Friends",
    work: "Work",
    dispute: "Conflict",
    care: "Care"
  };
  // The words following a | begin a new line. All labels share the plate’s
  // coordinate system. A bearing in degrees chooses a point on a portrait.
  // "foot" leaves below the measured caption. Optional bends skirt neighbours.
  // A pair of captions gives each profile its own perspective, e.g. the
  // tutor's profile calls Thornton his pupil, and Thornton's calls Hale his tutor.
  function link(from, to, tie, text, x, y, start, end, labels, before = [], after = []) {
    return { from, to, tie, text, x, y, start, end, labels, before, after };
  }
  const relationships = [
    link("hale", "margaret", "family", "Father & daughter", 713, 257, "foot", 226, ["Father","Daughter"]),
    link("mrsHale", "margaret", "family", "Mother & daughter", 997, 252, "foot", 315, ["Mother","Daughter"]),
    link("hale", "mrsHale", "family", "Married", 858, 106, 0, 180, ["Husband","Wife"]),
    link("dixon", "mrsHale", "care", "Maid", 1270, 106, 180, 0, ["Maid","Employer"]),
    link("doctor", "mrsHale", "care", "Doctor", 1381, 22, 248, 287, ["Doctor","Patient"], [[1559,22]], [[1214,22]]),
    link("mother", "thornton", "family", "Mother & son", 345, 374, 34, 225, ["Mother","Son"]),
    link("fanny", "thornton", "family", "Siblings", 285, 487, 0, 180, ["Sister","Brother"]),
    link("mother", "fanny", "family", "Mother & daughter", 159, 384, "foot", 270, ["Mother","Daughter"]),
    link("porter", "thornton", "work", "Mill staff", 267, 643, 316, 140, ["Employee","Employer"]),
    link("hale", "thornton", "friend", "Tutor & pupil", 486, 321, 151, 275, ["Tutor","Pupil"], [[467,184]]),
    link("margaret", "thornton", "friend", "Acquaintances", 635, 461, 158, 339, ["Tutor’s daughter","Father’s pupil"]),
    link("margaret", "bessy", "friend", "Friends", 1017, 331, 344, 170, ["Close friend","Close friend"]),
    link("margaret", "higgins", "friend", "Friends", 1182, 454, 25, 154, ["Bessy’s friend","Bessy’s father"]),
    link("bessy", "higgins", "family", "Father & daughter", 1347, 325, 10, 190, ["Daughter","Father"]),
    link("higgins", "boucher", "dispute", "Union|tensions", 1446, 506, 149, 330, null, [[1417,408]]),
    link("boucher", "wife", "family", "Married", 1488, 552, 7, 190, ["Husband","Wife"]),
    link("boucher", "children", "family", "Family", 1477, 688, 38, 230, ["Father","Children"], [[1453,625]]),
    link("thornton", "strikers", "dispute", "Wage dispute", 824, 647, 21, 224, null, [[652,584]]),
    link("boucher", "strikers", "friend", "On strike", 1132, 648, 144, 311, ["Fellow striker","Fellow strikers"]),
    link("thornton", "irish", "work", "New hires", 645, 674, 41, 270, ["Employer","New hires"], [[617,620]]),
    link("irish", "strikers", "dispute", "Rivals for work", 825, 767, 0, 180),
    link("margaret", "boucher", "care", "Family support", 1089, 500, 37, 188)
  ];

  // On narrow screens the full map becomes an index grouped by household.
  const households = [
    [858, 16, "The Hales", ["margaret","hale","mrsHale","dixon","doctor"]],
    [241, 97, "The mill", ["thornton","mother","fanny","porter","irish"]],
    [1450, 252, "The workers", ["boucher","wife","children","bessy","higgins","strikers"]]
  ];
  const glossary = [
    ["The Mill Owners", "Those who own and manage the factories. They control production and employment while facing financial risks and market competition."],
    ["The Workers", "Those who depend on wages earned through industrial labour to support themselves and their families."],
    ["The Strike", "A collective refusal to work in an attempt to persuade employers to meet workers’ demands."],
    ["The Trade Union", "An organisation through which workers act together to protect their shared interests."],
    ["Replacement Workers", "Workers recruited to continue production while others are on strike."],
    ["The Industrial North and the Rural South", "In Milton, mill bells set the hours of work and the price of cotton can alter a family’s fortunes. In Margaret’s southern village, the seasons and the parish shaped daily life. Each place colours what its people expect of one another."]
  ];

  const width = 1760, height = 896;
  const at = (x, y) => `left:${x / width * 100}%;top:${y / height * 100}%`;
  const leads = ["thornton", "boucher", "margaret"];

  // Both the map and the folios use precisely the same portrait and framing.
  function portrait(person) {
    const [asset, size, focus, offset] = person.crop;
    return `<span aria-hidden="true" class="mp-ring${person.group ? " mp-group" : ""}${person.lead ? " mp-gilded" : ""}">
      <span class="mp-picture"><img alt="" src="assets/${asset}.webp" draggable="false"
        style="width:${size}%;left:50%;transform:translateX(-${focus}%);top:${offset}%"></span>
    </span>`;
  }

  function marker(id) {
    const p = characters[id], [x, y] = p.at, r = p.lead ? 78 : 50;
    const delay = { margaret: .1, thornton: .2, boucher: .3 }[id] || 0;
    return `<button type="button" class="mp-person ${p.lead ? "mp-lead" : ""}" data-person="${id}" aria-haspopup="dialog"
      style="--mp-x:${x/width*100}%;--mp-y:${(y-r)/height*100}%;--mp-diameter:${200*r/width}cqw;--mp-lag:${delay.toFixed(3)}s">
      ${portrait(p)}<span class="mp-name">${p.name}</span><span class="mp-role">${p.role}</span>
    </button>`;
  }

  // Keep the cross-household links legible without labelling every line.
  const keyLinks = new Set(["hale:thornton", "margaret:bessy", "margaret:boucher", "thornton:strikers"]);
  function connection(edge) {
    const words = edge.text.split("|");
    return `<g class="mp-link mp-${edge.tie}${keyLinks.has(edge.from + ":" + edge.to) ? " mp-key-link" : ""}">
      <path fill="none" pathLength="1"/>
      <text text-anchor="middle">${words.map((line,i) =>
        `<tspan x="${edge.x}" y="${edge.y + 5 + (i-(words.length-1)/2)*18}">${line}</tspan>`
      ).join("")}</text></g>`;
  }

  function profile(id) {
    const p = characters[id];
    const him = { he: "Him", she: "Her", they: "Them" }[p.pronoun];
    const he = { he: "He Stands", she: "She Stands", they: "They Stand" }[p.pronoun];
    const neighbours = relationships.filter(e => e.from === id || e.to === id).map(e => {
      const other = e.from === id ? e.to : e.from;
      const relation = e.labels ? e.labels[e.from === other ? 0 : 1] : e.text.replaceAll("|", " ");
      return `<li class="mp-${e.tie}"><button type="button" data-open="${other}">
        <strong>${characters[other].name}</strong>
        <span>${relation}</span></button></li>`;
    }).join("");
    return `<article class="mp-entry">
      <button class="mp-close" type="button" aria-label="Close profile" autofocus>×</button>
      <header>${portrait(p)}<h2 id="mp-profile-name">${p.name}</h2>
        <p class="mp-role">${p.role}</p><p class="mp-position">${p.position}</p>
      </header>
      <div class="mp-bio">
        <h3>Connections</h3><ul>${neighbours}</ul>
        <details><summary>Read their story</summary>
          <p>${p.background}</p>
          <h3>What Matters to ${him}</h3><p>${p.matters}</p>
          <h3>What ${he} to Lose</h3><p>${p.stakes}</p>
        </details>
      </div>
    </article>`;
  }

  function flourish() {
    const branch = `<path d="M2 0Q14-10 28 0T53 0Q64-8 68-2Q70 3 65 3Q60 3 62 0M13-4Q27-14 45-7M26-1Q40 14 59 6M55-3H154M74 1H123"/>
      <path fill="currentColor" d="M21-5Q28-13 37-8Q30-4 21-5M38 6Q47 2 57 7Q47 10 38 6M76-3l8-2 8 2-8 2zM151-3l4-2 4 2-4 2z"/>`;
    return `<svg class="mp-flourish" viewBox="-160 -13 320 26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".85">
      <g>${branch}</g><g transform="scale(-1 1)">${branch}</g>
      <path d="M0-11Q6-3 0 7Q-6-3 0-11Z"/><circle cy="10" r="1.2" fill="currentColor"/></svg>`;
  }

  function plate(returning) {
    const returnLink = '<a class="mp-return">Return to story</a>';
    return `<nav class="mp-upper" aria-label="Page controls">${returning ? returnLink : ""}
      <button type="button" class="mp-skip">Skip animation</button></nav>
      <header class="mp-heading">
        <h1 tabindex="-1">${flourish()}The People of Milton${flourish()}</h1>
        <p>Select any portrait to explore their connections.</p>
      </header>
      <div class="mp-chart" id="mp-chart" role="region" aria-label="Portrait map of Milton">
        <svg class="mp-lines" viewBox="0 0 ${width} ${height}" aria-hidden="true">
          ${relationships.map(connection).join("")}
        </svg>
        ${households.map(([x,y,title,group]) => `
          <section class="mp-set">
            <h2 class="mp-house" style="${at(x,y)}">${title}</h2>
            ${group.map(marker).join("")}
          </section>`).join("")}
      </div>
      <div class="mp-lower">
        <ul class="mp-key" aria-label="Connections">${Object.entries(ties).map(([tie, text]) => `<li class="mp-${tie}">${text}</li>`).join("")}</ul>
        <details class="mp-context"><summary>Understanding Milton</summary>
          <dl>${glossary.map(([term,desc]) => `<div><dt>${term}</dt><dd>${desc}</dd></div>`).join("")}</dl>
        </details>
        <footer class="mp-foot">
          ${returning ? returnLink : `<nav aria-label="Story navigation">
            <a class="mp-back">Back</a><a class="mp-next">Continue</a></nav>`}
        </footer>
      </div>
      <dialog class="mp-dialog" aria-labelledby="mp-profile-name"></dialog>`;
  }

  // Round each corner of a short, hand-routed path without overshooting.
  function roundPath(points) {
    function inset([x,y], [u,v]) {
      const factor = Math.min(.5, 36 / (Math.hypot(u-x, v-y) || 1));
      return [x + (u-x)*factor, y + (v-y)*factor];
    }
    const commands = [`M${points[0]}`];
    for (let i = 1; i < points.length-1; i++) {
      const p = points[i];
      commands.push(`L${inset(p,points[i-1])}Q${p} ${inset(p,points[i+1])}`);
    }
    return commands.join("") + "L" + points[points.length-1];
  }

  function mount(root, { back = "#prologue", continueTo = "#perspectives", skipIntro = false } = {}) {
    const returning = back === continueTo;
    const atlas = document.createElement("section");
    atlas.className = "mp-atlas";
    atlas.innerHTML = plate(returning);
    const find = css => atlas.querySelector(css);
    const all = css => Array.from(atlas.querySelectorAll(css));
    const chart = find(".mp-chart");
    const nodes = new Map(all(".mp-person").map(n => [n.dataset.person, n]));
    const links = all(".mp-link"), lines = find(".mp-lines");
    const dialog = find(".mp-dialog"), skip = find(".mp-skip");
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const lifecycle = new AbortController();
    const { signal } = lifecycle;
    let entrance, departure, frame, marked = "", leaving = false;
    const listen = (target, type, fn) => target.addEventListener(type, fn, {signal});
    if (returning) all(".mp-return").forEach(a => a.href = continueTo);
    else {
      find(".mp-back").href = back;
      find(".mp-next").href = continueTo;
    }
    root.replaceChildren(atlas);

    // Convert the real rendered ring centres and caption edges back into
    // viewBox units so resizing, font loading and zoom preserve the joins.
    function draw() {
      if (signal.aborted || !lines.clientWidth) return;
      const rect = chart.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const scale = width / rect.width;
      const geometry = {};
      nodes.forEach((button, id) => {
        const card = button.getBoundingClientRect();
        geometry[id] = {
          x: (card.left + card.width/2 - rect.left)*scale,
          y: (card.top + card.width/2 - rect.top)*scale,
          r: card.width/2*scale + 3,
          foot: (card.bottom - rect.top)*scale + 5
        };
      });
      function endpoint(id, angle) {
        const {x, y, r, foot} = geometry[id];
        if (angle === "foot") return [x,foot];
        const a = angle * Math.PI/180;
        return [x + r*Math.cos(a), y + r*Math.sin(a)];
      }
      relationships.forEach((edge, index) => {
        const points = [endpoint(edge.from, edge.start), ...edge.before,
          [edge.x,edge.y], ...edge.after, endpoint(edge.to, edge.end)];
        links[index].querySelector("path").setAttribute("d", roundPath(points));
      });
    }
    function scheduleDraw() {
      if (frame || signal.aborted) return;
      frame = requestAnimationFrame(() => { frame = 0; draw(); });
    }
    const resize = new ResizeObserver(scheduleDraw);
    resize.observe(chart);
    document.fonts?.ready.then(scheduleDraw);

    function finishIntro() {
      clearTimeout(entrance);
      atlas.classList.remove("mp-opening");
      if (document.activeElement === skip) find("h1").focus({preventScroll:true});
      skip.hidden = true;
    }
    if (skipIntro || returning || motion.matches) finishIntro();
    else {
      atlas.classList.add("mp-opening");
      entrance = setTimeout(finishIntro, 990);
      let audible = true;
      try { audible = JSON.parse(localStorage.getItem("gates-vn-prefs"))?.sound !== false; } catch {}
      const audio = window.GATES_EXPLORE_AUDIO;
      if (audible && audio?.unlock) {
        audio.unlock().then(ok => { if (ok && !signal.aborted && !skip.hidden) audio.turn(); });
      }
    }
    listen(skip, "click", finishIntro);
    listen(motion, "change", finishIntro);
    function highlight(id = "") {
      if (id === marked || leaving) return;
      marked = id;
      const connected = new Set([id]);
      relationships.forEach((edge,i) => {
        const related = edge.from === id || edge.to === id;
        if (related) { connected.add(edge.from); connected.add(edge.to); }
        links[i].classList.toggle("mp-lit", related);
      });
      nodes.forEach((button, key) => {
        button.classList.toggle("mp-dim", !!id && !connected.has(key));
        button.classList.toggle("mp-selected", key === id);
      });
      chart.classList.toggle("mp-studying", !!id);
    }
    function showProfile(id) {
      finishIntro();
      highlight(id);
      dialog.innerHTML = profile(id);
      if (!dialog.open) dialog.showModal();
      dialog.scrollTop = 0;
      dialog.querySelector(".mp-close").focus({preventScroll:true});
    }
    nodes.forEach((button,id) => {
      listen(button, "pointerenter", evt => {
        if (evt.pointerType !== "touch" && !dialog.open) highlight(id);
      });
      listen(button, "pointerleave", () => { if (!dialog.open) highlight(); });
      listen(button, "focus", () => { if (button.matches(":focus-visible")) highlight(id); });
      listen(button, "blur", () => { if (!dialog.open) highlight(); });
      listen(button, "click", () => showProfile(id));
    });
    listen(dialog, "click", evt => {
      if (evt.target === dialog || evt.target.closest(".mp-close")) dialog.close();
      const button = evt.target.closest("[data-open]");
      if (button) showProfile(button.dataset.open);
    });
    listen(dialog, "close", () => highlight());
    // Native focus, Enter and Space work even without the directional keys.
    const arrows = new Map([["ArrowUp",[0,-1]],["ArrowDown",[0,1]],
      ["ArrowLeft",[-1,0]],["ArrowRight",[1,0]]]);
    listen(atlas, "keydown", evt => {
      if (dialog.open || leaving || evt.altKey || evt.ctrlKey || evt.metaKey) return;
      if (evt.key === "Escape") {
        finishIntro();
        highlight();
        return;
      }
      if (!arrows.has(evt.key)) return;
      const active = evt.target.closest(".mp-person");
      if (!active) return;
      const [dx,dy] = arrows.get(evt.key);
      const start = active.getBoundingClientRect();
      let nearest, best = Infinity;
      for (const candidate of nodes.values()) {
        if (candidate === active) continue;
        const box = candidate.getBoundingClientRect();
        if (!box.width) continue;
        // Use the centre of each ring, independently of its caption height.
        const x = box.left - start.left + (box.width - start.width)/2;
        const y = box.top - start.top + (box.width - start.width)/2;
        const forward = dx*x + dy*y, across = Math.abs(dy*x - dx*y);
        if (forward < 1 || forward + 2*across >= best) continue;
        nearest = candidate;
        best = forward + 2*across;
      }
      if (nearest) { evt.preventDefault(); nearest.focus(); }
    });

    if (!returning) listen(find(".mp-next"), "click", evt => {
      if (motion.matches || evt.metaKey || evt.ctrlKey || evt.shiftKey || evt.altKey) return;
      evt.preventDefault();
      if (leaving) return;
      finishIntro();
      highlight();
      leaving = true;
      const size = Math.min(innerWidth*.245, innerHeight*.38, 175);
      const gap = Math.min(innerWidth*.313, 340);
      const shelf = document.createElement("div");
      shelf.className = "mp-shelf";
      shelf.setAttribute("aria-hidden", "true");
      atlas.append(shelf);
      const rings = leads.map(id => nodes.get(id).querySelector(".mp-ring"));
      const bounds = rings.map(ring => ring.getBoundingClientRect());
      rings.forEach((original, i) => {
        const r = bounds[i];
        const copy = original.cloneNode(true);
        const x = (innerWidth-size)/2 + (i-1)*gap;
        const y = (innerHeight-size)/2;
        copy.style.cssText = `width:${size}px;left:${x}px;top:${y}px`;
        shelf.append(copy);
        copy.animate([
          {transform:`translate(${r.x + r.width/2 - x - size/2}px,${r.y + r.height/2 - y - size/2}px) scale(${r.width/size})`},
          {transform:"none"}
        ], {duration:510,easing:"cubic-bezier(.26,.72,.3,1)",fill:"both"});
      });
      atlas.classList.add("mp-leaving");
      departure = setTimeout(() => { location.hash = continueTo; }, 680);
    });
    return () => {
      lifecycle.abort();
      resize.disconnect();
      clearTimeout(entrance);
      clearTimeout(departure);
      cancelAnimationFrame(frame);
      if (dialog.open) dialog.close();
      atlas.remove();
    };
  }

  window.GATES_MAP = Object.freeze({ mount });
})();
