import * as T from 'three';
import {kit,finish} from './Metalwork.js';
const black=finish(0x181e22),steel=finish(0xb4b4a3,.32,.7),glass=finish(0x638998,.22,.2,{transparent:true,opacity:.48}),wood=finish(0x995938),cream=finish(0xe1d5b6);
export function utility(n,hi,tail){
 const {box,pipe,group}=kit(),paint=finish([0xdca02b,0x327e79,0xb94625,0x125c74][n-6],.34,.22);
 const r=hi?7:0;
 if(n===9){
   for(let i=0;i<9;i++){
     const x=i*52-208,w=91-32*Math.pow(x/208,4);
     box(paint,[x,0,1],[56,w*2,68],r);box(wood,[x,0,35],[54,w*2,5]);
     for(let s of [-1,1]){box(cream,[x,s*w,51],[56,10,37],4);box(paint,[x,s*w,65],[56,12,8]);}
   }
   for(let x of [-151,99])box(wood,[x,0,71],[34,175,9],r);
   box(black,[-239,0,50],[32,44,86],r);
   for(let s of [-1,1])pipe(steel,[68,s*68,52],[49,s*68,182],3);
   box(cream,[0,0,184],[129,152,7],r);
 }else if(n===8){
   box(black,[0,0,49],[438,173,22],r);box(cream,[-90,0,150],[272,195,189],r);
   box(paint,[131,0,80],[161,192,86],r);box(glass,[118,0,152],[133,177,64],r);
   box(paint,[117,0,188],[147,192,12],r);
   for(let s of [-1,1]){
    pipe(steel,[188,s*90,113],[182,s*90,185],5);
    box(paint,[-90,s*98,135],[263,3,19]);box(steel,[-228,s*21,151],[5,5,174]);
    box(cream,[211,s*60,83],[6,40,19]);box(black,[218,0,56],[11,179,21],r);
   }
   if(hi)for(let i=0;i<13;i++)box(steel,[-210+i*20,0,200],[4,197,76]);
 }else{
   const auto=n===6;
   if(!auto){
     // A scooter to sit on: these match Scooter in core/Riding.h.
     box(paint,[-44,0,46],[116,43,34],r);box(paint,[-52,0,62],[88,34,8],r&&3);
     box(black,[-36,0,73],[94,32,14],r&&6);
     box(paint,[41,0,29],[62,35,7],r&&3);box(black,[41,0,33.4],[52,30,2.2],r&&1);
     box(paint,[71,0,72],[10,46,78],r&&4,[0,-.2,0]);box(steel,[-86,0,82],[30,26,2.4],r&&1);
     for(let s of [-1,1])box(tail,[-101,s*13,52],[5,8,9],r&&2);
     return group();
   }
   box(paint,[-34,0,47],[auto?201:135,auto?135:47,36],r);
   box(black,[-41,0,73],[auto?134:95,auto?96:48,21],9);
   box(paint,[70,0,78],[25,auto?125:50,74],r,[0,-.17,0]);
   pipe(steel,[80,0,24],[57,0,119],5);pipe(black,[57,-37,118],[57,37,118],4);
   pipe(cream,[82,0,92],[94,0,92],11,14);
   if(auto){
     box(black,[-23,0,174],[213,151,20],9);box(glass,[60,0,140],[6,129,55],2,[0,-.22,0]);
     box(black,[-125,0,121],[12,135,90],5);box(paint,[-123,0,87],[21,140,46],5);
     for(let s of [-1,1])for(let x of [-106,67])pipe(steel,[x,s*65,60],[x-15,s*65,171],3);
   }
 }
 for(let s of [-1,1])box(tail,[-[135,102,230,236][n-6],s*[46,14,72,45][n-6],66],[9,15,10],2);
 return group()
}
// The part of the scooter that turns with its front wheel.
export const scooterStem=[62,0,66];
export function scooterFront(){
 const {box,pipe,cable,group}=kit(),paint=finish(0x327e79,.34,.22);
 pipe(steel,[78,0,24],[50,0,106],2.6);box(paint,[80,0,51],[44,15,7],3,[0,.12,0]);
 cable(steel,[[50,0,106],[49,9,111],[45.4,20,113],[44.4,35,113]],1.25);cable(steel,[[50,0,106],[49,-9,111],[45.4,-20,113],[44.4,-35,113]],1.25);
 for(let s of [-1,1]){pipe(black,[45.4,s*19,113],[44.4,s*36,113],2.2);pipe(steel,[50.5,s*20,113.6],[52,s*34,111],.7);
  pipe(steel,[47,s*18,113],[45,s*25,128],.5);pipe(black,[45.6,s*25,130],[44.6,s*25,130],4.6,18);}
 box(paint,[54,0,108],[15,17,15],5);pipe(cream,[60,0,107],[63,0,107],6.4,20);
 return group();
}
const soot=finish(0x221d1b),fire=finish(0xf0791c,.6,0,{emissive:0xff4206,emissiveIntensity:3});
export function wreck(u,damage,t){
 const stage=Math.floor(damage/25);
 if(stage!==u.stage){
   u.stage=stage;
   for(const layer of u.layers)for(const mesh of layer.model.children){
     if(!stage&&!mesh.userData.original)continue;
     const source=mesh.userData.original??=mesh.geometry;
     if(mesh.geometry!==source)mesh.geometry.dispose();
     mesh.geometry=stage?source.clone():source;
     const p=mesh.geometry.attributes.position;
     if(stage)for(let i=0;i<p.count;i++){
       const x=p.getX(i),y=p.getY(i),z=p.getZ(i);
       const crush=Math.max(0,x-76)*Math.max(0,1-Math.hypot(y-48,z-65)/106)*stage;
       p.setXYZ(i,x-crush*.12,y,z+crush*.055);
     }
   }
 }
 if(stage>=2&&!u.plume)u.plume=Array.from({length:9},()=>{const m=new T.Mesh(new T.IcosahedronGeometry(1,1),soot);u.body.add(m);return m});
 u.plume?.forEach((m,i)=>{
   m.visible=stage>=2;const h=(t*.77+i/9)%1;
   m.material=stage===4&&h<.52?fire:soot;
   m.position.set(u.kind===7?53:119+Math.sin(8*h)*12,28+14*Math.cos(i),87+h*157);m.scale.setScalar(8+20*Math.sin(h*Math.PI));
 });
}
