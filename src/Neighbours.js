// name, occupation, call-out, Meera's two questions and the local's answers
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
export function neighbourUI(s,clear){
 const $=id=>document.getElementById(id),hud=$('hud'),panel=$('encounter'),call=$('callout');
 let current=-1,previous=-1,choice=-1,commands=0;
 const history=new Map();
 const synth=window.speechSynthesis;let until=0;
 function voice(words,index){
    until=performance.now()+words.length*62;
    if(!synth||$('soundSwitch').getAttribute('aria-pressed')==='true')return;
    const options=synth.getVoices().filter(v=>v.localService&&/^en/i.test(v.lang));
    if(!options.length)return;
    const say=new SpeechSynthesisUtterance(words);
    say.voice=options.find(v=>v.lang==='en-IN')||options[index%options.length];
    say.rate=.98;say.pitch=.9+(index%4)*.07;
    synth.cancel();synth.speak(say);
 }
 $('soundSwitch').addEventListener('click',()=>synth?.cancel());
 function question(){
    const r=neighbours[current];
    choice=-1;
    $('chatWho').textContent=r[0]+'   /   '+r[1];
    const welcome=history.has(current)?'Still thinking about it, Meera? What else did you want to ask?':r[2];
    $('chatWords').textContent=welcome;
    $('chatReply').hidden=true;
    $('chatChoices').hidden=false;$('again').hidden=true;
    for(let i=0;i<2;i++){
        const b=$('ask'+i);b.lastChild.textContent=r[3+i*2];
        b.classList.toggle('asked',!!(history.get(current)&(1<<i)));
    }
    voice(welcome,current);
 }
 function respond(i){
    if(current<0||choice!==-1)return;
    choice=i;const r=neighbours[current];
    history.set(current,(history.get(current)||0)|(1<<i));
    $('chatReply').textContent='Meera   /   '+r[3+i*2];$('chatReply').hidden=false;
    $('chatWords').textContent=r[4+i*2];$('chatChoices').hidden=true;$('again').hidden=false;
    voice(r[4+i*2],current);
 }
 function leave(){synth?.cancel();commands=32;clear()}
 $('callout').onclick=()=>{commands=16;clear()};
 $('ask0').onclick=()=>respond(0);$('ask1').onclick=()=>respond(1);
 $('again').onclick=question;$('goodbye').onclick=leave;
 function input(e){
    if(current<0)return false;
    if(e.code==='Tab'||(e.target.tagName==='BUTTON'&&['Enter','Space'].includes(e.code)))return true;
    e.preventDefault();e.stopImmediatePropagation();
    if(e.repeat)return true;
    if(['Escape','KeyQ','KeyT'].includes(e.code))leave();
    if(e.code==='Digit1')respond(0);
    if(e.code==='Digit2')respond(1);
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
       $('greet').textContent=s[9]===i?r[2]:'Talk to '+r[0];
       if(s[9]===i&&previous!==i)voice(r[2],i);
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
