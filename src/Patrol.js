import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {character} from './Meera.js';
import {neighbourUI} from './Neighbours.js';
const $=id=>document.getElementById(id);
const metal=new T.MeshStandardMaterial({color:0x43484b,roughness:.27,metalness:.84});
const rubber=new T.MeshStandardMaterial({color:0x191b21,roughness:.7});
const khaki=new T.MeshStandardMaterial({color:0x9e865b,roughness:.87});
const brass=new T.MeshStandardMaterial({color:0xfac86a,metalness:.51,roughness:.32});
const glow=new T.MeshBasicMaterial({color:new T.Color(6,2.7,.75)});
function box(g,m,x,y,z,w,d,h){
 const mesh=new T.Mesh(new RoundedBoxGeometry(w,d,h,1,Math.min(w,d,h)*.16),m);
 mesh.position.set(x,y,z);g.add(mesh);return mesh;
}
function armament(parent,long){
 const g=new T.Group();parent.add(g);
 box(g,metal,7,0,5,19,3.6,4.4);
 box(g,rubber,1,0,-1,5.3,3.5,12).rotation.y=.23;
 box(g,rubber,6,0,0,7,1,1);
 box(g,metal,9,0,1,1,1,3);
 box(g,rubber,13,0,7.5,1,1,1);
 if(long){
   box(g,rubber,-8,0,4,17,4.3,6);box(g,rubber,-16,0,4,2,5,11);
   box(g,metal,12,0,-2,5,3,14).rotation.y=-.18;
   box(g,rubber,24,0,4,20,4.8,5);box(g,metal,6,0,9,10,3,3);
   for(let i=0;i<5;i++)box(g,metal,22+i*2,0,4,.9,5,5.5);
 }
 const tip=long?47:18;
 const barrel=new T.Mesh(new T.CylinderGeometry(1.1,1.1,tip-11,12),metal);
 barrel.rotation.z=Math.PI/2;barrel.position.set((tip+11)/2,0,5);g.add(barrel);
 const burst=new T.Mesh(new T.OctahedronGeometry(1),glow);
 burst.position.set(tip+5,0,5);burst.scale.set(9,3,4);g.add(burst);
 return (on,yaw,pitch,flash)=>{
   g.visible=on;if(!on)return;
   g.rotation.set(0,-pitch,yaw,'ZYX');g.position.set(long?33:44,11,0).applyQuaternion(g.quaternion);g.position.z+=135;
   burst.visible=flash>0;
 };
}
function uniform(g){
 const cap=new T.Mesh(new T.CylinderGeometry(10.9,10.4,6.5,20).rotateX(Math.PI/2),khaki);
 cap.position.set(0,0,164);g.add(cap);
 box(g,rubber,10,0,161,10,17,1.4);box(g,brass,11,0,164,1,3,3);
 box(g,rubber,1,0,95,24,31,5);box(g,brass,13,0,95,1,6,4);
 for(let side of [-1,1])box(g,rubber,2,side*13,138,9,7,2);
 box(g,brass,13,-7,124,1.4,5,5);
 return armament(g,false);
}
export function streetLife(wasm,scene,hero,surface,camera,a,clear){
 const s=new Float32Array(wasm.memory.buffer,wasm.walkers(),176);
 const chat=neighbourUI(s,clear),hud=$('hud'),locals=[],weapons=[armament(hero.group,false),armament(hero.group,true)];
 const armed=()=>s[0]&&!a[16]&&!a[25]&&!hud.inert&&!hero.active();
 const stars=$('badges');
 stars.innerHTML=('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 2 3.12 6.53 7.2 1.02-5.2 5.1 1.23 7.15L12 18.43 5.65 21.8l1.23-7.15-5.2-5.1 7.2-1.02z"/></svg>').repeat(5);
 let cmd=0,hold=false,fireKey=false,px=.5,py=.5,previousShot=0,previousPatrol=0,level=0;
 let swings=0,hits=0,impacts=0;
 const center=()=>{px=py=.5};
 const stop=()=>{hold=fireKey=false;cmd=0;center()};
 const aim=e=>{px=e.clientX/innerWidth;py=e.clientY/innerHeight};
 addEventListener('blur',stop);
 addEventListener('keyup',e=>{if(e.code==='Enter')fireKey=false},true);
 addEventListener('keydown',e=>{
   if(e.metaKey||e.altKey||e.ctrlKey)return;
   if(chat.input(e))return;
   if(hud.inert||a[16]||a[25]||a[79]||hero.active())return;
   if(s[6]){e.stopImmediatePropagation();e.preventDefault();return}
   if(e.code==='KeyT'&&s[8]>=0&&a[44]<0){
      e.preventDefault();e.stopImmediatePropagation();
      if(!e.repeat){clear();cmd|=16}
      return;
   }
   if(a[97]>=0&&e.code.startsWith('Shift')&&!e.repeat)sound('horn');
   if(a[10]||a[40]||a[41])return;
   if(e.code==='KeyU'&&!s[0]){
     e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)cmd|=64;return;
   }
   if(e.code==='KeyX'||e.code==='KeyZ'||(s[0]&&['Enter','KeyL','Escape'].includes(e.code))){
      e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;
      if(e.code==='Enter'){center();fireKey=true;cmd|=4}
      else if(e.code==='KeyL')cmd|=8;
      else{stop();cmd|=e.code==='KeyZ'?2:1}
   }
   if(e.code.startsWith('Arrow'))center();
 },true);
 surface.addEventListener('contextmenu',e=>{if(armed())e.preventDefault()});
 surface.addEventListener('pointerdown',e=>{
   if(!armed())return;
   if(e.button===0){
     e.stopImmediatePropagation();e.preventDefault();
     surface.setPointerCapture(e.pointerId);aim(e);hold=true;cmd|=4;
   }else center();
 },true);
 surface.addEventListener('pointermove',e=>{
    if(armed()&&!(e.buttons&6)&&!fireKey)aim(e);
 },true);
 for(const event of ['pointerup','pointercancel','lostpointercapture'])surface.addEventListener(event,()=>hold=false);
 function args(){
   const f=Math.tan(camera.fov*Math.PI/360);
   const input=cmd|chat.take()|(hold||fireKey?4:0);
   cmd=0;return [input,(px*2-1)*camera.aspect*f,(py*2-1)*f];
 }
 const from=new T.Vector3(),to=new T.Vector3();
 const streaks=Array.from({length:6},()=>{
   const line=new T.Line(new T.BufferGeometry().setFromPoints([from,to]),new T.LineBasicMaterial({color:0xffcf80,transparent:true,opacity:.6,depthWrite:false}));
   line.frustumCulled=false;line.visible=false;scene.add(line);return line;
 });
 function trace(i,origin,end,opacity){
   const line=streaks[i],p=line.geometry.attributes.position;
   line.visible=true;line.material.opacity=opacity;
   p.setXYZ(0,origin.x,origin.y,origin.z);p.setXYZ(1,end.x,end.y,end.z);p.needsUpdate=true;
 }
 function people(quality){
   for(const l of streaks)l.visible=false;
   hero.group.visible=hero.group.visible&&s[10]<0;
   for(let i=0;i<19;i++){
     const o=24+i*8,x=s[o],y=-s[o+1],police=i>=14;
     if(!s[o+3]||a[79]||(s[10]>=0&&s[10]!==i)||Math.hypot(x-camera.position.x,y-camera.position.y)>[3100,4500,6600,8200][quality]){
       if(locals[i])locals[i].group.visible=false;
       continue;
     }
     if(!locals[i]){
        const role=police?2:11+[0,1,2,3,4,2,4,1,2,3,4,0,1,0][i];
        const actor=locals[i]=character(wasm,scene,role,12+i,police);
        if(police)actor.sidearm=uniform(actor.group);
     }
     const actor=locals[i],g=actor.group;
     g.visible=true;
     const fall=s[o+4]?Math.min(1,((police?9:32)-s[o+4])/.42):0;
     g.position.set(x,y,1+fall*10);g.rotation.set(fall*.24,-fall*1.575+(s[o+6]<0?-.19*Math.sin(-s[o+6]*3.65):0),-s[o+2],'ZYX');
     const near=i===s[10]||i===s[9];
     actor.idle(near?performance.now()/1000:a[14],g.position.distanceTo(camera.position),near?chat.mouth():0);
     if(police){
       actor.sidearm(!fall,0,s[o+5]*.6,s[o+5]);
       if(!fall&&s[o+5]>.045){
         from.set(63,11,140).applyQuaternion(g.quaternion).add(g.position);
         to.set(a[12],-a[13],a[11]+109);
         trace(i-13,from,to,.42*s[o+5]/.14);
       }
     }
   }
   if(s[0]&&s[11]>.018){
      const rot=s[18]+a[8],r=s[0]===1?62:80;
      from.set(a[12]+r*Math.cos(rot)-11*Math.sin(rot),-a[13]-r*Math.sin(rot)-11*Math.cos(rot),a[11]+140+r*Math.sin(s[19]));
      to.set(s[15],-s[16],s[17]);trace(0,from,to,.58*s[11]/.095);
   }
   weapons.forEach((show,i)=>show(s[0]===i+1,s[18],s[19]+s[11]-s[2]*.37,s[11]));
 }
 function sound(type){
   if($('soundSwitch').getAttribute('aria-pressed')==='true'||document.hidden)return;
   window.dispatchEvent(new CustomEvent('streetSound',{detail:type}));
 }
 function draw(){
   const weapon=s[0],wanted=s[3],hp=s[4];
   if(!weapon)hold=fireKey=false;
   chat.show(a);
   hud.classList.toggle('armed',!!weapon);
   hud.classList.toggle('caught',!!s[6]);
   hud.classList.toggle('pursuit',!!wanted);
   surface.style.cursor=weapon?'none':'';
   $('reticle').hidden=!weapon;
   $('reticle').style.left=px*100+'%';$('reticle').style.top=py*100+'%';
   $('reticle').classList.toggle('strike',!!s[12]);
   $('injury').style.opacity=s[5]*1.75;
   $('incident').hidden=!weapon&&!wanted&&hp>=100;
   $('dispatch').hidden=!wanted;
   if(wanted){
     const count=Array.from({length:5},(_,j)=>24+(14+j)*8).filter(o=>s[o+3]&&!s[o+4]).length;
     $('policeState').textContent=s[7]?'Searching  ·  '+Math.ceil(5.5-s[20])+' s':count?'In pursuit  /  '+count+' on foot':'Police alerted';
     stars.setAttribute('aria-label',wanted+' of 5 wanted stars');
     Array.from(stars.children).forEach((star,i)=>star.classList.toggle('lit',i<wanted));
   }
   $('health').value=hp;$('strength').textContent=hp;
   $('arsenal').hidden=!weapon;
   $('ammo').textContent=weapon===1?'Sidearm':'Carbine';
   $('rounds').textContent=s[2]?'Loading…':String(s[1]).padStart(2,'0')+' / '+(weapon===1?'09':'24');
   if(s[22]>swings)sound('swing');
   if(s[23]>hits)sound('hit');
   if(a[99]>impacts)sound('bump');
   impacts=a[99];swings=s[22];hits=s[23];
   if(s[13]>previousShot)sound(weapon===2?'rapid':'shot');
   if(s[14]>previousPatrol)sound('patrol');
   if(!level&&wanted)sound('alarm');
   previousShot=s[13];previousPatrol=s[14];level=wanted;
 }
 return {people,draw,args,s,stop};
}
