/* The score is owned by assessment-model. This reader only handles the manuscript. */
(() => {
  "use strict";
  const escape=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const roman=["I","II","III","IV","V","VI"];
  const message="The freedom to choose is unequally distributed, and so is the burden of the consequences.";
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const url=name=>"assets/manuscript/"+name+".webp";
  const materials={};
  let context;
  function muted(){
    try{return JSON.parse(localStorage.getItem("gates-vn-prefs")||"{}").sound===false || localStorage.getItem("gates-muted")==="true"}
    catch{return false}
  }
  function prime(){
    if(!materials.paper){
      for(const [key,name] of Object.entries({paper:"parchment",roller:"roller",seal:"seal",ribbon:"ribbon"})){
        const image=new Image();materials[key]=image;image.src=url(name);
        image.decode().catch(()=>{});
      }
      document.fonts?.load('italic 400 23px "EB Garamond"').catch(()=>{});
      document.fonts?.load('italic 400 32px "Cormorant Garamond"').catch(()=>{});
      for(const name of ["Cormorant Garamond","EB Garamond","Cinzel","Pinyon Script"])
        document.fonts?.load('400 20px "'+name+'"').catch(()=>{});
    }
  }
  // Short envelopes, with no autoplay and no external sound files.
  function audio(kind){
    if(muted())return;
    try{
      if(!context||context.state==="closed")context=new AudioContext();
      const c=context;c.resume().catch(()=>{});
      const now=c.currentTime;
      function sample(at,dur,hz,volume,noise=false,to=hz){
        const src=noise?c.createBufferSource():c.createOscillator(),gain=c.createGain(),start=now+at;
        if(noise){
          const n=Math.ceil(c.sampleRate*dur),buf=c.createBuffer(1,n,c.sampleRate);
          const ch=buf.getChannelData(0);
          for(let i=0;i<n;i++)ch[i]=Math.random()*2-1;
          src.buffer=buf;
          const f=c.createBiquadFilter();f.type="bandpass";f.Q.value=1.45;
          f.frequency.setValueAtTime(hz,start);f.frequency.exponentialRampToValueAtTime(to,start+dur);
          src.connect(f);f.connect(gain);
        }else{
          src.frequency.setValueAtTime(hz,start);src.frequency.exponentialRampToValueAtTime(to,start+dur);
          src.connect(gain);
        }
        gain.gain.setValueAtTime(.00001,start);
        gain.gain.exponentialRampToValueAtTime(volume,start+Math.min(dur*.12,.043));
        gain.gain.exponentialRampToValueAtTime(.00001,start+dur);
        gain.connect(c.destination);src.start(start);src.stop(start+dur+.01);
      }
      if(kind==="bell"){
        sample(0,1.75,600,.075,true,185);
        for(let i=0;i<6;i++)sample(i*.085+i*i*.012,.18,116-i*8,.023/(i+1),false,53);
        [131,263,395,559,796].forEach((hz,i)=>sample(.52,3.8-i*.48,hz,.036/(i+1)));
      }else if(kind==="wax"){
        [0,.036,.087,.154].forEach((t,i)=>sample(t,.11,3350-610*i,.2-i*.025,true,790));
        sample(.32,.32,159,.03,false,65);
      }else if(kind==="stamp"){
        sample(0,.35,148,.079,false,43);sample(0,.18,1100,.125,true,355);
      }else if(kind==="ink"){
        for(let i=0;i<9;i++)sample(i*.134,.16,2900,.023,true,1300);
      }else{
        const n=kind==="unroll"?14:4;
        for(let i=0;i<n;i++)sample(i*.159,.46,750+500*Math.sin(i*2.4),.038,true,2110);
      }
    }catch{/* The letter is fully readable with sound unavailable. */}
  }
  function fadeSound(){
    if(!context)return;
    const c=context;context=null;c.close().catch(()=>{});
  }
  function farewell(main){
    prime();
    if(reduced.matches)return Promise.resolve();
    const group=document.querySelectorAll(".site-header,.site-footer,main");
    document.body.setAttribute("data-record-cut","");
    audio("bell");

    const anims=Array.from(group,el=>el.animate({opacity:[1,0]},{duration:740,easing:"ease-in",fill:"forwards"}));
    return Promise.allSettled(anims.map(a=>a.finished)).then(()=>{for(const a of anims)a.cancel()});
  }
  const crest=`<svg viewBox="0 0 270 82" class="rec-crest" fill="none" stroke="currentColor" aria-hidden="true">
    <defs><g id="rec-spray"><path d="M4 53Q27 50 41 60C79 85 110 56 80 42C65 34 47 51 61 59C67 64 72 56 67 54M31 55C54 42 70 67 89 66S103 38 87 32C78 27 69 34 75 38M52 64Q31 74 11 63M104 37Q103 50 117 68"/>
    <path fill="currentColor" stroke="none" d="M13 54Q23 44 33 54Q25 50 13 54M22 60Q34 60 43 65Q29 66 22 60M40 52Q53 37 59 40Q54 47 40 52M90 72Q119 63 107 51Q110 67 90 72M97 36Q83 18 94 14Q95 29 97 36M99 37Q96 26 103 23Q106 28 99 37M35 69Q50 76 57 68Q50 80 35 69"/></g></defs>
    <use href="#rec-spray"/><use href="#rec-spray" transform="translate(270,0) scale(-1,1)"/>
    <ellipse cx="135" cy="43" rx="26" ry="31"/><ellipse cx="135" cy="43" rx="29" ry="34" stroke-dasharray="1 2"/>
    <path d="M120 12Q122 1 135 10Q148 1 150 12M135 3v7M119 70Q129 81 135 74Q141 81 151 70"/>
    <text x="134" y="51" font-size="20" font-family="Pinyon Script,serif" text-anchor="middle" stroke-width=".45" fill="currentColor">N&amp;S</text></svg>`;
  const quill=`<svg viewBox="0 0 32 24" aria-hidden="true" width="30" height="23" fill="currentColor"><path d="M1 23 12 12Q14 4 30 1L25 8l-4 1 3 1Q19 15 12 15L2 24Zm7-5L26 4Q15 10 8 18" fill-rule="evenodd"/></svg>`;
  const greeting=model=>`<div class="rec-greeting">${crest}
      <h1 tabindex="-1">A Record of Your Choices</h1><p class="rec-sub">An Examination of Conscience</p>
      <div class="rec-filigree" aria-hidden="true">❧</div>
      <div class="rec-letter"><p>Dear Traveller,</p>
      <p>You have stood behind the factory gates, among the striking workers, and between two worlds that struggled to understand one another.</p>
      <p>${escape(model.portrait.summary)}</p></div></div>`;
  function pathHTML(lives){
    return lives.map(l=>`<section><h3>${escape(l.name)}</h3><ol>${l.choices.map(c=>`<li><em>${escape(c.question||c.scene)}</em><p><strong>${escape(c.label)}</strong></p><p>${escape(c.result)}</p>${c.followup?`<p>When the strike resumed, you chose “${escape(c.followup)}”.</p>`:""}</li>`).join("")}</ol></section>`).join("");
  }
  function fullPaths(runs,model){
    return model.lives.map(l=>{
      const r=runs[l.role],choices=r.trail.map(c=>({...c}));
      if(l.role==="margaret"&&Number.isInteger(r.preludeChoice)){
        const p=window.GATES_ROLES.margaret.prelude;
        choices.unshift({question:p.question,label:p.options[r.preludeChoice]?.label});
      }
      return {...l,choices};
    });
  }
  // A single reading and the full assessment use the very same scroll.
  // The cover is readable immediately. Only a signed comparison has chapters.
  function mount(main,runs,revisit,sheet=null){
    const model=sheet ? sheet.model : window.GATES_ASSESSMENT.build(runs);
    const signed=!!model?.complete;
    if(!sheet && !signed){main.innerHTML='<article class="layout history"><h1>One reading is missing</h1><a href="#history">Back to my history</a></article>';return;}
    prime();
    const chapters=window.GATES_CHAPTERS,report={...model,runs},paths=signed ? fullPaths(runs,model) : [];
    const sections=signed ? roman.map((_,i)=>chapters.title(i+1,report)) : [];
    const ctrl=new AbortController(),{signal}=ctrl;
    const key=signed ? "gates-letter-page:"+runs.margaret.id : null;
    const skip=reduced.matches;
    let chapter=0,turn=0,stopped=false;
    try{if(revisit && key && !sheet)chapter=Math.max(0,Math.min(6,parseInt(localStorage.getItem(key),10)||0))}catch{}
    const pending=new Set();
    function later(fn,time){
      const id=setTimeout(()=>{pending.delete(id);if(!signal.aborted)fn()},time);pending.add(id);return id;
    }
    function clear(){for(const t of pending)clearTimeout(t);pending.clear()}
    const roller=where=>`<div class="rec-roll rec-${where}" aria-hidden="true"><b></b><canvas width="1040" height="107"></canvas><i></i></div>`;
    const stage=revisit||skip?"open":"silence";
    const title=sheet?.title || "Overall Assessment";
    main.innerHTML=`<div class="rec-wrap" data-step="${stage}" tabindex="-1" role="region" aria-label="${escape(title)}">
      <div class="rec-glow"></div>
      <div class="rec-silence">${model?.ready ? "<p>You have lived three lives.</p><p>You have made your choices.</p><p>But what have your choices revealed about you?</p>" : ""}</div>
      <div class="rec-desk">
        <div class="rec-closed-copy"><p>Milton, England</p><p>A letter for you</p></div>
        <div class="rec-scroll">
          <div class="rec-surface"><div class="rec-well">
            <div class="rec-view" id="rec-leaf" tabindex="0" role="region" aria-label="Manuscript" aria-live="polite"></div>
            <button class="rec-more" aria-controls="rec-leaf" data-rec="more" hidden>Read on</button>
            ${!signed ? `<div class="rec-forward">${sheet.nav}</div>` : `<nav class="rec-controls" aria-label="Manuscript chapters">
              <button data-rec="prev" aria-label="Previous Chapter">← <span>Previous Chapter</span></button>
              <div>${roman.map((r,i)=>`<button aria-label="Chapter ${r}, ${escape(sections[i])}" data-page="${i+1}">${r}</button>`).join("")}</div>
              <button data-rec="next" aria-label="Next Chapter"><span>Next Chapter</span> ${quill}</button>
            </nav>`}</div>
          </div>
          ${roller("top")}${roller("bottom")}
          <div class="rec-ties" aria-hidden="true"><i></i><i></i></div>
          <button class="rec-wax" data-rec="break" aria-label="Break the seal"><img src="${url("seal")}" alt="">
            <svg viewBox="0 0 100 100" aria-hidden="true"><path d="M35 5 44 28 39 34 54 48 52 54 61 61 55 68 63 74 62 96M40 34 32 30 24 35 12 32M54 48 67 43 71 32 89 27"/></svg>
          </button>
        </div>
      </div>
      <a class="rec-history" href="#history">My history</a>
      <button class="rec-skip" data-rec="skip">Skip animation</button>
      <div class="rec-actions" hidden>
        <button data-rec="keep" aria-label="Keep This Record, PDF">Keep This Record <small>PDF</small></button>
        <button data-rec="revisit">Revisit Your Choices</button>
        <button data-rec="again">Begin Again</button>
      </div>
      <dialog class="rec-review" aria-label="Revisit Your Choices"><form method="dialog"><button>Close ×</button></form><h2>Revisit Your Choices</h2>${pathHTML(paths)}</dialog>
      <div class="rec-status" role="status"></div>
    </div>`;
    const q=sel=>main.querySelector(sel),root=q(".rec-wrap"),view=q(".rec-view"),well=q(".rec-well"),seal=q(".rec-wax"),dialog=q(".rec-review");
    const prev=q('[data-rec="prev"]'),next=q('[data-rec="next"]'),skipButton=q(".rec-skip");
    root.toggleAttribute("data-still",skip);
    const more=q(".rec-more");
    function measurePage(){
      const overflow=view.scrollHeight-view.clientHeight;
      more.hidden=overflow<3;
      const last=overflow-view.scrollTop<3;
      const label=last?"Back to top":"Read on";
      if(more.textContent!==label)more.textContent=label;
      view.classList.toggle("rec-further",!last);
    }
    const pageSize=new ResizeObserver(measurePage);
    view.addEventListener("scroll",measurePage,{signal,passive:true});
    function step(name){
      root.dataset.step=name;
      well.inert=name!=="open";seal.disabled=name!=="sealed";
      q(".rec-silence").hidden=name!=="silence";
      q(".rec-history").hidden=!["open","sealed"].includes(name);
      skipButton.hidden=skip||name==="open"||name==="closing";
      q(".rec-actions").hidden=name!=="open"||chapter!==6;
      if(name==="sealed")seal.focus({preventScroll:true});
    }
    // Project the paper grain around a cylinder. The lit image stays fixed in
    // the room while bands travel with the roller at cos(latitude) speed.
    const skins=Array.from(root.querySelectorAll(".rec-roll canvas"),c=>c.getContext("2d"));
    function wind(progress){
      const roller=materials.roller;
      if(skip||!roller.naturalWidth)return;
      skins.forEach((ctx,i)=>{
        const {width:w,height:h}=ctx.canvas,offset=progress*(i?1:-1);
        for(let y=0;y<h;y+=2){
          const a=Math.asin((y+.5)/h*2-1),fraction=(a/Math.PI+offset+12)%1;
          const sy=35+fraction*56;
          ctx.drawImage(roller,223,sy,1068,1.8,0,y,w,2);
        }
      });
    }
    let rollFrame=0;
    function travel(reverse=false){
      const start=performance.now();
      function frame(now){
        if(signal.aborted)return;
        const t=Math.max(0,Math.min(1,(now-start)/(reverse?1550:2800)));
        const ease=t*t*(3-2*t),f=reverse?1-ease:ease;
        root.style.setProperty("--released",f);
        wind(f*3);
        if(!reverse && sheet && f>.58 && !view.firstChild){
          view.innerHTML=sheet.body;
          root.setAttribute("data-ink","");
        }
        if(t<1)rollFrame=requestAnimationFrame(frame);
        else if(reverse){step("gone");later(()=>{location.hash="home"},550)}
        else open();
      }
      rollFrame=requestAnimationFrame(frame);
    }
    function label(){
      root.dataset.chapter=chapter;
      if(!signed)return;
      prev.disabled=chapter===0;next.disabled=chapter===6;
      for(const b of root.querySelectorAll("button[data-page]")){
        if(Number(b.dataset.page)===chapter)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current");
      }
      q(".rec-actions").hidden=chapter!==6||root.dataset.step!=="open";
      try{localStorage.setItem(key,String(chapter))}catch{}
    }
    function render(focus=true){
      if(chapter || !view.querySelector(".rec-reading"))
        view.innerHTML=chapter ? chapters.html(chapter,report) : sheet ? sheet.body : greeting(model);
      label();view.scrollTop=0;
      view.setAttribute("aria-label",chapter?sections[chapter-1]:title);
      if(chapter)chapters.bind(view,chapter,report);
      pageSize.disconnect();
      pageSize.observe(view);
      if(view.firstElementChild)pageSize.observe(view.firstElementChild);
      measurePage();
      if(focus)view.focus({preventScroll:true});
      if(chapter===6&&!skip)later(()=>{if(chapter===6)audio("stamp")},2000);
    }
    function change(n){
      if(!signed||turn||n<0||n>6||n===chapter||root.dataset.step!=="open")return;
      const dir=n>chapter?1:-1;chapter=n;clear();
      if(skip)return render();
      turn=dir;audio("paper");root.dataset.turn=dir;
      const slide=(a,b,from,to,ms)=>view.animate([{opacity:from,transform:"translateY("+a+"px)"},{opacity:to,transform:"translateY("+b+"px)"}],{duration:ms,easing:"ease-in-out"});
      slide(0,-dir*42,1,0,225);
      later(()=>{render();slide(dir*42,0,0,1,330)},210);
      later(()=>{turn=0;delete root.dataset.turn},555);
    }
    function open(){
      clear();cancelAnimationFrame(rollFrame);
      root.style.setProperty("--released",1);step("open");render();
      if(!skip&&!revisit&&!sheet)later(()=>audio("ink"),790);
    }
    function unseal(){
      if(root.dataset.step!=="sealed")return;
      clear();
      if(skip)return open();
      audio("wax");step("opening");root.focus({preventScroll:true});
      later(()=>{audio("unroll");travel()},680);
    }
    function bypass(){
      if(!["silence","sealed","opening"].includes(root.dataset.step))return;
      fadeSound();
      root.setAttribute("data-ink","");
      open();
    }
    function again(){
      clear();if(skip){location.hash="home";return}
      step("closing");audio("unroll");travel(true);
    }
    async function keep(btn){
      const status=q(".rec-status");
      btn.disabled=true;status.textContent="Preparing your record…";
      try{
        const stamp=new Intl.DateTimeFormat("en-GB",{day:"numeric",month:"long",year:"numeric"}).format(runs.margaret.secondAt||runs.margaret.completedAt);
        await window.GATES_PDF.save({model:report,paths,roman,sections,message,stamp,paper:materials.paper,seal:materials.seal});
        if(!signal.aborted)status.textContent="Your PDF is ready.";
      }catch(err){
        console.error(err);
        if(!signal.aborted)status.textContent="The PDF could not be saved. Please try again.";
      }finally{btn.disabled=false;later(()=>{status.textContent=""},4000)}
    }
    root.addEventListener("click",e=>{
      if(stopped)return;
      if(root.dataset.step==="silence")return bypass();
      const button=e.target.closest("button");
      if(e.target===dialog){
        const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
      }
      if(!button)return;
      if(button.dataset.page)return change(Number(button.dataset.page));
      switch(button.dataset.rec){
        case "more":{
          const top=view.classList.contains("rec-further") ?
            view.scrollTop + Math.max(view.clientHeight-46,view.clientHeight*.75) : 0;
          view.scrollTo({top,behavior:skip?"instant":"smooth"});
          break;
        }
        case "break":unseal();break;
        case "skip":bypass();break;
        case "prev":change(chapter-1);break;
        case "next":change(chapter+1);break;
        case "keep":keep(button);break;
        case "revisit":dialog.showModal();dialog.scrollTop=0;break;
        case "again":again();break;
      }
    },{signal});
    document.addEventListener("keydown",e=>{
      if(root.inert||e.repeat||e.altKey||e.ctrlKey||e.metaKey||dialog.open||e.defaultPrevented)return;
      if(e.key===" "&&["silence","opening"].includes(root.dataset.step)){e.preventDefault();bypass();return}
      if(!signed||root.dataset.step!=="open"||e.target.closest('[role=tablist],[role=slider]'))return;
      if(["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault();change(chapter+(e.key==="ArrowRight"?1:-1))}
    },{signal});
    step(stage);
    if(stage==="open")open();
    else {
      root.focus({preventScroll:true});
      later(()=>{
        step("sealed");
        // A click may break the wax sooner, but no click is needed to read.
        later(unseal,1450);
      },model?.ready?6190:980);
    }
    return ()=>{stopped=true;clear();pageSize.disconnect();ctrl.abort();cancelAnimationFrame(rollFrame);fadeSound()};
  }
  window.GATES_RECORD={mount,prime,farewell};
})();
