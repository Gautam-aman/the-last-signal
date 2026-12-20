import {extras,third,intent,META,TOWN,duties} from './Residents.js';
export const neighbours=[
 ['Thomas','Boat carpenter','Meera! Hear that knocking under the pier?','Is it a loose plank?','I’ve nailed it down twice. It knocks three times when the light turns.','Did Arun hear it?','He used to knock back. Made a proper game of it.'],
 ['Latha','Florist','Meera, take some jasmine for the shop.','What do I owe you?','One song on that old radio. Something my mother would dance to.','Who ordered the rest?','Someone pays for a string every evening. In the morning it’s still here.'],
 ['Ajeesh','Deckhand','Meera! I found another watch in the nets.','What time did it stop?','One minute to midnight. Same as the last one.','Can I see it?','I gave it to the harbour office. Ask for the tin marked “keys”.'],
 ['Rani','Fish seller','Meera, don’t go out on the rocks alone.','Is the tide coming in?','Fast. Look at the steps. You could see four when I got here.','Have you seen my brother?','I keep thinking I do. Then the man turns round. I’m sorry, mole.'],
 ['Saleem','Tea stall owner','Meera! Your tea is getting cold.','Did I order one?','Every night I pour two. Every morning I wash three glasses.','Any news from the boats?','The men are staying in. Something’s answering them on the emergency band.'],
 ['Manoj','Night bus conductor','Meera! Your brother’s stop bell rang again.','Was anyone on the bus?','Just me. Three rings at the lighthouse bend. That was how Arun used to say goodnight.','Do you still drive that route?','Last bus leaves at eleven. I keep his seat by the window free.'],
 ['Biju','Ice merchant','Meera, the boats came back with their lamps on.','In daylight?','Every one of them. Nobody remembers leaving the harbour.','Is Ravi all right?','He’s by the ice shed. Go gently. He hasn’t slept much.'],
 ['Deepa','Coast surveyor','Meera, did the beam skip a turn?','How can you tell?','I time it between the two palms. I had time to finish a cup of tea.','Where’s the keeper?','Try the house beyond the tower. He leaves the porch light on.'],
 ['Anil','Clinic driver','Meera, give this road a miss after dark.','Why, what happened?','I took a call here and woke up in the ambulance at the railway halt.','Have you told the doctor?','She wrote down the time. Then she showed me yesterday’s page. Same time.'],
 ['Mary','Retired nurse','Meera, I know that radio bag.','Have we met?','You brought us music in the ward the night the generator failed.','What do you miss about this place?','The night shift. We knew each other by the sound of our shoes.'],
 ['Vinod','Ticket clerk','Meera! I’ve kept that ticket aside.','Where was it for?','Kochi. Two seats together. Your brother always wanted the window.','When does the train leave?','It’s gone, I’m afraid. I remember the whistle but I never saw it move.'],
 ['Ismail','Ferry mechanic','Meera! The loudspeaker’s playing tricks.','What did you hear?','My own voice, calling the last ferry. I was still halfway across.','Should I bring my tools?','Bring your ears first. I’d like someone else to hear it too.'],
 ['Nisha','Spice trader','Meera, smell that? The first rain’s coming.','How do you know?','The pepper sacks give it away long before the clouds do.','Still open this late?','I’m waiting for a delivery. The receipt says I signed for it an hour ago.'],
 ['Gopal','Coconut grower','Meera, mind the fallen fronds.','Was there a storm?','The trees say yes. Everyone in my house slept through it.','Can you see the sea from here?','Climb the hill on a clear night. The lighthouse shines right through the leaves.']
];
neighbours.forEach((p,i)=>p.push('Tell me about your day.',third[i]));
neighbours.push(...extras);
export function neighbourUI(s,clear){
 const $=id=>document.getElementById(id),hud=$('hud'),panel=$('encounter'),call=$('callout');
 let current=-1,previous=-1,choice=-1,commands=0;
 const history=new Map();
 const synth=window.speechSynthesis;let until=0;
 function voice(words,index){
    until=performance.now()+words.length*62;
    if(!synth||$('soundSwitch').getAttribute('aria-pressed')==='true')return;
    const options=synth.getVoices().filter(v=>v.localService&&/^en/i.test(v.lang));
    if(!options.length||!window.SpeechSynthesisUtterance)return;
    const say=new SpeechSynthesisUtterance(words);
    say.voice=options.find(v=>v.lang==='en-IN')||options[index%options.length];
    say.rate=.98;say.pitch=.9+(index%4)*.07;
    synth.cancel();synth.speak(say);
 }
 $('soundSwitch').addEventListener('click',()=>synth?.cancel());
 const field=$('chatField'), replies=$('chatChoices');
 const mood=i=>s[META+4*i+1];
 const hello=i=>mood(i)<0?'Keep your distance. I saw what happened.':s[TOWN+1]?'Quickly, Meera. This rain is getting through my shirt.':neighbours[i][2];
 function option(key,text,action,asked=false){
   const btn=document.createElement('button'),label=document.createElement('b');
   label.textContent=key;btn.append(label,document.createTextNode(text));
   btn.onclick=action;btn.classList.toggle('asked',asked);replies.append(btn);
 }
 function question(){
   const r=neighbours[current],meta=META+4*current;
   choice=-1;
   const moodText=['Shaken','Wary','Listening','Friendly','Trusting'][2+mood(current)];
   $('chatWho').textContent=r[0]+'   /   '+r[1]+'   ·   '+moodText+'   ·   '+duties[s[meta]];
   const welcome=mood(current)<0?hello(current):history.has(current)?
     (mood(current)>0?'I was hoping you’d come back, Meera.':'Still thinking about it, Meera? What else?'):hello(current);
   $('chatWords').textContent=welcome;
   $('chatReply').hidden=true;$('again').hidden=true;replies.hidden=false;replies.replaceChildren();
   for(let i=0;i<3;i++)option(i+1,r[3+i*2],()=>respond(i),!!(history.get(current)&(1<<i)));
   option(4,'Where are you headed?',()=>respond(4));
   if(r.length>9)option(5,r[9],()=>respond(3),!!(history.get(current)&8));
   $('chatForm').hidden=false;field.value='';voice(welcome,current);
 }
 function respond(i,raw=''){
   if(current<0||choice!==-1)return;
   const r=neighbours[current],task=s[META+current*4];
   choice=i===-1?7:i;
   const asked=history.get(current)||0;
   let line,reply;
   if(i===4){line='Where are you headed?';reply=['I’m home. I was just getting some air.','I’m on shift. I’ll stop at the market before I go home.','The market. I promised to bring something back for dinner.','Home, at last. I’ve been on my feet all day.'][task];if(s[TOWN+1])reply+=' I should’ve brought an umbrella.';}
   else if(i===5){line='I’m sorry. Can I help?';reply=mood(current)<0?'Give me a little time. I appreciate you asking.':'Just keep an ear on that radio for us.';commands|=1024}
   else if(i===6){line='You’re hiding something.';reply='You can believe what you like. Leave my family out of it.';commands|=512}
   else if(i<0){reply='I don’t know about that. Try asking about my work or the missing hour.'}
   else {line=r[3+i*2];reply=r[4+i*2];if(asked&(1<<i))reply='Like I said, Meera. '+reply;}
   history.set(current,asked|(1<<choice));
   $('chatReply').textContent='Meera   /   '+(raw||line);$('chatReply').hidden=false;
   $('chatWords').textContent=reply;field.blur();$('chatForm').hidden=true;replies.replaceChildren();
   $('again').hidden=false;replies.hidden=i===5||i===6;
   if(!replies.hidden){
    option(1,'Thank you. Can I help?',()=>follow(5));option(2,'I don’t believe you.',()=>follow(6));
   }
   voice(reply,current);
 }
 function follow(i){choice=-1;respond(i)}
 function leave(){synth?.cancel();commands|=32;clear()}
 call.onclick=()=>{commands=16;clear()};
 $('again').onclick=question;$('goodbye').onclick=leave;
 $('chatForm').onsubmit=e=>{e.preventDefault();const raw=field.value.trim();if(raw)respond(intent(raw,neighbours[current]),raw)};
 function input(e){
   if(current<0)return false;
   e.stopImmediatePropagation();
   if(e.target===field&&e.code!=='Escape')return true;
   if(e.code==='Tab'||(e.target.tagName==='BUTTON'&&['Enter','Space'].includes(e.code)))return true;
   e.preventDefault();if(e.repeat)return true;
   if(['Escape','KeyQ','KeyT'].includes(e.code))leave();
   const d=Number(e.code.slice(5));
   if(choice===-1&&e.code==='Digit5'&&neighbours[current].length>9)respond(3);
   if(e.code.startsWith('Digit')&&d>=1&&d<=4){
    if(choice===-1)respond(d===4?4:d-1);else if(!replies.hidden&&d<=2)follow(4+d);
   }
   if(e.code==='KeyF'&&choice>=0)question();
   return true;
 }
 function show(a){
    if(s[10]!==current){
       current=s[10];clear();panel.hidden=current<0;hud.classList.toggle('conversing',current>=0);
       if(current>=0){question();$('goodbye').blur()}
    }
    const i=(!a[16]&&!a[25]&&!a[79]&&current<0&&!s[6])?s[8]:-1;
    call.hidden=i<0;
    if(i>=0){
       const r=neighbours[i];
       $('localName').textContent=r[0]+'  ·  '+r[1];
       $('greet').textContent=s[9]===i?hello(i):'Talk to '+r[0];
       if(s[9]===i&&previous!==i)voice(hello(i),i);
       call.classList.toggle('lifted',!!a[29]||!!a[6]);
    }
    if(previous>=0&&i<0&&current<0)synth?.cancel();
    previous=i;
 }
 return {input,show,mouth(){
    const now=performance.now();
    return now<until?.42+.27*Math.sin(now*.031)+.18*Math.cos(now*.066):0;
 },take(){const n=commands;commands=0;return n}};
}
