// Original two-seat bodies for Neeram. The common hardpoints are the hubs and driver.
import * as T from 'three';
import {kit,finish} from './Metalwork.js';
export const titles=['Saloon','Varuna GT','Agni R','Tara S','Cove hatch','Range SUV','Auto-rickshaw','Kite scooter','Parcel truck','Fishing launch'];
const coats=[0,0x0069c9,0xf33d14,0xe1e5e4],trim=[0,0x09192f,0x201e22,0x103731];
const coat=n=>finish(n,.19,.42,{side:T.DoubleSide,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1.42});
const carbon=finish(0x14191e,.38,.38,{side:T.DoubleSide}),mesh=finish(0x05080c,.55,.07,{side:T.DoubleSide}),
 chrome=finish(0xb4c3c7,.19,.86,{side:T.DoubleSide}),gold=finish(0xc8894b,.25,.67),
 tyre=finish(0x151619,.82),rotor=finish(0x545657,.47,.71),leather=finish(0x251f21,.76),
 led=finish(0xe7faff,.14,.21,{emissive:0xa9e6ff,emissiveIntensity:2.4}),
 crystal=finish(0x182532,.13,.25,{side:T.DoubleSide,transparent:true,opacity:.69,depthWrite:false,envMapIntensity:1.75});
function panel(rows){
 const p=[],uv=[],ids=[],n=rows[0].length;
 rows.forEach((r,i)=>r.forEach((v,k)=>{
   p.push(...v);uv.push(i/(rows.length-1),k/(n-1));const j=i*n+k;
   if(i&&k)ids.push(j-n-1,j-n,j,j-n-1,j,j-1);
 }));
 const g=new T.BufferGeometry();
 g.setIndex(ids);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();return g;
}
function curve(points,t){
 const i=Math.min(points.length-2,Math.floor(t)),v=t-i;
 return points[i].map((b,k)=>{
   const a=points[Math.max(0,i-1)][k],c=points[i+1][k],d=points[Math.min(points.length-1,i+2)][k];
   return b+.5*v*(c-a+v*(2*a-5*b+4*c-d+v*(3*(b-c)+d-a)));
 });
}
function fair(points,sub){
 return Array.from({length:(points.length-1)*sub+1},(_,i)=>curve(points,i/sub));
}
export function sportsBody(kind,detail,tail){
 const {add,box,cable,pipe,group}=kit();
 const gt=kind===1,track=kind===2,open=kind===3;
 const paint=coat(coats[kind]),dark=coat(trim[kind]),edge=open?gold:gt?chrome:paint;
 const h=gt?128:track?121:119;
 // Sections run tail to nose. Independent crown, beltline and shoulder widths
 // carry the rear haunches up above the glass, tapering to the low splitter.
 const sections=[
  [-216,73,67,69],[-213,85,70,71],[-201,93,73,73],[-174,97,79,75],[-141,98,83,78],
  [-105,95,80,79],[-73,91,76,77],[-32,88,71,75],[11,87,69,73],[60,90,69,72],
  [102,95,76,71],[134,96,78,66],[163,94,72,60],[190,89,60,54],[207,80,52,48],[215,64,45,45]];
 if(track)for(const k of sections){k[1]+=k[0]<0?1:0;k[3]-=k[0]>70?5:2}
 const data=fair(sections,detail?6:3);
 const sample=x=>{
   const i=data.findIndex(p=>p[0]>=x);
   if(i<=0)return data[0];
   const p=data[i-1],q=data[i],u=(x-p[0])/(q[0]-p[0]);return p.map((v,k)=>v+(q[k]-v)*u);
 };
 const rings=data.map(p=>p[0]);
 for(const x of [-134,132])for(let k=0;k<=20;k++)rings.push(x-38*Math.cos(Math.PI*k/20));
 rings.sort((a,b)=>a-b);
 const flanks=[],decks=[];
 for(const x of rings){
   const [,w,z,mid]=sample(x),d=Math.min(Math.abs(x+134),Math.abs(x-132));
   const base=d>38.01?12:34+Math.sqrt(Math.max(0,1444-d*d));
   const a=Math.max(base+3,z);
   const neck=Math.max(0,1-Math.abs(x)/98);
   const side=[[w-7,base],[w-3,base+.11*(a-base)],[w-1-5*neck,base+.44*(a-base)],[w+.2,a-7],[w,a-3],[w-1,a],[w-4,a+1.3],[w-12,a+1.8]];
   const half=side.map(([y,v])=>[x,y,v]);
   flanks.push(half);
   const m=[[w-12,a+1.8],[w-20,a*.57+mid*.43],[w-28,mid+1],[w-38,mid],[0,mid+.65]];
   decks.push(m.map(([y,v])=>[x,y,v]));
 }
 for(const sign of [1,-1]){
   const mirror=rows=>rows.map(r=>r.map(([x,y,z])=>[x,y*sign,z]));
   const side=mirror(flanks),top=mirror(decks);
   if(gt){const split=rings.findIndex(x=>x>=-91);add(dark,panel(side.slice(0,split+1)));add(paint,panel(side.slice(split)))}
   else add(paint,panel(side));
   // Leave the cockpit open between the seats and the windscreen.
   const back=rings.findIndex(x=>x>=-69),front=rings.findIndex(x=>x>=87);
   add(gt?dark:paint,panel(top.slice(0,back+1)));
   add(paint,panel(top.slice(front)));
   add(paint,panel(top.slice(back,front+1).map(r=>r.slice(0,2))));
   const line=(mat,path,r,steps=14)=>cable(mat,path.map(([x,y,z])=>[x,y*sign,z]),r,detail?steps:Math.max(5,steps>>1));
   for(const x of [-134,132]){
      const outline=Array.from({length:19},(_,i)=>{
        const u=x-38*Math.cos(i*Math.PI/18);return [u,sample(u)[1]-3,34+38*Math.sin(i*Math.PI/18)];
      });
      line(x<0&&gt?dark:paint,outline,1.65,24);
      pipe(mesh,[x,sign*61,34],[x,sign*71,34],36.3,24);
   }
   line(carbon,[[-99,90,13],[-67,91,12],[6,87,11],[70,89,12],[94,90,14]],3.2);
   line(edge,[[-95,93,14],[-55,91,13],[56,88,13],[92,91,14]],.95);
   // Sculpted inlet behind each door, with a bright return around the GT glass.
   const scoop=gt?[[[-94,96,68],[-89,96,24]],[[-73,94,76],[-66,93,19]],[[-50,92,72],[-37,90,33]],[[-33,90,67],[-30,89,60]]]:
      [[[-94,98,66],[-92,96,22]],[[-72,96,61],[-70,94,17]],[[-37,92,55],[-39,89,35]],[[14,89,56],[12,88,53]]];
   add(mesh,panel(mirror(scoop)));
   line(dark,scoop.map(k=>k[0]),2);
   if(gt)line(chrome,[[-85,92,90],[-101,97,80],[-96,98,48],[-82,97,25],[-57,93,17],[-12,90,15],[69,89,16]],1.7,30);
   else line(paint,[[-97,96,19],[-69,96,22],[-33,92,38],[23,89,57]],2.3);
   if(detail){
      line(carbon,[[68,91,70],[77,92,62],[73,89,29],[60,88,18],[7,87,17],[-41,89,18]],.47);
      box(chrome,[-29,sign*88,66],[12,1.5,2],.6);
      for(let j=0;j<4;j++)line(carbon,[[-82+j*5,95-j*.6,59],[-78+j*5,94-j*.56,34+j]],.65,4);
   }
   line(carbon,[[57,81,77],[53,94,84],[53,99,85]],2);
   box(dark,[53,sign*99,86],[15,15,7],3.2,[0,.1,sign*-.16]);
   box(chrome,[46,sign*99,86],[1,12,4],.45);
 }
 box(mesh,[0,0,22],[400,133,21],6);
 // Sloping canopy. Pillars and the roof follow the same glass perimeter.
 const windowLine=track?[[-104,75,81,-52,59,h-5],[-38,78,76,-28,63,h],[20,78,74,15,62,h],[96,71,72,40,57,h-6]]:
   [[-87,75,80,-53,57,h-8],[-52,79,76,-39,62,h-2],[-3,79,74,-9,63,h],[52,78,73,22,62,h-1],[95,69,73,42,57,h-8]];
 const pane=fair(windowLine,detail?5:2);
 if(!open){
    add(gt?dark:paint,panel(pane.map(([x,w,z,u,v,k])=>[[u,v,k],[u,v-6,k+2.2],[u,0,k+3.8],[u,6-v,k+2.2],[u,-v,k]])));
 }
 for(const side of [1,-1]){
    const rail=pane.map(([x,w,z,u,v,k])=>[[x,side*w,z],[u,side*v,k]]);
    const join=pane.map(([x,w,z])=>{
       let [,b,a]=sample(x);return [[x,side*w,z],[x,side*(b-13),a+1.6],[x,side*(b-4),a]];
    });
    add(paint,panel(join));cable(carbon,rail.map(r=>r[0]),1.7);
    if(!open){
       add(crystal,panel(rail));
       cable(gt?chrome:dark,rail.map(r=>r[1]),2.1,18);
       pipe(carbon,...rail[0],3);
       pipe(carbon,...rail[rail.length-1],2.8);
       add(gt?dark:paint,panel([[rail[0][1],rail[0][0]],[[-110,side*48,87],[-120,side*80,82]],[[-158,side*50,78],[-163,side*74,80]]]));
    }else{
       pipe(carbon,...rail[rail.length-1],3.1);
       cable(dark,[[-64,37*side,77],[-62,37*side,104],[-50,37*side,108],[-27,37*side,93]],9,16);
       cable(chrome,[[-31,side*20,78],[-30,side*23,108],[-30,side*38,113],[-30,side*53,108],[-31,side*56,78]],2.8,14);
    }
    const seatMat=open?gold:leather;
    box(seatMat,[-6,side*36,67],[13,43,63],6,[0,-.2,0]);
    box(seatMat,[-12,side*36,91],[12,24,23],5);
    box(carbon,[6,side*71,52],[149,6,44],2);
 }
 const wind=(a,rear)=>{
    const [x,w,z,u,v,k]=a;
    const strips=Array.from({length:13},(_,i)=>{
      const f=(i-6)/6,d=1-f*f;
      return [[x+d*(rear?-12:9),f*w,z-d],[u+d*(rear?-9:7),f*v,k+2*d]];
    });
    add(crystal,panel(strips));
    cable(carbon,strips.map(r=>r[0]),1.6);
    cable(open?chrome:dark,strips.map(r=>r[1]),2.1);
    if(!open)add(dark,panel(strips.map((r,i)=>[r[1],[u,r[1][1],k+3*(1-Math.abs(i-6)/6)]])));
 };
 wind(windowLine.at(-1),false);if(!open)wind(windowLine[0],true);
 box(carbon,[65,0,71],[45,137,13],6);box(leather,[-60,0,57],[20,138,43],4);
 add(carbon,new T.TorusGeometry(15,1.9,6,26).rotateY(1.25),49,-36,74);
 box(mesh,[48,-36,74],[6,19,6],2);
 // Mid-mounted engine cover and rear aero.
 box(carbon,[-147,0,77],[90,93,4],2,[0,.064,0]);
 for(let k=0;k<8;k++)box(k%2?carbon:dark,[-108-k*10,0,82-k*.64],[7,81,2.3],1,[0,-.23,0]);
 for(const side of [-1,1])pipe(edge,[-102,43*side,82],[-188,43*side,76],1);
 if(track){
    for(const side of [-1,1]){
       box(carbon,[-187,side*47,88],[8,3,35],1,[0,-.47,0]);
       box(paint,[-193,side*91,104],[32,3,13],1,[0,.15,0]);
    }
    box(carbon,[-193,0,104],[30,184,4],1.6,[0,-.1,0]);box(paint,[-206,0,105],[4,183,3],1);
 }else cable(dark,[[-198,-83,73],[-211,-52,75],[-212,0,74],[-211,52,75],[-198,83,73]],2.2,28);
 // Tail band, lower diffuser, exhausts and light signatures.
 box(gt?dark:paint,[-203,0,48],[24,169,46],8);
 box(carbon,[-211,0,56],[10,163,26],4);
 box(mesh,[-213,0,31],[9,162,24],3);
 box(carbon,[-200,0,16],[40,168,8],3);
 if(gt)cable(tail,[[-197,-86,63],[-215,-76,64],[-217,0,64],[-215,76,64],[-197,86,63]],1.7,38);
 for(let i=-4;i<=4;i++)box(carbon,[-202,17*i,16],[34,2.4,18],1,[0,.27,0]);
 for(let side of [-1,1]){
   if(open)for(const y of [54,70])add(tail,new T.TorusGeometry(5.8,1.65,7,26).rotateY(Math.PI/2),-217,y*side,57);
   if(track)for(const dz of [0,6])cable(tail,[[-217,side*24,57+dz],[-218,side*61,50+dz],[-214,side*80,58+dz]],1.35,9);
   for(let j=0;j<2;j++){
     const y=side*((gt?33:58)+j*12);
     pipe(chrome,[-220,y,31],[-208,y,31],5.4,18);pipe(mesh,[-221,y,31],[-219,y,31],4.5,18);
   }
   if(detail)for(let j=0;j<4;j++)box(carbon,[-216.5,side*54,42+j*3],[1,52,1]);
 }
 // Low nose with separate intake vanes, lens housings and split running lights.
 box(paint,[202,0,31],[24,154,29],7);box(carbon,[207,0,22],[15,167,18],4);
 box(mesh,[215,0,31],[4,gt?52:81,30],2);
 box(carbon,[201,0,11],[35,171,5],2);
 for(let s of [-1,1]){
   const front=(m,path,w)=>cable(m,path.map(([x,y,z])=>[x,y*s,z]),w,15);
   box(mesh,[208,60*s,28],[15,42,24],6);
   front(carbon,[[215,36,42],[208,59,47],[195,81,52],[181,89,60]],5.8);
   front(led,[[218,36,44],[213,58,50],[200,82,55],[182,92,63]],1.38);
   if(!open)front(led,[[217,45,39],[212,64,43],[201,80,47]],.9);
   if(gt)front(chrome,[[218,22,16],[218,27,37],[216,18,48],[216,0,49]],1.55);
   if(track)front(paint,[[219,45,11],[215,56,26],[209,80,39]],2.5);
   if(detail)for(let j=0;j<5;j++)box(carbon,[217,s*(45+j*7),28],[1,1.25,17]);
   front(dark,[[104,54,71],[137,51,65],[168,45,58],[197,34,52]],1.2);
 }
 return group();
}
export function sportWheel(kind,detail){
 const {group,box,pipe,add}=kit();
 const spokes=kind===1?8:kind===2?5:10,metal=kind===3?gold:chrome;
 pipe(tyre,[0,-12,0],[0,12,0],34,detail?48:22);
 for(const side of [-1,1]){
   const face=side*13.3;
   pipe(carbon,[0,side*11,0],[0,side*12.3,0],26.7,36);
   pipe(rotor,[0,side*12.4,0],[0,side*12.7,0],20,28);
   if(detail){
     add(metal,new T.TorusGeometry(25,1.1,7,48).rotateX(Math.PI/2),0,face,0);
     add(tyre,new T.TorusGeometry(29,3.1,8,42).rotateX(Math.PI/2),0,side*10.2,0);
   }
   for(let j=0;j<spokes;j++){
      let t=2*Math.PI*j/spokes;
      for(let branch of (kind===3?[0]:[-1,1])){
         const x=Math.cos(t)*13,z=Math.sin(t)*13;
         box(metal,[x-branch*1.5*Math.sin(t),face,z+branch*1.5*Math.cos(t)],[25,1.65,kind===2?2.5:1.6],.65,[0,-t-branch*.13,0]);
      }
   }
   pipe(carbon,[0,side*13.5,0],[0,side*15,0],5.9,18);pipe(metal,[0,side*15,0],[0,side*15.4,0],3.4,16);
 }
 return group();
}
