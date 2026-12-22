import {stops} from './Phone.js';
import {current} from './Jobs.js';
import {COUNT,POLICE,TOWN} from './Residents.js';
const $=id=>document.getElementById(id);
const names=['Meera Radio Works','Fish landing','Lighthouse',"Dr. Nila’s clinic",'Old hospital','Railway halt','Ferry pier','Spice market','Coconut grove'];
const areas=['Market Lane','Fish Landing','Lighthouse Point','Clinic Road','Old Hospital','Railway Halt','Ferry Pier','Spice Market','Coconut Grove'];
const gold='#ffca63',blue='#183637',cream='#fff5d6',aqua='#507b80';
export function townMap(wasm,tap){
 const wallet=new Uint32Array(wasm.memory.buffer,wasm.wallet(),32),heard=new Float32Array(wasm.memory.buffer,wasm.thrills(),132);
 const arr=new Float32Array(wasm.memory.buffer,wasm.atlas(),20000*17).slice();
 let ptr=0;
 const coords=names.map(()=>[arr[ptr++],arr[ptr++]]);
 const rows=arr.slice(ptr,ptr+=8),cols=arr.slice(ptr,ptr+=8);
 const docks=Array.from({length:3},()=>[arr[ptr++],arr[ptr++],arr[ptr++]]);
 const count=arr[ptr++],lots=[];
 for(let i=0;i<count;i++)lots.push(arr.slice(ptr,ptr+=7));
 const paper=document.createElement('canvas');
 paper.width=1500;paper.height=1800;
 let ctx=paper.getContext('2d');
 ctx.scale(.015,.015);ctx.translate(50000,70000);
 ctx.fillStyle=aqua;ctx.fillRect(-50000,-70000,100000,120000);
 // Coastal depth contours, generated once on the chart backing.
 for(let i=0;i<5;i++){
   ctx.strokeStyle='#e3f1dd52';ctx.lineWidth=i%2?42:75;
   ctx.beginPath();
   for(let v=-70000;v<=50000;v+=225)ctx.lineTo(-42300-1380*i+Math.sin(v/3300+i*.9)*318+Math.cos(v/827)*112,v);
   ctx.stroke();
 }
 ctx.fillStyle='#cec39e';ctx.fillRect(-42000,-70000,92000,120000);
 for(const [x,half,len] of docks)ctx.fillRect(-42000-len,-x-half,len+10,2*half);
 ctx.fillStyle='#e7d5ac';ctx.fillRect(-42000,-70000,2760,120000);
 for(const [kind,x,y,w,h] of lots){
   if(kind===2||kind===10){
     ctx.fillStyle=kind===2?'#8e9972':'#849370';ctx.beginPath();ctx.arc(y,-x,kind===2?360:570,0,7);ctx.fill();
   }
 }
 ctx.fillStyle='#9f9679';
 for(const x of rows)ctx.fillRect(-41000,-x-725,91000,1450);
 for(const y of cols)ctx.fillRect(y-732,-70000,1464,120000);
 ctx.fillStyle='#fff6d8';
 for(const x of rows)ctx.fillRect(-40500,-x-399,90500,798);
 for(const y of cols)ctx.fillRect(y-412,-70000,824,120000);
 for(const [x,half,len] of docks)ctx.fillRect(-42000-len,-x-360,len+1500,720);
 ctx.fillRect(-41225,-70000,1450,20000);ctx.fillRect(-40700,-60070,90700,1340);
 ctx.fillStyle='#594d44';ctx.fillRect(22624,-50000,152,100000);
 for(let i=-50000;i<50000;i+=520)ctx.fillRect(22414,i,572,95);
 for(const [kind,x,y,w,h,z] of lots)if(kind!==2&&kind!==10&&kind!==0){
   ctx.fillStyle=z>300?(kind===1?'#988567':'#7c6952'):'#898169';
   ctx.fillRect(y-h,-x-w,h*2,w*2);
 }
 // Fold marks printed over land, underneath the live navigation symbols.
 for(let i=1;i<=3;i++){
   const x=-50000+i*25000;
   const fold=ctx.createLinearGradient(x-1200,0,x+1300,0);
   fold.addColorStop(0,'#43311800');fold.addColorStop(.47,'#4331182b');
   fold.addColorStop(.5,'#fff9e441');fold.addColorStop(1,'#fff9e400');
   ctx.fillStyle=fold;ctx.fillRect(x-1200,-50000,2500,100000);
 }
 const pins=names.map((name,i)=>{
  const el=document.createElement('button');el.innerHTML='<span><i>0'+(i+1)+'</i>'+name+'</span><em></em>';
  el.onclick=()=>tap(32768<<i);$('places').append(el);return el;
 });
 const map=$('map'),board=$('atlas'),mini=$('mini');
 $('radar').onclick=$('exit').onclick=()=>tap(4096);
 $('mark').onclick=()=>tap(32);$('go').onclick=()=>tap(8192);$('clear').onclick=()=>tap(16384);
 const hitMarkers=[];
 board.onclick=e=>{
  const b=board.getBoundingClientRect(),x=70000-(e.clientY-b.top)/b.height*120000,y=(e.clientX-b.left)/b.width*120000-60000;
  let choice=-1,r=4200;hitMarkers.forEach(([u,v],i)=>{const d=Math.hypot(u-x,v-y);if(d<r){choice=i;r=d;}});
  if(choice>=0)tap(32768<<choice);
 };
 let last='';
 function show(a,life,cars){
  const open=!!a[16],sel=a[17],pin=a[18],x=a[12],y=a[13],near=a[21];
  const dist=i=>Math.round(Math.hypot(coords[i][0]-x,coords[i][1]-y)/100);
  if(open){
     const go=$('go'),locked=!!life[TOWN+15];
     if(go.disabled!==locked){
       go.disabled=locked;
       go.innerHTML=locked?(life[3]?'Lose police first':'Finish the trip'):'<b>Enter</b> Travel';
     }
  }
  map.hidden=!open;$('hud').hidden=open;
  $('area').textContent=x>50000?(y<-39600?'Cape Road':x>60400?'Coir Mills':'North Neeram'):dist(near)<62?areas[near]:y<-38600?'Coast Road':Math.abs(y-22700)<1300?'Railway Line':'Neeram';
  $('pin').hidden=pin<0;
  if(pin>=0){
    const ang=Math.atan2(coords[pin][1]-y,coords[pin][0]-x)-a[9];
    $('pin').children[0].style.transform='rotate('+ang+'rad)';
    $('pin').children[1].textContent=names[pin]+'  ·  '+(dist(pin)<6?'Here':dist(pin)+' m');
  }
  const key=[open,sel,pin,x,y,a[9],a[10],a[24],a[26],a[27]].join();
  const frame=key+(open?'':Math.floor(a[14]*10)+'-'+life[3]);
  if(a[79]||frame===last)return;last=frame;
  if(open)pins.forEach((el,i)=>{el.className=(i===sel?'active ':'')+(i===a[38]&&!a[39]?'current':'');el.lastChild.textContent=(i===pin?'◆ ':'')+dist(i)+' m';});
  const canvas=open?board:mini,w=canvas.width,c=canvas.getContext('2d'),scale=w/(open?120000:17500);
  const pos=([u,v])=>[w/2+(v-(open?0:y))*scale,w/2-(u-(open?10000:x))*scale];
  const [bx,by]=pos([70000,-50000]);
  c.fillStyle=aqua;c.fillRect(0,0,w,w);c.drawImage(paper,bx,by,100000*scale,120000*scale);
  c.textAlign='center';c.textBaseline='middle';
  if(open){
    c.strokeStyle='#33372927';c.lineWidth=1;
    for(let i=0;i<w;i+=w/10){c.beginPath();c.moveTo(i,0);c.lineTo(i,w);c.moveTo(0,i);c.lineTo(w,i);c.stroke();}
    c.save();c.translate(40,w*.54);c.rotate(-Math.PI/2);
    c.fillStyle='#f9f1d8cf';c.font='italic 28px Georgia';c.fillText('A r a b i a n   S e a',0,0);c.restore();
    c.fillStyle=blue;c.fillRect(w-225,w-54,195,40);c.fillStyle=cream;c.fillRect(w-215,w-36,130,5);
    c.font='bold 18px monospace';c.fillText('100m',w-57,w-32);
  }
  function disc(u,v,r,color,border){
    c.fillStyle=color;c.strokeStyle=border;c.lineWidth=4;c.beginPath();c.arc(u,v,r,0,7);c.fill();c.stroke();
  }
  coords.forEach((q,i)=>{
    let [u,v]=pos(q);const active=open?sel===i:i===pin;
    if(!open&&dist(i)<7)return;
    if(open&&dist(i)<42){
      c.strokeStyle=blue;c.lineWidth=4;c.beginPath();c.moveTo(u,v);v-=65;c.lineTo(u,v);c.stroke();
    }
    if(open)hitMarkers[i]=[70000-v/scale,u/scale-60000];
    if(open&&i===sel)disc(u,v,45,'#ffbe4f70',cream);
    if(active||pin===i)disc(u,v,open?35:28,gold,blue);
    disc(u,v,open?25:19,active?gold:blue,cream);
    c.font='bold '+(open?30:24)+'px monospace';c.fillStyle=active?blue:cream;c.fillText(i+1,u,v+1);
  });
  if((!a[10]||a[97]>=0) && Math.hypot(a[19]-x,a[20]-y)>(open?2200:840)){
    const [u,v]=pos([a[19],a[20]]);
    c.save();c.translate(u,v);c.rotate(Math.PI/4);c.fillStyle='#982c24';c.strokeStyle=cream;c.lineWidth=4;
    c.fillRect(-11,-11,22,22);c.strokeRect(-11,-11,22,22);c.restore();
  }
  if(!a[39]){
    const [tx,ty]=pos([a[26],a[27]]);c.save();c.translate(tx,ty);c.rotate(Math.PI/4);c.fillStyle=gold;c.strokeStyle=blue;c.lineWidth=4;
    c.fillRect(-14,-14,28,28);c.strokeRect(-14,-14,28,28);c.restore();
  }
  // Ramps, pointing the way they throw you.
  for(const [kind,rx,ry,,,,way] of lots)if(kind===25&&(open||Math.hypot(rx-x,ry-y)<12500)){
    const [rampX,rampY]=pos([rx,ry]);
    c.save();c.translate(rampX,rampY);c.rotate(way*Math.PI/2);c.lineJoin='round';
    c.beginPath();for(const step of [0,13]){c.moveTo(-13,8-step);c.lineTo(0,-5-step);c.lineTo(13,8-step)}
    c.strokeStyle=blue;c.lineWidth=open?9:10;c.stroke();c.strokeStyle='#ff9a3c';c.lineWidth=5;c.stroke();c.restore();
  }
  // Signals already found, and from halfway a rough idea of where to listen for the rest.
  if(open)for(let i=0;i<24;i++){
    const o=60+3*i,known=heard[o+2]<0;if(!known&&heard[9]<12)continue;
    const [ux,uy]=pos([heard[o]+(known?0:2100*Math.sin(i*2.4)),heard[o+1]+(known?0:2100*Math.cos(i*2.4))]);
    if(known){disc(ux,uy,8,'#a5e6da',blue);continue}
    c.beginPath();c.arc(ux,uy,3600*scale,0,7);c.fillStyle='#1f8f8033';c.fill();c.setLineDash([7,7]);c.strokeStyle='#17665dbb';c.lineWidth=3;c.stroke();c.setLineDash([]);
  }
  if(life[3]){
    const [sx,sy]=pos([life[TOWN+9],life[TOWN+10]]);
    c.beginPath();c.arc(sx,sy,life[TOWN+11]*scale,0,2*Math.PI);c.fillStyle='#bd311e30';c.fill();
    c.strokeStyle='#b73826';c.lineWidth=3;c.stroke();
  }
  if(!open)for(let i=0;i<cars[5];i++){
    const o=8+i*12;if(i===cars[0])continue;
    const [u,v]=pos([cars[o],cars[o+1]]);
    c.save();c.translate(u,v);c.rotate(cars[o+2]);
    c.fillStyle=i>=42?'#bf53e5':i>=38?'#af231c':i===34?'#66ffbf':cars[o+11]>=1&&cars[o+11]<=3?'#e6a334':cars[o+9]?'#28454d':'#226d76';c.strokeStyle=cars[o+11]?'#443222':'#fff1cd';c.lineWidth=3;
    c.beginPath();c.roundRect(-11,-18,22,36,5);c.fill();c.stroke();c.fillStyle='#fff1cd';c.fillRect(-7,-10,14,6);
    c.restore();
  }
  if(!open)for(let i=0;i<COUNT+POLICE;i++){
    const off=24+8*i;
    if(!life[off+3]||life[off+4])continue;
    const [rx,ry]=pos([life[off],life[off+1]]);
    if(i>=COUNT)disc(rx,ry,19,'#d53926','#ffefcb');
    else disc(rx,ry,10,'#fdf3d5','#274948');
  }
  stops.forEach(([,x,y],i)=>{
    const [dx,dy]=pos([x,y]);
    if(open&&i<5&&wallet[22]!==i+1&&i!==1)return;
    disc(dx,dy,open?23:16,wallet[22]===i+1?'#fac432':'#107063','#fff8da');
    c.font='bold '+(open?26:22)+'px monospace';c.fillStyle='#fffbe0';c.fillText('GDAOFBPM'[i],dx,dy+1);
  });
  if(open){
    c.fillStyle=blue;c.font='bold 23px system-ui';c.fillText('CAPE ROAD',352,82);c.fillText('COIR MILLS',475,130);
  }
  const errand=current(wallet);
  if(errand){
    const [ex,ey]=pos([errand.x,errand.y]);const factor=open?1:Math.min(1,(w*.435)/Math.max(.01,Math.hypot(ex-w/2,ey-w/2)));
    disc(w/2+(ex-w/2)*factor,w/2+(ey-w/2)*factor,open?25:17,'#c34097','#fff6dd');
  }
  let [u,v]=pos([x,y]);
  
  c.save();c.translate(u,v);c.rotate(a[9]);
  c.beginPath();c.moveTo(0,-31);c.lineTo(21,23);c.lineTo(0,14);c.lineTo(-21,23);c.closePath();
  c.fillStyle='#d44321';c.fill();c.strokeStyle=blue;c.lineWidth=8;c.stroke();c.strokeStyle=cream;c.lineWidth=4;c.stroke();c.restore();
  if(open){
    c.save();c.translate(w-85,92);
    disc(0,0,51,'#fff6d9c9',blue);
    for(let i=0;i<8;i++){
      c.rotate(Math.PI/4);const len=i%2?58:35;
      c.beginPath();c.moveTo(-8,0);c.lineTo(0,-len);c.lineTo(8,0);c.closePath();
      c.fillStyle=i===7?'#aa4124':blue;c.fill();
      c.beginPath();c.moveTo(0,0);c.lineTo(0,-len+4);c.lineTo(6,0);c.fillStyle=cream;c.fill();
    }
    c.font='bold 23px Georgia';c.fillStyle=blue;c.fillText('N',0,-73);c.restore();
  }else{
    disc(w/2,27,24,blue,cream);c.fillStyle=cream;c.font='bold 29px monospace';c.fillText('N',w/2,28);
  }
 }
 return {show,lots};
}
