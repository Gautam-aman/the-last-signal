import * as T from 'three';
import {maps} from './Stock.js';
import {kit,finish} from './Metalwork.js';
const pi=Math.PI;
export function street(scene){
 const oxide=finish(0x8c7059,.93,.54,maps('iron',.65));
 const steel=finish(0x575956,.39,.74), sooty=finish(0x252828,.58,.18);
 const brass=finish(0xb2844a,.38,.69),sea=finish(0x154743,.58,.32);
 const ivory=finish(0xc1ac8a,.81),glass=finish(0x243137,.14,.46,{clearcoat:.74});
 const cotton=finish(0xf6e1bd,.92,0,maps('weave',.28));
 const dye=finish(0x81291c,.9,.01,maps('weave',.24));
 const tar=finish(0x302520,.82,.06),timber=finish(0x604532,.76,.02);
 const red=finish(0x973826,.71,.07),lamp=finish(0xffedbc,.36,0,{emissive:0xffc67d,emissiveIntensity:2.2});
 const structural=finish(0xeadaba,.9,0,maps('lime',.63)),signal=finish(0x922817,.79,0,maps('lime',.56));
 const light=kit();
 for(let i=0;i<9;i++){
   const r=470-i*26,z=i*380;
   light.pipe(i%2?signal:structural,[0,0,z],[0,0,z+380],r,64,r-26);
   light.pipe(i%2?red:ivory,[0,0,z],[0,0,z+10],r+4,64);
   for(let j=0;j<4;j++){
     const a=j*pi*.5+(i%2?pi/4:0),x=Math.cos(a),y=Math.sin(a);
     light.box(sooty,[(r-11)*x,(r-11)*y,z+199],[13,75,135],4,[0,0,a]);
     for(let t of [-1,1])light.box(ivory,[(r-5)*x,(r-5)*y,z+199+t*65],[27,93,10],1,[0,0,a]);
   }
 }
 light.pipe(sooty,[0,0,3330],[0,0,3438],245,64,397);
 light.pipe(steel,[0,0,3438],[0,0,3475],426,64);
 light.pipe(glass,[0,0,3475],[0,0,3850],230,32);
 light.pipe(lamp,[0,0,3570],[0,0,3760],232,32);
 for(let j=0;j<32;j++){
   const x=Math.cos(j*pi/16),y=Math.sin(j*pi/16);
   light.pipe(steel,[408*x,408*y,3470],[408*x,408*y,3590],5,7);
   if(j%2===0){
     light.pipe(sooty,[237*x,237*y,3471],[237*x,237*y,3860],9,8);
     light.pipe(sooty,[257*x,257*y,3270],[403*x,403*y,3438],10,7);
   }
 }
 for(let z of [3520,3590])light.add(steel,new T.TorusGeometry(408,5,5,64),0,0,z);
 for(let z of [3540,3610,3690,3810])light.add(steel,new T.TorusGeometry(235,5,6,48),0,0,z);
 light.pipe(steel,[0,0,3850],[0,0,3886],341,42);
 light.add(oxide,new T.SphereGeometry(1,44,20).scale(331,331,193),0,0,3880);
 light.pipe(steel,[0,0,4020],[0,0,4350],16,12,6);
 light.add(brass,new T.SphereGeometry(37,18,10),0,0,4100);
 const tower=light.group();tower.position.set(15900,45300,0);scene.add(tower);
 // A scalloped fabric valance, with sag between ribs.
 function canopy(k,w,h,depth,count,tone){
   const b=2*w/count;
   for(let i=0;i<count;i++){
     const g=new T.PlaneGeometry(b,1,8,10),p=g.attributes.position;
     for(let j=0;j<p.count;j++){
       const u=p.getX(j)/b,v=.5-p.getY(j),t=Math.min(1,v/.8);
       const drape=1-u*u*4;
       p.setXYZ(j,p.getX(j),t*depth+Math.sin(4*u)*t*1.6,h-t*32-Math.sin(t*pi)*5-drape*3-Math.max(0,v-.8)*(85+drape*45));
     }
     g.computeVertexNormals();k.add(i%2?cotton:tone,g,-w+b*(i+.5),0,0);
   }
 }
 cotton.side=dye.side=T.DoubleSide;
 function front(w,h,kind,style,near){
   const k=kit(),{pipe,box,cable,add}=k;
   const two=h>490;
   const offset=kind===11?123:0,span=Math.min(w*1.85,kind===11?860:932)*.5;
   // Profiled lettering surrounds with copper edge strip and recessed fasteners.
   for(let side of [-1,1]){
     box(sooty,[offset,62,288+side*43],[span*2+12,13,6],1.6);
     pipe(brass,[offset-span,69,288+side*41],[offset+span,69,288+side*41],1.2,6);
     box(oxide,[offset+side*(span+3),63,288],[6,13,91],1.5);
     for(let j=0;j<4;j++)box(steel,[side*(w-19),31,61+j*148],[15,14,4]);
     cable(oxide,[[side*(w-19),31,7],[side*(w-19),31,h-88],[side*(w-19),60,h-45],[side*(w-19),60,h-17]],5,11,9);
   }
   pipe(oxide,[-w-42,61,h-23],[w+42,61,h-23],9,10);
   for(let l=0;l<(two?2:1);l++)for(let i=-1;i<=1;i++){
     const x=i*w*.59,z=335*l;
     if(l===0&&i===0)continue;
     const span=l?58:w*.235;
     for(let j of [-1,1]){
       box(steel,[x+j*span*.53,26,z+151],[4,7,139],.6);
       box(timber,[x,30,z+151+j*33],[span*2,6,4],.6);
       if(near)for(let a=0;a<12;a++)box(sea,[x+j*(span+35),34,z+91+a*11],[41,6,6],0,[.34,0,0]);
     }
   }
   if(two){
     for(let n=-1;n<=1;n++)box(timber,[n*w*.84,108,479],[10,11,290],1);
     pipe(oxide,[-w,107,400],[w,107,400],2,6);
   }
   if(near){
    const shade=kind===11||style%2===0?sea:dye;
    shade.side=T.DoubleSide;
    canopy(k,w,264,194,20,shade);
    pipe(oxide,[-w,192,231],[w,192,231],3.8);
    for(let s of [-1,1]){
      pipe(steel,[s*(w-8),12,326],[s*(w-8),191,231],1.25);
      box(sooty,[s*w*.82,48,179],[22,24,42],2);
      for(let i=0;i<4;i++)box(brass,[s*w*.82,61,165+i*8],[15,3,2]);
    }
    const x=(style%2?-1:1)*w*.34;
    box(ivory,[x,45,h-121],[93,42,57],4);
    pipe(sooty,[x-12,66,h-121],[x-12,69,h-121],23,22);
    for(let j=-4;j<5;j++)box(steel,[x-12,70,h-121+j*5],[2*Math.sqrt(530-25*j*j),2,1.7]);
    cable(sooty,[[x+44,40,h-111],[x+84,40,h-137],[x+108,40,h-121],[x+113,21,h-153]],2,12);
    for(let j=0;j<3;j++)cable(sooty,[[-w-80,114,h-52+j*9],[-w*.58,150,h-90-j*6],[w*.4,138,h-97-j*7],[w+45,92,h-65+j*12]],1.1,17,4);
    // Boxes of spare parts, spare cable spools and aluminium milk churns.
    for(let i=0;i<3;i++){
      const x=-w*.69+i*37,y=77;
      pipe(steel,[x,y,7],[x,y,55],15,14);pipe(steel,[x,y,55],[x,y,64],15,14,9);
      pipe(sooty,[x,y,64],[x,y,67],10,16);
      add(brass,new T.TorusGeometry(15,1,5,16),x,y,12);
    }
    for(let n=0;n<4;n++)add(sooty,new T.TorusGeometry(22,1.56,6,20).rotateX(pi/2),w*.69,46+n*3,136);
   }
   return k.group()
 }
 function stall(){
   const k=kit();
   for(let s of [-1,1]){
     k.pipe(steel,[-141,s*70,214],[141,s*70,214],2,6);
     for(let j=0;j<12;j++)k.box(timber,[-111+20*j,s*56,73],[18,4,40],1);
     for(let i of [-1,1]){
       k.pipe(steel,[i*127,s*64,104],[i*127,s*64,217],2.2);
       k.add(tar,new T.TorusGeometry(27,3,8,32).rotateX(pi/2),i*104,s*53,29);
     }
   }
   for(let i=-2;i<=2;i++){
     k.pipe(sooty,[i*47,62,214],[i*47,62,184],.65,5);
     k.pipe(brass,[i*47,62,184],[i*47,62,176],4,8,8);
     k.add(lamp,new T.SphereGeometry(4.2,10,8),i*47,62,174);
   }
   k.cable(steel,[[-90,0,163],[-110,0,159],[-110,0,135],[-90,0,130]],2,14);
   const part=k.group();
   for(let r of [0,pi]){
    const c=kit();canopy(c,149,247,95,12,dye);const roof=c.group();roof.rotation.z=r;part.add(roof)
   }
   return part
 }
 // Tide marks, timber bollards, joints and hinged drain covers along the promenade.
 const bank=kit();
 let seed=14928;
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
 for(let i=-37;i<=67;i++){
   const x=126*i;
   bank.box(i%3===1?oxide:steel,[x,40969,5.6],[124,36,4.5],1);
   bank.box(sooty,[x,41999,36],[2,2,85]);
   bank.box(i%3===1?timber:oxide,[x,42046,86],[124,109,7],2);
   if(i%12===0){
     bank.box(sooty,[x,40927,.35],[76,41,1.8]);
     for(let j=0;j<14;j++)bank.box(steel,[x-34+j*5.2,40927,1.6],[2.4,40,2]);
   }
   for(let j of [-1,1]){
    // Small windrows close to the kerb, clear of intersections.
    for(let l=0;l<3;l++){
     const t=x+rand()*126,y=40500+j*(404+rand()*37);
     if(Math.abs(t+4800)<480||Math.abs(t-6500)<480)continue;
     bank.add(rand()<.4?tar:timber,new T.SphereGeometry(1,5,3).scale(4+rand()*6,2.2,.56).rotateZ(rand()*6),t,y,.26);
    }
   }
 }
 const bench=kit();
 bench.box(timber,[0,0,86],[186,65,13],1);
 bench.box(sooty,[0,0,21],[179,65,5],1);
 for(let x of [-44,44]){
   bench.box(oxide,[x,34,78],[85,4,13],.7);
   bench.box(brass,[x,38,77],[12,5,2],.7);
   for(let z of [12,71,86])bench.pipe(steel,[x*2,36,z],[x*2,37,z],2,6);
 }
 for(let j=0;j<3;j++){
   bench.box(tar,[0,0,25+9*j],[80-j*3,60,8],1);
   bench.box(ivory,[0,31,25+9*j],[72-j*3,1.3,6]);
 }
 bench.box(tar,[0,27.5,121],[72,4,42],1.8);
 bench.box(glass,[0,30,132],[67,2,13],.8);
 for(let j=0;j<36;j++)bench.box(j===13?lamp:ivory,[-31+j*1.76,31.1,132],[.48,.3,j%5===0?7:4]);
 for(let j=0;j<15;j++)bench.box(timber,[-30+j*2.2,31,113],[1.4,2,19]);
 for(let x of [12,26]){
    bench.pipe(brass,[x,29,113],[x,34,113],6.5,24);
    bench.pipe(sooty,[x,34,113],[x,36,113],5,18);
 }
 bench.cable(tar,[[-24,8,143],[-21,8,151],[20,8,151],[24,8,143]],1.6);
 bench.cable(sooty,[[36,2,111],[61,-36,102],[98,-22,98],[107,-24,33],[92,-23,19]],.95);
 for(let j=0;j<4;j++)bench.add(sooty,new T.TorusGeometry(15,1.25,6,18),-61,6,100+j*2);
 const workshop=bench.group();workshop.position.set(650,39955,0);
 const quay=bank.group();scene.add(quay,workshop);
 // Palm skirts and irregular growth rings break up the shaft silhouette.
 const palms=kit();
 for(let i=-2;i<=4;i++){
   const x=2300*i+570,h=890+((i+21)%4)*133,angle=(i+20)*.69;
   if(Math.abs(x+4800)<650||Math.abs(x-6500)<650)continue;
   const dx=Math.cos(angle)*h*.083,dy=-Math.sin(angle)*h*.083;
   for(let j=0;j<h/19;j++){
    const f=j*19/h;
    palms.pipe(j%4===2?timber:tar,[x+dx*f,41670+dy*f,f*h],[x+dx*f,41670+dy*f,f*h+2+rand()*4],21+rand()*1.9,9,20);
   }
   for(let j=0;j<16;j++){
     const r=rand()*6.28;
     palms.add(j%3===1?tar:sea,new T.SphereGeometry(1,7,5).scale(11,12,17),x+dx+Math.cos(r)*22,41670+dy+Math.sin(r)*23,h-12-rand()*54);
   }
 }
 const trunks=palms.group();scene.add(trunks);
 const instances=new Map();
 function dress(lots,a,q){
   const inside=!!a[79];tower.visible=!inside;
   workshop.visible=!inside&&Math.hypot(a[12]-650,a[13]+39955)<4600;
   trunks.visible=quay.visible=!inside&&Math.abs(a[13]+40500)<6800&&Math.abs(a[12])<14200;
   const active=new Set();
   if(!inside)for(let [kind,u,v,w,t,h,s] of lots){
      if(![3,11,12,22].includes(kind))continue;
      const dist=Math.hypot(u-a[12],v-a[13]);
      if(dist>[3400,5300,7000,9000][q])continue;
      const near=dist<Math.min(5390,[2480,3600,4530,5300][q]);
      const key=u+'/'+v+'/'+near;
      active.add(key);
      if(instances.has(key))continue;
      const g=kind===22?stall():front(w,h,kind,s,near);
      const reversed=s>=8||kind===12;
      g.position.set(u,-v+(kind===22?0:reversed?-t:t),0);
      g.rotation.z=reversed?pi:0;instances.set(key,g);scene.add(g);
   }
   for(const [key,g] of instances)if(!active.has(key)){
    scene.remove(g);g.traverse(o=>o.geometry?.dispose());instances.delete(key)
   }
 }
 return dress
}
