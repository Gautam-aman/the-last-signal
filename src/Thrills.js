// What the player sees of core/Thrills.inl: runs of tricks, three dares, a rank and the news.
const tricks=['Close call','Wheelie','Slide','Jump','Hands free','Flat out','Over a vehicle'];
const units=['km/h','m','m','m','s','km/h',''];
// Each dare and, for newcomers, how to do it.
export const dares=[
 [n=>`Pass ${n} vehicles at speed`,'Slip by close, without touching'],
 [n=>`Hold a wheelie for ${n} m`,'Hold Shift while riding'],
 [n=>`Jump ${n} m`,'Ramps fly red banners'],
 [n=>`Score ${n} in one run`,'Chain tricks, then ride clean'],
 [n=>`Let go in the air ${n}×`,'Shift in mid-air, release to land'],
 [n=>`Find ${n} stray signal${n>1?'s':''}`,'Follow the static'],
 [n=>`Climb ${n} ledges`,'Space at a low wall'],
 [n=>`Ride ${n} m without a knock`,'Any road will do'],
 [n=>`Chat with ${n} locals`,'T beside someone'],
 [()=>'Finish a job','↑ Phone, then Work board'],
 [n=>`Slide ${n} m in all`,'Hold Space while turning'],
 [n=>`Reach ${n} km/h`,'On the motorbike, with an open road'],
 [()=>'Jump over a vehicle','Take a ramp beside the road']
];
export const ranks=['New in town','Familiar face','Road regular','Local favourite','Talk of Neeram','Legend of the coast'];
export const pace=rank=>Math.round((2400+rank*190)*.036);
const steps=[0,3,8,15,24,36],rupees=n=>'₹ '+Math.round(n).toLocaleString('en-IN');
export function thrills(wasm,a){
 const v=new Float32Array(wasm.memory.buffer,wasm.thrills(),132),hud=document.getElementById('hud');
 hud.insertAdjacentHTML('beforeend','<div id="run"><span><span></span><em></em></span><strong></strong><i><u></u></i></div><div id="news" role="status"></div><div id="caption" role="status"><small></small><p></p></div>');
 document.querySelector('#hud header').insertAdjacentHTML('beforeend',
  '<div id="dares"><div class="rank"><span></span><i><u></u></i></div>'+'<div class="dare"><span></span><em></em><strong></strong><small></small><i><u></u></i></div>'.repeat(3)+
  '<div class="signal"><span>Stray signal</span><em></em><b></b><b></b><b></b><b></b><b></b></div></div>');
 const $=(q,from=hud)=>from.querySelector(q),run=$('#run'),news=$('#news'),caption=$('#caption'),card=$('#dares');
 const rows=[...card.querySelectorAll('.dare')].map(el=>({el,name:$('span',el),count:$('em',el),pay:$('strong',el),hint:$('small',el),bar:$('i',el),fill:$('u',el),id:-1,goal:0,done:0}));
 const text=(el,s)=>{if(el.textContent!==s)el.textContent=s},on=(el,yes,name='on')=>el.classList.toggle(name,!!yes);
 const fill=(el,f)=>{const s='scaleX('+Math.max(0,Math.min(1,f)).toFixed(3)+')';if(el.style.transform!==s)el.style.transform=s};
 const ears=[],queue=[];
 let seen=0,trick='',trickUntil=0,end='',lost=false,endUntil=0,newsUntil=0,captionUntil=0;
 const tell=(s,ms=2600)=>queue.push([s,ms]);
 const amount=(kind,n)=>tricks[kind]+(units[kind]?'  '+n.toFixed(kind===4?1:0)+' '+units[kind]:'');
 function event(kind,x,y,now){
   if(kind===1){trick=amount(x,y);trickUntil=now+1500}
   if(kind===2){end=rupees(x)+' banked';lost=false;endUntil=now+1900}
   if(kind===3){end='Run lost';lost=true;endUntil=now+1500}
   if(kind===4){
     const row=rows.find(r=>r.id===x&&!r.done);
     if(row){row.done=now+2600;tell(row.name.textContent+'　 '+rupees(y))}else tell('Dare done　 '+rupees(y));
   }
   if(kind===5)tell(ranks[x]+'　 Top speed '+pace(x)+' km/h　 '+rupees(y),4600);
   if(kind===6&&y===12)tell('The town map now shows where to listen',5200);
   if(kind===7)tell('Every stray signal found　 '+rupees(x),6000);
   ears.forEach(f=>f(kind,x,y));
 }
 function tick(){
   wasm.thrills();
   const now=performance.now(),away=!!(a[25]||a[16]||a[79]);
   if(v[8]<seen)seen=v[8];
   for(seen=Math.max(seen,v[8]-8);seen<v[8];seen++){const o=36+3*(seen%8);event(v[o],v[o+1],v[o+2],now)}
   // The run so far: what she is doing, what it is worth, and how long until it is banked.
   const live=v[0]>1,ended=now<endUntil&&!live,doing=v[3]>=0?amount(v[3],v[4]):now<trickUntil?trick:'';
   on(run,!away&&(live||ended));on(run,ended&&lost,'lost');
   if(live){
     text(run.children[0].firstChild,doing);text(run.children[0].lastChild,v[1]>1?'× '+v[1]:'');
     text(run.children[1],Math.round(v[0]*Math.max(1,v[1])).toLocaleString('en-IN'));
     fill(run.children[2].firstChild,v[2]);
   }else if(ended){text(run.children[0].firstChild,lost?'':'Clean run');text(run.children[0].lastChild,'');text(run.children[1],end);fill(run.children[2].firstChild,0)}
   if(now>newsUntil&&queue.length){const [s,ms]=queue.shift();text(news,s);newsUntil=now+(queue.length?Math.min(ms,1700):ms)}
   on(news,!away&&now<newsUntil);on(caption,!away&&now<captionUntil);
   // Rank and dares. A finished dare stays ticked for a moment before the next one takes its place.
   const rank=v[5];card.hidden=away;
   text(card.firstChild.firstChild,ranks[rank]);
   fill(card.firstChild.lastChild.firstChild,rank<5?(v[6]-steps[rank])/(steps[rank+1]-steps[rank]):1);
   rows.forEach((r,i)=>{
     const o=24+4*i,id=v[o],goal=v[o+1],n=Math.min(v[o+2],goal);
     if(r.done){on(r.el,1,'done');fill(r.fill,1);if(now<r.done)return;r.done=0;on(r.el,0,'done')}
     r.el.hidden=id<0;if(id<0)return;
     if(r.id!==id||r.goal!==goal){r.id=id;r.goal=goal;text(r.name,dares[id][0](goal));text(r.pay,rupees(v[o+3]))}
     text(r.hint,rank?'':dares[id][1]);
     text(r.count,goal>1&&n?Math.floor(n)+' / '+goal:'');
     fill(r.fill,goal>1?n/goal:0);on(r.bar,goal>1&&n);
   });
   const near=v[14]>=0?Math.max(0,Math.ceil(5*(1-v[13]/6500))):0,meter=card.lastChild;
   meter.hidden=!near;
   if(near){text(meter.children[1],v[9]+' / 24');for(let i=0;i<5;i++)on(meter.children[2+i],i<near)}
 }
 return {v,tick,tell,listen:f=>ears.push(f),say(label,line,ms){text(caption.firstChild,label);text(caption.lastChild,line);captionUntil=performance.now()+ms}};
}
