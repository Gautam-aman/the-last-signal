import {software} from './Software.js';
import {TOWN} from './Residents.js';
import {sandbox} from './Sandbox.js';
import {titles} from './GrandTour.js';
import {automobiles} from './Automobiles.js';
import {streetLife} from './Patrol.js';
import {street} from './Street.js';
import {cruiser} from "./Metalwork.js";
import {thrills} from "./Thrills.js";
import {signals,receiver,announcer} from "./Signals.js";
import {ride} from "./RideSound.js";
import {beds} from "./Soundscape.js";
import {gamepad} from "./Gamepad.js";
import {dust} from "./Dust.js";
import {studioLight,resolution} from './Stock.js';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {character} from './Meera.js';
import {wetness,sunlight} from './Flesh.js';
import {fieldTools} from './Field.js';
import {photo} from './Photo.js';
import {lens} from './Lens.js';
import {coast} from './CoastalLight.js';
import {storage} from './Storage.js';
import {missionView} from './Mission.js';
import {townMap} from './Map.js';
import * as T from 'three';
const $=s=>document.getElementById(s);
const wasm=new WebAssembly.Instance(new WebAssembly.Module(window.neeram.core),
 {env:{cosf:Math.cos,sinf:Math.sin,atan2f:Math.atan2,memset:(d,v,n)=>{new Uint8Array(wasm.memory.buffer).fill(v,d,d+n);return d},memcpy:(dst,src,n)=>{new Uint8Array(wasm.memory.buffer).copyWithin(dst,src,src+n);return dst}}}).exports;
