import {ambience} from './Soundscape.js';
import {Vector3} from 'three';
const $=id=>document.getElementById(id);
export function missionView(wasm,tap){
 const decoder=new TextDecoder(),bytes=new Uint8Array(wasm.memory.buffer);
 const text=i=>{const j=wasm.message(i);return decoder.decode(bytes.subarray(j,bytes.indexOf(0,j)))};
 const speaker=$('speaker'),sub=$('line'),title=$('panelTitle'),actions=$('actionsRow'),hint=$('readback');
 const widget=$('receiver'),target=$('target'),position=new Vector3();
 let last='',serial=0,ctx,node,bed,muted=false;
 function wake(){
    if(!window.AudioContext)return;
    if(!ctx){ctx=new AudioContext();bed=ambience(ctx);bed.mute(muted)}
    if(ctx.state==='suspended')ctx.resume().catch(()=>{});
 }
 window.addEventListener('keydown',wake,true);
 window.addEventListener('pointerdown',wake,true);
 $('soundSwitch').onclick=()=>{
    muted=!muted;bed?.mute(muted);
    if(muted&&node)node.stop();
    $('soundSwitch').setAttribute('aria-pressed',String(muted));
    $('soundSwitch').setAttribute('aria-label',muted?'Turn sound on':'Mute sound');
 };
 function play(){
    if(muted||!ctx)return;
    const n=wasm.soundCount();if(!n){if(node)node.stop();return;}
    const samples=new Int16Array(wasm.memory.buffer,wasm.audioData(),n);
    const audio=ctx.createBuffer(1,n,24000),dest=audio.getChannelData(0);
    for(let i=0;i<n;i++)dest[i]=samples[i]/32768;
    if(node)node.stop();node=ctx.createBufferSource();node.buffer=audio;
    node.connect(ctx.destination);node.start();
 }
 for(let i=0;i<11;i++){
    const tick=document.createElement('em');tick.textContent=88+i*2;tick.style.left=i*10+'%';$('ruler').append(tick);
 }
 const key=(k,value)=>'<span><b>'+k+'</b>'+value+'</span>';
 const choices=$('responses'),book=$('notebook'),talk=$('talkPrompt');
 $('boardKey').onclick=()=>tap(536870912);
 $('journal').onclick=()=>tap(268435456);
 talk.onclick=()=>tap(134217728);
 for(const box of [book,choices,actions])box.onclick=e=>{
    const b=e.target.closest('button');if(b)tap(Number(b.dataset.bit));
 };
 const button=(bit,k,words)=>'<button data-bit="'+bit+'"><b>'+k+'</b>'+words+'</button>';
 function notebook(a){
    let rows='';
    for(let i=0;i<5;i++){
       const off=50+5*i;
       const clues=[i<4?text(41+i):'',text(45+i),text(50+i)].filter(Boolean);
       rows+='<button data-bit="'+(32768<<i)+'"><b>'+(i+1)+'</b><span><strong>'+text(60+i)+'</strong> &nbsp; '+text(80+i)+' · '+text(70+i)+'<br>'+
           (clues.join(' ')||'No clues yet.')+'</span><em>'+(a[48]===i?'Tracking':a[off+3]?'Revisit':a[off+4]?'New lead':'Ask')+'</em></button>';
    }
    book.innerHTML='<small>Meera Radio Works &nbsp; / &nbsp; Field notes</small><h2>People of Neeram</h2>'+
       (text(40)?'<p>Arun &nbsp; / &nbsp; '+text(40)+'</p>':'')+rows+
       '<nav>Choose a name to track · M then Enter to travel nearby'+button(16384,'C','Clear')+button(268435456,'J','Close')+'</nav>';
 }
 function board(a){
    const names=[a[24]<6?'Dead Frequency':a[24]<12?'The Missing Hour':'The Last Signal','Letters Never Sent','The Empty Ward'];
    const rows=names.map((name,i)=>{
       const active=a[75]===i;
       const label=text(18+i);
       const available=i===0||a[88+i];
       const flag=active?'Tracking':available?'Track':label.startsWith('Complete')?'Done':a[24]<6||a[24]===6&&i===2?'Locked':'Closed';
       return '<button '+(available?'':'disabled ')+ 'class="'+(active?'active':'')+'" data-bit="'+(32768<<i)+'"><b>'+(i+1)+'</b><span><strong>'+name+'</strong><br>'+label+'</span><em>'+flag+'</em></button>';
    });
    book.innerHTML='<small>Neeram &nbsp; / &nbsp; '+text(13)+'</small><h2>Mission log</h2>'+rows.join('')+
       '<nav>'+(a[24]<8?'Finish side missions before starting the recorder.':'The lost hour has begun. Side missions are closed.')+button(536870912,'B','Close')+'</nav>';
 }
 function update(a,camera){
    bed?.mix(a);
    let [step,mode,x,y,z,ready,line,dial,goal,lock,pulses,held,error,sequence,stop,done]=a.subarray(24,40);
    const guide=a[48],following=guide>=0,off=50+guide*5;
    if(following){x=a[off];y=a[off+1];z=0;done=0;}
    talk.hidden=!!mode||a[44]<0;
    $('hud').classList.toggle('indoors',!!a[79]);
    if(!talk.hidden){
       talk.style.bottom=ready||a[6]===6?'21%':'12%';
       if(talk.dataset.person!=a[44]){
         talk.dataset.person=a[44];talk.innerHTML='<b>T</b> Talk to '+text(60+a[44]);
       }
    }
    const dx=x-a[12],dy=y-a[13],distance=Math.hypot(dx,dy)/100;
    const code=[step,mode,line,done,a[45],a[46],a[47],guide,...a.subarray(75,82),a[84],a[85]].join();
    if(sequence!==serial){serial=sequence;play();}
    if(last!==code){
        last=code;
        $('hud').classList.toggle('busy',!!mode);
        widget.hidden=!mode;widget.classList.toggle('instrument',[2,3,9,10].includes(mode));
        widget.classList.toggle('finale',mode===4&&step===17);
        $('boardKey').setAttribute('aria-label',step===17?'Revisit switch  ·  B':'Missions  ·  B');
        document.querySelector('header h1').textContent=text(12);
        $('objective').textContent=done?text(18):text(0);
        $('tip').textContent=done?'B to revisit the switch · N to restart':text(1);
        $('missionLabel').textContent=text(13);
        $('recorder').hidden=mode!==9;$('dial').hidden=mode!==2&&mode!==10;$('pattern').hidden=mode!==3;
        hint.hidden=![2,3,9,10].includes(mode);
        title.hidden=mode===1||mode===8;sub.hidden=[2,3,9,10].includes(mode);
        $('panel').hidden=mode===6||mode===7;book.hidden=mode!==6&&mode!==7;choices.hidden=mode!==5||!!a[46];
        widget.classList.toggle('reading',mode===6||mode===7);widget.classList.toggle('talking',mode===5||mode===8);
        choices.classList.toggle('selector',mode===8&&!!a[87]);
        $('journal').hidden=!!mode;
        if(following){
           $('objective').textContent='Find '+text(60+guide);
           $('tip').textContent=text(70+guide)+' · M then '+(a[off+2]+1)+' to select stop';
           $('missionLabel').textContent='FIELD NOTES  /  J TO CHANGE';
        }
        const leave=key('Q','Back');
        if(mode===7)board(a);
        else if(mode===8){
            speaker.textContent=text(14);sub.textContent=text(15);
            const option=text(16);
            choices.hidden=!option&&!a[87];
            if(a[87])choices.innerHTML=Array.from({length:6},(_,i)=>button(32768<<i,i+1,'')).join('');
            else if(option)choices.innerHTML=button(32768,1,option)+button(65536,2,text(17));
            actions.innerHTML=(a[86]?'':button(33554432,'Q','Back'))+(choices.hidden?button(16777216,'F','Continue'):'<span id="sceneHint"></span>');
        }else if(mode===9){
            speaker.textContent=text(13)+'   /   Splice '+(step-7)+' of 3';
            title.textContent=a[85]?'Hold through three knocks':a[84]?'You drifted off. Try again.':'Keep the tape moving';
            actions.innerHTML=leave+key('Space','Hold to wind');
        }else if(mode===6)notebook(a);
        else if(mode===5){
            title.hidden=true;
            speaker.textContent=text(6)+'  /  '+text(10);
            sub.textContent=text(7);
            if(!a[46]){
                choices.innerHTML=button(32768,1,text(8))+button(65536,2,text(9));
                actions.innerHTML=button(33554432,'Q','Leave')+'<span>Choose Meera’s reply</span>';
            }else{
                actions.innerHTML='<span class="clue">'+(a[47]?'Earlier':'Noted')+' &nbsp; / &nbsp; '+text(11)+'</span>'+button(16777216,'F','Continue');
            }
        }else if(mode===1){
            speaker.textContent=text(3);sub.textContent=text(4);
            actions.innerHTML=leave+key('F',line===4?'Bridge contact':line===31?'Tune':line===39?'Keep reel':'Continue');
        }else if(mode===2||mode===10){
            speaker.textContent=mode===10?text(13)+'  /  Recording':step===0?'Meera Radio Works  /  Receiver':'Lighthouse  /  Receiver';
            title.textContent='Find the carrier';
            actions.innerHTML=leave+key('A / D','Turn dial')+key('F','Lock signal');
            $('notch').style.left=(goal-88)*5+'%';
        }else if(mode===3){
            speaker.textContent='Ice shed  /  Return signal';title.textContent='Answer the knock';
            actions.innerHTML=leave+key('1','Short')+key('2','Long')+key('F','Tap or hold');
        }else if(mode===4){
            if(step===17){
               speaker.textContent='The Last Signal   /   '+(a[78]===1?'Ending A':'Ending B');
               title.textContent=text(18);
               sub.textContent=a[78]===1?'The hours return. Arun is gone. At three, the town remembers.':'Arun lives. The lost hours are gone. Tonight, the town will remember.';
               actions.innerHTML=key('N','New game')+key('B','Revisit switch')+key('F','Explore Neeram');
            }else{
               speaker.textContent='Mission 01  /  Complete';title.textContent='Dead Frequency';
               sub.textContent='The reel is in your handwriting. Take it to Dr. Nila or press B in town to help Ravi first.';
               actions.innerHTML=key('F','Continue to The Missing Hour');
            }
        }
    }
    if(mode===8&&$('sceneHint'))$('sceneHint').textContent=error?(a[87]?'Try the bed with the violin case.':'Wrong command. Try again.'):(a[87]?'Choose bed 1–6':'Choose 1 or 2');
    if(mode===9){
        $('track').firstElementChild.style.width=(a[82]*100)+'%';
        for(const spool of $('recorder').querySelectorAll('i'))spool.style.transform='rotate('+(a[82]*800)+'deg)';
        $('winding').innerHTML='<span>'+(a[85]?Math.floor(3*a[82])+' / 3 knocks':Math.round(100*a[82])+'% wound')+'</span><span>'+Math.ceil(a[83])+' s awake</span>';
        hint.textContent=a[85]?'Keep holding Space through all three knocks.':'Hold Space to fill the stripe. Then tune the dial.';
    }
    if(mode===2||mode===10){
        $('frequency').textContent=dial.toFixed(1)+' MHz';
        $('needle').style.left=(dial-88)*5+'%';
        for(const e of $('dialrow').querySelectorAll('u'))e.style.transform='rotate('+((dial-98)*13)+'deg)';
        hint.textContent=lock?'Signal clear. Press F to lock.':error?'Only static. Align the needle with the three marks.':'Move the red needle to the three marks.';
    }
    if(mode===10)hint.textContent=Math.ceil(a[83])+' s awake · '+hint.textContent;
    if(mode===3){
        Array.from($('rhythm').children).forEach((e,i)=>e.classList.toggle('matched',i<pulses));
        $('held').firstElementChild.style.width=Math.min(100,held/.7*100)+'%';
        hint.textContent=a[42]?(held>=.35?'Long • release F':'Short • release or keep holding'):error?'Try again. One short, two long.':'Tap F once, then hold past the line twice.';
    }
    if(mode)return;
    const bearing=Math.atan2(dy,dx)-a[9];
    $('bearing').style.transform='rotate('+bearing+'rad)';$('bearing').hidden=!!done;
    $('range').textContent=done?'FREE ROAM':(following?text(80+guide):a[79]?'Relay room':text(5))+' · '+Math.round(distance)+' m';
    position.set(x,-y,following?211:z+a[88]).project(camera);
    target.hidden=!!done||(following?a[44]===guide:!!ready)||position.z>1||position.z<0||Math.abs(position.x)>.92||Math.abs(position.y)>.82||(position.x>.53&&position.y>.24);
    $('tracker').classList.toggle('onscreen',!target.hidden);
    if(!target.hidden){
       target.style.left=(position.x+1)*50+'%';target.style.top=(1-position.y)*50+'%';
       target.firstElementChild.textContent=Math.round(distance)+' m';
    }
    if(ready){
       $('prompt').innerHTML='<b>F</b> '+text(2);$('prompt').style.display='flex';
    }
 }
 return update;
}
