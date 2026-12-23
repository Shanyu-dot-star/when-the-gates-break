// A reading of the choices offered in Milton, independent of the presentation layer.
// Rows follow the actual menus. An ID names the scene and the action, never a rank.
// Value columns: care, justice, survival, duty, solidarity, dignity.
// Axis columns: principles/context, individual/group, now/later, caution/risk, discussion/authority.
(() => {
  "use strict";
  const values = {
    care:"Care & Compassion", justice:"Justice & Fairness", survival:"Security & Survival",
    duty:"Duty & Responsibility", solidarity:"Solidarity & Collective Welfare", dignity:"Autonomy & Human Dignity"
  };
  const axes = {
    grounds:["Principle-oriented","Context-sensitive"],
    scope:["Individual-oriented","Collective-oriented"],
    horizon:["Immediate needs","Long-term consequences"],
    risk:["Risk avoidance","Risk acceptance"],
    means:["Dialogue-oriented","Authority-oriented"]
  };
  const options = {};
  function row(scene, action, label, v, a, competing, strategy, deed, result, later, constraint, evidence, question) {
    const record = {
      id:scene+"."+action, action, label, scene,
      values:Object.fromEntries(Object.keys(values).map((id,i)=>[id,v[i]])),
      axes:Object.fromEntries(Object.keys(axes).map((id,i)=>[id,a[i]])),
      competing, strategy, deed, result, later, constraint, evidence, question
    };
    for (const [key,w] of [["primary",3],["secondary",2],["supporting",1]]) {
      record[key]=Object.keys(values).filter(id=>record.values[id]===w);
    }
    (options[scene]??=[]).push(record);
  }

  // Margaret. Only her deliberate responses count, including the first movement at the steps.
  row("MD01","shelter_fanny","Move Fanny away from the broken window",
    [3,0,3,1,0,0],[1,-2,-2,-2,null],["solidarity"],"protecting Fanny",
    "moved Fanny away from the broken window",
    "Fanny held on to your hand as you led her away.",
    "You may find it harder to see who needs help outside.",
    "You can move Fanny to safety. The people at the gate have little room to move.",
    "Fanny held your hand so tightly that her nails hurt.",
    "Who else might need your help while you look after Fanny?");
  row("MD01","recognise","Look for familiar faces in the crowd",
    [2,0,1,0,0,3],[2,-1,null,1,null],["survival"],"looking for someone you know",
    "looked for familiar faces in the crowd",
    "You recognised a man near the front, but you could not hear him.",
    "You might start to wonder whether everyone in the crowd wants the same thing.",
    "You can see the man from the window, but you cannot hear his words.",
    "You could not tell whether he wanted people to move forward or stop.",
    "What can you tell about his intentions from the window?");
  row("MD01","warn","Warn Thornton that people are getting crushed",
    [1,0,3,2,1,0],[1,1,-2,-1,-1],["dignity"],"warning Thornton about the danger",
    "warned Thornton that people were getting crushed",
    "Thornton had already recognised a voice in the crowd.",
    "Thornton may act sooner if he understands the danger.",
    "You are a guest in Thornton’s house. He decides how to respond.",
    "You saw the danger before you could hear what the workers were saying.",
    "What would you ask the workers if you could hear them clearly?");
  row("MD02","wait","Ask him to wait for the soldiers",
    [2,0,3,1,0,0],[1,-1,-2,-2,2],["dignity"],"waiting for help",
    "asked Thornton to wait for the soldiers",
    "Thornton asked what would happen if the door broke before the soldiers arrived.",
    "The workers may fear that he will never hear them out.",
    "The soldiers are on their way. You cannot tell when they will arrive.",
    "You worried about the danger Thornton would face outside.",
    "Who is still in danger while you wait for help?");
  row("MD02","speak","Ask him to speak to his workers",
    [2,2,0,1,0,3],[-2,1,0,2,-2],["survival"],"encouraging both sides to talk",
    "asked Thornton to speak to his workers",
    "He agreed and asked you to lock the door behind him.",
    "Talking face to face might help both sides understand each other.",
    "You can suggest a meeting. Thornton must take the risk of going outside.",
    "You wanted the workers to speak directly to the man who sets their pay.",
    "Would you give the same advice if you had to go outside first?");
  row("MD02","protect_recruits","Ask him to protect the Irish workers",
    [2,2,3,2,0,1],[-1,1,-2,-1,-1],["solidarity"],"speaking up for the Irish workers",
    "asked Thornton to protect the Irish workers",
    "Thornton promised to protect the people he had hired.",
    "The Irish workers may feel safer while the strikers worry about losing their jobs.",
    "The Irish workers are inside the mill. They cannot speak for themselves at the door.",
    "You reminded Thornton that the new workers also needed his help.",
    "How could Thornton protect the new workers and listen to the strikers?");
  row("MD03","family","Ask Boucher to think of his family",
    [3,0,1,2,0,1],[2,-2,-2,1,-2],["solidarity"],"reminding Boucher of his family",
    "asked Boucher to think of his family",
    "He asked who you thought he had come for.",
    "His reply may change how you see other parents who join a protest.",
    "You know his children are hungry. You do not know how he plans to feed them.",
    "You wanted him to go home for his children. He came to the mill for them.",
    "How would you respond to that warning if your children were hungry?");
  row("MD03","step_back","Ask the crowd to step back",
    [2,0,3,0,2,0],[1,2,-2,1,-1],["dignity"],"asking the crowd to move back",
    "asked the crowd to step back",
    "One man repeated your warning. People behind him kept pushing.",
    "Others may pass your warning on to people who cannot hear you.",
    "The people at the back cannot see how little room there is at the front.",
    "One man heard you and tried to help.",
    "How could you make room for people at the front without silencing them?");
  row("MD03","watch","Watch Boucher before you speak",
    [1,2,0,0,0,3],[2,-1,0,0,null],["survival"],"watching before speaking",
    "watched Boucher before speaking",
    "You missed another man bending down.",
    "Watching Boucher may help you judge him fairly, but you may miss danger elsewhere.",
    "You can see only part of the crowd.",
    "You wanted to know whether Boucher was pushing someone or trying to stay on his feet.",
    "How long can you watch before you need to act?");
  row("MD04","shield","Step in front of Thornton",
    [3,0,2,1,0,0],[-1,-2,-2,2,null],["dignity"],"shielding Thornton",
    "stepped between Thornton and the crowd",
    "You spread your arms to protect him.",
    "Some workers may think you support Thornton’s decision about their jobs.",
    "You have only a moment to act.",
    "You put yourself in the path of the stone.",
    "How can you protect Thornton and still show that you understand the workers?");
  row("MD04","call","Shout for the man to stop",
    [3,0,2,0,1,2],[1,1,-2,1,-2],["duty"],"asking the man to stop",
    "shouted for the man to stop",
    "One man lowered his arm, but the man with the stone kept his arm raised.",
    "Your words may reach some people and miss the person you most need to reach.",
    "You may have time to shout only once.",
    "You gave the man a chance to change his mind.",
    "What can you do if he ignores you?");
  row("MD04","pull","Try to pull Thornton back inside",
    [2,0,3,0,0,0],[2,-2,-2,-1,null],["dignity"],"getting Thornton out of danger",
    "tried to pull Thornton back inside",
    "Thornton tried to send you back to safety.",
    "Taking him inside could protect him but leave the workers without an answer.",
    "Thornton can refuse your help.",
    "You both tried to protect each other.",
    "What would you do if he refused to move?");

  // Boucher. Returning for a wage, taking part in a march and assenting to an attack are distinct acts.
  row("BD01","stay","Stay on strike for better pay",
    [0,3,0,1,3,1],[-2,2,2,2,null],["survival","care"],"striking for better pay",
    "stayed on strike for better pay",
    "Higgins and the Hales brought you some bread.",
    "The strike may improve wages if enough families can afford to wait.",
    "Jack is too weak to cry out. You have almost nothing left to sell.",
    "You needed help from other people to feed your children.",
    "Who should help feed the children while their parents are on strike?");
  row("BD01","return","Go back to work to feed your family",
    [2,0,3,3,0,1],[2,-2,-2,-1,null],["solidarity","justice"],"earning money for food",
    "went back to work to feed your family",
    "You could buy bread again. The other workers began to avoid you.",
    "If more workers return, the union may find it harder to win higher pay.",
    "Your wife is ill. A pay rise next month cannot feed Jack tonight.",
    "Going back to work gave your family money for bread.",
    "How long could you wait for better pay if your children were hungry?");
  row("BD01","higgins","Ask Nicholas Higgins for help",
    [2,0,2,3,2,1],[2,-1,-1,0,-2],["dignity"],"asking a neighbour for help",
    "asked Higgins for help",
    "Higgins learnt how little food you had left.",
    "Speaking up may encourage the union to help other families too.",
    "Higgins and the other strikers have also lost their wages.",
    "You trusted another worker enough to ask for help.",
    "What could you ask a neighbour for if his family was hungry too?");
  row("BD02","stand","Stay on strike with the other workers",
    [0,2,0,1,3,1],[-2,2,2,2,-1],["survival","duty"],"supporting the strike",
    "agreed to support the strike",
    "You agreed to stand with the other workers.",
    "The workers may win higher pay if enough of them stay on strike.",
    "Nobody can tell you when the strike will end.",
    "You made a promise to the other workers while your family waited for food.",
    "What would help you keep your promise and feed your family?");
  row("BD02","family","Tell Higgins your family needs food now",
    [2,0,3,3,0,2],[2,-2,-2,1,-1],["solidarity"],"putting your family first",
    "told Higgins your family needed food now",
    "Higgins stopped arguing with you.",
    "Some neighbours may feel you have let them down.",
    "Your family needs you. The other workers also rely on you.",
    "You explained why your children could not wait for the strike to end.",
    "How else could you support the workers if you had to go back to work?");
  row("BD02","question","Ask how the union will help hungry families",
    [1,3,1,2,2,2],[-1,1,1,1,-2],["survival"],"asking how the union will help",
    "asked how the union would help hungry families",
    "Higgins could not answer you.",
    "Other families might ask the union for help too.",
    "You can ask for help, but the union may have little money to share.",
    "You spoke up for families who could no longer afford to wait.",
    "What should the union do for families who cannot afford to stay on strike?");
  row("BD03","march","Join the march",
    [0,2,0,0,3,2],[-1,2,1,2,null],["survival"],"joining the protest",
    "joined the workers’ march",
    "You walked with the other workers towards the mill.",
    "Thornton may hear the loudest voices and assume they speak for everyone.",
    "The mill can hire other workers. You have little power on your own.",
    "You joined other workers who feared losing their jobs.",
    "How can you make your own views clear when you march with a crowd?");
  row("BD03","talk","Ask the men to talk to Thornton peacefully",
    [2,1,2,0,1,3],[-1,2,0,-1,-2],["solidarity"],"asking for peaceful talks",
    "asked the workers to talk to Thornton peacefully",
    "The crowd pushed you into the yard despite your protests.",
    "Some workers may doubt that Thornton will listen.",
    "You can ask both sides to talk, but you cannot make them listen.",
    "You tried to prevent a fight before the march reached the steps.",
    "Would you still ask for talks if you thought Thornton would refuse?");
  row("BD03","watch","Stay at the back and watch",
    [0,0,3,0,0,2],[2,-1,-1,-2,null],["solidarity"],"watching from the back",
    "stayed at the back of the march",
    "You saw the crowd grow angrier.",
    "You can see more from the back, but you may struggle to reach the people at the front.",
    "The people on the steps may not hear you.",
    "You kept your distance as other people moved forward.",
    "How could you speak up from the back of the crowd?");
  row("BD04","side","Stay silent and hope he hits Thornton",
    [0,1,0,0,2,0],[1,1,-2,2,null],["care","survival"],"siding with another worker",
    "sided with the man holding the stone",
    "The man threw the stone. It hit Margaret.",
    "Margaret’s injury may change how people in Milton see the strike.",
    "You cannot speak for every worker. You can choose whom to support.",
    "You wanted Thornton to suffer. Another man threw the stone.",
    "How much responsibility do you share for what he did?");
  row("BD04","stop","Shout for him to stop",
    [3,0,2,1,0,2],[-1,-1,-2,1,-2],["solidarity"],"speaking up to protect Margaret",
    "shouted for the man to stop",
    "The man paused. In Boucher’s story, the crowd left without hurting anyone.",
    "The workers can still demand better pay without hurting anyone.",
    "You can shout, but the man may ignore you.",
    "You reminded the workers that Margaret had brought food to their families.",
    "Would you have spoken up for someone you did not know?");

  // Thornton. The letter, arrival of cavalry, broken glass and injury are not choices.
  row("TQ1","ignore_strike","Wait for the strike to end",
    [0,0,2,3,0,1],[-2,0,1,1,2],["care","justice"],"waiting for the strike to end",
    "kept the mill closed and waited for the strike to end",
    "The mill stayed closed for several more days.",
    "The workers may resent the lost wages even after they return.",
    "You still have bills to pay. The workers have families to feed.",
    "You left wages unchanged and hired no replacements.",
    "If hunger forces workers back to the mill, have they really agreed to their pay?");
  row("TQ1","hire_irish","Hire workers from Ireland",
    [0,0,3,2,0,0],[2,0,-1,0,2],["justice","solidarity"],"replacing the strikers",
    "hired workers from Ireland",
    "The strikers saw the new workers enter the mill.",
    "The strikers may find it harder to negotiate for better pay.",
    "You have orders to fill. Both groups of workers need jobs.",
    "You chose who could work at the mill. The strikers had no say.",
    "What do you owe the people you hired and the people they replaced?");
  row("TQ1","raise_wage","Raise wages",
    [1,3,1,2,2,0],[1,2,-1,2,-1],["survival"],"agreeing to higher pay",
    "raised wages",
    "The workers returned. The mill made less profit.",
    "Workers may lose trust in you if you cannot keep paying the higher wages.",
    "The workers need money now. You do not yet know how much the mill will earn.",
    "You agreed to higher wages before deciding how to cover the cost.",
    "How can you make sure you can afford the wages you promise?");
  row("TQ2","cut_wage","Cut wages back to the old rate",
    [0,0,3,2,0,0],[2,0,-2,-1,2],["justice","duty"],"cutting wages to reduce costs",
    "cut wages back to the old rate",
    "The workers lost the extra pay and went on strike again.",
    "The workers may doubt your next promise.",
    "You can cut wages. Families may already have spent the extra money.",
    "You decided to cut wages without asking the workers.",
    "Who should decide when the mill can no longer afford a pay rise?");
  row("TQ2","raise_price","Raise the price of cloth",
    [0,2,1,3,1,0],[-1,1,1,2,1],["survival"],"raising prices to cover higher wages",
    "raised the price of cloth",
    "Prices rose. The workers still struggled to feed their families and went on strike again.",
    "If customers buy elsewhere, the mill may lose orders and workers may lose their jobs.",
    "You set the price, but customers decide whether to pay it.",
    "You chose to charge customers more so the workers could keep their pay rise.",
    "What happens to the workers if customers refuse to pay more?");
  row("TQ3","stay_indoor","Stay inside and wait for the cavalry",
    [1,0,3,2,0,0],[1,-1,-2,-2,2],["dignity"],"keeping the family safe inside",
    "stayed inside to wait for the cavalry",
    "The workers forced the door open before the cavalry arrived.",
    "The workers may think you will listen only if they force their way in.",
    "Your family is upstairs. You do not know when help will arrive.",
    "You kept the door locked while the workers waited outside.",
    "How long would you keep the workers waiting to protect your family?");
  row("TQ3","go_out_with_margaret","Go outside and face the workers",
    [1,2,0,2,0,3],[-1,1,-1,2,-2],["survival"],"meeting the workers in person",
    "went outside to face the workers",
    "You stood on the steps with Margaret close behind you.",
    "Speaking directly may make it easier to resume talks later.",
    "You put yourself at risk. Anyone who follows you faces the same danger.",
    "A worker could tell you directly what the crowd wanted.",
    "How should Margaret’s safety affect your decision to go outside?");
  row("TQ4","refuse_strict","Reject the workers’ demand",
    [0,0,1,3,0,2],[-2,-1,1,2,2],["justice","dignity"],"refusing to change the terms",
    "rejected the workers’ demand",
    "You refused to change your decision.",
    "The workers may see little reason to keep talking.",
    "You run the mill. The workers depend on the decisions you make.",
    "You told the workers that you alone would decide how to run the mill.",
    "How much say should workers have in the decisions that affect their jobs?");
  row("TQ4","hesitate","Stay silent until the cavalry arrive",
    [0,0,3,1,0,0],[2,0,-2,-1,1],["dignity"],"waiting for the soldiers",
    "stayed silent as you waited for the cavalry",
    "The workers grew angrier as they waited.",
    "The workers may take your silence as a sign that you will never listen.",
    "You expect help. The workers do not know if they will get an answer.",
    "You waited for the soldiers instead of answering the workers.",
    "What could you tell the workers before the soldiers arrive?");
  row("TQ4","threaten_troops","Tell the strikers they’ll never work here again",
    [0,0,3,1,0,0],[1,1,-2,1,2],["dignity","care"],"threatening the workers’ jobs",
    "threatened never to hire the workers again",
    "The crowd stepped back and Margaret challenged you.",
    "The workers may leave the yard and still feel angry about their pay.",
    "You can refuse to hire people who rely on the mill for their income.",
    "You warned the workers that the cavalry were coming and that you would never hire them again.",
    "How freely can workers speak if they risk losing their jobs?");

  // Earlier deluxe saves. Shared choices retain the same coding across editions.
  function earlier(scene, source, n, label, overrides={}) {
    const original=options[source][n];
    (options[scene]??=[]).push({...original,scene,id:scene+"."+original.action,label,...overrides});
  }
  earlier("JD01","TQ1",0,"Let the strike go on",{result:"The mill stays idle. Families have less to eat as the days pass."});
  earlier("JD01","TQ1",1,"Bring in workers from Ireland",{result:"The recruits arrive from the docks and the protests grow louder."});
  earlier("JD01","TQ1",2,"Raise the workers’ pay",{result:"The men go back to work. After wages, little profit remains."});
  earlier("JD02","TQ2",0,"Cut wages back to the old rate",{result:"The men ask for the raise again."});
  earlier("JD02","TQ2",1,"Charge more for the cloth",{result:"The wage rises, yet families still struggle to pay the new prices."});
  earlier("JD01R","JD01",0,"Let the strike go on",{
    deed:"chose to wait when the dispute reopened",
    evidence:"On the second visit to the wage dispute, a fresh raise is no longer on offer."
  });
  earlier("JD01R","JD01",1,"Bring in workers from Ireland",{
    deed:"recruited in Ireland when the dispute reopened",
    evidence:"Once the men renew their demand, you turn to workers from elsewhere."
  });
  earlier("JD03","TQ3",0,"Stay inside and wait for the cavalry",{
    deed:"stayed inside to wait for the cavalry", result:"The door gives way before help comes. You go outside too late to be heard."
  });
  earlier("JD03","TQ3",1,"Take Margaret’s advice and go out",{
    result:"The people closest to the steps draw back enough for a worker to speak."
  });
  earlier("JD04","TQ4",0,"Refuse their demand",{
    deed:"refused the workers’ demand", result:"The crowd shouts you down.",
    evidence:"You defend the terms on which you will employ people at the mill."
  });
  row("JD04","hesitate","Hesitate, unsure what to say",
    [0,0,2,1,0,1],[2,-1,0,-1,null],["dignity"],"pausing before making a commitment",
    "hesitated over an answer",
    "Men at the front take your silence for a deliberate delay.",
    "An unanswered question may cost the workers more confidence than an unwelcome reply.",
    "Hundreds wait for an answer that you are uncertain you can give.",
    "You pause. People in the crowd disagree about why you are silent.",
    "Who gets to decide what your silence means while others wait for an answer?");
  row("JD04","threaten_jobs","Threaten never to hire them again",
    [0,0,2,1,0,2],[1,-1,-2,2,2],["justice","survival"],"using the power to withhold work",
    "threatened to deny the men work",
    "The workers in front step back and Margaret challenges you.",
    "The workers may still fear for their jobs long after they leave the yard.",
    "You can deny employment to a man who cannot deny you ownership.",
    "You bring tomorrow’s hiring into the argument over today’s danger.",
    "How freely can someone protest if speaking up might cost him his next job?");

  window.GATES_ASSESSMENT_MAP = {values,axes,options};
})();