const scene=new T.Scene(),camera=new T.PerspectiveCamera(57,1,7,155000);
camera.up.set(0,0,1);
const canvas=document.createElement('canvas');
let gl;
try{if(!window.neeram.compat)gl=canvas.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'})}catch{}
const safe=!gl;
const renderer=safe?await software(canvas):new T.WebGLRenderer({canvas,context:gl,antialias:false,alpha:false,powerPreference:'high-performance'});
document.body.dataset.renderer=safe?'cpu':'webgl2';
if(safe){
 document.getElementById('quality').querySelector('h2').textContent='Compatibility mode';
 document.querySelectorAll('#quality button[data-level] span').forEach((item,i)=>{
   item.textContent=['Low','Medium','High','Maximum'][i];
   const label=document.createElement('em');label.textContent='CPU rendering · up to '+['0.2','0.3','0.5','0.85'][i]+' megapixels';item.append(label);
 });
}
renderer.shadowMap.enabled=true;
renderer.shadowMap.type=T.PCFShadowMap;
renderer.toneMapping=T.ACESFilmicToneMapping;
renderer.outputColorSpace=T.SRGBColorSpace;
document.body.append(renderer.domElement);
let quality=0,showStats=false,lastFps=0;
try{const v=localStorage.getItem('signal.graphics');if(['0','1','2','3'].includes(v))quality=+v;}catch{}
if(safe)quality=0;
// The sky comes down while the town is built.
const sky=safe?null:studioLight(renderer,scene,quality);sky?.catch(()=>{});
let scale=1,spent=0,frames=0,adaptive=true;
try{adaptive=localStorage.getItem('signal.adaptive')!=='off'}catch{}
function pace(dt){
 if(!adaptive||document.hidden||dt<=1||dt>160)return;
 spent+=dt;
 if(++frames<75)return;
 const mean=spent/frames,budget=[16.7,16.7,16.7,34][quality];
 frames=spent=0;
 const next=mean>budget*1.17?Math.max(.62,scale-.075):mean<budget*.86?Math.min(1,scale+.04):scale;
 if(next!==scale){scale=next;resize()}
}
function resize(){
 const w=innerWidth,h=innerHeight;
 if(safe)renderer.setSize(w,h,quality,scale);
 else {renderer.setPixelRatio(scale*Math.min(devicePixelRatio,[1,1.25,2,Infinity][quality],3840/w,2160/h,Math.sqrt([650000,1350000,3700000,8294400][quality]/(w*h))));
 renderer.setSize(w,h);}
 camera.aspect=w/h;camera.updateProjectionMatrix();
}
resize();addEventListener('resize',resize);
const hero=character(wasm,scene),gazeAt=new T.Vector3();
const lighting=coast(scene),material=lighting.material;
const develop=safe?()=>renderer.render(scene,camera,lighting):lens(renderer,scene,camera,lighting);
await develop.ready;
const geo=[new RoundedBoxGeometry(1,1,1,1,.044),new T.SphereGeometry(.5,14,10),new T.CylinderGeometry(.5,.5,1,24).rotateX(Math.PI/2)];
const lowGeo=[new T.BoxGeometry(),new T.SphereGeometry(.5,7,5),new T.CylinderGeometry(.5,.5,1,8).rotateX(Math.PI/2)];
const tinyGeo=[lowGeo[0],new T.SphereGeometry(.5,5,3),new T.CylinderGeometry(.5,.5,1,6).rotateX(Math.PI/2)];
const mat=new T.Matrix4(),col=new T.Color();
const parts=new Float32Array(wasm.memory.buffer,wasm.parts(),20000*17);
function write(mesh,i){
 const d=parts;
 // Reflect Y in both spaces to preserve winding.
 mat.set(d[i+8]*d[i+5],-d[i+11]*d[i+6],d[i+14]*d[i+7],d[i+2],
        -d[i+9]*d[i+5],d[i+12]*d[i+6],-d[i+15]*d[i+7],-d[i+3],
        d[i+10]*d[i+5],-d[i+13]*d[i+6],d[i+16]*d[i+7],d[i+4],0,0,0,1);
 col.setHex(d[i+1]);
 // Thin banner cloth lets the sky through, so it stays bright from the shaded side.
 if(d[i+1]===0xcf2f10)col.multiplyScalar(2.1);
 mesh.setMatrixAt(mesh.count,mat);mesh.setColorAt(mesh.count++,col);
}
const actors=[geo[0],geo[1],new T.CylinderGeometry(.5,.5,1,12).rotateX(Math.PI/2)].map(g=>{
 const m=new T.InstancedMesh(g,material,320);m.frustumCulled=false;
 m.setColorAt(0,col); // The paint shader reads a colour per piece, so give it somewhere to read from the start.
 m.castShadow=m.receiveShadow=true;
 m.instanceMatrix.setUsage(T.DynamicDrawUsage);scene.add(m);return m;
});
const positionBike=cruiser(scene);
function animate(n){
 for(const m of actors)m.count=0;
 for(let i=(n-4)*17;i<n*17;i+=17)write(actors[parts[i]],i);
 for(const m of actors){
   m.visible=m.count>0;
   m.instanceMatrix.needsUpdate=true;
   if(m.instanceColor)m.instanceColor.needsUpdate=true;
 }
}
// Per-cell instance buffers with real bounds so both the light and camera skip distant blocks.
const districts=new T.Group();scene.add(districts);
const cast=[];
function populate(a){
 for(const actor of cast)if(actor)actor.present=false;
 const n=wasm.yardParts();
 for(const m of districts.children)m.dispose();
 districts.clear();
 const groups=new Map();let oldTower=false;
 const x=a[3],y=a[4];
 for(let i=0;i<n*17;i+=17){
    const color=parts[i+1];
    if(color>=0x010100&&color<0x01010b){
       const id=color-0x010100;
       const actor=cast[id]??=character(wasm,scene,id);
       actor.present=true;
       actor.group.position.set(parts[i+2],-parts[i+3],parts[i+4]);
       mat.set(parts[i+8],-parts[i+11],parts[i+14],0,
              -parts[i+9],parts[i+12],-parts[i+15],0,
               parts[i+10],-parts[i+13],parts[i+16],0,0,0,0,1);
       actor.group.quaternion.setFromRotationMatrix(mat);
       continue;
    }
    if(color===0x286f77)continue;
    const u=parts[i+2],v=parts[i+3],z=parts[i+4],type=parts[i];
    // Preserve the original entrance and every gameplay prop around the tower.
    if(u===15900&&v===-45300&&type===2&&parts[i+5]===960)oldTower=true;
    if(oldTower&&u===16373&&v===-45300&&z===146)oldTower=false;
    if(oldTower)continue;
    // The new continuous canvas replaces the old planks over each shop front.
    if(v< -39820&&v> -40090&&u>-3000&&u<5340&&type===0&&Math.abs(u-x)<1700&&
      ((parts[i+6]===183&&z===241)||(parts[i+6]===8&&z===218)))continue;
    if(type===0&&parts[i+6]===94&&z===227&&v< -41600&&v> -41860&&Math.hypot(x-u,y-v)<3200)continue;
    const dist=Math.hypot(x-u,y-v);
    const large=Math.max(parts[i+5],parts[i+6],parts[i+7]);
    const tiny=Math.min(parts[i+5],parts[i+6],parts[i+7]);
    if(dist>3000&&large/dist<[.014,.007,.003,.0016][quality])continue;
    if((safe||quality===0)&&dist>14500&&large<530)continue;
    const global=large>6400;
    const leaf=type===1&&(color===0x328057||color===0x175844);
    const layer=(color===0x555960||color===0x606164)?1:(color===0xcfa47a||color===0xc6a47a)?2:
       (color===0x233748||color===0x45545b||color===0xb2c0bc)&&dist<4200?4:
       (color===0x13706e||color===0x794638||color===0xb74529||color===0xca4327)&&dist<5100?3:0;
    const detail=safe||global||leaf?0:!type?(dist<[480,850,1260,1720][quality]&&tiny>3&&large<400?2:0):dist<850&&large<215&&quality>0?2:dist>[1900,3450,6200,9700][quality]?0:1;
    const shadow=!global&&dist<[2250,3750,5550,7600][quality]&&large>9&&z>1&&tiny>2;
    // Small nearby batches share a single draw. Cull farther geometry by street sector.
    const sector=dist<4300||global?0:1+(u>x?1:0)+(v>y?2:0);
    const key=layer*256+sector*32+type*8+detail*2+(shadow?1:0);
    if(!groups.has(key))groups.set(key,{layer,type,detail,shadow,ids:[]});
    groups.get(key).ids.push(i);
 }
 for(const {layer,type,detail,shadow,ids} of groups.values()){
    const g=(detail===2?geo:detail===1?lowGeo:tinyGeo)[type];
    const m=new T.InstancedMesh(g,lighting.surfaces[layer],ids.length);
    m.count=0;m.castShadow=shadow;m.receiveShadow=true;
    for(const i of ids)write(m,i);
    m.computeBoundingSphere();
    districts.add(m);
 }
 lighting.lamps(parts,n);
}
let variant=-1,regionX=1e8,regionY=1e8;
const names=['KADAL STORES','COIR & CO.','MALABAR TEA','CASHEW HOUSE','SAGAR LODGE','CAFE MONSOON','SILK & SPICE','KUMAR STORES'];
const boards=new T.Group();scene.add(boards);
const signs=new Map();
function shopSign(name,x,y,z,width,reverse,color){
 const key=name+color;
 if(!signs.has(key)){
 const c=document.createElement('canvas');c.width=2048;c.height=256;
 const ctx=c.getContext('2d');ctx.scale(2,2);ctx.fillStyle=color;ctx.fillRect(0,0,1024,128);
 ctx.strokeStyle='#ffcf78';ctx.lineWidth=4;ctx.strokeRect(6,6,1012,116);
 ctx.fillStyle='#fff5df';ctx.textAlign='center';ctx.font='bold 73px Georgia';ctx.fillText(name,512,90,975);
 let seed=874;
 function rand(){return (seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296}
 for(let i=0;i<8200;i++){
   ctx.fillStyle=rand()>.44?'#ead0aaa1':'#03130e80';ctx.globalAlpha=rand()*.64;ctx.fillRect(rand()*1024,rand()*128,rand()*2,rand()*3);
 }
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;
 signs.set(key,new T.MeshPhysicalMaterial({map,roughness:.8,color:0xd8c3a5,emissiveMap:map,emissive:0x483622}));
 }
 const panel=new T.Mesh(panelGeometry,signs.get(key));panel.position.set(x,-y,z);
 panel.scale.set(width,82,1);panel.rotation.order='ZXY';panel.rotation.x=Math.PI/2;panel.rotation.z=reverse?0:Math.PI;
 boards.add(panel);
}
const panelGeometry=new T.PlaneGeometry();
function refresh(a){
 const x=a[12],y=a[13];
 const state=a[91]+(a[25]===5?1000000+100000*a[49]:0);
 if(variant===state&&(regionX-x)**2+(regionY-y)**2<1450**2)return;
 regionX=x;regionY=y;variant=state;
 populate(a);dress(guide.lots,a,quality);lighting.plant(guide.lots,a,quality);boards.clear();if(a[79])return;
 if(x>49000&&y< -30000)shopSign('NEERAM COIR MILL',64200,-38510,546,1100,false,'#914324');
 for(const [kind,u,v,w,t,h,style] of guide.lots){
    if(Math.abs(u-x)>8500||Math.abs(v-y)>8500)continue;
    if(kind===3||kind===11||kind===12){
       const title=v===-39310&&kind===3?({[-2220]:'HARBOUR ARMS',[-860]:'KAVERI MEALS',1860:'INLET MOTORS',3220:'MARIGOLD TAILORS'}[u]||names[style%8]):u===55600?'CAPE ROAD FUELS':u===-16450&&v===-45200?'NEERAM ICE WORKS':kind===11?'MEERA RADIO WORKS':kind===12?'NEERAM FERRY':names[style%8];
       shopSign(title,u+(kind===11?123:0),v+(style<8?-1:1)*(t+63),288,Math.min(w*1.85,kind===11?860:932),style>=8,kind===11?'#105653':style%2?'#933f27':'#192f38');
    }
 }
}
const keys={KeyB:536870912,KeyT:134217728,KeyJ:268435456,KeyF:16777216,KeyQ:33554432,KeyN:67108864,KeyM:4096,Enter:8192,KeyC:16384,KeyW:1,KeyS:2,KeyA:4,KeyD:8,ShiftLeft:16,ShiftRight:16,Space:32,KeyE:64,KeyR:128,ArrowLeft:256,ArrowRight:512,ArrowUp:1024,ArrowDown:2048};
for(let i=0;i<9;i++)keys['Digit'+(i+1)]=32768<<i;
let atmosphere=0;
let mask=0,taps=0,dx=0,dy=0,drag=false;
const dress=street(scene);
const guide=townMap(wasm,bit=>{taps|=bit;});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('map').hidden)taps|=4096;if(keys[e.code]&&!e.metaKey&&!e.ctrlKey){e.preventDefault();mask|=keys[e.code];if(!e.repeat)taps|=keys[e.code];}});
addEventListener('keyup',e=>{mask&=~keys[e.code]});
addEventListener('blur',()=>{drag=false;mask=taps=dx=dy=0});
const surface=renderer.domElement;
// Graphics memory can run out on the heavier presets. The game itself carries on, so say how
// to keep it, and start one preset lower next time.
surface.addEventListener('webglcontextlost',()=>{
 try{localStorage.setItem('signal.graphics',String(Math.max(0,quality-1)))}catch{}
 surface.style.visibility='hidden';$('err').dataset.lost='yes';
 $('err').textContent='The picture stopped because graphics memory ran out. Press K to save, then reload the page. It will start one picture level lower.';
});
surface.addEventListener('webglcontextrestored',()=>{
 surface.style.visibility='';delete $('err').dataset.lost;$('err').textContent='';
 try{localStorage.setItem('signal.graphics',String(quality))}catch{}
 studioLight(renderer,scene,quality,true);
});
surface.onwheel=e=>{if(hero.active()){e.preventDefault();hero.zoom(e.deltaY)}};
surface.onpointerdown=e=>{surface.setPointerCapture(e.pointerId);drag=true};
surface.onpointerup=surface.onpointercancel=()=>drag=false;
surface.onpointermove=e=>{if(drag&&hero.active())hero.orbit(e.movementX*.009,e.movementY*.006);else if(drag){dx+=e.movementX*.006;dy+=e.movementY*.005;}};
$('expand').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
if(!document.fullscreenEnabled)$('expand').hidden=true;
const controls=[
 [['WASD','Move'],['Shift','Run'],['Space','Climb'],['E','Ride'],['T','Talk'],['U','Punch'],['X','Draw'],['Tab','Gear'],['↑','Phone']],
 [['W / S','Throttle / reverse'],['A / D','Steer'],['Shift','Wheelie'],['Space','Brake · slide'],['E','Get off'],['N','Radio'],['↑','Phone']]
];
controls.push([['WASD','Move'],['Shift','Run'],['R','Back to stairs']]);
controls.push([['Click','Fire'],['Right drag','Look'],['R','Reload'],['Z','Switch'],['X','Holster']]);
controls.push([['W / S','Drive / reverse'],['A / D','Steer'],['Space','Brake'],['Shift','Horn'],['E','Exit'],['N','Radio']]);
const prompts=['','<b>Space</b> Climb ledge','<b>E</b> Get off','', 'Climbing…','Brake or find more space','<b>E</b> Ride motorbike','<b>E</b> Drive car','<b>E</b> Exit car','Stop and find a clear door','<b>E</b> Hail car','Car stopping · approach a door','<b>U</b> Punch'];
const stats=new Float32Array(wasm.memory.buffer,wasm.statusData(),116);
const fun=thrills(wasm,stats),strays=signals(scene,fun,stats);
beds.push((ctx,out)=>ride(ctx,out,fun),(ctx,out)=>receiver(ctx,out,fun));announcer(fun);
const townUI=sandbox(wasm,stats,scene,hero,()=>{mask=taps=dx=dy=0;drag=false},fun);
const streetGame=streetLife(wasm,scene,hero,surface,camera,stats,()=>{mask=taps=dx=dy=0;drag=false});
const life=streetGame.s;
const pad=gamepad(stats,life,fun,{look(x,y){dx+=x;dy+=y},aim:streetGame.aim}),smoke=safe?()=>{}:dust(scene,lighting.uniforms);
const calm=matchMedia('(prefers-reduced-motion: reduce)');
const badge=document.createElement('div');
badge.id='marque';badge.hidden=true;$('hud').append(badge);
let oldKind=-1,oldNear=-1;
const fleet=automobiles(wasm,scene,hero);
function applyQuality(q){
 if(q!==quality){
   quality=q;scale=1;frames=spent=0;
   if(!safe)Promise.all([resolution(q),studioLight(renderer,scene,q)]).catch(()=>{$('err').textContent='Unable to load higher resolution materials.'});
 }
 renderer.shadowMap.type=q>=2?T.PCFShadowMap:T.PCFSoftShadowMap;
 variant=-1;resize();
 const shadow=lighting.sun.shadow;
 const dim=[768,1536,2560,4096][quality];
 if(shadow.mapSize.x!==dim){
    shadow.mapSize.set(dim,dim);
    if(shadow.map){shadow.map.dispose();shadow.map=null;}
 }
 document.querySelectorAll('#quality button[data-level]').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===q)));
 const c=renderer.domElement;
 $('renderSize').textContent='3D view  ·  '+c.width+' × '+c.height+' px';
 try{if(!safe)localStorage.setItem('signal.graphics',String(q))}catch{}
}
const qualityPane=$('quality');
function qualityToggle(){
 if(qualityPane.hidden&&(stats[16]||stats[25]||!$('saves').hidden))return;
 drag=false;mask=taps=dx=dy=0;qualityPane.hidden=!qualityPane.hidden;
 $('hud').inert=!qualityPane.hidden;
 if(!qualityPane.hidden)applyQuality(quality);
}
$('openQuality').onclick=$('backQuality').onclick=qualityToggle;
$('monitor').onclick=()=>{
 showStats=!showStats;$('monitor').setAttribute('aria-pressed',String(showStats));
 $('perf').hidden=!showStats;
};
for(const b of document.querySelectorAll('#quality button[data-level]'))b.onclick=()=>applyQuality(+b.dataset.level);
const studio=photo(camera,surface,wasm.lensRange,()=>!stats[16]&&!stats[25]&&!stats[79]&&qualityPane.hidden&&$('saves').hidden,()=>{
 drag=false;mask=taps=dx=dy=0;
 if(hero.active())hero.toggle(stats);
 return {yaw:stats[9],pitch:stats[15],aim:stats[97]>=0?129:stats[10]?120:112,distance:stats[97]>=0?710:stats[10]?464:310};
},weather);
addEventListener('keydown',e=>{
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(qualityPane.hidden&&$('saves').hidden){
   if((stats[97]>=0||life[0]||life[3])&&e.code==='KeyV')return;
   if(e.code==='KeyV'||hero.active()&&e.code==='Escape'){if(!e.repeat)hero.toggle(stats);return;}
   if(hero.active()&&keys[e.code])hero.toggle(stats);
 }
 if(e.code==='KeyG'||!qualityPane.hidden){
   e.stopImmediatePropagation();
   if(e.repeat)return;
   if(e.code==='KeyG'||e.code==='Escape')qualityToggle();
   if(/^Digit[1234]$/.test(e.code))applyQuality(Number(e.code.slice(-1))-1);
 }else if(e.code==='KeyH'&&!e.repeat&&!stats[25]&&!stats[16]&&$('saves').hidden){
    $('hud').classList.toggle('clearView');
 }
},true);
const dynamic=$('adaptive');
dynamic.setAttribute('aria-pressed',String(adaptive));
dynamic.onclick=()=>{
 adaptive=!adaptive;dynamic.setAttribute('aria-pressed',String(adaptive));
 try{localStorage.setItem('signal.adaptive',adaptive?'on':'off')}catch{}
 scale=1;spent=frames=0;applyQuality(quality);
};
applyQuality(quality);
fieldTools();
const seasons=['Local time','Monsoon','Moonlight'];
function weather(){
 if(stats[16]||stats[25]||!qualityPane.hidden||!$('saves').hidden||stats[79])return;
 atmosphere=(atmosphere+1)%3;
 $('weather').setAttribute('aria-label',seasons[atmosphere]+'  ·  P');
 $('forecast').textContent=seasons[atmosphere];$('forecast').getAnimations().forEach(e=>e.cancel());
 $('forecast').animate([{opacity:1},{opacity:0}],{duration:200,delay:1050,fill:'backwards'});
}
$('weather').onclick=weather;
addEventListener('keydown',e=>{if(e.code==='KeyP'&&!e.repeat&&!e.ctrlKey&&!e.metaKey)weather()});
const story=missionView(wasm,bit=>{taps|=bit;});
let last=performance.now(),oldPrompt=-1,mode=-1,live=false;
const paused=storage(wasm,stats,()=>{mask=taps=dx=dy=0;drag=false;oldPrompt=-1;last=performance.now()});
function render(now){
 pad.read();
 if(townUI.open()||!qualityPane.hidden||paused()){streetGame.stop();last=now;requestAnimationFrame(render);return}
 if(studio.active()){streetGame.stop();
    last=now;
    studio.show(stats,(focus,amount,ev)=>{
       lighting.update(stats,camera,safe?0:quality,atmosphere,life[TOWN]);
       develop(quality,false,false,focus,amount,ev);
    });
    requestAnimationFrame(render);return;
 }
 const elapsed=now-last;pace(elapsed);
 if(elapsed>0&&elapsed<300)lastFps=lastFps?.92*lastFps+.08*1000/elapsed:1000/elapsed;
 const n=wasm.update(Math.max((now-last)*.001,0),mask|taps|pad.bits(),dx,dy,...streetGame.args(atmosphere));last=now;dx=dy=taps=0;
 animate(n);wasm.statusData();wasm.walkers();
 const a=stats;positionBike(a);wasm.traffic();townUI.tick(life,fleet.buffer);fun.tick();guide.show(a,life,fleet.buffer);
 if(a[16]){streetGame.stop(); requestAnimationFrame(render);return; }
 refresh(a);
 $('radar').style.visibility=a[79]?'hidden':'';
 $('journal').style.display=a[79]?'none':'';
 $('area').textContent=a[79]?'Relay room':$('area').textContent;
 camera.position.set(a[0],-a[1],a[2]);camera.lookAt(a[3],-a[4],a[5]);hero.pose(a,camera,life[21]);
 const fov=a[100]?51+Math.min(13,a[7]*.0024):a[97]>=0?55+Math.min(7,a[7]*.0032):life[10]>=0?39:life[0]?(life[TOWN+14]?39:46):hero.active()?47:a[25]?57:50.6+Math.min(1,a[7]/1260)*7+(a[10]?Math.max(0,Math.min(1,(a[7]-1260)/2100))*6:0);
 if(camera.fov!==fov){camera.fov=fov;camera.updateProjectionMatrix()}
 if(a[10]&&!a[25]&&!hero.active())camera.rotateZ(a[95]*-.036);
 // A knock or a heavy landing shakes the view, and flat out it trembles a little.
 const shake=calm.matches||a[25]||hero.active()?0:a[110]*.02+(a[10]&&a[97]<0?Math.max(0,a[7]-2000)*7e-7:0);
 if(shake>1e-5){const s=now*.001;camera.rotateX(shake*Math.sin(s*71)*Math.cos(s*23));camera.rotateY(shake*.8*Math.sin(s*59+1)*Math.cos(s*31));camera.rotateZ(shake*.9*Math.sin(s*47+2))}
 lighting.update(a,camera,safe?0:quality,atmosphere,life[TOWN],hero.active());streetGame.people(quality);fleet.sync(a,quality);
 // Rain soaks people in about ten seconds; they dry over half a minute.
 sunlight.value.set(lighting.sun.position.x-lighting.sun.target.position.x,lighting.sun.position.y-lighting.sun.target.position.y,lighting.sun.position.z-lighting.sun.target.position.z,0);
 sunlight.value.normalize();sunlight.value.w=Math.min(1.2,lighting.sun.intensity/5.4);
 wetness.value=T.MathUtils.clamp(wetness.value+(lighting.uniforms.rain.value>wetness.value?.1:-.033)*Math.min(.1,Math.max(0,elapsed*.001)),0,1);
 for(const actor of cast)if(actor){
    actor.group.visible=actor.present&&actor.group.position.distanceTo(camera.position)<[2750,4450,6400,8200][quality];
    if(actor.group.visible){
      const meera=Math.hypot(actor.group.position.x-a[12],actor.group.position.y+a[13]);
      actor.idle(now*.001,actor.group.position.distanceTo(camera.position),0,meera<620?gazeAt.set(a[12],-a[13],a[11]+150):null);
    }
 }
 const kind=a[100],close=a[101];
 if(kind!==oldKind||close!==oldNear){
   oldPrompt=-1;oldKind=kind;oldNear=close;
   badge.hidden=!kind;
   badge.textContent=titles[kind];badge.dataset.car=kind;
 }
 if(oldPrompt!==a[6]||oldPrompt===-1||a[29]){
 oldPrompt=a[29]?-1:a[79]?0:a[6];$('prompt').innerHTML=prompts[oldPrompt]||'';$('prompt').style.display=prompts[oldPrompt]?'flex':'none';
 if(oldPrompt===7&&close)$('prompt').innerHTML='<b>E</b> Drive '+titles[close];
 if(oldPrompt===10&&close)$('prompt').innerHTML='<b>E</b> Hail '+titles[close];
 }
 if(a[6]===7&&fleet.buffer[1]>=0&&fleet.buffer[8+12*fleet.buffer[1]+9])$('prompt').innerHTML='<b>E</b> Board　<b>Shift E</b> Pull driver out';
 if(kind===9&&a[6]===8)$('prompt').innerHTML='<b>E</b> Disembark at Fish landing';
 if(kind===7&&a[6]===8)$('prompt').innerHTML='<b>E</b> Get off';
 if(kind&&kind<4&&a[97]!==34&&a[6]===8)$('prompt').innerHTML=a[7]<2?'<b>E</b> Exit &nbsp; <b>C</b> Change supercar':prompts[8];
 if(mode!==(a[79]?2:a[97]>=0?4:life[0]?3:a[10])){
 mode=a[79]?2:a[97]>=0?4:life[0]?3:a[10];$('keys').innerHTML=controls[mode].map(([k,h])=>'<span><b>'+k+'</b>'+h+'</span>').join('')+(mode===3?'':'<span id="view"><b>↔</b> Look</span>');}
 $('dash').hidden=mode!==1&&mode!==4;
 const dial=$('dash').querySelector('svg');
 if(dial.dataset.kind!==String(kind?5:mode)){
   dial.dataset.kind=kind?5:mode;
   dial.querySelectorAll('text').forEach((t,i)=>t.textContent=i*(kind&&kind<4?40:20));
 }
 if(mode===1||mode===4){
    const kph=a[7]*.036;
    $('speed').textContent=(mode===4?(a[98]<-2?'R  ':a[7]<2?'P  ':'D  '):'')+Math.round(kph)+' km/h';
    $('pointer').setAttribute('transform','rotate('+(Math.min(240,kph*(kind&&kind<4?1:2))-120)+')');
 }
 camera.updateMatrixWorld();strays(camera);smoke(a,elapsed);pad.label();a[96]=+(!a[79]&&atmosphere===1);story(a,camera);streetGame.draw();
 if(!live)return;
 develop(quality,hero.active()||!!a[25],a[79]&&a[92]<0);
 if(showStats)$('perf').textContent=(safe?'CPU · ':'')+['Low','Medium','High','Ultra'][quality]+' · '+Math.round(lastFps)+' FPS · '+Math.round(renderer.info.render.triangles/1000)+'k tris';
 if(!$('err').dataset.lost)$('err').textContent='';
 requestAnimationFrame(render);
}
// Set the town up without drawing it. Then the shaders compile while the surfaces come down. Surfaces
// get four seconds: on a slow line play starts on their average colours, and they sharpen as they arrive.
render(last);
await sky;
const {arrived}=window.neeram;
await Promise.all([develop.warm?.(quality,arrived,20),
 Promise.race([resolution(quality).catch(()=>{}),new Promise(done=>setTimeout(done,4000))])]);
live=true;mask=taps=dx=dy=0;last=performance.now();
render(last);
if(window.neeram.load) $('saveButton').click();
delete window.neeram;
