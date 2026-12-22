import {sprintRank} from './Jobs.js';
import {song,chords,beats} from './Music.js';
import {phone,clock} from './Phone.js';
import {TOWN} from './Residents.js';
import {contracts} from './Contracts.js';
import {titles} from './GrandTour.js';
const $=id=>document.getElementById(id);
export const arms=['Fists','Pistol','Carbine','SMG','Shotgun','Lathi'];
const caches=[[-33400,33320,5],[6500,23100,3],[-15500,-22400,4]];
const prices=[1800,8400,9600,7200,1300,3300,900,620,2600];
export const shops=[['Radio Works · Garage',-480,-40500],['Inlet Motors',2410,-40500],['Harbour Arms',-2100,-40500],['Marigold Tailors',3740,-40500],['Kaveri Meals',-3400,-40500]];
export function sandbox(w,a,scene,hero,reset,fun){
 const book=new Uint32Array(w.memory.buffer,w.wallet(),32);
 document.body.insertAdjacentHTML('beforeend','<aside id="pocket" hidden></aside>');
 $('hud').insertAdjacentHTML('beforeend','<div id="localTip" hidden></div>');
 const pane=$('pocket'),tip=$('localTip');
 let life,traffic,near=-1,actions=[],msg='',until=0;
 const notice=s=>{msg=s;until=s?performance.now()+3800:0};
 let wheel=false,choice=0;
 function close(){wheel=false;pane.classList.remove('wheel');pane.hidden=true;reset()}
 function menu(title,list,desc=''){
   reset();pane.hidden=false;actions=list.map(v=>v[1]);
   pane.innerHTML='<small>NEERAM　 /　 ₹ '+book[0].toLocaleString('en-IN')+'</small><h2>'+title+'</h2><p>'+desc+'</p>'+list.map(([label],i)=>'<button><b>'+(i+1)+'</b>'+label+'</button>').join('')+'<button class="back">Esc　 Close</button>';
   pane.querySelectorAll('button').forEach((b,i)=>b.onclick=actions[i]||close);
 }
 function drawWheel(){
   w.order(6,0);
   wheel=true;choice=life[0];pane.classList.add('wheel');
   menu('Equipment',arms.map((name,i)=>[name+'<small>'+(book[2]&(1<<i)?i&&i<5?'　'+(i===life[0]?life[1]:book[i+2])+' / '+book[6+i]:'':'　Locked')+'</small>',()=>{choice=i;release()}]),'Point or press 1–6 · Release Tab');
   pane.querySelectorAll('button').forEach((b,i)=>{if(i<6){b.style.setProperty('--i',i);b.onpointerenter=()=>select(i)}});
   select(choice);
 }
 function select(i){choice=i;pane.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('picked',j===i))}
 function release(){if(wheel){close();if(!w.order(2,choice))notice('Locked · Visit Harbour Arms')}}
 addEventListener('keyup',e=>{if(e.code==='Tab')release()},true);
 addEventListener('blur',()=>{if(wheel)close()});
 function armsShop(){
   const list=arms.slice(1).map((name,n)=>{
     const i=n+1,own=book[2]&(1<<i),cost=own?i===5?0:100:[450,1700,950,1200,180][n];
     return [name+(own?i===5?' · Owned':' · Reserve':'')+'　₹ '+cost,()=>{
       close();if(book[0]<cost)return notice('Insufficient cash');
       book[0]-=cost;book[2]|=1<<i;if(i!==5)book[6+i]+=[18,48,48,12][n];notice(name+' · Equipment updated')
     }]
   });
   list.push(['Armour · 100　₹ 450',()=>purchase(1)]);
   menu(shops[2][0],list,'Licensed sporting goods · Neeram district');
 }
 function purchase(id){
   close();notice(w.order(5,id)?'Purchase complete':'Insufficient cash')
 }
 function shop(){
   if(near===2)return armsShop();
   if(near===3)return menu(shops[3][0],['Ochre','Indigo','Pine','Rose'].map((name,k)=>[name+'　₹ 200',()=>purchase(k+2)]));
   if(near===4)return menu(shops[4][0],[['Fish curry and rice　₹ 60',()=>purchase(0)]],'Restores 50 health');
   vehicles()
 }
 const work=contracts({book,a,w,menu,close,pane,notice});
 const handset=phone({menu,close,book,work,notice,w,fun});
 const jacket=hero.group.getObjectByName('Jacket');
 let outfit=-1;
 function vehicles(){
   const dealer=near===1;
   const list=prices.flatMap((cost,i)=>{
     const owned=book[1]&(1<<i);
     if(!dealer&&!owned)return [];
     return [[titles[i]+(dealer?owned?'　Owned':'　₹ '+cost:traffic[8+34*12+11]===i&&Math.hypot(traffic[416]-a[12],traffic[417]-a[13])<780?'　Store':'　Retrieve'),()=>{
       close();
       if(dealer){
         if(owned||book[0]<cost)return notice(owned?'Already in garage':'Insufficient cash');
         book[1]|=1<<i;book[0]-=cost;notice('Keys received · Collect at Radio Works');
       }else notice(w.order(1,i)?'Garage updated · '+titles[i]:'Parking space blocked');
     }]]
   });
   menu(shops[near][0],list,dealer?'Collect at the Radio Works garage.':'One vehicle out at a time. Buy at Inlet Motors, 29 m north.');
 }
 let audio,radio=0,beat=0;
 // Radio Neeram comes back on the air once every stray signal is found.
 const station=['Off','Palm Court','Jetty FM','Night Freight','Radio Neeram'];
 const bars=new Map();song.reduce((at,[semi,len])=>(bars.set(at,[semi,len]),at+len),0);
 const whole=()=>(book[24]&0xffffff)===0xffffff;
 function tone(type,f,peak,length,t=audio.currentTime){
   const osc=audio.createOscillator(),gain=audio.createGain();osc.type=type;osc.frequency.value=f;
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(peak,t+.021);gain.gain.exponentialRampToValueAtTime(.0001,t+length);
   osc.connect(gain).connect(audio.destination);osc.start(t);osc.stop(t+length+.02);
 }
 setInterval(()=>{
   if($('soundSwitch').getAttribute('aria-pressed')==='true'||!radio||!a[10]||a[25]||pane.hidden===false)return;
   if(radio===4){
     // Two ticks to a beat, so the lullaby takes its time.
     const at=beat++%(beats*2)/2,note=bars.get(at);
     if(note){tone('sine',293.66*2**(note[0]/12),.05,.5+note[1]*.55);tone('sine',587.33*2**(note[0]/12),.013,.4)}
     if(at%3===0)for(const n of chords[at/3])tone('triangle',146.83*2**(n/12),.011,1.5);
     return;
   }
   const tune=[[0,4,7,11,12,7,4,2],[0,7,10,12,14,10,7,3],[0,0,5,3,7,8,5,3]][radio-1];
   tone(radio===2?'sine':'triangle',(radio===3?82.41:164.81)*2**((tune[beat++%8]+[0,5,3,-2][(beat>>3)%4])/12),.034,.48);
 },228);
 addEventListener('keydown',e=>{
   if(e.ctrlKey||e.metaKey||e.altKey)return;
   const k=e.code;
   function stop(){e.stopImmediatePropagation();e.preventDefault()}
   if(!pane.hidden){stop();if(e.repeat)return;if(k==='Escape')close();else if(wheel){if(+e.key>0&&+e.key<=6)select(+e.key-1)}else actions[+e.key-1]?.();return}
   if(!life||a[16]||a[25]||a[79]||life[10]>=0||life[6]||!$('quality').hidden||!$('saves').hidden||$('photo')?.hidden===false||$('titleScreen')?.offsetWidth||$('help')?.open||e.target.matches('input'))return;
   if(k==='ArrowUp'){stop();if(!e.repeat)handset.open(life);return}
   if(k==='KeyF'&&!e.repeat&&work.interact()){stop();return}
   if(k==='Tab'&&!a[10]&&!a[40]&&!a[41]){stop();if(!e.repeat)drawWheel();return}
   if(k==='KeyN'&&a[10]){stop();if(!e.repeat){audio??=new AudioContext();audio.resume();radio=(radio+1)%(whole()?5:4);beat=0;notice(radio===4?station[4]:'Radio　'+station[radio])}return}
   if(k==='KeyF'&&near>=0&&!a[29]&&!a[10]){stop();if(!e.repeat)shop()}
 },true);
 function tick(l,c){
   life=l;traffic=c;
   caches.forEach(([x,y,id],i)=>{
     if(!a[10]&&!(book[16]&(1<<i))&&Math.hypot(a[12]-x,a[13]-y)<210){
       book[16]|=1<<i;book[2]|=1<<id;notice('Recovered · '+arms[id]);
     }
   });
   near=shops.findIndex(([,x,y])=>Math.hypot(x-a[12],y-a[13])<320);
   if(jacket&&outfit!==book[12]){
      outfit=book[12];jacket.material.color.setHex([0xffffff,0x6686ef,0x58b774,0xfa7373][outfit]??0xffffff);
   }
   const target=handset.target();
   const panel=$('navRoute');panel.hidden=!target||!!a[25]||!!a[16]||!!a[79];
   if(target){
     const [name,x,y]=target,dx=x-a[12],dy=y-a[13];
     panel.firstChild.style.transform='rotate('+(Math.atan2(dy,dx)-a[9])+'rad)';
     panel.lastChild.textContent=name+' · '+Math.round(Math.hypot(dx,dy)/100)+' m';
     if(Math.hypot(dx,dy)<210){book[22]=0;notice('Arrived · '+name)}
   }
   $('balance').textContent='₹ '+book[0].toLocaleString('en-IN');
   $('townClock').textContent=clock(l[TOWN]);
   $('vest').value=book[11];$('protection').textContent=book[11];
   $('stance').textContent=l[TOWN+5]?'In cover':l[TOWN+6]?'Crouched':'↑ Phone';
   let task=work.tick();
   const racing=book[18]===3&&book[19]===1;
   $('hud').classList.toggle('sprint',racing);
   if(racing&&book[21]>=3000)task=sprintRank(a[12],traffic)+' / 3　·　'+task;
   const hint=performance.now()<until?msg:task?task:near>=0&&!a[10]&&!a[29]?'F　'+shops[near][0]:a[97]===33?'Return to the Fish landing mooring to exit':a[97]>=0?'N　Radio · '+station[radio]:'';
   tip.hidden=!hint||a[25]||a[16]||l[10]>=0;if(tip.textContent!==hint)tip.textContent=hint;
 }
 return {tick,open:()=>!pane.hidden}
}
