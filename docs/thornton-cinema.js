// Player-paced camera cuts in the Thornton route. The caller owns the save and the stage.
(() => {
  "use strict";
  const factorySheet = "assets/novel/factory-v6.webp";
  const emptyYard = "assets/novel/quiet-yard.webp";
  const positions = {ignore_strike:"0%", hire_irish:"50%", raise_wage:"100%"};
  function decode(src) {
    const image = new Image();
    image.src = src;
    return image.decode().catch(() => {});
  }
  function layer(parent, className, tag="div") {
    const node = document.createElement(tag);
    node.className = className;
    parent.append(node);
    return node;
  }

  // Elapsed reading time excludes hidden tabs. Abort on route change, including during decode.
  function playback({el, signal, done}, mode) {
    const ctrl = new AbortController();
    let frame = 0, sleeping = false, resume = () => {};
    el.dataset.cinema = mode;
    el.focus({preventScroll:true});
    const stop = () => {
      ctrl.abort();
      cancelAnimationFrame(frame);
      delete el.dataset.cinema;
    };
    signal.addEventListener("abort", stop, {once:true});
    function run(tick) {
      let last = performance.now(), elapsed = 0;
      const advance = now => {
        if (ctrl.signal.aborted) return;
        if (!document.hidden) {
          elapsed += Math.min(120, Math.max(0, now - last));
          const status = tick(elapsed);
          if (status === "hold") {
            // No animation to paint between lines. Resume on player input only.
            sleeping = true;
            return;
          }
          if (status) {
            signal.removeEventListener("abort", stop);
            stop();
            done();
            return;
          }
        }
        last = now;
        frame = requestAnimationFrame(advance);
      };
      resume = () => {
        if (!sleeping || ctrl.signal.aborted) return;
        sleeping = false;
        last = performance.now();
        frame = requestAnimationFrame(advance);
      };
      frame = requestAnimationFrame(advance);
    }
    return {run, signal:ctrl.signal, resume:()=>resume()};
  }

  // Keep the same reading controls through camera cuts. Buttons retain native
  // Enter/Space behaviour, including Previous and Skip when keyboard-focused.
  function controls(host, el, signal, move) {
    const bar = layer(host,"jt-film-tools");
    function button(name, label) {
      const item = layer(bar,"jt-film-"+name,"button");
      item.type = "button";
      item.textContent = label;
      return item;
    }
    const back = button("back","Previous line");
    const skip = button("skip","Skip ahead");
    button("next","Continue →");
    function go(event) {
      const {target, key} = event;
      if (event.type==="keydown") {
        if (event.repeat || event.metaKey || event.altKey || event.ctrlKey ||
            !["ArrowLeft","ArrowRight","Enter"," "].includes(key)) return;
        if ((key==="Enter"||key===" ") && target?.closest?.("button")) return;
      }
      event.preventDefault();
      event.stopPropagation();
      move(key==="ArrowLeft" || (!key && target===back) ? "back" :
           !key && target===skip ? "skip" : "next");
    }
    host.addEventListener("click",go,{signal});
    el.addEventListener("keydown",go,{capture:true,signal});
    return {bar,back};
  }

  // Q1 and the return to Q1 share one locked camera. Q2 deliberately stays on black.
  async function factory(options) {
    const {el, s, choice, reduced, persist} = options;
    const {run, signal, resume} = playback(options, "branch");
    const sunrise = Object.hasOwn(positions,choice);
    const lines = window.GATES_THORNTON2.nodes[sunrise ? "TQ1" : "TQ2"].branchBeats[choice];
    const portrait = options.prepareVoice?.("thornton");
    const film = layer(el,"jt-dawn");
    film.dataset.decision = choice;
    if (sunrise) {
      await decode(factorySheet);
      if (signal.aborted) return;
      film.style.setProperty("--mill-position",positions[choice]);
      const picture = layer(film,"jt-dawn-view");
      picture.setAttribute("aria-hidden","true");
      layer(picture,"jt-dawn-matte");
      const still = layer(picture,"jt-dawn-still");
      layer(still,"jt-dawn-light");
      layer(still,"jt-dawn-mist");
    }
    if(portrait && !portrait.decoded)await portrait.ready;
    if(signal.aborted)return;
    const words = layer(film,"jt-dawn-words");
    words.setAttribute("aria-live","polite");
    let index = Math.max(0,Math.min(s.branchIndex || 0,lines.length-1));
    let caption, outAt, move;
    const {bar,back} = controls(film,el,signal,action=>{
      if (outAt || (action==="back" && (!caption || index===0))) return;
      move = action;
      resume();
    });
    back.disabled=true;
    run(time => {
      if (outAt) {
        if (time - outAt < (reduced ? 0 : 320)) return;
        s.branchIndex=0;
        film.remove();
        return true;
      }
      if (!caption && !move && time < (sunrise && !reduced ? 900 : 160)) return;
      if (move==="skip") index=lines.length;
      else if (caption) index+=move==="back" ? -1 : 1;
      if (index>=lines.length) {
        outAt = time || 1;
        bar.hidden = true;
        film.classList.add("jt-dawn-out");
        return;
      }
      const line = lines[index];
      film.dataset.voice=line.speaker;
      words.replaceChildren();
      if (line.speaker!=="narrator") {
        const name=layer(words,"jt-dawn-name","span");
        name.textContent=window.GATES_THORNTON2.voices[line.speaker];
      }
      caption = layer(words,"jt-dawn-line","p");
      caption.dataset.speaker = line.speaker;
      caption.textContent = line.speaker === "thornton" ? "“" + line.text + "”" : line.text;
      options.setVoice?.(line.speaker,null,film,words);
      move = null;
      back.disabled = index===0;
      s.branchIndex = index;
      persist?.();
      return "hold";
    });
  }

  // Generate one short, resonant strike and schedule it at independent, slightly
  // uneven offsets. Only sound is heard on the steps: the cavalry stays off camera.
  function hoofbeats({context, sound},signal) {
    if (!(typeof sound === "function" ? sound() : sound)) return;
    let ctx = context;
    try {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
    } catch { return; }
    const master = ctx.createGain(), low = ctx.createBiquadFilter(), approach = ctx.createGain();
    master.connect(ctx.destination);
    approach.connect(low);
    low.connect(master);
    const db = n => 10 ** (n / 20);
    const rate = ctx.sampleRate;
    const strike = ctx.createBuffer(1,Math.ceil(rate*.34),rate);
    const wave = strike.getChannelData(0);
    for (let i=0; i<wave.length; i++) {
      const t=i/rate;
      const clack=(Math.random()-.5)*Math.exp(-125*t);
      const ring=Math.sin(t*12600)*.16*Math.exp(-51*t);
      const thud=Math.sin(2*Math.PI*t*(136-140*t))*.56*Math.exp(-22*t);
      wave[i]=Math.min(i/25,1)*(clack+ring+thud);
    }
    const hit=(target,time,pitch,volume) => {
      const source=ctx.createBufferSource(), gain=ctx.createGain();
      source.buffer=strike;
      source.playbackRate.value=pitch;
      gain.gain.value=volume;
      source.connect(gain);
      gain.connect(target);
      source.start(time);
    };
    const zero=ctx.currentTime+.02;
    low.type="lowpass";
    low.frequency.setValueAtTime(900,zero);
    low.frequency.linearRampToValueAtTime(4000,zero+9);
    approach.gain.setValueAtTime(db(-32),zero);
    approach.gain.exponentialRampToValueAtTime(db(-12),zero+9);
    approach.gain.linearRampToValueAtTime(0,zero+9.4);
    for (let t=0; t<9; t+=.5*(1-.08*t/9)) {
      for (let horse=0; horse<4; horse++) {
        const offset=t+.039*horse+Math.random()*.008;
        for (const beat of [0,.076,.195,.271]) {
          if (offset+beat<9) hit(approach,zero+offset+beat,.92+horse*.08+Math.random()*.1,horse ? .29 : .76);
        }
      }
    }
    hit(master,zero+9,.64,db(-9));
    signal.addEventListener("abort",()=>{
      master.disconnect();
      if (!context) ctx.close().catch(()=>{});
    },{once:true});
    return {
      blip(){ hit(master,ctx.currentTime,3.5,.12*.24); },
      paper(){ hit(master,ctx.currentTime,2,db(-26)); }
    };
  }

  // Contours traced on the 1672 x 941 yard plate, from right to left across
  // caps and shoulders. Overlap below each contour keeps the hats intact as
  // the row behind them disappears. The same coordinates scale with the art.
  const silhouettes={
    middle:[
      [1672,402],[1654,399],[1633,415],[1611,408],[1599,390],[1579,388],[1556,401],
      [1542,407],[1531,416],[1504,400],[1483,392],[1460,403],[1442,421],[1418,410],
      [1398,424],[1372,417],[1353,423],[1330,409],[1305,411],[1289,439],[1273,421],
      [1250,435],[1222,427],[1203,431],[1174,409],[1155,416],[1131,430],[1100,429],
      [1085,419],[1071,397],[1048,403],[1038,424],[1010,404],[990,402],[968,414],
      [947,413],[920,431],[899,424],[884,410],[865,403],[846,414],[823,412],
      [802,404],[778,423],[759,407],[738,409],[727,422],[707,399],[692,391],
      [667,400],[658,420],[635,409],[612,422],[604,445],[581,418],[554,410],
      [540,399],[518,405],[496,420],[470,443],[448,428],[437,418],[416,416],
      [396,429],[371,425],[351,442],[328,446],[307,442],[283,453],[253,437],
      [219,450],[200,441],[170,451],[139,433],[107,446],[78,421],[55,433],[41,454],[0,459]
    ],
    near:[
      [1672,516],[1642,503],[1616,498],[1591,473],[1579,445],[1556,433],[1520,424],
      [1487,432],[1449,450],[1435,479],[1458,507],[1431,534],[1414,521],[1395,532],
      [1369,531],[1355,543],[1338,524],[1310,500],[1278,492],[1251,498],[1219,515],
      [1209,536],[1212,557],[1185,566],[1158,580],[1141,568],[1131,548],[1118,539],
      [1105,514],[1084,491],[1053,481],[1011,491],[988,508],[976,544],[990,568],
      [972,583],[964,610],[930,630],[905,664],[874,690],[866,665],[844,639],
      [810,609],[825,588],[838,559],[832,531],[810,503],[781,485],[750,477],
      [710,478],[681,493],[668,514],[649,509],[629,527],[642,541],[636,568],
      [605,590],[575,611],[552,610],[539,576],[548,557],[542,532],[512,510],
      [481,504],[450,512],[435,536],[430,569],[394,592],[389,557],[380,528],
      [357,506],[323,494],[294,507],[258,530],[260,553],[220,550],[175,563],
      [142,587],[135,545],[119,518],[84,508],[48,520],[16,561],[12,597],[0,607]
    ]
  };
  function retreat(el,resuming) {
    const image=el.querySelector(".jt-inner .jt-art");
    if (!image) return;
    image.classList.add("jt-vacant");
    if (!resuming) {
      // Only the crowd is layered. The independently positioned actors are left alone.
      for (const row of ["far","middle","near"]) {
        const people=layer(image,"jt-withdraw jt-withdraw-"+row);
        if (silhouettes[row]) {
          const points=silhouettes[row].map(([x,y])=>(x/16.72).toFixed(2)+"% "+(y/9.41).toFixed(2)+"%");
          people.style.clipPath="polygon(0% 100%,100% 100%,"+points.join(",")+")";
        }
        people.addEventListener("animationend",()=>people.remove(),{once:true});
      }
    }
    layer(image,"jt-yard-dust");
  }

  function endCard(black,reduced) {
    const title=layer(black,"jt-closing-question","p");
    const question=window.GATES_THORNTON2.finalQuestion;
    title.setAttribute("aria-label",question);
    let delay=0;
    for (const word of question.split(" ")) {
      const run=layer(title,"","span");
      run.setAttribute("aria-hidden","true");
      for (const glyph of word) {
        const letter=layer(run,"","span");
        letter.textContent=glyph;
        letter.style.animationDelay=delay+"ms";
        if (!reduced && !/[?,.]/.test(glyph)) delay+=90;
      }
      title.append(" ");
    }
    return delay;
  }

  async function ending(options) {
    const {el,s,lines,reduced,persist}=options;
    const {run,signal,resume}=playback(options,"ending");
    const api=window.GATES_THORNTON2;
    const speech=el.querySelector(".jt-speech");
    const name=speech.querySelector(".jt-name"), text=speech.querySelector("p");
    const live=el.querySelector(".jt-live");
    speech.hidden=true;
    await Promise.all([decode(emptyYard),options.prepareVoice?.("thornton")?.ready]);
    if (signal.aborted) return;
    const first=lines.findIndex(line=>line.finale);
    const resuming=s.scriptIndex>first;
    retreat(el,resuming);
    const audio=resuming ? null : hoofbeats(options,signal);
    let beat, ink, count, due, blackout, fadeAt, exitAt, move;
    const {bar,back}=controls(el,el,signal,action=>{
      if (action==="back" && (s.scriptIndex<=first || blackout)) return;
      move=action;
      resume();
    });
    back.disabled=s.scriptIndex===first;
    function begin(time) {
      beat=lines[s.scriptIndex];
      if (beat.setFlag) s[beat.setFlag]=true;
      el.dataset.voice=speech.dataset.speaker=beat.speaker;
      name.textContent=api.voices[beat.speaker];
      ink=document.createTextNode("");
      text.replaceChildren(ink);
      count=0;
      due=time;
      if (live) live.textContent=beat.text;
      options.setVoice?.(beat.speaker);
      speech.hidden=false;
      back.disabled=s.scriptIndex===first;
      persist();
    }
    function close(time) {
      move=null;
      blackout=time || 1;
      bar.hidden=speech.hidden=true;
      options.setVoice?.("");
      layer(el,"jt-blackout");
    }
    run(time=>{
      if (blackout) {
        if (!fadeAt && (move || time-blackout>=(reduced ? 200 : 1300))) {
          audio?.paper();
          fadeAt=time+endCard(el.querySelector(".jt-blackout"),reduced)+2200;
        }
        if (!move) {
          if (fadeAt && time>=fadeAt && !exitAt) {
            el.querySelector(".jt-closing-question").classList.add("jt-finished");
            exitAt=time+400;
          }
          if (!exitAt || time<exitAt) return;
        }
        s.t04_finale_done=s.crowd_withdrawn=s.cavalry_heard=true;
        bar.remove();
        persist();
        return true;
      }
      if (move==="skip") return close(time);
      // The crowd retreats in silence. Every caption then waits for input.
      if (!beat) {
        if (!move && !resuming && !reduced && time<2900) return;
        begin(time);
      } else if (move==="back") {
        s.scriptIndex--;
        begin(time);
      } else if (move==="next") {
        if (count<beat.text.length) {
          count=beat.text.length;
          due=time;
        } else if (s.scriptIndex+1<lines.length) {
          s.scriptIndex++;
          begin(time);
        } else return close(time);
      }
      move=null;
      if (time<due) return;
      const {text:words}=beat;
      if (reduced) count=words.length;
      while (count<words.length && time>=due) {
        const c=words[count++];
        due+=c==="…" ? 500 : /[.!?]/.test(c) ? 320 : c==="," ? 180 : options.speed?.() || 33;
      }
      ink.data=words.slice(0,count);
      if (!reduced && /[a-z]/i.test(words[count-1])) audio?.blip();
      if (count===words.length) return "hold";
    });
  }
  // Pen paths use a shared baseline and a 12-unit x-height. Each letter has
  // its own advance, so the pen follows the stroke even on a machine with no
  // script fonts installed. Spaces and punctuation keep their own durations.
  const hand={
    " ":[7,""], ".":[5,"M2 -1l.2 .3"], "’":[4,"M2 -19Q4 -18 1 -15"],
    a:[14,"M0 -2Q3 -8 6 -11C12 -16 13 -6 7 -1C1 4 0 -7 6 -11Q9 -14 11 -10L12 -12L11 -3Q11 2 14 -2"],
    b:[13,"M0 -2C6 -11 11 -27 6 -26C2 -25 1 -3 4 -1C9 4 15 -11 10 -12Q6 -12 8 -8Q10 -5 13 -8"],
    c:[11,"M0 -2Q2 -8 6 -12C11 -15 11 -8 9 -10C4 -14 -1 9 11 -2"],
    d:[15,"M0 -2C8 -17 14 -12 9 -5C3 5 -1 -2 5 -10Q9 -14 11 -10L13 -26Q9 5 15 -2"],
    e:[10,"M0 -2C14 -9 7 -17 4 -10C0 -3 3 5 10 -2"],
    f:[10,"M0 -2C8 -11 11 -29 6 -26C3 -24 4 -11 4 6C4 17 10 6 5 0Q8 1 10 -2M0 -10L10 -11"],
    g:[14,"M0 -2C8 -17 15 -12 9 -4C0 7 0 -10 8 -12Q12 -12 11 -7L12 -12L11 5C10 19 -4 12 6 5L14 -2"],
    h:[14,"M0 -2C8 -15 11 -28 6 -26Q3 -24 3 0C4 -11 14 -18 11 -6Q9 4 14 -2"],
    i:[7,"M0 -2L5 -12Q1 5 7 -2M5 -18l.3 -.5"],
    k:[14,"M0 -2C9 -16 10 -28 6 -26Q3 -24 3 0Q4 -10 10 -12C15 -13 11 -7 6 -7Q9 4 14 -2"],
    l:[8,"M0 -2C9 -17 12 -29 6 -26C3 -24 -1 7 8 -2"],
    m:[21,"M0 -2Q6 -19 4 -9L3 0C7 -15 13 -17 11 -7L10 0C15 -17 21 -16 18 -6Q16 3 21 -2"],
    n:[14,"M0 -2Q6 -19 4 -9L3 0C7 -14 14 -17 11 -6Q9 4 14 -2"],
    o:[13,"M0 -2Q3 -10 6 -11C13 -15 13 -2 7 0C1 2 1 -11 7 -12C10 -13 8 -5 13 -8"],
    p:[14,"M0 -2Q6 -19 4 -9L3 12C3 -14 15 -18 12 -7Q10 3 5 -1Q11 1 14 -2"],
    q:[14,"M0 -2C10 -21 15 -8 6 -1C1 3 1 -7 5 -10Q9 -13 11 -10L12 -12L10 12Q11 3 14 -2"],
    r:[11,"M0 -2C7 -15 4 -16 3 -11Q4 -8 9 -11Q4 4 11 -2"],
    s:[11,"M0 -2Q4 -8 5 -12C4 -7 14 -3 6 0Q2 1 2 -2Q8 1 11 -2"],
    t:[9,"M0 -2L6 -21Q0 6 9 -2M0 -12L10 -13"],
    u:[14,"M0 -2L4 -12C0 7 9 1 12 -12Q9 5 14 -2"],
    v:[13,"M0 -2Q6 -21 4 -5C4 8 15 -9 11 -12Q7 -12 10 -8L13 -7"],
    w:[20,"M0 -2L5 -12C0 9 10 0 11 -11C9 11 21 -7 18 -12Q15 -12 16 -8L20 -7"],
    y:[14,"M0 -2L5 -12C0 7 9 1 12 -12L11 4C10 20 -4 10 6 5L14 -2"],
    I:[14,"M1 -18C-1 -25 12 -30 12 -21C12 -11 7 3 1 0C-3 -3 3 -7 8 -3Q13 0 14 -2"],
    J:[17,"M0 -18C-1 -25 15 -31 13 -18L11 3C9 20 -9 14 -1 5L17 -6"],
    M:[27,"M-3 -17C-1 -26 10 -31 6 -18Q3 2 -2 0Q3 -3 7 -24L12 0L23 -25C21 -13 18 7 27 -2"],
    S:[18,"M11 -17C25 -26 4 -29 3 -19C1 -12 21 -10 14 -3C7 5 -5 -1 1 -6Q3 -8 6 -6"],
    T:[19,"M-1 -16C-6 -30 12 -19 21 -25Q13 -20 10 -22C9 -10 10 3 3 0Q-2 -3 4 -7"],
    W:[30,"M-2 -20C4 -30 7 -22 7 0L17 -23L19 0C29 -15 32 -27 27 -24Q24 -22 27 -20"]
  };
  const penArt=`<defs>
    <linearGradient id="jt-vane" x1="0" y1="0" x2="1" y2="1">
      <stop stop-color="#59402a"/><stop offset=".34" stop-color="#b59870"/>
      <stop offset=".52" stop-color="#f6e2bb"/><stop offset=".72" stop-color="#b3976d"/><stop offset="1" stop-color="#443321"/>
    </linearGradient>
    <linearGradient id="jt-shaft"><stop stop-color="#604221"/><stop offset=".4" stop-color="#dcc28d"/><stop offset="1" stop-color="#f5e6c5"/></linearGradient>
  </defs>
  <path fill="url(#jt-vane)" d="M35 -63Q27 -98 61 -154L63 -145L65 -163Q83 -192 110 -208Q113 -173 100 -155L91 -149L101 -151Q83 -109 64 -91L52 -85L61 -87Q48 -70 35 -63Z"/>
  <path fill="#573e2c" opacity=".23" d="M35 -63Q45 -121 110 -208Q79 -133 35 -63Z"/>
  <path stroke="#60401f" stroke-width="1" fill="url(#jt-shaft)" d="M0 0Q10 -29 34 -67Q52 -118 107 -203Q64 -139 38 -65L7 -6Z"/>
  <path fill="#261c15" d="M0 0L6 -17L11 -13L7 -6Z"/>
  <circle r="1.1" fill="#fff3b7"/>`;

  function letterArt(sheet,body,signature) {
    const strokes=[];
    const width=text=>Array.from(text).reduce((sum,c)=>sum+hand[c][0],0);
    const split=body.indexOf(".")+1;
    const lines=[body.slice(0,split),""];
    for (const word of body.slice(split+1).split(" ")) {
      const last=lines.length-1;
      const line=(lines[last]+" "+word).trim();
      if (width(line)>358) lines.push(word);
      else lines[last]=line;
    }
    function write(text,x,y,scale) {
      for (const c of text) {
        const [advance,d]=hand[c];
        strokes.push({x,y,scale,d,c});
        x+=advance*scale;
      }
    }
    lines.forEach((line,i)=>write(line+(i===lines.length-1 ? "" : " "),i ? 48 : 57,68+i*358/(lines.length-1),1));
    write(signature,391-width(signature)*1.4,491,1.4);
    sheet.innerHTML=`<svg viewBox="0 0 450 540" class="jt-correspondence" aria-hidden="true">
      <g fill="none" stroke="#2a2320" stroke-linecap="round" stroke-linejoin="round">
        ${strokes.map(({x,y,scale,d})=>'<path transform="translate('+x+' '+y+') scale('+scale+') skewX(-18)" stroke-width="'+(scale>1?1.62:1.3)+'" d="'+d+'"/>').join("")}
      </g>
      <g class="jt-pen" visibility="hidden">${penArt}</g>
    </svg>`;
    const pen=sheet.querySelector(".jt-pen");
    const paths=sheet.querySelectorAll(".jt-correspondence>g:first-child>path");
    const lengths=new Map();
    strokes.forEach((item,i)=>{
      item.path=paths[i];
      if (!lengths.has(item.c)) lengths.set(item.c,item.d ? item.path.getTotalLength() : 0);
      item.length=lengths.get(item.c);
    });
    strokes.forEach(item=>{
      item.path.style.visibility="hidden";
      item.path.style.strokeDasharray=item.length;
    });
    let ink=0;
    return (index,progress,draw)=>{
      while (ink<index) {
        const done=strokes[ink++].path;
        done.style.strokeDashoffset=0;done.style.visibility="visible";
      }
      const item=strokes[index];
      if (!item) {
        pen.setAttribute("visibility","hidden");
        return;
      }
      if (!draw) return;
      // Read the nib position before mutating the SVG to avoid a synchronous
      // layout of every preceding letter on every animation frame.
      const point=item.length ? item.path.getPointAtLength(progress*item.length) : null;
      pen.setAttribute("visibility","visible");
      if (!item.length) {
        const next=strokes[index+1];
        const x=item.x+(next.x-item.x)*progress;
        const y=item.y+(next.y-item.y)*progress-8*Math.sin(Math.PI*progress);
        pen.setAttribute("transform","translate("+x+" "+y+")");
        return;
      }
      item.path.style.visibility="visible";
      item.path.style.strokeDashoffset=item.length*(1-progress);
      const x=item.x+(point.x-point.y*.325)*item.scale,y=item.y+point.y*item.scale;
      pen.setAttribute("transform","translate("+x+" "+y+") rotate("+(Math.sin(progress*6)*1.3)+")");
    };
  }

  function writingSound({sound,context:ctx},signal) {
    if (!ctx || !(typeof sound==="function"?sound():sound)) return;
    const mix=ctx.createGain(), scratch=ctx.createGain(), loop=ctx.createBufferSource();
    mix.connect(ctx.destination);
    const buffer=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate);
    const data=buffer.getChannelData(0);
    for (let i=0;i<data.length;i++) data[i]=Math.random()*2-1;
    const filter=ctx.createBiquadFilter();
    filter.type="bandpass";filter.frequency.value=3450;filter.Q.value=1.45;
    loop.buffer=buffer;loop.loop=true;loop.connect(filter);filter.connect(scratch);
    scratch.gain.value=0;scratch.connect(mix);loop.start();
    signal.addEventListener("abort",()=>{loop.stop();mix.disconnect()},{once:true});
    const cues={
      tap:[740,.075,-22],fold:[1950,.42,-18],insert:[1260,.32,-19],
      drip:[460,.12,-22],stamp:[164,.22,-14],lift:[670,.16,-22]
    };
    return {
      pressure(time,writing){
        const swell=1.5*Math.sin(time*.032);
        scratch.gain.setTargetAtTime(writing ? 10**((-16+swell)/20) : 0,ctx.currentTime,.014);
      },
      play(name) {
        const [pitch,span,db]=cues[name], time=ctx.currentTime;
        const paper=name==="fold"||name==="insert"||name==="tap";
        const source=paper ? ctx.createBufferSource() : ctx.createOscillator();
        const env=ctx.createGain(), band=ctx.createBiquadFilter();
        if (paper) {
          source.buffer=buffer;
          band.type="bandpass";
          band.frequency.setValueAtTime(pitch,time);
          band.frequency.exponentialRampToValueAtTime(530,time+span);
        } else {
          source.type=name==="stamp" ? "triangle" : "sine";
          source.frequency.setValueAtTime(pitch,time);
          source.frequency.exponentialRampToValueAtTime(pitch*.38,time+span*.8);
        }
        env.gain.setValueAtTime(.0001,time);
        env.gain.linearRampToValueAtTime(10**(db/20),time+.004);
        env.gain.exponentialRampToValueAtTime(.0001,time+span);
        source.connect(band);band.connect(env);env.connect(mix);
        source.start(time);source.stop(time+span);
      }
    };
  }

  async function writing(options) {
    const {el,s,reduced,persist}=options;
    const {signal,run}=playback(options,"writing");
    const body=window.GATES_THORNTON2.letter,signature="John Thornton",length=body.length+signature.length;
    const portrait=options.prepareVoice?.("thornton");
    if (portrait && !portrait.decoded)await portrait.ready;
    if (signal.aborted)return;
    const desk=layer(el,"jt-desk-cut");
    desk.innerHTML=`<div class="jt-stationery">
      <div class="jt-mail" aria-hidden="true"></div>
      <div class="jt-foolscap"><div class="jt-letter-ink"></div></div>
      <div class="jt-mail jt-mail-front" aria-hidden="true">
        <div class="jt-foldover"></div>
        <div class="jt-wax"><b>JT</b></div>
        <i class="jt-spoon"></i><i class="jt-drop"></i><i class="jt-drop"></i><i class="jt-drop"></i>
        <i class="jt-stamp"></i>
      </div>
    </div>`;
    const live=el.querySelector(".jt-live");
    if (live) live.textContent=body;
    const writer=layer(desk,"jt-writer-name","span");
    writer.textContent="John Thornton";
    options.setVoice?.("thornton",null,desk,writer);
    const finish=layer(desk,"jt-finish-writing","button");
    finish.type="button";
    finish.textContent="Finish writing";
    const draw=letterArt(desk.querySelector(".jt-letter-ink"),body,signature);
    const sound=writingSound(options,signal);
    let index=Math.min(length,Math.max(0,s.writingIndex|0));
    let due=reduced ? 100 : 700, sealAt=0, cueIndex=0, finishBody=false;
    const cues=[[200,"fold"],[700,"insert"],[1260,"drip"],[1540,"drip"],[1820,"drip"],[2210,"stamp"],[2280,"lift"]];
    const click=event=>{
      if (event.type==="keydown" && (event.repeat||event.altKey||event.metaKey||event.ctrlKey||!["Enter"," ","ArrowRight"].includes(event.key))) return;
      event.preventDefault();event.stopPropagation();
      if (!sealAt && index<length) finishBody=true;
      else if (!sealAt) due=0;
    };
    desk.addEventListener("click",click,{signal});
    el.addEventListener("keydown",click,{capture:true,signal});
    draw(index,0,false);
    run(time=>{
      if (sealAt) {
        const elapsed=time-sealAt;
        while (cueIndex<cues.length && elapsed>=cues[cueIndex][0]) {
          const cue=cues[cueIndex++];
          sound?.play(cue[1]);
        }
        if (elapsed<2440) return;
        el.dataset.written="";
        if (elapsed<3040) return;
        delete el.dataset.written;
        desk.remove();
        s.writingIndex=length;
        return true;
      }
      if (finishBody || (reduced && index<length)) {
        index=s.writingIndex=length;
        draw(index,0,false);
        finish.hidden=true;
        due=time+(finishBody ? 500 : 5500);
        finishBody=false;
        sound?.pressure(time,false);
        persist();
        return;
      }
      if (time<due) return;
      if (index===length) {
        writer.hidden=finish.hidden=true;
        draw(index,0,false);
        sealAt=time;
        options.setVoice?.("");
        desk.classList.add("jt-sealing");
        sound?.pressure(time,false);sound?.play("tap");
        return;
      }
      const signing=index>=body.length;
      const char=signing ? signature[index-body.length] : body[index];
      const duration=signing ? 155 : 110;
      const progress=Math.min(1,(time-due)/duration);
      if (progress<1) {
        draw(index,progress,true);
        sound?.pressure(time,char!==" ");
        return;
      }
      index++;
      const lift=index===body.length;
      draw(index,0,false);
      due+=duration+(/[,.]/.test(char)?240:0)+(lift?300:0);
      if (due>time || lift) sound?.pressure(time,false);
      if (index%10===0 || lift || index===length) {
        s.writingIndex=index;
        persist();
      }
    });
  }
  window.GATES_CINEMA={factory,ending,writing};
})();
