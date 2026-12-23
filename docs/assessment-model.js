// The same record always produces the same reading. Story history comes in by value.
// No ambient action, inspection, forced event, clock time or final vote enters the scores.
(() => {
  "use strict";
  const {values,axes,options}=window.GATES_ASSESSMENT_MAP;
  const names={margaret:"Margaret Hale",thornton:"John Thornton",boucher:"John Boucher"};
  const firstNames={margaret:"Margaret",thornton:"Thornton",boucher:"Boucher"};
  const ballots={workers:"The workers",owner:"Thornton",unsure:"I’m not sure"};
  const articles={care:"care",justice:"fairness",survival:"safety and survival",duty:"responsibility",solidarity:"solidarity",dignity:"human dignity"};
  const prefixes={margaret:["MD"],thornton:["TQ","JD"],boucher:["BD"]};
  const average=ns=>ns.length?ns.reduce((sum,n)=>sum+n,0)/ns.length:null;
  const upper=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const readable=(obj,k)=>Object.hasOwn(obj,k)?obj[k]:null;
  function menus(role,run){
    const trail=Array.isArray(run?.trail)?run.trail:[];
    if (run?.role && run.role!==role) return [];
    const valid=[];
    for(const t of trail){
      if(!t || !Object.hasOwn(options,t.scene))continue;
      const prefix=prefixes[role].find(p=>t.scene.startsWith(p));
      if(!prefix || (valid.length && !valid[0].scene.startsWith(prefix)))continue;
      const list=options[t.scene];
      const name=t.optionId ?? t.value;
      // All editions save zero-based indices. Stable IDs also permit independent replay.
      const option=Number.isInteger(t.index)?list[t.index]:name!=null ?
        list.find(o=>o.id===name||o.action===name) : list.find(o=>o.label===t.label);
      if(!option)continue;
      const choice={...option,role,index:list.indexOf(option),questionForReader:option.question,
        label: t.label || option.label, question: t.question || "",
        result: t.result || option.result, insight:t.insight || option.evidence};
      const i=valid.findIndex(r=>r.scene===t.scene);
      if(i>=0)valid[i]=choice;
      else valid.push(choice);
    }
    // A repeat can replace evidence at that question. It cannot create another opportunity.
    const first=valid.find(r=>r.scene==="JD01"||r.scene==="TQ1");
    const opens=valid.find(r=>r.scene==="JD03")?.action==="go_out_with_margaret";
    return valid.filter(r=>{
      if(["JD02","JD01R","TQ2"].includes(r.scene))return first?.action==="raise_wage";
      if(r.scene==="JD04")return opens;
      return true;
    });
  }
  function finished(role,list){
    const ids=new Set(list.map(r=>r.scene));
    if(role!=="thornton")return [1,2,3,4].every(i=>ids.has(prefixes[role][0]+"0"+i));
    const first=list.find(r=>["TQ1","JD01"].includes(r.scene));
    if(!first)return false;
    const pay=first.action==="raise_wage";
    if(ids.has("JD01"))return ids.has("JD03") && (!pay || (ids.has("JD01R")&&ids.has("JD02"))) &&
      (ids.has("JD04") || list.find(r=>r.scene==="JD03").action==="stay_indoor");
    return ids.has("TQ3") && ids.has("TQ4") && (!pay || ids.has("TQ2"));
  }
  function valuesFor(list){
    return Object.entries(values).map(([id,label])=>{
      let numerator=0,denominator=0,evidence=0,opportunities=0;
      for(const r of list){
        const max=Math.max(...options[r.scene].map(o=>o.values[id]));
        denominator+=max;
        numerator+=r.values[id];
        if(max>0)opportunities++;
        if(r.values[id]>0)evidence++;
      }
      return {id,label,evidence,opportunities,numerator,denominator,
        score:denominator?100*numerator/denominator:null,top:false,detail:""};
    });
  }
  function describeLife(role,items) {
    if(!items.length)return "This account has no recorded choices yet.";
    const take=id=>items.find(r=>r.scene===id);
    const last=items.at(-1);
    if(role==="margaret" && take("MD01") && take("MD04")){
      return "As the crowd gathered, you "+take("MD01").deed+". On the steps you "+take("MD04").deed+". "+take("MD04").later;
    }
    if(role==="boucher" && take("BD01") && take("BD02")){
      return "At home you "+take("BD01").deed+". "+take("BD01").result+" When Higgins asked you to support the strike, you "+take("BD02").deed+". "+take("BD02").constraint;
    }
    if(role==="thornton" && (take("JD01")||take("TQ1"))){
      const finance=take("JD02")||take("TQ2"), response=take("JD01R");
      const policy=take("JD01")||take("TQ1");
      return "You "+policy.deed+". "+(finance?"When the figures came in, you "+finance.deed+". ":"")+
        (response?"Finally you "+response.deed+". ":"")+(finance||policy).later;
    }
    return "You "+last.deed+". "+last.constraint;
  }
  function valuesAcross(lives,all){
    const citations=new Set();
    const result=Object.entries(values).map(([id,label])=>{
      const rows=lives.map(l=>l.values.find(v=>v.id===id));
      const score=average(rows.map(r=>r.score).filter(n=>n!=null));
      const evidence=rows.reduce((n,r)=>n+r.evidence,0);
      const opportunities=rows.reduce((n,r)=>n+r.opportunities,0);
      const contributing=all.filter(r=>r.values[id]>0).sort((a,b)=>b.values[id]-a.values[id]);
      const first=contributing.find(r=>r.values[id]===contributing[0].values[id]&&!citations.has(r.id))||contributing[0];
      if(first)citations.add(first.id);
      const second=contributing.find(r=>r.role!==first.role)||contributing.find(r=>r!==first);
      let detail;
      if(score===null)detail="Insufficient evidence. None of the decisions you faced offered a clear way to express this value.";
      else if(!first)detail="Other claims took precedence in the choices available here. This tells us little about what you would value elsewhere.";
      else if(!second)detail="One moment suggests this reading. As "+firstNames[first.role]+", you "+first.deed+". "+first.evidence;
      else detail="As "+firstNames[first.role]+", you "+first.deed+". "+first.evidence+" "+(first.role===second.role?"In the same account":"As "+firstNames[second.role])+", you also "+second.deed+".";
      return {id,label,score,evidence,opportunities,detail,top:false};
    });
    // Display ties favour wider independent support and finally the fixed manuscript order.
    result.sort((a,b)=>(b.score??-1)-(a.score??-1) || b.evidence-a.evidence);
    result.slice(0,3).forEach(r=>r.top=r.evidence>0);
    return result;
  }
  const clues={
    grounds:["holding to a principle","responding to the particular circumstances"],
    scope:["one person or household","the interests of a group"],
    horizon:["a need that could not wait","a consequence beyond the day"],
    risk:["limiting the immediate danger","accepting a risk"],
    means:["persuasion","the use of authority"]
  };
  function axesAcross(lives,all){
    const variations={
      grounds:"A rule can guide one decision and bend under the weight of another.",
      scope:"The answer changes with the number of people whose welfare is at stake.",
      horizon:"Some problems could wait until the strike ended. Others needed an answer that same day.",
      risk:"You took different risks depending on who was in danger.",
      means:"Sometimes you tried to persuade people. At other times you used your authority."
    };
    const used=new Set();
    return Object.entries(axes).map(([id,[left,right]])=>{
      const totals=lives.map(l=>average(l.choices.map(c=>c.axes[id]).filter(n=>n!=null)));
      const score=average(totals.filter(n=>n!=null));
      const selected=all.filter(i=>i.axes[id]!=null);
      const evidence=selected.length;
      const lead=score>0?1:-1;
      const ranked=[...selected].sort((a,b)=>lead*(b.axes[id]-a.axes[id]));
      const pick=side=>side.find(x=>x.axes[id]===side[0].axes[id]&&!used.has(x.id))||side[0];
      const first=pick(ranked),other=pick([...ranked].reverse());
      if(first)used.add(first.id);
      const both=first && first.axes[id]*other.axes[id]<0;
      const witness=r=>firstNames[r.role]+", you "+r.deed;
      let detail;
      if(!first)detail="Insufficient evidence for this contrast.";
      else if(both){
        used.add(other.id);
        detail="As "+witness(first)+". "+(first.role===other.role?"Elsewhere you "+other.deed:"As "+witness(other))+". "+variations[id];
      }
      else if(first.axes[id]===0)detail="As "+witness(first)+". There is no clear lean towards either end here.";
      else detail=(evidence===1?"Only one choice speaks to this. ":"")+"As "+witness(first)+". That choice gives particular weight to "+clues[id][lead===1?1:0]+".";
      return {id,left,right,score,evidence,detail};
    });
  }
  function costOfChoice(ranked,all) {
    const priority=k=>ranked.findIndex(v=>v.id===k);
    const candidates=all.flatMap(r=>r.primary.flatMap(a=>r.competing.filter(b=>a!==b).map(b=>({a,b,r}))));
    candidates.sort((x,y)=>priority(x.a)+priority(x.b)-priority(y.a)-priority(y.b));
    const best=candidates[0];
    if(!best)return {label:"The cost of a choice",text:"There is too little evidence here to name a conflict."};
    const {a,b,r}=best;
    return {label:upper(articles[a])+" and "+articles[b],text:"As "+firstNames[r.role]+", you "+r.deed+". "+r.constraint+" "+r.later};
  }

  // These five comparisons use concrete pairs of acts. Stories remain parallel accounts.
  // A change of position alone is never grounds for assigning a double standard.
  function compare(rows){
    const get=(...scenes)=>scenes.map(scene=>rows.find(r=>r.scene===scene)).find(Boolean);
    const pairs=[];
    const same="Consistency",shift="Contextual Shift",conflict="Moral Tension",standard="Potential Double Standard";
    function add(kind,title,summary,text,question) {
      pairs.push({kind,title,summary,text:text+" "+question,question});
    }
    const advice=get("MD02"), door=get("TQ3","JD03");
    if(advice && door){
      const waited=door.action==="stay_indoor", early=door.scene==="JD03";
      const threshold=waited
        ? (early?"The door gave way before help came. You went out too late to be heard.":"The workers broke the bolt and forced the door open. You had to step outside.")
        : "A worker could finally address the man who set his wages. Margaret stood within reach of the same crowd.";
      const start="As Margaret, you "+advice.deed+". As Thornton, you "+door.deed+". "+threshold+" ";
      if(advice.action==="speak" && waited){
        add(standard,"Who must open the door?",
          "You asked Thornton to face the workers, then waited for help when the decision was yours.",
          start+"You wanted Thornton to show the workers he would listen by meeting them face to face. When you stood behind that door, you also had to think about your mother and sister upstairs. The workers needed an answer, but your family needed protection. You could see the danger more clearly when you had to face it yourself.",
          "Would you have been willing to stand beside him on the steps?");
      }else if(advice.action==="speak"){
        add(same,"A hearing on the steps",
          "You followed your own advice and went outside. Margaret took a risk by following you.",
          start+"You wanted Thornton to hear the workers out. When you played Thornton, you went outside to do just that. His mother and sister still feared for his safety. Margaret followed him, so she faced the same risk. Your choice affected people who had no say in it.",
          "How much risk can you accept on someone else’s behalf?");
      }else if(advice.action==="wait"){
        add(waited?same:shift,"The time it takes for help to come",
          waited?"Both times, you chose to wait inside. The workers had to wait outside.":"As a guest, you advised Thornton to wait. As the owner, you went outside.",
          start+(waited
            ?"Both times, you put the family’s safety first. Waiting for help gave you time to think, but it also meant the workers had to wait outside. Thornton could send for the soldiers. A worker at the gate had no way to know if anyone would answer his questions about pay or work."
            :"A guest can see the danger in the yard. The owner also knows who may suffer if the door gives way. Going outside may have meant accepting greater danger for yourself in the hope of keeping it from the people behind you."),
          "Who was in danger while you waited?");
      }else{
        add(waited?conflict:shift,"Two groups at one gate",
          waited?"You spoke for the workers inside the mill, then kept the workers outside at a distance.":"You wanted to protect the new workers and listen to the strikers who feared losing their jobs.",
          start+"The workers from Ireland and the strikers at the gate both need jobs. Thornton decides who works at the mill. The new workers want to know if they are safe, while the strikers want to know if they still have jobs. "+(waited
            ?"A closed door might buy safety for the household while leaving two groups of frightened workers to imagine what the other intends."
            :"Meeting one group face to face still leaves the other to depend on a promise made outside its hearing."),
          "How could Thornton address the concerns of both groups?");
      }
    }
    const appeal=get("MD03"), bread=get("BD01"), union=get("BD02");
    if(appeal && bread && union){
      const home=bread.action==="return", strike=bread.action==="stay", called=appeal.action==="family";
      const household="As Margaret, you "+appeal.deed+". As Boucher, you "+bread.deed+". When you spoke to Higgins, you "+union.deed+". ";
      const response=called?"Boucher asked you who you thought he had come for. He was thinking of his children too. ":
        appeal.action==="watch"?"You could see Boucher’s face in the crowd. You could not tell when his children had last eaten. ":
        "A call to step back sounds simple to someone who has a safe place to go. ";
      const reading=home
        ?"You could buy bread again, but the other strikers avoided you. Every worker who goes back makes it harder for the rest to negotiate for higher pay."
        :strike?"His children had no say in the strike, but they went hungry too. The same empty cupboard gave him two reasons to act. He needed food now and better wages for the winter."
        :"The request for help brings a private need into a neighbour’s house. Higgins can share what little he has. He cannot promise a date for the next wage.";
      add(called && home?same:called && strike?conflict:shift,"Who is a father acting for?",
        called && home?"You asked Boucher to think of his children. As Boucher, you went back to work to feed them.":
        called && strike?"You called a father away from danger, yet as that father you accepted the costs of striking.":
        "A visitor can see a hungry household. Only the father must choose how long it can wait.",
        household+response+reading,
        "How would you choose between feeding your family tomorrow and fighting for better pay next winter?");
    }
    const policy=get("TQ1","JD01"), expense=get("TQ2","JD02"), later=get("JD01R");
    if(policy && bread) {
      const pause=policy.action==="ignore_strike", hire=policy.action==="hire_irish";
      const strike=bread.action==="stay", home=bread.action==="return";
      const terms=expense?" When the cost came due, you "+expense.deed+".":"";
      const reprise=later?" You then "+later.deed+".":"";
      const business=pause
        ?"Every day the mill stays closed, Thornton loses money and the workers go without pay. Thornton knows when his bill is due. The workers have no way to tell how long the strike will last."
        : hire?"Thornton can fill his orders without agreeing to higher wages. The strikers now fear they may lose their jobs, so they have less power to negotiate. The men from Ireland also need work to feed their families."
        :expense?.action==="cut_wage"?"Cutting wages helps the mill cover its costs. The workers lose money they were counting on. Some families may already have spent that money on food or rent."
        :"Charging more for cloth lets Thornton keep paying higher wages for now. If customers buy cheaper cloth elsewhere, the mill may lose the orders that keep the workers employed.";
      const family=home?"A father with an empty cupboard has to ask what a day’s delay will cost his child.":
        strike?"A father who waits for better pay must find someone to help feed his children in the meantime.":
        "A neighbour can offer food or sympathy. He has no power to alter the wage entered in the book.";
      add((pause&&strike)||(hire&&home)?same:pause&&home?shift:conflict,"Two ways of counting a day",
        pause&&strike?"You accepted delay in both accounts. The owner counted days in bills, the father in meals.":
        hire&&home?"Both times, you wanted work to start again. You could choose who got a job only when you played the owner.":
        "As the owner, you could decide who would cover the cost. As a father, you had to decide what your family could live without.",
        "As Thornton, you "+policy.deed+"."+terms+reprise+" As Boucher, you "+bread.deed+". "+business+" "+family,
        "Who should pay the cost of another day on strike, and what would that cost mean for you?");
    }
    const order=get("JD04","TQ4","JD03"), demonstration=get("BD03");
    if(order && demonstration){
      const authority=["threaten_jobs","threaten_troops"].includes(order.action), delay=order.action==="hesitate" || order.action==="stay_indoor";
      const march=demonstration.action==="march", seek=demonstration.action==="talk";
      const limits={
        threaten_jobs:"The power to close a factory door to a man tomorrow reaches into the argument he can afford to make today.",
        threaten_troops:"Thornton can threaten people with the loss of their jobs. The workers need those jobs to feed their families. Speaking together gives them a better chance of being heard.",
        refuse_strict:"A refusal by the owner can settle a question for hundreds of families. A single worker’s refusal to accept his wage carries far less weight.",
        hesitate:order.scene==="JD04"?"The man on the steps may still be looking for words while those at his feet begin to hear contempt in his silence.":
          "Every moment gained by the man waiting for help is another moment lost to someone who needs an answer before the horses come.",
        stay_indoor:"The owner can ask for protection and expect an answer. A worker who asks for a hearing has no such assurance."
      };
      if(limits[order.action]){
        const issue=march?"Walking together may express a demand to be heard. It tells us little about what any one marcher would consent to once he arrived.":
          seek?"A call for a meeting costs the worker some standing among his companions. Only the owner can agree to the meeting they seek.":
          "Keeping back may spare a worker the first rush of danger. It may also put his voice beyond the hearing of the man in charge.";
        add(march && authority?conflict:delay&&!seek&&!march?same:shift,"The right to be heard",
          march&&authority?"As the owner, you tried to stop the protest. As a worker, you joined it.":
          delay&&!seek&&!march?"In both accounts you put some distance between yourself and the first rush of the crowd.":
          "The owner could determine the terms of an answer. The worker had to find a way to ask.",
          "As Thornton, you "+order.deed+". As Boucher, you "+demonstration.deed+". "+limits[order.action]+" "+issue+" The workers can ask Thornton to listen, but he still decides who works at the mill.",
          "At what point does keeping order take away the means of asking for change?");
      }
    }
    const step=get("MD04"),stone=get("BD04");
    if(step && stone){
      const stopped=stone.action==="stop";
      const action={
        shield:"From the steps, you could put your body in the way. In the crowd, your influence lay in what a companion might hear you say.",
        call:"A call from the steps must cross the distance between two classes. A call within the crowd can trade on a fellow worker’s trust.",
        pull:"From the steps, you could reach the man in danger. From the crowd, you were close to the man who could still lower his hand."
      }[step.action];
      const outcome=stopped?"In Boucher’s account the man pauses. In Margaret’s, she is hurt. The two tellings leave the same protective impulse with quite different consequences.":
        "Sharing someone’s anger and throwing the stone are different acts. Your assent still matters to the man who looks to his companions before he acts.";
      add(stopped?same:conflict,"A hand in the crowd",
        stopped?"You tried to protect someone in both stories. Your position changed what you could do.":
        "As Margaret, you tried to protect Thornton. As Boucher, you wanted the stone to hit him.",
        "As Margaret, you "+step.deed+". As Boucher, you "+stone.deed+". "+action+" "+outcome,
        stopped?"Would you judge the two attempts alike if you knew nothing of how either ended?":"When does sharing a grievance become a responsibility to challenge the person beside you?");
    }
    const priority=[standard,conflict,shift,same];
    return pairs.sort((a,b)=>priority.indexOf(a.kind)-priority.indexOf(b.kind));
  }

  function beforeAfter(run,all){
    const first=readable(ballots,run?.first),second=readable(ballots,run?.second);
    if(!first)return {first:null,second:null,text:"The first judgment was not recorded. Your actions alone cannot supply it."};
    if(!second)return {first,second:null,text:"Your first judgment is preserved. A comparison will be possible once you have answered the question again."};
    const wage=all.find(r=>["TQ1","JD01"].includes(r.scene)),food=all.find(r=>r.scene==="BD01");
    const context=wage&&food?"At the mill, you "+wage.deed+". At home with Jack, you "+food.deed+". ":"";
    const readings={
      workers:{
        workers:"You supported the workers both times. You saw what it costs to keep the mill open. How would you support the workers’ demand for better pay if someone at the protest were in danger?",
        owner:"You first supported the workers and now support Thornton. Did the pressure to fill orders and pay wages change your mind? Who should cover the mill’s losses?",
        unsure:"You supported the workers at first. Now you are unsure. The mill has bills to pay and the families need food. What should Thornton do first?"
      },
      owner:{
        workers:"You first supported Thornton and now support the workers. Did seeing Boucher’s family go hungry change your mind? How do you feel about the way the crowd acted at the gates?",
        owner:"You supported Thornton both times. He sets the wages, and some families cannot afford food. What responsibility does he have for those families?",
        unsure:"You supported Thornton at first. Now you are unsure. Who should help families that have run out of food? What could Thornton and the union each do?"
      },
      unsure:{
        workers:"You were unsure at first. Now you support the workers. How much choice does a father have about going back to work when his children are hungry?",
        owner:"You were unsure at first. Now you support Thornton. Did the risk of losing orders change your mind? What choices did he have that his workers lacked?",
        unsure:"You were unsure both times. The mill needs to pay its bills, and families need to eat. Which costs should Thornton cover? How could the rest of Milton help?"
      }
    };
    return {first,second,text:context+readings[run.first][run.second]};
  }
  function portraitOf(axes,ranked,all,feature){
    const by=id=>axes.find(a=>a.id===id)?.score??0;
    if(!all.length)return {name:"An Unwritten Page",summary:"No decisions from these accounts have been recorded.",protection:"",strength:"",blindSpot:"",contradiction:""};
    const ground=by("grounds"),scope=by("scope"),time=by("horizon"),risk=by("risk"),means=by("means");
    const names=[
      ["The Listening Advocate","means",-1,"a hearing for people with unequal power",means<-.5 && scope>0],
      ["The Careful Mediator","means",-1,"a chance to talk before the moment passes",means<-.5],
      ["The Keeper of Promises","grounds",-1,"keeping an undertaking despite its cost",ground<-.35 && time>=0],
      ["The Collective Advocate","scope",1,"what people might secure together",scope>.45 && means<=.35],
      ["The Reluctant Custodian","means",1,"the protection that authority might offer",means>.55 && risk<0],
      ["The Keeper of Order","means",1,"the power to settle a dispute",means>.55],
      ["The Cautious Observer","risk",-1,"time to consider what could be lost",risk<-.35],
      ["The Willing Witness","risk",1,"a willingness to take a risk in public",risk>.55],
      ["The Practical Guardian","horizon",-1,"the claims of the present hour",time<-.45],
      ["The Independent Voice","scope",-1,"the needs of one person amid many",scope<-.2],
      ["The Patient Reformer","horizon",1,"what a decision may mean tomorrow",time>.3],
      ["The Attentive Witness","grounds",1,"the circumstances of a particular moment",ground>.15],
      ["A Divided Counsel","scope",0,"competing obligations",true]
    ];
    const [name,axis,sign,object]=names.find(n=>n[4]);
    const strongest=[...all].sort((a,b)=>sign*((b.axes[axis]??0)-(a.axes[axis]??0)))[0];
    const main=ranked[0];
    const best=[...all].sort((a,b)=>b.values[main.id]-a.values[main.id])[0];
    const possible=all.find(r=>r!==best && r.role!==strongest.role && r.competing.includes(main.id))||
                   all.find(r=>r!==best && r.role!==strongest.role)||all.at(-1);
    const nearest="As "+firstNames[best.role]+", you "+best.deed+". ";
    const example="As "+firstNames[strongest.role]+", you "+strongest.deed+".";
    const strengths={
      MD01:["You put one frightened person within reach of safety.","You looked for a person where others saw a mass.","You gave the man in charge a chance to respond."],
      MD02:["You left room for help to arrive before anyone crossed the yard.","You wanted the workers to speak directly to the person who set their wages.","You remembered the workers whose voices could not reach the room."],
      MD03:["You spoke to a father by name when it was easy to see only a crowd.","You found a listener who could pass the warning along.","You let a man’s conduct speak before judging him."],
      MD04:["You accepted danger on another person’s behalf.","You trusted that someone still had the power to stop.","You looked for a way to get one person out of reach."],
      BD01:["You supported the workers’ demand for better pay.","You secured a meal when every hour counted.","You gave someone else a chance to help."],
      BD02:["You allowed the union to count on you.","You told Higgins why your family could not wait.","You asked the union to live up to its promise of mutual help."],
      BD03:["You joined other workers to show Thornton how many people feared losing their jobs.","You tried to preserve a place for words in the dispute.","You kept enough distance to see a change in the crowd."],
      BD04:["You recognised the force of a fellow worker’s grievance. The difficult part was where to draw the line.","You were prepared to challenge someone on your own side."],
      TQ1:["You left open the possibility of the same workers coming back.","You found a way to meet orders while the dispute continued.","You showed that the terms of work could change."],
      TQ2:["You responded to a cost that could put future wages at risk.","You tried to honour an agreement while covering a loss."],
      TQ3:["You took the safety of the household seriously.","You made yourself available to answer in person."],
      TQ4:["You made the terms unmistakable.","You waited for the soldiers instead of answering the workers.","You warned the workers that the cavalry were on their way and that they could lose their jobs."],
      JD04:["You left little doubt about your answer.","You paused before committing the mill to an answer.","You made clear how much power an employer could wield."]
    };
    const alias={JD01:"TQ1",JD01R:"TQ1",JD02:"TQ2",JD03:"TQ3"};
    const candidate=all.find(r=>r!==best && r!==strongest && r!==possible && r.primary.length)||best;
    const observed=strengths[alias[candidate.scene]||candidate.scene][candidate.index];
    return {
      name,
      summary:example+" "+(sign?"That decision suggests particular attention to "+object+".":"It is difficult to give any single habit the last word here."),
      protection:nearest+best.evidence,
      strength:"As "+firstNames[candidate.role]+", you "+candidate.deed+". "+observed,
      blindSpot:"As "+firstNames[possible.role]+", you "+possible.deed+". "+possible.later,
      contradiction:feature?.summary||"There is too little evidence to compare two positions yet."
    };
  }
  function build(records={}){
    const lives=Object.entries(names).map(([role,name])=>{
      const choices=menus(role,records?.[role]);
      return {role,name,choices,values:valuesFor(choices),text:describeLife(role,choices)};
    });
    const all=lives.flatMap(l=>l.choices);
    const ready=lives.every(l=>finished(l.role,l.choices));
    const ranked=valuesAcross(lives,all), tendencies=axesAcross(lives,all);
    const comparisons=compare(all),judgment=beforeAfter(records?.margaret,all);
    const portrait=portraitOf(tendencies,ranked,all,comparisons[0]);
    const question=all.find(r=>r.values[ranked[0].id]===3 && r.competing.includes(ranked[1].id))?.questionForReader||
      all.find(r=>r.values[ranked[0].id]===3)?.questionForReader||
      all[0]?.questionForReader||"Would you make the same moral judgment if you were the one who had to bear its consequences?";
    return {ready,complete:ready&&!!judgment.first&&!!judgment.second,portrait,values:ranked,
      tension:costOfChoice(ranked,all),axes:tendencies,lives,comparisons,judgment,question};
  }
  window.GATES_ASSESSMENT={build};
})();

